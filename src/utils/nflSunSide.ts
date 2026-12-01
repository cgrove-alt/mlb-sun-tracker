/**
 * Which side of a football field has the sun at its back during a game.
 *
 * Seats on a sideline face the field. When the sun is on that sideline's side
 * of the field, it shines on the backs of those seats, so the rows and the
 * overhang behind them throw shade forward; the opposite sideline looks into
 * the sun. The same holds for the end zones.
 *
 * The sun's path comes from the NREL SPA (`solarPosition.ts`), sampled every
 * 15 minutes through the game. Each sample adds the sun's horizontal
 * direction (cos elevation) projected across and along the field.
 *
 * `orientation` is the field's long axis in compass degrees (end zone to end
 * zone, 0 = north–south). Only the axis matters, so 10° and 190° agree.
 */
import { gameClock, type GameClock } from './gameClock';
import { SUN_BEHIND_WITHIN_DEG } from './shadeSide';
import { getSolarPosition } from './solarPosition';
import { calendarDateAndTimeToUTC, formatStadiumLocal } from './stadiumTime';

/** A Sunday in early September of the 2026 NFL season: early-season heat. */
export const EARLY_SEASON_DATE = '2026-09-13';
/** NFL national broadcast kickoff slots are scheduled in Eastern Time. */
export const NFL_BROADCAST_TIMEZONE = 'America/New_York';
export const KICKOFF = { hour: 13, minute: 0 };
/** Full NFL game duration (3.5 hours), capturing late-season 4th-quarter sunsets. */
export const GAME_MINUTES = 210;

/**
 * Below this, the sun favors neither sideline enough to name one (the sun
 * runs along the field). 0.2 means the across-field share of the sun's
 * horizontal direction averages under about a fifth.
 */
export const CLEAR_SIDELINE = 0.2;

export interface FieldVenue {
  latitude: number;
  longitude: number;
  timezone: string;
  orientation: number;
}

export interface FieldSunSide {
  /** Where the seats with the sun at their backs are: 'west' means the west sideline. */
  shadedSideline: string;
  sunnySideline: string;
  /** End zone whose seats look into the sun. */
  sunFacingEndZone: string;
  /** The other end zone, when the sun is behind it as well: within 60° of the mean direction, as for a MiLB side. */
  shadedEndZone: string | null;
  /** Mean across-field share of the sun's horizontal direction, 0–1. */
  sidelineContrast: number;
  /** False when the sun runs along the field and neither sideline has a clear edge. */
  clear: boolean;
}

const COMPASS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];

export function compassName(degrees: number): string {
  const d = ((degrees % 360) + 360) % 360;
  return COMPASS[Math.round(d / 45) % 8];
}

/** The same for one game; null when the sun is down for all of it. */
export function fieldSunSideAt(venue: FieldVenue, start: Date): FieldSunSide | null {
  // Normalize axis into [0, 180) so opposite ends (e.g. 10° and 190°) yield bit-identical math.
  const axis = ((venue.orientation % 180) + 180) % 180;
  const across = axis + 90; // where one sideline is, seen from midfield
  const rad = Math.PI / 180;
  let acrossSum = 0;
  let alongSum = 0;
  let samples = 0;
  for (let minutes = 0; minutes <= GAME_MINUTES; minutes += 15) {
    const sun = getSolarPosition(new Date(start.getTime() + minutes * 60_000), venue.latitude, venue.longitude);
    if (sun.altitudeDegrees <= 0) continue;
    const horizontal = Math.cos(sun.altitudeDegrees * rad);
    acrossSum += horizontal * Math.cos((sun.azimuthDegrees - across) * rad);
    alongSum += horizontal * Math.cos((sun.azimuthDegrees - axis) * rad);
    samples += 1;
  }
  if (samples === 0) return null;
  const acrossMean = acrossSum / samples;
  const alongMean = alongSum / samples;
  const shaded = acrossMean >= 0 ? across : across + 180;
  // End-zone seats face the field, so the end away from the sun looks into it.
  const sunFacing = alongMean >= 0 ? axis + 180 : axis;
  const endZoneFromSun = Math.atan2(Math.abs(acrossMean), Math.abs(alongMean)) / rad;
  return {
    shadedSideline: compassName(shaded),
    sunnySideline: compassName(shaded + 180),
    sunFacingEndZone: compassName(sunFacing),
    shadedEndZone: endZoneFromSun <= SUN_BEHIND_WITHIN_DEG ? compassName(sunFacing + 180) : null,
    sidelineContrast: Math.abs(acrossMean),
    clear: Math.abs(acrossMean) >= CLEAR_SIDELINE,
  };
}

export function fieldSunSide(
  venue: FieldVenue,
  date = EARLY_SEASON_DATE,
  kickoff = KICKOFF,
): FieldSunSide {
  const side = fieldSunSideAt(venue, calendarDateAndTimeToUTC(date, kickoff.hour, kickoff.minute, venue.timezone));
  if (!side) throw new Error('fieldSunSide: the sun is down for the whole game');
  return side;
}

/** What the finder says about one NFL game. */
export interface NflGameShade extends GameClock {
  /** null when the sun is down for the whole game. */
  side: FieldSunSide | null;
}

export function nflGameShade(venue: FieldVenue, start: Date): NflGameShade {
  return { ...gameClock(venue, start, GAME_MINUTES), side: fieldSunSideAt(venue, start) };
}

/** The three usual NFL broadcast kickoff windows (Eastern Time). */
export const LATE_KICKOFF = { hour: 16, minute: 25 };
export const NIGHT_KICKOFF = { hour: 20, minute: 20 };

export interface KickoffSunSides {
  /**
   * Primary afternoon home kickoff slot for this venue:
   * - Eastern & Central venues: 1:00 PM ET (1:00 PM ET / 12:00 PM CT)
   * - Mountain & Pacific venues: 4:25 PM ET (2:25 PM MT / 1:25 PM PT), because
   *   Mountain/Pacific teams do not host 10 AM / 11 AM local kickoffs.
   */
  early: FieldSunSide;
  /** 4:25 PM ET late afternoon kickoff window, evaluated in the venue's timezone. */
  late: FieldSunSide;
  /** True when the sun has set by the 8:20 PM ET prime-time kickoff on the sample date. */
  nightAfterSunset: boolean;
  /** True when the venue hosts the 1:00 PM ET early window (local kickoff >= 12:00 PM). */
  hostsEarlySlot?: boolean;
  /** Local-time label with timezone abbreviation for the primary afternoon slot (e.g. "12:00 PM CDT"). */
  earlyLabel?: string;
  /** Local-time label with timezone abbreviation for the 4:25 PM ET slot (e.g. "1:25 PM PDT"). */
  lateLabel?: string;
  /** Local-time label with timezone abbreviation for the 8:20 PM ET slot (e.g. "5:20 PM PDT"). */
  nightLabel?: string;
  /** Sun side for an 8:20 PM ET prime-time kickoff when the sun is still up at kickoff. */
  nightSide?: FieldSunSide | null;
  /** Representative calendar date used (YYYY-MM-DD). */
  sampleDate?: string;
}

/** Format a UTC instant in a venue's local time with short timezone abbreviation (e.g. "1:25 PM PDT"). */
export function formatKickoffLocalTime(instant: Date, timezone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  })
    .format(instant)
    .replace(/[\u202f\u00a0]/g, ' ');
}

/**
 * True when the 1:00 PM ET NFL early window falls at noon or later locally
 * (Eastern and Central timezones). Mountain and Pacific teams do not host
 * 10:00 AM / 11:00 AM local home kickoffs.
 */
export function hostsEarlyEasternSlot(timezone: string, date = EARLY_SEASON_DATE): boolean {
  const earlyUtc = calendarDateAndTimeToUTC(date, KICKOFF.hour, KICKOFF.minute, NFL_BROADCAST_TIMEZONE);
  const localHour = Number(formatStadiumLocal(earlyUtc, timezone, 'H'));
  return localHour >= 12;
}

export function kickoffSunSides(venue: FieldVenue, date = EARLY_SEASON_DATE): KickoffSunSides {
  const hostsEarlySlot = hostsEarlyEasternSlot(venue.timezone, date);
  const earlyUtc = calendarDateAndTimeToUTC(date, KICKOFF.hour, KICKOFF.minute, NFL_BROADCAST_TIMEZONE);
  const lateUtc = calendarDateAndTimeToUTC(date, LATE_KICKOFF.hour, LATE_KICKOFF.minute, NFL_BROADCAST_TIMEZONE);
  const nightUtc = calendarDateAndTimeToUTC(date, NIGHT_KICKOFF.hour, NIGHT_KICKOFF.minute, NFL_BROADCAST_TIMEZONE);

  const late = fieldSunSideAt(venue, lateUtc);
  if (!late) throw new Error('kickoffSunSides: the sun is down for the late afternoon game');
  const early = hostsEarlySlot ? fieldSunSideAt(venue, earlyUtc) : late;
  if (!early) throw new Error('kickoffSunSides: the sun is down for the early game');

  const nightAfterSunset = getSolarPosition(nightUtc, venue.latitude, venue.longitude).altitudeDegrees <= 0;
  const nightSide = nightAfterSunset ? null : fieldSunSideAt(venue, nightUtc);

  return {
    early,
    late,
    nightAfterSunset,
    hostsEarlySlot,
    earlyLabel: formatKickoffLocalTime(hostsEarlySlot ? earlyUtc : lateUtc, venue.timezone),
    lateLabel: formatKickoffLocalTime(lateUtc, venue.timezone),
    nightLabel: formatKickoffLocalTime(nightUtc, venue.timezone),
    nightSide,
    sampleDate: date,
  };
}
