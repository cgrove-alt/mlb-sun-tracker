import React, { useState, useEffect, useCallback, useRef } from 'react';
import { customSelectStyles } from './selectStyles';
import { groupOptionsByMonth } from './groupOptionsByMonth';
import Select, { SelectInstance } from 'react-select';
import { format } from 'date-fns';
import { MLBGame, mlbApi, upcomingScheduleRange } from '../services/mlbApi';
import { MiLBGame, milbApi, MILB_LEVELS } from '../services/milbApi';
import { NFLGame, nflApi } from '../services/nflApi';
import { UnifiedVenue, getAllLeagues, getVenuesByLeague, getLeagueInfo, getMiLBVenuesByLevel, getMiLBLevels, isMiLBVenue } from '../data/unifiedVenues';
import { getTeamIdFromStringId, getVenueIdFromStringId } from '../data/milbTeamMapping';
import { preferencesStorage } from '../utils/preferences';
import { formatGameTimeInStadiumTZ } from '../utils/dateTimeUtils';
import { formatStadiumLocal, stadiumLocalToUTC, utcToStadiumLocal } from '../utils/stadiumTime';
import { useHapticFeedback } from '../hooks/useHapticFeedback';
import { useTranslation } from '../i18n/i18nContext';
import { GameSelectorSkeleton } from './SkeletonScreens';
import { useLoadingState } from '../hooks/useLoadingState';
import {
  BaseballIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  FootballIcon,
  StadiumIcon,
} from './Icons';
import NFLCustomGameSelector from './NFLCustomGameSelector';
import './GameSelector.css';

interface UnifiedGameSelectorProps {
  selectedVenue: UnifiedVenue | null;
  selectedGame: MLBGame | MiLBGame | NFLGame | null;
  onGameSelect: (game: MLBGame | MiLBGame | NFLGame | null, dateTime: Date | null) => void;
  onVenueChange: (venue: UnifiedVenue | null) => void;
  onGamesLoaded?: (games: (MLBGame | MiLBGame | NFLGame)[]) => void;
}

/** A game as the list and the box show it. */
const gameOption = (game: MLBGame | MiLBGame | NFLGame, timezone = 'America/New_York') => {
  const gameDate = new Date(game.gameDate);
  // Its date is right, but its time is a placeholder.
  const timeTBD = 'teams' in game && game.status.startTimeTBD;
  const formattedTime = timeTBD
    ? `${formatStadiumLocal(gameDate, timezone, 'MMM d')}, time TBD`
    : formatGameTimeInStadiumTZ(gameDate, timezone, true);

  // Handle different game structures
  let label: string;
  let gameId: string;

  if ('teams' in game) {
    // MLB/MiLB game structure
    label = `${formattedTime} - ${game.teams.away.team.name} @ ${game.teams.home.team.name}`;
    gameId = game.gamePk.toString();
  } else {
    // NFL game structure
    const nflGame = game as NFLGame;
    label = `${formattedTime} - ${nflGame.awayTeam.name} @ ${nflGame.homeTeam.name}`;
    gameId = nflGame.gameId;
  }

  return { value: gameId, label, game, isDisabled: timeTBD };
};

/**
 * react-select scrolls to the chosen option when it updates, but the portal puts
 * the list on the page after that. So update it once more, with the list there.
 */
const scrollToChosen = (select: React.RefObject<SelectInstance<any, any, any>>) => {
  requestAnimationFrame(() => select.current?.forceUpdate());
};

function LeagueOptionIcon({ league }: { league: string }) {
  if (league === 'MLB' || league === 'MiLB') return <BaseballIcon size={15} />;
  if (league === 'NFL') return <FootballIcon size={15} />;
  return <StadiumIcon size={15} />;
}

export const UnifiedGameSelector: React.FC<UnifiedGameSelectorProps> = ({
  selectedVenue,
  selectedGame,
  onGameSelect,
  onVenueChange,
  onGamesLoaded,
}) => {
  const haptic = useHapticFeedback();
  const { t } = useTranslation();
  const [games, setGames] = useState<(MLBGame | MiLBGame | NFLGame)[]>([]);
  const [isMobileContext, setIsMobileContext] = useState(false);
  const gamesLoading = useLoadingState<(MLBGame | MiLBGame | NFLGame)[]>({ minLoadingTime: 500, initialLoading: false });
  // This is the full finder, under "NFL and Minor League Stadiums" (MLB fans
  // have the seat map on the homepage and each ballpark's page), so a first
  // visit opens on the NFL. A league the fan picked before still wins.
  const [selectedLeague, setSelectedLeague] = useState<string>(() => {
    return preferencesStorage.get('selectedLeague', 'NFL');
  });
  const [selectedMiLBLevel, setSelectedMiLBLevel] = useState<string>(() => {
    return preferencesStorage.get('selectedMiLBLevel', 'AAA');
  });
  const [viewMode, setViewMode] = useState<'games' | 'custom'>(() => {
    return preferencesStorage.get('viewMode', 'games');
  });
  const [customDate, setCustomDate] = useState<string>(() => {
    return preferencesStorage.get('lastUsedDate', format(new Date(), 'yyyy-MM-dd'));
  });
  const [customTime, setCustomTime] = useState<string>(() => {
    return preferencesStorage.get('lastUsedTime', '13:00');
  });
  const [error, setError] = useState<string | null>(null);
  const venueSelect = useRef<SelectInstance<any, any, any>>(null);
  const gameSelect = useRef<SelectInstance<any, any, any>>(null);
  const gamesTabRef = useRef<HTMLButtonElement>(null);
  const customTabRef = useRef<HTMLButtonElement>(null);

  // Check if we're in mobile context
  useEffect(() => {
    const checkMobileContext = () => {
      const mobileApp = document.querySelector('.mobile-app');
      setIsMobileContext(!!mobileApp);
    };

    checkMobileContext();
    window.addEventListener('resize', checkMobileContext);
    return () => window.removeEventListener('resize', checkMobileContext);
  }, []);

  // Show the league of a park chosen elsewhere (a link). The saved league is
  // the fan's own choice, so it stays.
  useEffect(() => {
    if (!selectedVenue) return;
    setSelectedLeague(selectedVenue.league);
    if (isMiLBVenue(selectedVenue) && selectedVenue.level) setSelectedMiLBLevel(selectedVenue.level);
  }, [selectedVenue]);

  // Get all leagues and venues
  const leagues = getAllLeagues();
  const leagueInfo = getLeagueInfo(selectedLeague);
  const milbLevels = getMiLBLevels();

  // Alphabetical. Built once: react-select loses its place in an open list whose
  // options are new objects.
  const venueOptions = React.useMemo(() => {
    const venues = selectedLeague === 'MiLB' ? getMiLBVenuesByLevel(selectedMiLBLevel) : getVenuesByLeague(selectedLeague);
    return [...venues].sort((a, b) => a.name.localeCompare(b.name)).map((venue) => ({
      value: venue.id,
      label: `${venue.name} - ${venue.team}`,
      venue,
    }));
  }, [selectedLeague, selectedMiLBLevel]);

  const leagueOptions = React.useMemo(
    () =>
      leagues.map((league) => {
        const info = getLeagueInfo(league);
        const venues = getVenuesByLeague(league);
        return {
          value: league,
          label: `${info?.name || league} (${venues.length})`,
        };
      }),
    [leagues],
  );

  const milbLevelOptions = React.useMemo(
    () =>
      milbLevels.map((level) => {
        const venues = getMiLBVenuesByLevel(level);
        let displayName = level;
        switch (level) {
          case 'AAA':
            displayName = 'Triple-A (AAA)';
            break;
          case 'AA':
            displayName = 'Double-A (AA)';
            break;
          case 'A+':
            displayName = 'High-A (A+)';
            break;
          case 'A':
            displayName = 'Single-A (A)';
            break;
        }
        return {
          value: level,
          label: `${displayName} - ${venues.length} venues`,
        };
      }),
    [milbLevels],
  );

  // Also true before a venue's first load, which starts a moment after it's picked.
  const stillLoading = gamesLoading.loading || gamesLoading.isInitialLoad;

  // Counts the loads, and the changes of venue. A load that is no longer the
  // latest must not land on the venue chosen since.
  const latestLoad = useRef(0);

  // Load games for MLB, MiLB, and NFL venues
  const loadGames = useCallback(async () => {
    const load = ++latestLoad.current;
    const isStale = () => load !== latestLoad.current;

    if (!selectedVenue || (selectedVenue.league !== 'MLB' && selectedVenue.league !== 'MiLB' && selectedVenue.league !== 'NFL')) {
      setGames([]);
      return;
    }

    try {
      setError(null);
      gamesLoading.setLoading(true);

      const now = new Date();

      if (selectedVenue.league === 'MLB') {
        const range = upcomingScheduleRange(now);
        const schedule = await mlbApi.getSchedule(range.startDate, range.endDate);
        if (isStale()) return;

        const homeGames = mlbApi.getHomeGamesForStadium(selectedVenue.id, schedule);

        setGames(homeGames);
        gamesLoading.setData(homeGames);

        if (onGamesLoaded) {
          onGamesLoaded(homeGames);
        }
      } else if (selectedVenue.league === 'MiLB') {
        const venueId = getVenueIdFromStringId(selectedVenue.id);

        if (!venueId) {
          console.error('[GameSelector] MiLB venue ID not found for:', selectedVenue.id);
          setError('Venue configuration error - venue not recognized');
          setGames([]);
          gamesLoading.setData([]);
          return;
        }

        const teamId = getTeamIdFromStringId(selectedVenue.id);

        if (!teamId) {
          console.error('[GameSelector] No team ID found for venue:', venueId, 'in mapping');
          setError('Unable to find team information for this venue');
          setGames([]);
          gamesLoading.setData([]);
          return;
        }

        let sportId = 11;
        if (selectedVenue.level) {
          switch (selectedVenue.level) {
            case 'AAA':
              sportId = MILB_LEVELS.AAA.id;
              break;
            case 'AA':
              sportId = MILB_LEVELS.AA.id;
              break;
            case 'A+':
              sportId = MILB_LEVELS.HIGH_A.id;
              break;
            case 'A':
              sportId = MILB_LEVELS.LOW_A.id;
              break;
            case 'R':
              sportId = MILB_LEVELS.ROOKIE.id;
              break;
            case 'ACL':
              sportId = MILB_LEVELS.COMPLEX_AZL.id;
              break;
            case 'FCL':
              sportId = MILB_LEVELS.COMPLEX_FCL.id;
              break;
          }
        }

        const range = upcomingScheduleRange(now, 30);
        const schedule = await milbApi.getTeamScheduleByLevel(teamId, range.startDate, range.endDate, sportId);
        if (isStale()) return;

        const homeGames = milbApi.getHomeGamesForVenue(venueId, schedule);

        setGames(homeGames);
        gamesLoading.setData(homeGames);

        if (onGamesLoaded) {
          onGamesLoaded(homeGames);
        }
      } else if (selectedVenue.league === 'NFL') {
        const nflGames = await nflApi.getUpcomingVenueGames(selectedVenue.id);
        if (isStale()) return;

        setGames(nflGames);
        gamesLoading.setData(nflGames);

        if (onGamesLoaded) {
          onGamesLoaded(nflGames);
        }
      }
    } catch (err) {
      if (isStale()) return;
      console.error('[GameSelector] Error loading games:', err);

      if (selectedVenue?.league === 'NFL') {
        setError('NFL schedule data is currently unavailable. Please try again later.');
      } else {
        setError('Unable to load games. Please try again.');
      }

      setGames([]);
      gamesLoading.setError(err as Error);
    } finally {
      if (!isStale()) gamesLoading.setLoading(false);
    }
  }, [selectedVenue, gamesLoading, onGamesLoaded]);

  // Load games when venue changes (MLB, MiLB, and NFL)
  useEffect(() => {
    latestLoad.current += 1;
    if (selectedVenue && viewMode === 'games' && (selectedVenue.league === 'MLB' || selectedVenue.league === 'MiLB' || selectedVenue.league === 'NFL')) {
      gamesLoading.reset();
      setGames([]);
      setError(null);

      const timeoutId = setTimeout(() => {
        loadGames();
      }, 200);

      return () => clearTimeout(timeoutId);
    }
  }, [selectedVenue, viewMode]);

  const handleLeagueChange = (league: string) => {
    haptic.light();
    setSelectedLeague(league);
    preferencesStorage.update('selectedLeague', league);

    if (selectedVenue && selectedVenue.league !== league) {
      onVenueChange(null);
    }
  };

  const handleMiLBLevelChange = (level: string) => {
    haptic.light();
    setSelectedMiLBLevel(level);
    preferencesStorage.update('selectedMiLBLevel', level);

    if (selectedVenue && isMiLBVenue(selectedVenue) && selectedVenue.level !== level) {
      onVenueChange(null);
    }
  };

  const handleCustomApply = () => {
    if (customDate && customTime && selectedVenue) {
      onGameSelect(
        null,
        stadiumLocalToUTC(customDate, customTime, selectedVenue.timezone || 'UTC'),
      );
      preferencesStorage.update('lastUsedDate', customDate);
      preferencesStorage.update('lastUsedTime', customTime);
    }
  };

  const gameOptions = React.useMemo(() => {
    return groupOptionsByMonth(
      games,
      (game) => utcToStadiumLocal(new Date(game.gameDate), selectedVenue?.timezone ?? 'America/New_York'),
      (game) => gameOption(game, selectedVenue?.timezone),
    );
  }, [games, selectedVenue?.timezone]);
  const listed = gameOptions.flatMap((month) => month.options);
  const canChoose = listed.some((option) => !option.isDisabled);

  const chosen = selectedGame && gameOption(selectedGame, selectedVenue?.timezone);
  const chosenOption = chosen && (listed
    .find((option) => option.value === chosen.value && option.label === chosen.label) ?? chosen);

  const formatOptionLabel = (option: any) => {
    return <span style={{ fontWeight: 600 }}>{option.label}</span>;
  };

  const formatLeagueOptionLabel = (option: { value: string; label: string }) => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
      <LeagueOptionIcon league={option.value} />
      <span>{option.label}</span>
    </span>
  );

  const switchViewMode = (mode: 'games' | 'custom', moveFocus = false) => {
    haptic.light();
    setViewMode(mode);
    preferencesStorage.update('viewMode', mode);
    if (moveFocus) {
      requestAnimationFrame(() => {
        (mode === 'games' ? gamesTabRef : customTabRef).current?.focus();
      });
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      switchViewMode(viewMode === 'games' ? 'custom' : 'games', true);
    } else if (event.key === 'Home') {
      event.preventDefault();
      switchViewMode('games', true);
    } else if (event.key === 'End') {
      event.preventDefault();
      switchViewMode('custom', true);
    }
  };

  return (
    <div className="game-selector">
      {(selectedVenue?.league === 'MLB' || selectedVenue?.league === 'MiLB' || selectedVenue?.league === 'NFL') && (
        <div className={isMobileContext ? 'selector-header selector-header-mobile' : 'selector-header'}>
          <div
            className={`view-mode-toggle ${isMobileContext ? 'mobile-toggle' : ''}`.trim()}
            role="tablist"
            aria-label={t('gameSelector.title')}
          >
            <button
              ref={gamesTabRef}
              type="button"
              className={`toggle-btn ${viewMode === 'games' ? 'active' : ''}`}
              onClick={() => switchViewMode('games')}
              onKeyDown={handleTabKeyDown}
              role="tab"
              aria-selected={viewMode === 'games'}
              aria-controls="games-panel"
              id="games-tab"
              tabIndex={viewMode === 'games' ? 0 : -1}
            >
              <CalendarIcon size={16} />
              <span>{t('gameSelector.realGames')}</span>
            </button>
            <button
              ref={customTabRef}
              type="button"
              className={`toggle-btn ${viewMode === 'custom' ? 'active' : ''}`}
              onClick={() => switchViewMode('custom')}
              onKeyDown={handleTabKeyDown}
              role="tab"
              aria-selected={viewMode === 'custom'}
              aria-controls="custom-panel"
              id="custom-tab"
              tabIndex={viewMode === 'custom' ? 0 : -1}
            >
              <ClockIcon size={16} />
              <span>{t('gameSelector.customTime')}</span>
            </button>
          </div>
        </div>
      )}

      {/* League Selection Dropdown */}
      <div className="control-group">
        <label htmlFor="league-select">League:</label>
        <Select
          inputId="league-select"
          options={leagueOptions}
          value={leagueOptions.find((opt) => opt.value === selectedLeague)}
          onChange={(option) => {
            if (option) {
              handleLeagueChange(option.value);
            }
          }}
          placeholder="Select a league"
          className="league-select"
          aria-label="Select league"
          formatOptionLabel={formatLeagueOptionLabel}
          isSearchable={false}
          styles={customSelectStyles}
          menuPosition="fixed"
          menuPlacement="auto"
          menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
        />
      </div>

      {/* MiLB Level Selection Dropdown - Only shown when MiLB is selected */}
      {selectedLeague === 'MiLB' && (
        <div className="control-group">
          <label htmlFor="milb-level-select">Minor League Level:</label>
          <Select
            inputId="milb-level-select"
            options={milbLevelOptions}
            value={milbLevelOptions.find((opt) => opt.value === selectedMiLBLevel)}
            onChange={(option) => {
              if (option) {
                handleMiLBLevelChange(option.value);
              }
            }}
            placeholder="Select MiLB level"
            className="milb-level-select"
            aria-label="Select MiLB level"
            isSearchable={false}
            styles={customSelectStyles}
            menuPosition="fixed"
            menuPlacement="auto"
            menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
          />
        </div>
      )}

      {/* Venue Selection Dropdown */}
      <div className="control-group">
        <label htmlFor="venue-select">
          {selectedLeague === 'MLB' ? t('gameSelector.stadium') : 'Venue'}:
        </label>
        <Select
          ref={venueSelect}
          onMenuOpen={() => scrollToChosen(venueSelect)}
          inputId="venue-select"
          options={venueOptions}
          value={venueOptions.find((opt) => opt.venue.id === selectedVenue?.id) || null}
          onChange={(option) => onVenueChange(option?.venue || null)}
          placeholder={selectedLeague ? `Choose ${leagueInfo?.name || selectedLeague} venue` : 'Select a league first'}
          className="venue-select"
          aria-label={t('gameSelector.selectStadium')}
          formatOptionLabel={formatOptionLabel}
          blurInputOnSelect={true}
          isDisabled={!selectedLeague}
          styles={customSelectStyles}
          menuPosition="fixed"
          menuPlacement="auto"
          menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
        />
      </div>

      {(selectedVenue?.league === 'MLB' || selectedVenue?.league === 'MiLB' || selectedVenue?.league === 'NFL') ? (
        viewMode === 'games' ? (
          <div className="games-section" role="tabpanel" id="games-panel" aria-labelledby="games-tab">
            {selectedVenue ? (
              <>
                <div className="control-group">
                  <label htmlFor="game-select">{t('gameSelector.upcomingGames')}:</label>
                  {stillLoading ? (
                    <GameSelectorSkeleton />
                  ) : error ? (
                    selectedVenue.league === 'NFL' ? (
                      <NFLCustomGameSelector
                        selectedVenue={selectedVenue}
                        onGameSelect={onGameSelect}
                        scheduleFailed
                        initialDate={customDate}
                        initialTime={customTime}
                      />
                    ) : (
                      <div className="error-message" role="alert">
                        <span>{error}</span>
                        <button onClick={loadGames} className="retry-button" aria-label="Retry loading games">
                          Retry
                        </button>
                      </div>
                    )
                  ) : (
                    <>
                      {games.length > 0 && (
                        <div className="games-loaded-badge">
                          <CheckIcon size={14} />
                          <span>{games.length} games loaded successfully</span>
                        </div>
                      )}
                      <Select
                        ref={gameSelect}
                        onMenuOpen={() => scrollToChosen(gameSelect)}
                        inputId="game-select"
                        value={chosenOption}
                        isOptionSelected={(option) => option === chosenOption}
                        options={gameOptions}
                        onChange={(option) => {
                          if (option === chosenOption) return;
                          if (option?.game) {
                            const gameDate = new Date(option.game.gameDate);
                            onGameSelect(option.game, gameDate);
                          } else {
                            onGameSelect(null, null);
                          }
                        }}
                        placeholder={
                          canChoose ? t('gameSelector.chooseGame')
                            : games.length > 0 ? t('gameSelector.noStartTimes')
                            : t('gameSelector.noGamesFound')
                        }
                        className={`game-select ${gamesLoading.isRefreshing ? 'refreshing' : ''}`}
                        isDisabled={games.length === 0 || gamesLoading.isRefreshing}
                        aria-label={t('gameSelector.selectGame')}
                        styles={customSelectStyles}
                        menuPosition="fixed"
                        menuPlacement="auto"
                        menuPortalTarget={typeof document !== 'undefined' ? document.body : null}
                      />
                    </>
                  )}
                </div>
                {!canChoose && !stillLoading && !error && (
                  selectedVenue.league === 'NFL' ? (
                    <NFLCustomGameSelector
                      selectedVenue={selectedVenue}
                      onGameSelect={onGameSelect}
                      initialDate={customDate}
                      initialTime={customTime}
                    />
                  ) : (
                    <div className="no-games">
                      {games.length === 0 && <p>{t('gameSelector.noGamesForStadium')}</p>}
                      <p>{t('gameSelector.tryCustomTime')}</p>
                      <button
                        type="button"
                        className="apply-custom-btn"
                        onClick={() => {
                          haptic.light();
                          setViewMode('custom');
                          preferencesStorage.update('viewMode', 'custom');
                        }}
                      >
                        <ClockIcon size={15} />
                        <span>{t('gameSelector.customTime')}</span>
                      </button>
                    </div>
                  )
                )}
                {games.length > 0 && (
                  <div className="games-info">
                    <p className="games-count">
                      <CalendarIcon size={15} />
                      <span>{t('gameSelector.foundGames', { count: games.length })}</span>
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="no-stadium">
                <p>{t('gameSelector.selectStadiumPrompt')}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="custom-section" role="tabpanel" id="custom-panel" aria-labelledby="custom-tab">
            <div className="custom-controls">
              <div className="control-group">
                <label htmlFor="custom-date">{t('gameSelector.date')}:</label>
                <input
                  id="custom-date"
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="date-input"
                  aria-label={t('gameSelector.selectDate')}
                />
              </div>
              <div className="control-group">
                <label htmlFor="custom-time">{t('gameSelector.timeLocal')}:</label>
                <input
                  id="custom-time"
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="time-input"
                  aria-label={t('gameSelector.selectTime')}
                />
              </div>
              <button
                onClick={() => {
                  haptic.medium();
                  handleCustomApply();
                }}
                className="apply-custom-btn"
                disabled={!customDate || !customTime || !selectedVenue}
                aria-label={t('gameSelector.applyCustomDateTime')}
              >
                {t('gameSelector.apply')}
              </button>
            </div>
          </div>
        )
      ) : (
        selectedVenue && (
          <div className="custom-section">
            <p className="non-mlb-notice">
              {selectedLeague} games not available. Use custom date/time for shade calculations.
            </p>
            <div className="custom-controls">
              <div className="control-group">
                <label htmlFor="custom-date">{t('gameSelector.date')}:</label>
                <input
                  id="custom-date"
                  type="date"
                  value={customDate}
                  onChange={(e) => setCustomDate(e.target.value)}
                  className="date-input"
                  aria-label={t('gameSelector.selectDate')}
                />
              </div>
              <div className="control-group">
                <label htmlFor="custom-time">{t('gameSelector.timeLocal')}:</label>
                <input
                  id="custom-time"
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="time-input"
                  aria-label={t('gameSelector.selectTime')}
                />
              </div>
              <button
                onClick={() => {
                  haptic.medium();
                  handleCustomApply();
                }}
                className="apply-custom-btn"
                disabled={!customDate || !customTime || !selectedVenue}
                aria-label={t('gameSelector.applyCustomDateTime')}
              >
                {t('gameSelector.apply')}
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
