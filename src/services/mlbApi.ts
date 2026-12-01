import { withCache } from '../utils/apiCache';
import { createRetryableFetch } from '../utils/retryUtils';
import { validateDate, sanitizeApiUrl } from '../utils/validation';

export interface MLBGame {
  gamePk: number;
  gameDate: string;
  status: {
    /** `Final` also covers a game that was postponed or cancelled. */
    abstractGameState: 'Preview' | 'Live' | 'Final' | 'Other';
    statusCode: string;
    detailedState: string;
    /** MLB has not set the start time yet; `gameDate` is a placeholder (07:33 UTC). */
    startTimeTBD?: boolean;
  };
  /** 'day' or 'night', as MLB schedules it. */
  dayNight?: string;
  teams: {
    away: {
      team: {
        id: number;
        name: string;
      };
    };
    home: {
      team: {
        id: number;
        name: string;
      };
    };
  };
  venue: {
    id: number;
    name: string;
  };
  gameType: string;
  scheduledInnings: number;
}

export interface MLBScheduleResponse {
  dates: Array<{
    date: string;
    games: MLBGame[];
  }>;
}

/**
 * Date range for an "upcoming games" query: the fan's local calendar date
 * through `days` days later.
 *
 * The end date is always after the start date, so the query stays valid in
 * the offseason. The old callers ended the range on Oct 31 of the current
 * year, so from Nov 1 on the end date fell before the start date and MLB's
 * API answered 400 ("endDate must be after startDate").
 *
 * Local date, not UTC: `toISOString()` rolls over to tomorrow during an
 * evening game in the US, which dropped that night's game from the list.
 */
export function upcomingScheduleRange(
  now: Date = new Date(),
  days = 180,
): { startDate: string; endDate: string } {
  const ymd = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + days);
  return { startDate: ymd(now), endDate: ymd(end) };
}

/**
 * MLB Stats API venue ID of each club's home park (teams endpoint, 2026
 * season). Used to keep only games actually played at the park.
 */
export const MLB_STADIUM_VENUE_IDS: Record<string, number> = {
  angels: 1, diamondbacks: 15, orioles: 2, redsox: 3, cubs: 17, reds: 2602,
  guardians: 5, rockies: 19, tigers: 2394, astros: 2392, royals: 7, dodgers: 22,
  nationals: 3309, mets: 3289, athletics: 2529, pirates: 31, padres: 2680,
  mariners: 680, giants: 2395, cardinals: 2889, rays: 12, rangers: 5325,
  bluejays: 14, twins: 3312, phillies: 2681, braves: 4705, whitesox: 4,
  marlins: 4169, yankees: 3313, brewers: 32,
};

// Map MLB team IDs to our stadium IDs
const MLB_TEAM_TO_STADIUM_MAP: Record<number, string> = {
  108: 'angels', // Los Angeles Angels
  117: 'astros', // Houston Astros
  133: 'athletics', // Oakland Athletics
  141: 'bluejays', // Toronto Blue Jays
  144: 'braves', // Atlanta Braves
  158: 'brewers', // Milwaukee Brewers
  138: 'cardinals', // St. Louis Cardinals
  112: 'cubs', // Chicago Cubs
  109: 'diamondbacks', // Arizona Diamondbacks
  119: 'dodgers', // Los Angeles Dodgers
  137: 'giants', // San Francisco Giants
  114: 'guardians', // Cleveland Guardians
  136: 'mariners', // Seattle Mariners
  146: 'marlins', // Miami Marlins
  121: 'mets', // New York Mets
  120: 'nationals', // Washington Nationals
  110: 'orioles', // Baltimore Orioles
  135: 'padres', // San Diego Padres
  143: 'phillies', // Philadelphia Phillies
  134: 'pirates', // Pittsburgh Pirates
  140: 'rangers', // Texas Rangers
  139: 'rays', // Tampa Bay Rays
  111: 'redsox', // Boston Red Sox
  113: 'reds', // Cincinnati Reds
  115: 'rockies', // Colorado Rockies
  118: 'royals', // Kansas City Royals
  116: 'tigers', // Detroit Tigers
  142: 'twins', // Minnesota Twins
  145: 'whitesox', // Chicago White Sox
  147: 'yankees', // New York Yankees
};

export class MLBApiService {
  private baseUrl = 'https://statsapi.mlb.com/api/v1';
  private retryableFetch = createRetryableFetch({
    maxRetries: 3,
    initialDelay: 500,
    onRetry: (error, retryCount) => {
      // Retry attempt ${retryCount} after error
    }
  });

  getSchedule = withCache(
    async (startDate?: string, endDate?: string): Promise<MLBGame[]> => {
    const range = upcomingScheduleRange();
    const defaultStart = startDate || range.startDate;
    const defaultEnd = endDate || range.endDate;
    
    // Validate dates
    if (startDate && !validateDate(startDate)) {
      throw new Error('Invalid start date format');
    }
    if (endDate && !validateDate(endDate)) {
      throw new Error('Invalid end date format');
    }
    
    const url = `${this.baseUrl}/schedule/games/?sportId=1&startDate=${defaultStart}&endDate=${defaultEnd}`;
    
    // Sanitize URL before making request
    const sanitizedUrl = sanitizeApiUrl(url);
    
    try {
      // Fetching MLB schedule
      const response = await this.retryableFetch(sanitizedUrl);
      if (!response.ok) {
        console.error(`MLB API request failed with status: ${response.status}`);
        throw new Error(`MLB API request failed: ${response.status}`);
      }
      
      const data: MLBScheduleResponse = await response.json();
      
      // Check if we have valid data
      if (!data || !data.dates) {
        console.error('Invalid response from MLB API:', data);
        throw new Error('Invalid API response structure');
      }
      
      // Flatten the schedule data
      const games: MLBGame[] = [];
      data.dates.forEach(dateEntry => {
        if (dateEntry.games && Array.isArray(dateEntry.games)) {
          games.push(...dateEntry.games);
        }
      });
      
      // MLB API returned ${games.length} total games
      return games;
    } catch (error) {
      console.error('Error fetching MLB schedule:', error);
      console.error('URL attempted:', sanitizedUrl);
      console.error('Start date:', defaultStart, 'End date:', defaultEnd);
      throw error; // Propagate the error instead of returning mock data
    }
    },
    'mlb-schedule',
    30 * 60 * 1000 // Cache for 30 minutes
  );

  async getTeamSchedule(teamId: number, startDate?: string, endDate?: string): Promise<MLBGame[]> {
    try {
      // Validate team ID
      if (!Number.isInteger(teamId) || teamId < 100 || teamId > 200) {
        throw new Error('Invalid team ID');
      }
      
      const range = upcomingScheduleRange();
      const defaultStart = startDate || range.startDate;
      const defaultEnd = endDate || range.endDate;
      
      // Validate dates
      if (startDate && !validateDate(startDate)) {
        throw new Error('Invalid start date format');
      }
      if (endDate && !validateDate(endDate)) {
        throw new Error('Invalid end date format');
      }
      
      const url = `${this.baseUrl}/schedule/games/?sportId=1&teamId=${teamId}&startDate=${defaultStart}&endDate=${defaultEnd}`;
      const sanitizedUrl = sanitizeApiUrl(url);
      
      const response = await this.retryableFetch(sanitizedUrl);
      if (!response.ok) {
        throw new Error(`MLB API request failed: ${response.status}`);
      }
      
      const data: MLBScheduleResponse = await response.json();
      
      const games: MLBGame[] = [];
      data.dates.forEach(dateEntry => {
        games.push(...dateEntry.games);
      });
      
      return games;
    } catch (error) {
      console.error('Error fetching team schedule:', error);
      throw error;
    }
  }

  /**
   * Upcoming home games at a park, soonest first. Asks MLB for one team's
   * schedule (about 100 KB) rather than the whole league's (about 1.3 MB).
   */
  async getUpcomingHomeGames(stadiumId: string, now: Date = new Date()): Promise<MLBGame[]> {
    const teamId = Object.entries(MLB_TEAM_TO_STADIUM_MAP).find(([, id]) => id === stadiumId)?.[0];
    if (!teamId) return [];
    const range = upcomingScheduleRange(now);
    const games = await this.getTeamSchedule(Number(teamId), range.startDate, range.endDate);
    return this.getHomeGamesForStadium(stadiumId, games)
      .filter((game) => game.gameType === 'R' || game.gameType === 'F' || game.gameType === 'D' || game.gameType === 'L' || game.gameType === 'W')
      .sort((a, b) => a.gameDate.localeCompare(b.gameDate));
  }

  getStadiumIdFromTeamId(teamId: number): string | null {
    return MLB_TEAM_TO_STADIUM_MAP[teamId] || null;
  }

  getHomeGamesForStadium(stadiumId: string, games: MLBGame[]): MLBGame[] {
    const venueId = MLB_STADIUM_VENUE_IDS[stadiumId];
    if (!venueId) {
      console.error(`No MLB venue ID for stadium: ${stadiumId}`);
      return [];
    }

    // A club's "home" games include spring training in Florida and Arizona
    // and neutral-site series (London, Tokyo, Mexico City). Shade only means
    // something at the park itself, so keep games played at this venue. A
    // postponed game has the same number as its makeup: only the makeup stays.
    return games.filter(
      (game) => game.venue?.id === venueId && game.status.abstractGameState !== 'Final',
    );
  }
}

export const mlbApi = new MLBApiService();