'use client';

import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { UnifiedVenue } from '../data/unifiedVenues';
import { nflApi, type NFLGame } from '../services/nflApi';
import { milbApi, MILB_LEVELS, type MiLBGame } from '../services/milbApi';
import { getTeamIdFromStringId, getVenueIdFromStringId } from '../data/milbTeamMapping';
import { isFieldAxisMeasured } from '../data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../data/milbOrientationMeasurements';
import {
  EARLY_SEASON_DATE,
  KICKOFF,
  LATE_KICKOFF,
  NFL_BROADCAST_TIMEZONE,
  NIGHT_KICKOFF,
  hostsEarlyEasternSlot,
  nflGameShade,
  type NflGameShade,
} from '../utils/nflSunSide';
import { gameShade, type GameShade } from '../utils/shadeSide';
import { calendarDateAndTimeToUTC, formatStadiumLocal, stadiumLocalToUTC } from '../utils/stadiumTime';
import {
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  RoofFixedIcon,
  ShadeHalfIcon,
  SunIcon,
} from './Icons';
import SunCompassField from './SunCompassField';
import styles from './VenueGameLookup.module.css';

interface VenueGameLookupProps {
  venue: UnifiedVenue;
  fieldAxisMeasured?: boolean;
}

interface GameChoice {
  id: string;
  label: string;
  isoDate: string;
  tbd?: boolean;
}

const CUSTOM_KEY = 'custom';
// Deterministic seasonal defaults used during SSR and initial client hydration
// so static HTML never bakes the build date into the DOM (preventing React #418/#425).
const SSR_DEFAULT_NFL_DATE = EARLY_SEASON_DATE;
const SSR_DEFAULT_MILB_DATE = '2026-07-15';

function ssrDefaultDateForLeague(league: UnifiedVenue['league']): string {
  return league === 'NFL' ? SSR_DEFAULT_NFL_DATE : SSR_DEFAULT_MILB_DATE;
}

function todayInZone(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

function defaultDateForLeague(league: UnifiedVenue['league'], timeZone: string): string {
  const today = todayInZone(timeZone);
  const month = Number(today.slice(5, 7));
  if (league === 'MiLB' && (month < 4 || month > 9)) {
    const year = month > 9 ? Number(today.slice(0, 4)) + 1 : Number(today.slice(0, 4));
    return `${year}-07-15`;
  }
  return today;
}

function sportIdForMiLBLevel(level?: string): number {
  switch (level) {
    case 'AAA': return MILB_LEVELS.AAA.id;
    case 'AA': return MILB_LEVELS.AA.id;
    case 'A+': return MILB_LEVELS.HIGH_A.id;
    case 'A': return MILB_LEVELS.LOW_A.id;
    case 'R': return MILB_LEVELS.ROOKIE.id;
    case 'ACL': return MILB_LEVELS.COMPLEX_AZL.id;
    case 'FCL': return MILB_LEVELS.COMPLEX_FCL.id;
    default: return MILB_LEVELS.AAA.id;
  }
}

function formatGameLabel(isoDate: string, opponent: string, timeZone: string, tbd?: boolean): string {
  const when = new Date(isoDate);
  const day = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(when);
  const time = tbd
    ? 'Time TBD'
    : new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: 'numeric',
        minute: '2-digit',
      }).format(when);
  return `${day} · ${time} · vs ${opponent}`;
}

function nflLocalPresets(timeZone: string): Array<{ label: string; value: string }> {
  const slots = hostsEarlyEasternSlot(timeZone, EARLY_SEASON_DATE)
    ? [KICKOFF, LATE_KICKOFF, NIGHT_KICKOFF]
    : [{ hour: 16, minute: 5 }, LATE_KICKOFF, NIGHT_KICKOFF];
  return slots.map(({ hour, minute }) => {
    const utc = calendarDateAndTimeToUTC(EARLY_SEASON_DATE, hour, minute, NFL_BROADCAST_TIMEZONE);
    return {
      label: formatStadiumLocal(utc, timeZone, 'h:mm a'),
      value: formatStadiumLocal(utc, timeZone, 'HH:mm'),
    };
  });
}

export const VenueGameLookup: React.FC<VenueGameLookupProps> = ({
  venue,
  fieldAxisMeasured = true,
}) => {
  const uid = useId();
  const isNfl = venue.league === 'NFL';
  const presets = useMemo(
    () =>
      isNfl
        ? nflLocalPresets(venue.timezone)
        : [
            { label: '1:05 PM', value: '13:05' },
            { label: '4:05 PM', value: '16:05' },
            { label: '7:05 PM', value: '19:05' },
          ],
    [isNfl, venue.timezone],
  );
  const defaultTime = presets[0].value;

  const [games, setGames] = useState<GameChoice[] | null>(null);
  const [selectedKey, setSelectedKey] = useState<string>(CUSTOM_KEY);
  const [customDate, setCustomDate] = useState<string>(() => ssrDefaultDateForLeague(venue.league));
  const [customTime, setCustomTime] = useState<string>(defaultTime);
  const [hasInteracted, setHasInteracted] = useState(false);
  const hasInteractedRef = useRef(false);

  const markInteracted = () => {
    hasInteractedRef.current = true;
    setHasInteracted(true);
  };

  // Switch from the deterministic SSR seasonal date to the visitor's live date
  // in the venue's timezone after hydration completes.
  useEffect(() => {
    if (!hasInteractedRef.current) {
      setCustomDate(defaultDateForLeague(venue.league, venue.timezone));
    }
  }, [venue.id, venue.league, venue.timezone]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        if (venue.league === 'NFL') {
          const list: NFLGame[] = await nflApi.getUpcomingVenueGames(venue.id);
          if (cancelled) return;
          const mapped: GameChoice[] = list.map((g) => ({
            id: g.gameId,
            isoDate: g.gameDate,
            label: formatGameLabel(g.gameDate, g.awayTeam.name, venue.timezone),
          }));
          setGames(mapped);
          if (mapped.length > 0 && !hasInteractedRef.current) {
            setSelectedKey(mapped[0].id);
          }
        } else if (venue.league === 'MiLB') {
          const venueId = getVenueIdFromStringId(venue.id);
          const teamId = getTeamIdFromStringId(venue.id);
          if (!venueId || !teamId) {
            if (!cancelled) setGames([]);
            return;
          }
          const start = new Date();
          const end = new Date(start.getTime() + 30 * 86400_000);
          const fmt = (d: Date) => d.toISOString().slice(0, 10);
          const schedule = await milbApi.getTeamScheduleByLevel(
            teamId,
            fmt(start),
            fmt(end),
            sportIdForMiLBLevel(venue.level),
          );
          if (cancelled) return;
          const homeGames: MiLBGame[] = milbApi.getHomeGamesForVenue(venueId, schedule);
          const mapped: GameChoice[] = homeGames.map((g) => ({
            id: String(g.gamePk),
            isoDate: g.gameDate,
            tbd: g.status.startTimeTBD,
            label: formatGameLabel(g.gameDate, g.teams.away.team.name, venue.timezone, g.status.startTimeTBD),
          }));
          setGames(mapped);
          const firstTimed = mapped.find((g) => !g.tbd);
          if (firstTimed && !hasInteractedRef.current) {
            setSelectedKey(firstTimed.id);
          }
        }
      } catch {
        if (!cancelled) setGames([]);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [venue.id, venue.league, venue.level, venue.timezone]);

  const activeGame = games?.find((g) => g.id === selectedKey);

  // Honest measurement status from aerial/OSM/satellite survey datasets.
  const orientationMeasured = useMemo(() => {
    if (venue.league === 'NFL') {
      return fieldAxisMeasured && isFieldAxisMeasured(venue.id);
    }
    if (venue.league === 'MiLB') {
      const dir = MILB_FIELD_DIRECTIONS[venue.id];
      return dir ? dir.method !== 'unverified' : true;
    }
    return true;
  }, [venue.id, venue.league, fieldAxisMeasured]);

  const roofStyle = venue.roofTranslucency && venue.roofTranslucency !== 'opaque' ? 'translucent' : 'opaque';

  const gameStart = useMemo(() => {
    if (selectedKey !== CUSTOM_KEY && activeGame && !activeGame.tbd) {
      return new Date(activeGame.isoDate);
    }
    if (!customDate || !customTime) return null;
    try {
      return stadiumLocalToUTC(customDate, customTime, venue.timezone);
    } catch {
      return null;
    }
  }, [selectedKey, activeGame, customDate, customTime, venue.timezone]);

  const nflResult: NflGameShade | undefined = useMemo(() => {
    if (!isNfl || venue.roof === 'fixed' || !orientationMeasured || !gameStart) return undefined;
    return nflGameShade(venue, gameStart);
  }, [isNfl, venue, orientationMeasured, gameStart]);

  const milbResult: GameShade | undefined = useMemo(() => {
    if (venue.league !== 'MiLB' || venue.roof === 'fixed' || !orientationMeasured || !gameStart) return undefined;
    return gameShade(venue, gameStart);
  }, [venue, orientationMeasured, gameStart]);

  const finderHref = useMemo(() => {
    const params = new URLSearchParams({ venue: venue.id });
    if (gameStart) params.set('datetime', gameStart.toISOString());
    return `/seats-shade-finder?${params.toString()}`;
  }, [venue.id, gameStart]);

  const showDynamicAnswer = hasInteracted || Boolean(activeGame && !activeGame.tbd);

  return (
    <section className={styles.lookupBox} aria-labelledby={`${uid}-heading`}>
      <div className={styles.headerRow}>
        <div className={styles.headerTitleGroup}>
          <h2 id={`${uid}-heading`} className={styles.heading}>
            <SunIcon size={18} className={styles.headingIcon} />
            <span>Check shade for a specific {venue.team} game</span>
          </h2>
          <p className={styles.subtext}>
            Pick an upcoming home game or enter any date and local {isNfl ? 'kickoff' : 'first-pitch'} time.
          </p>
        </div>
        <Link href={finderHref} className={styles.finderCta}>
          <span>Open full finder with weather</span>
          <ArrowRightIcon size={15} className={styles.ctaIcon} />
        </Link>
      </div>

      <div className={styles.controlsRow}>
        {games && games.length > 0 && (
          <label className={styles.field}>
            <span className={styles.label}>
              <CalendarIcon size={14} className={styles.labelIcon} />
              Upcoming home game
            </span>
            <select
              className={`${styles.control} ${styles.selectControl}`}
              value={selectedKey}
              onChange={(e) => {
                setSelectedKey(e.target.value);
                markInteracted();
              }}
            >
              {games.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
              <option value={CUSTOM_KEY}>Another date and time</option>
            </select>
          </label>
        )}

        {(selectedKey === CUSTOM_KEY || !games || games.length === 0 || activeGame?.tbd) && (
          <>
            <label className={styles.field}>
              <span className={styles.label}>
                <CalendarIcon size={14} className={styles.labelIcon} />
                Game date
              </span>
              <input
                type="date"
                className={styles.control}
                value={customDate}
                onChange={(e) => {
                  setCustomDate(e.target.value);
                  setSelectedKey(CUSTOM_KEY);
                  markInteracted();
                }}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.label}>
                <ClockIcon size={14} className={styles.labelIcon} />
                {isNfl ? 'Kickoff (local time)' : 'First pitch (local time)'}
              </span>
              <input
                type="time"
                className={styles.control}
                value={customTime}
                onChange={(e) => {
                  setCustomTime(e.target.value);
                  setSelectedKey(CUSTOM_KEY);
                  markInteracted();
                }}
              />
            </label>
          </>
        )}
      </div>

      {(selectedKey === CUSTOM_KEY || !games || games.length === 0 || activeGame?.tbd) && (
        <div className={styles.presets}>
          <span className={styles.presetsLabel}>Quick times:</span>
          <div className={styles.segmentedGroup} role="group" aria-label="Common start times">
            {presets.map((p) => (
              <button
                key={p.value}
                type="button"
                aria-pressed={customTime === p.value}
                className={`${styles.presetBtn} ${customTime === p.value ? styles.presetActive : ''}`}
                onClick={() => {
                  setCustomTime(p.value);
                  setSelectedKey(CUSTOM_KEY);
                  markInteracted();
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {showDynamicAnswer && (
        <div className={styles.liveResult} role="status" aria-live="polite">
          <span className={styles.liveResultBadge} aria-hidden="true">
            {venue.roof === 'fixed' ? <RoofFixedIcon size={18} /> : <ShadeHalfIcon size={18} />}
          </span>
          <div className={styles.liveResultBody}>
            {venue.roof === 'fixed' ? (
              <p>
                <strong>{venue.name}</strong> has a fixed roof, so every seat is out of the sun for this game.
              </p>
            ) : !orientationMeasured ? (
              isNfl ? (
                <p>
                  With the roof closed, every seat at <strong>{venue.name}</strong> is shaded. Field orientation
                  hasn&apos;t been measured yet for roof-open games.
                </p>
              ) : (
                <p>
                  Aerial orientation for <strong>{venue.name}</strong> is pending survey, so directional side shade
                  calls are withheld until verified. Seats under a roof or overhang offer the most reliable shade.
                </p>
              )
            ) : nflResult ? (
              <p>
                {nflResult.side ? (
                  <>
                    {venue.roof === 'retractable' && <>With the roof closed, every seat is shaded. With it open: </>}
                    For the {nflResult.time} game on {nflResult.date} at <strong>{venue.name}</strong>,{' '}
                    {nflResult.side.clear ? (
                      <>
                        the <strong>{nflResult.side.shadedSideline} sideline</strong> has the sun at its back and shades
                        first{nflResult.side.shadedEndZone ? ` (along with the ${nflResult.side.shadedEndZone} end zone)` : ''};
                        the {nflResult.side.sunnySideline} sideline and {nflResult.side.sunFacingEndZone} end zone face the sun.
                      </>
                    ) : (
                      <>
                        the sun runs along the length of the field
                        {nflResult.side.shadedEndZone ? `, so the ${nflResult.side.shadedEndZone} end zone shades first` : ''};
                        seats under an overhang are the surest shade.
                      </>
                    )}{' '}
                    {nflResult.sunset && <>The sun sets at {nflResult.sunset}. </>}
                    <Link href="/how-it-works">How we work this out</Link>.
                  </>
                ) : (
                  <>
                    For the {nflResult.time} game on {nflResult.date} at <strong>{venue.name}</strong>, the sun is down
                    for the whole game, so every seat is out of the sun.
                  </>
                )}
              </p>
            ) : milbResult ? (
              <p>
                {milbResult.sides ? (
                  <>
                    For the {milbResult.time} game on {milbResult.date} at <strong>{venue.name}</strong>,{' '}
                    {milbResult.sides.length > 0 ? (
                      <>
                        the <strong>{milbResult.sides.join(' and ')}</strong>{' '}
                        {milbResult.sides.length > 1 ? 'tend' : 'tends'} to shade first.
                      </>
                    ) : (
                      <>
                        the sun sits behind the outfield for most of the game, so seats under a roof or overhang offer
                        the surest shade.
                      </>
                    )}{' '}
                    {milbResult.sunset && <>The sun sets at {milbResult.sunset}. </>}
                    <Link href="/how-it-works">How we work this out</Link>.
                  </>
                ) : (
                  <>
                    For the {milbResult.time} game on {milbResult.date} at <strong>{venue.name}</strong>, the sun is
                    down for the whole game, so every seat is out of the sun.
                  </>
                )}
              </p>
            ) : null}
          </div>
        </div>
      )}

      {/* Architectural Sun-Compass Field Diagram (NFL & MiLB) */}
      {gameStart && (
        <div className={styles.diagramWrap}>
          <SunCompassField
            venue={venue}
            gameStart={gameStart}
            orientationMeasured={orientationMeasured}
            nflShade={nflResult}
            milbShade={milbResult}
            roofStyle={roofStyle}
          />
        </div>
      )}
    </section>
  );
};

export default VenueGameLookup;
