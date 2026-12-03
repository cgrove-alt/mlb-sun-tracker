'use client';

/**
 * The fan-facing MLB shade finder: pick a stadium and game, scrub half-hour
 * inning stops, inspect every section on the deck-separated Architectural Bowl
 * Map or Spatial Section Grid, view a live Lidar 2D row cross-section for any
 * selected section, compare two sections side by side, and share a link.
 */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react';
import styles from './ShadeFinder.module.css';
import type { DetailedSection } from '../../types/stadium-complete';
import { mlbApi, type MLBGame } from '../../services/mlbApi';
import { getStadiumSections } from '../../data/stadium-data-aggregator';
import { parkGameShade } from '../../utils/parkShade';
import {
  computeSectionCrossSection,
  inningAt,
  type SectionGameShade,
} from '../../utils/gameShade';
import type { ShadeStatus } from '../../utils/shadeEngine';
import { stadiumLocalToUTC } from '../../utils/stadiumTime';
import { compassPoint } from '../../utils/compass';
import {
  AlertTriangleIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  GridIcon,
  InfoIcon,
  LayersIcon,
  MoonIcon,
  RoofFixedIcon,
  SearchIcon,
  ShadeHalfIcon,
  ShareIcon,
  StadiumIcon,
  SunIcon,
  XIcon,
} from '../Icons';
import ArchitecturalBowlMap from './ArchitecturalBowlMap';
import SectionCrossSection from './SectionCrossSection';
import SpatialSectionGrid from './SpatialSectionGrid';
import {
  bestSections,
  bowlPolarToXY,
  buildShareUrl,
  defaultSummerGameDate,
  findSection,
  formatClock,
  formatGameOption,
  matchesSectionFilter,
  meanShade,
  parseShareParams,
  rankSections,
  relativeBearingFromCF,
  type SectionFilter,
  type ShareParams,
} from './finderModel';

export interface FinderPark {
  id: string;
  name: string;
  team: string;
  timezone: string;
  latitude: number;
  longitude: number;
  orientation: number;
  roof: 'open' | 'retractable' | 'fixed';
  /** ± error of the park's orientation, degrees. */
  precisionDeg: number;
}

interface ShadeFinderProps {
  parks: FinderPark[];
  /** On a stadium's own page: no stadium picker, and the URL becomes the share link. */
  lockedStadiumId?: string;
}

type ViewMode = 'map' | 'grid';

const CUSTOM = 'custom';
const STATUS_LABEL: Record<ShadeStatus, string> = { shaded: 'Shaded', partial: 'Partial shade', sun: 'Sun' };
const STATUS_SHORT: Record<ShadeStatus, string> = { shaded: 'Shade', partial: 'Part', sun: 'Sun' };
const CONFIDENCE_LABEL = { high: 'High confidence', medium: 'Medium confidence', low: 'Low confidence' } as const;
const CONFIDENCE_SHORT = { high: 'High', medium: 'Med', low: 'Low' } as const;
const TIME_PRESETS = [
  { value: '13:05', label: '1:05 PM' },
  { value: '16:05', label: '4:05 PM' },
  { value: '19:05', label: '7:05 PM' },
] as const;
const FILTER_OPTIONS: Array<{ id: SectionFilter; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'lower', label: 'Lower' },
  { id: 'club', label: 'Club' },
  { id: 'upper', label: 'Upper' },
  { id: 'first-base', label: '1B Side' },
  { id: 'third-base', label: '3B Side' },
  { id: 'outfield', label: 'Outfield' },
];
const STEP_INNING_STOPS = ['1st', '2nd–3rd', '4th', '6th', '7th–8th', '9th', 'End'] as const;

const dateIn = (timeZone: string, when: Date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(when);
const ASSUMED_FIRST_PITCH = '13:05';

function shortClock(clock: string): string {
  return clock.replace(/\s?[AP]M$/i, '');
}

export default function ShadeFinder({ parks, lockedStadiumId }: ShadeFinderProps) {
  const uid = useId();
  const [stadiumId, setStadiumId] = useState(lockedStadiumId ?? '');
  const park = parks.find((p) => p.id === stadiumId);

  const [games, setGames] = useState<MLBGame[] | null>(null);
  const [gamesFailed, setGamesFailed] = useState(false);
  const [gameKey, setGameKey] = useState('');
  const [customDate, setCustomDate] = useState('');
  const [customTime, setCustomTime] = useState(ASSUMED_FIRST_PITCH);
  const [tbdPreviewTime, setTbdPreviewTime] = useState(ASSUMED_FIRST_PITCH);
  const [sections, setSections] = useState<DetailedSection[] | null>(null);
  const [step, setStep] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [activeDeckId, setActiveDeckId] = useState<string>('all');
  const [selectedId, setSelectedId] = useState<string>();
  const [compareId, setCompareId] = useState<string>();
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('all');
  const [showAllSections, setShowAllSections] = useState(false);
  const [query, setQuery] = useState('');
  const [queryError, setQueryError] = useState('');
  const [shareNote, setShareNote] = useState('');
  const [shareFallbackUrl, setShareFallbackUrl] = useState('');
  const [shared, setShared] = useState<ShareParams>({});
  const [attempt, setAttempt] = useState(0);
  // True while showing an assumed start because MLB hasn't set any times yet.
  const [assumedStart, setAssumedStart] = useState(false);
  // True while showing an off-season summer preview because no upcoming MLB games exist.
  const [offseasonPreview, setOffseasonPreview] = useState(false);
  // Client-only flag so SSR static HTML never emits noisy loading text.
  const [hydrated, setHydrated] = useState(false);

  // Only mutate the address bar via history.replaceState after an explicit user interaction,
  // never on initial auto-load (preserves clean canonical URLs for crawlers and initial loads).
  const userInteractedRef = useRef(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // A shared link opens straight on its game (or custom date/time) and section.
  useEffect(() => {
    if (lockedStadiumId) setShared(parseShareParams(window.location.search));
  }, [lockedStadiumId]);

  // Load the park's upcoming home games and its sections.
  const parkId = park?.id;
  useEffect(() => {
    if (!parkId) return;
    let cancelled = false;
    setGames(null);
    setGamesFailed(false);
    setSections(null);
    setGameKey('');
    setStep(0);
    setActiveDeckId('all');
    setCompareId(undefined);
    setSectionFilter('all');
    setShowAllSections(false);
    setOffseasonPreview(false);
    setAssumedStart(false);
    mlbApi.getUpcomingHomeGames(parkId)
      .then((list) => { if (!cancelled) setGames(list); })
      .catch(() => { if (!cancelled) { setGames([]); setGamesFailed(true); } });
    getStadiumSections(parkId, 'MLB')
      .then((list) => { if (!cancelled) setSections(list); })
      .catch(() => { if (!cancelled) setSections([]); });
    return () => { cancelled = true; };
  }, [parkId, attempt]);

  // Pick the shared game/custom date, or the next home game with a set start time.
  useEffect(() => {
    if (!games || gameKey || !park) return;
    if (shared.date && shared.time && !shared.gamePk) {
      setGameKey(CUSTOM);
      setCustomDate(shared.date);
      setCustomTime(shared.time);
      setAssumedStart(false);
      setOffseasonPreview(false);
    } else {
      const fromLink = shared.gamePk ? games.find((g) => g.gamePk === shared.gamePk) : undefined;
      const next = fromLink ?? games.find((g) => !g.status.startTimeTBD);
      if (next) {
        setGameKey(String(next.gamePk));
        setAssumedStart(false);
        setOffseasonPreview(false);
      } else if (games.length > 0) {
        // Upcoming home games exist, but none has a start time set yet.
        setGameKey(CUSTOM);
        setCustomDate(dateIn(park.timezone, new Date(games[0].gameDate)));
        setCustomTime(ASSUMED_FIRST_PITCH);
        setAssumedStart(true);
        setOffseasonPreview(false);
      } else {
        // Off-season (no upcoming MLB games scheduled) or schedule fetch failed:
        // preview a summer afternoon game instead of winter sun.
        setGameKey(CUSTOM);
        setCustomDate(defaultSummerGameDate(new Date(), park.timezone));
        setCustomTime(ASSUMED_FIRST_PITCH);
        setAssumedStart(false);
        setOffseasonPreview(!gamesFailed);
      }
    }
    if (shared.sectionId) setSelectedId(shared.sectionId);
  }, [games, gamesFailed, gameKey, park, shared]);

  const game = games?.find((g) => String(g.gamePk) === gameKey);
  const isTbdSelected = Boolean(game && game.status.startTimeTBD && gameKey !== CUSTOM);

  const activeDate = useMemo(() => {
    if (!park) return '';
    if (gameKey === CUSTOM) return customDate;
    if (game) return dateIn(park.timezone, new Date(game.gameDate));
    return '';
  }, [park, gameKey, customDate, game]);

  const activeTime = useMemo(() => {
    if (gameKey === CUSTOM) return customTime;
    if (isTbdSelected) return tbdPreviewTime;
    return '';
  }, [gameKey, customTime, isTbdSelected, tbdPreviewTime]);

  const firstPitch = useMemo(() => {
    if (!park) return null;
    if (gameKey === CUSTOM) {
      if (!customDate || !customTime) return null;
      try {
        return stadiumLocalToUTC(customDate, customTime, park.timezone);
      } catch {
        return null;
      }
    }
    if (!game) return null;
    if (game.status.startTimeTBD) {
      try {
        return stadiumLocalToUTC(dateIn(park.timezone, new Date(game.gameDate)), tbdPreviewTime, park.timezone);
      } catch {
        return null;
      }
    }
    return new Date(game.gameDate);
  }, [park, gameKey, game, customDate, customTime, tbdPreviewTime]);

  const result = useMemo(
    () => (park && sections && sections.length && firstPitch ? parkGameShade(park, sections, firstPitch, park.precisionDeg) : null),
    [park, sections, firstPitch],
  );
  const byId = useMemo(() => new Map((result?.sections ?? []).map((s) => [s.sectionId, s])), [result]);
  const sectionById = useMemo(() => new Map((sections ?? []).map((s) => [s.id, s])), [sections]);

  // Normalized polar positions matching ArchitecturalBowlMap's coordinate frame for side filters.
  const filterPosById = useMemo(() => {
    const map = new Map<string, { cx: number; cy: number }>();
    if (!park || !sections) return map;
    for (const sec of sections) {
      const rel = relativeBearingFromCF(sec, park.orientation);
      const theta = ((rel % 360) + 360) % 360;
      const [cx, cy] = bowlPolarToXY(0.78, theta);
      map.set(sec.id, { cx, cy });
    }
    return map;
  }, [park, sections]);

  const best = useMemo(() => (result ? bestSections(result.sections, 5) : []), [result]);
  const rankedAll = useMemo(() => (result ? rankSections(result.sections) : []), [result]);
  const filteredRanked = useMemo(
    () => rankedAll.filter((s) => matchesSectionFilter(s, filterPosById.get(s.sectionId), 0.44, sectionFilter)),
    [rankedAll, filterPosById, sectionFilter],
  );

  const shadedSectionCount = useMemo(
    () => (result ? result.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair' && meanShade(s) >= 0.5).length : 0),
    [result],
  );

  const selected = (selectedId ? byId.get(selectedId) : undefined) as (SectionGameShade & { rowSummary?: string }) | undefined;
  const compared = (compareId ? byId.get(compareId) : undefined) as (SectionGameShade & { rowSummary?: string }) | undefined;
  const sunDown = result ? result.sun.every((s) => s.altitudeDeg <= 0) : false;
  const currentSun = result?.sun[step];

  const selectedDetailSection = selected ? sectionById.get(selected.sectionId) : undefined;
  const crossSection = useMemo(
    () => (park && selectedDetailSection && currentSun
      ? computeSectionCrossSection(park, selectedDetailSection, currentSun)
      : null),
    [park, selectedDetailSection, currentSun],
  );

  // A section picked on the map, in the grid, in the list, or by search scrolls its card into view.
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardRequest, setCardRequest] = useState(0);
  const choose = (id: string) => {
    userInteractedRef.current = true;
    setSelectedId(id);
    setShareNote('');
    setShareFallbackUrl('');
    setQueryError('');
    setCardRequest((n) => n + 1);
  };
  useEffect(() => {
    if (cardRequest && typeof cardRef.current?.scrollIntoView === 'function') {
      cardRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [cardRequest]);

  // On a stadium page, keep the address bar as the share link AFTER explicit user interaction.
  useEffect(() => {
    if (!lockedStadiumId || !park || !gameKey || !userInteractedRef.current) return;
    const confirmedGamePk = game && gameKey !== CUSTOM && !game.status.startTimeTBD ? game.gamePk : undefined;
    const custom = !confirmedGamePk && activeDate && activeTime ? { date: activeDate, time: activeTime } : undefined;
    const url = buildShareUrl('', park.id, confirmedGamePk, selectedId, custom);
    window.history.replaceState(window.history.state, '', url);
  }, [lockedStadiumId, park, gameKey, game, activeDate, activeTime, selectedId]);

  const onFind = (event: FormEvent) => {
    event.preventDefault();
    if (!query.trim()) {
      setQueryError('Enter a section number first.');
      return;
    }
    const found = result ? findSection(result.sections, query) : undefined;
    if (!found) {
      setQueryError(`No section "${query.trim()}" at ${park?.name}. Tap one on the map instead.`);
      return;
    }
    choose(found.sectionId);
  };

  const share = async () => {
    if (!park || !selected) return;
    const confirmedGamePk = game && gameKey !== CUSTOM && !game.status.startTimeTBD ? game.gamePk : undefined;
    const custom = !confirmedGamePk && activeDate && activeTime ? { date: activeDate, time: activeTime } : undefined;
    const url = buildShareUrl(window.location.origin, park.id, confirmedGamePk, selected.sectionId, custom);
    try {
      await navigator.clipboard.writeText(url);
      setShareNote('Link copied!');
      setShareFallbackUrl('');
    } catch {
      setShareNote('Copy this link:');
      setShareFallbackUrl(url);
    }
  };

  const stepClockLabels = useMemo(
    () => Array.from({ length: 7 }, (_, i) => (
      firstPitch && park ? formatClock(new Date(firstPitch.getTime() + i * 30 * 60000), park.timezone) : ''
    )),
    [firstPitch, park],
  );
  const clockAt = (i: number) => stepClockLabels[i] ?? '';
  const inningLabel = (i: number) => inningAt(i * 30)?.replace(/^the /, '') ?? 'end of game';
  const best0 = best[0];

  // Sections shown in the ranked list: filtered (or best/all depending on filter & toggle).
  const listSections = useMemo(() => {
    if (sectionFilter !== 'all') {
      return showAllSections ? filteredRanked : filteredRanked.slice(0, 8);
    }
    if (showAllSections) return rankedAll;
    return best.length > 0 ? best : rankedAll.slice(0, 5);
  }, [sectionFilter, showAllSections, filteredRanked, rankedAll, best]);

  const totalListCount = sectionFilter === 'all' ? rankedAll.length : filteredRanked.length;

  const verdictIcon = park?.roof === 'fixed'
    ? <RoofFixedIcon size={18} />
    : sunDown
      ? <MoonIcon size={18} />
      : best0 || shadedSectionCount > 0
        ? <ShadeHalfIcon size={18} />
        : <SunIcon size={18} />;

  const awaitingSelection = gameKey === CUSTOM && (!customDate || !customTime);
  const isLoading = Boolean(
    park &&
      !gamesFailed &&
      !awaitingSelection &&
      (!games || !sections || (sections.length > 0 && !result)),
  );

  return (
    <section
      className={`${styles.finder} ${!park ? styles.finderIdle : ''}`}
      aria-label="Shade finder"
      aria-busy={isLoading || undefined}
    >
      {/* Workspace Controls Bar */}
      <div className={styles.pickers}>
        {!lockedStadiumId && (
          <label className={styles.field}>
            <span className={styles.label}>
              <StadiumIcon size={14} className={styles.labelIcon} />
              Stadium
            </span>
            <select
              className={styles.select}
              value={stadiumId}
              onChange={(e) => {
                userInteractedRef.current = true;
                setStadiumId(e.target.value);
                setSelectedId(undefined);
                setCompareId(undefined);
                setShared({});
              }}
            >
              <option value="">Choose a stadium</option>
              {[...parks].sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
                <option key={p.id} value={p.id}>{p.name} · {p.team}</option>
              ))}
            </select>
          </label>
        )}
        {park && (
          <label className={styles.field}>
            <span className={styles.label}>
              <CalendarIcon size={14} className={styles.labelIcon} />
              Game
            </span>
            <select
              className={styles.select}
              value={gameKey}
              disabled={!games}
              onChange={(e) => {
                userInteractedRef.current = true;
                setGameKey(e.target.value);
                setAssumedStart(false);
                setOffseasonPreview(false);
                setStep(0);
                if (e.target.value === CUSTOM && !customDate) {
                  setCustomDate(defaultSummerGameDate(new Date(), park.timezone));
                }
              }}
            >
              {!games && <option value="">{hydrated ? 'Loading games…' : 'Select a game'}</option>}
              {games?.map((g) => (
                <option key={g.gamePk} value={String(g.gamePk)}>{formatGameOption(g, park.timezone)}</option>
              ))}
              {games && <option value={CUSTOM}>Another date and time</option>}
            </select>
          </label>
        )}
        {park && gameKey === CUSTOM && (
          <>
            <div className={styles.customRow}>
              <label className={styles.field}>
                <span className={styles.label}>
                  <CalendarIcon size={14} className={styles.labelIcon} />
                  Date
                </span>
                <input
                  className={styles.input}
                  type="date"
                  value={customDate}
                  onChange={(e) => {
                    userInteractedRef.current = true;
                    setCustomDate(e.target.value);
                    setAssumedStart(false);
                    setOffseasonPreview(false);
                  }}
                />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>
                  <ClockIcon size={14} className={styles.labelIcon} />
                  First pitch (local time)
                </span>
                <input
                  className={styles.input}
                  type="time"
                  value={customTime}
                  onChange={(e) => {
                    userInteractedRef.current = true;
                    setCustomTime(e.target.value);
                    setAssumedStart(false);
                    setOffseasonPreview(false);
                  }}
                />
              </label>
            </div>
            <div className={styles.presetRow}>
              <span className={styles.presetLabel}>Quick start:</span>
              <div className={styles.segmentedGroup} role="group" aria-label="Quick start time presets">
                {TIME_PRESETS.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    className={`${styles.presetBtn} ${customTime === preset.value ? styles.presetBtnActive : ''}`}
                    aria-pressed={customTime === preset.value}
                    onClick={() => {
                      userInteractedRef.current = true;
                      setCustomTime(preset.value);
                      setAssumedStart(false);
                      setOffseasonPreview(false);
                    }}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {!park && <p className={styles.hint}>Pick a stadium to see which seats are in the shade.</p>}
      {park && gamesFailed && (
        <p className={styles.notice} role="alert">
          <AlertTriangleIcon size={16} className={styles.noticeIcon} />
          <span>
            Couldn&apos;t load the schedule.{' '}
            <button type="button" className={styles.linkButton} onClick={() => setAttempt((n) => n + 1)}>Try again</button>
            {' '}or pick any date and time above.
          </span>
        </p>
      )}
      {park && offseasonPreview && gameKey === CUSTOM && (
        <p className={`${styles.notice} ${styles.noticeInfo}`} role="status">
          <InfoIcon size={16} className={styles.noticeIcon} />
          <span>No upcoming MLB games scheduled — previewing a typical summer day game, or pick any date &amp; time above.</span>
        </p>
      )}
      {park && assumedStart && gameKey === CUSTOM && (
        <p className={styles.notice}>
          <ClockIcon size={16} className={styles.noticeIcon} />
          <span>MLB hasn&apos;t set start times for the next home games yet, so this shows a 1:05 PM start. Change the date or time above.</span>
        </p>
      )}
      {park && isTbdSelected && (
        <div className={styles.notice} role="status">
          <ClockIcon size={16} className={styles.noticeIcon} />
          <span>MLB hasn&apos;t set the start time for this game yet. Preview a typical start time:</span>
          <div className={styles.segmentedGroup} role="group" aria-label="TBD game preview times">
            {TIME_PRESETS.map((preset) => (
              <button
                key={preset.value}
                type="button"
                className={`${styles.presetBtn} ${tbdPreviewTime === preset.value ? styles.presetBtnActive : ''}`}
                aria-pressed={tbdPreviewTime === preset.value}
                onClick={() => {
                  userInteractedRef.current = true;
                  setTbdPreviewTime(preset.value);
                  setStep(0);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {isLoading && (
        <div
          className={styles.loadingSkeleton}
          role="status"
          aria-live="polite"
          aria-label={`Loading ${park?.name ?? 'stadium'} shade map`}
        >
          <div className={styles.skeletonBar} aria-hidden="true" />
          <div className={styles.skeletonTimeline} aria-hidden="true" />
          <div className={styles.skeletonMap} aria-hidden="true" />
        </div>
      )}

      {park && result && sections && (
        <>
          {/* Executive Shade Verdict Strip */}
          <div className={styles.verdictStrip}>
            <span className={styles.verdictBadge} aria-hidden="true">
              {verdictIcon}
            </span>
            <div className={styles.verdictBody}>
              {park.roof === 'fixed' ? (
                <p><strong>{park.name} has a fixed roof:</strong> every seat is out of the sun.</p>
              ) : sunDown ? (
                <p><strong>Night game:</strong> the sun is down by first pitch, so every seat is out of the sun.</p>
              ) : best0 ? (
                <div className={styles.verdictHeadlineRow}>
                  <p>
                    <strong>Best bet:</strong> Section {best0.sectionId}, {best0.tierLabel}:{' '}
                    {best0.sentence.includes(': ') ? best0.sentence.slice(best0.sentence.indexOf(': ') + 2) : best0.sentence}
                  </p>
                  <span className={`${styles.pill} ${styles[best0.confidence]}`}>
                    {CONFIDENCE_LABEL[best0.confidence]}
                  </span>
                </div>
              ) : shadedSectionCount > 0 ? (
                <p>
                  <strong>Early estimate:</strong> {shadedSectionCount} sections show shade for this game, though
                  confidence is low until {park.name}&apos;s decks are fully profiled. Tap any section or browse the list below.
                </p>
              ) : (
                <p>Most of the park is in the sun for this game.</p>
              )}
            </div>
          </div>

          {park.roof === 'retractable' && (
            <p className={styles.notice}>
              <InfoIcon size={16} className={styles.noticeIcon} />
              <span>The roof can close. If it does, every seat is in the shade; the map shows it open.</span>
            </p>
          )}
          {!result.profiled && park.roof !== 'fixed' && (
            <p className={styles.notice}>
              <AlertTriangleIcon size={16} className={styles.noticeIcon} />
              <span>Early estimate: we haven&apos;t measured this ballpark&apos;s decks and roof yet, so treat these colors as a rough guide.</span>
            </p>
          )}

          {/* Apple-Weather Inning / Sun Timeline Scrubber */}
          <div className={styles.timelinePanel}>
            <div className={styles.timeHeader}>
              <label htmlFor={`${uid}-time`} className={styles.timeLabel}>
                <span className={styles.timeClock}>{clockAt(step)}</span>
                <span className={styles.timeDot} aria-hidden="true">·</span>
                <span className={styles.timeInning}>
                  {step === 6 ? 'End of game' : `About the ${inningLabel(step)}`}
                </span>
              </label>
              {currentSun && (
                <span
                  className={`${styles.solarPill} ${currentSun.altitudeDeg > 0 ? styles.solarPillDay : styles.solarPillNight}`}
                >
                  {currentSun.altitudeDeg > 0 ? (
                    <>
                      <SunIcon size={14} className={styles.solarIcon} />
                      <span>{compassPoint(currentSun.azimuthDeg)} · {Math.round(currentSun.altitudeDeg)}°</span>
                    </>
                  ) : (
                    <>
                      <MoonIcon size={14} />
                      <span>Below horizon</span>
                    </>
                  )}
                </span>
              )}
            </div>

            <input
              id={`${uid}-time`}
              className={styles.slider}
              type="range"
              min={0}
              max={6}
              step={1}
              value={step}
              aria-valuetext={`${clockAt(step)}, ${inningLabel(step)}`}
              onChange={(e) => setStep(Number(e.target.value))}
            />

            <div className={styles.inningStops} role="group" aria-label="Jump to half-hour game stop">
              {STEP_INNING_STOPS.map((stopLabel, i) => (
                <button
                  key={stopLabel}
                  type="button"
                  className={`${styles.inningStopBtn} ${step === i ? styles.inningStopActive : ''}`}
                  aria-pressed={step === i}
                  aria-label={`Jump to ${clockAt(i)}, ${i === 6 ? 'end of game' : inningLabel(i)}`}
                  onClick={() => setStep(i)}
                >
                  <span className={styles.stopInning}>{stopLabel}</span>
                  <span className={styles.stopTime}>{shortClock(clockAt(i))}</span>
                </button>
              ))}
            </div>
          </div>

          {/* View Switcher (Bowl Map | Section Grid) */}
          <div className={styles.viewBar}>
            <div className={styles.viewSwitcher} role="group" aria-label="Seat visualization view">
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'map' ? styles.viewBtnActive : ''}`}
                aria-pressed={viewMode === 'map'}
                onClick={() => setViewMode('map')}
              >
                <LayersIcon size={15} />
                <span>Bowl Map</span>
              </button>
              <button
                type="button"
                className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewBtnActive : ''}`}
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                <GridIcon size={15} />
                <span>Section Grid</span>
              </button>
            </div>
          </div>

          {/* Option A Architectural Blueprint Visualization */}
          {viewMode === 'map' ? (
            <ArchitecturalBowlMap
              park={park}
              sections={sections}
              shadeById={byId}
              sunPath={result.sun}
              step={step}
              clockLabel={clockAt(step)}
              stepClockLabels={stepClockLabels}
              selectedId={selectedId}
              compareId={compareId}
              sectionFilter={sectionFilter}
              activeDeckId={activeDeckId}
              onActiveDeckChange={setActiveDeckId}
              onSelectSection={choose}
            />
          ) : (
            <SpatialSectionGrid
              park={park}
              sections={sections}
              shadeById={byId}
              step={step}
              selectedId={selectedId}
              compareId={compareId}
              activeDeckId={activeDeckId}
              onActiveDeckChange={setActiveDeckId}
              onSelectSection={choose}
            />
          )}

          {/* Selected Section Answer Card + Live Lidar 2D Row Cross-Section */}
          {selected && (
            <div ref={cardRef} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.cardHeadingGroup}>
                  <p className={styles.cardTitle}>{selected.sentence}</p>
                  <p className={styles.cardMeta}>
                    <span>{selected.tierLabel}</span>
                    <span className={styles.metaDot} aria-hidden="true">·</span>
                    <span className={`${styles.pill} ${styles[selected.confidence]}`}>
                      {CONFIDENCE_LABEL[selected.confidence]}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.closeCardBtn}
                  aria-label="Close section details"
                  onClick={() => setSelectedId(undefined)}
                >
                  <XIcon size={16} />
                </button>
              </div>

              {crossSection && (
                <SectionCrossSection data={crossSection} clockLabel={clockAt(step)} />
              )}

              {selected.rowSummary && (
                <p className={styles.rowSummary}>{selected.rowSummary}</p>
              )}

              <ol className={styles.strip} aria-label="Shade through the game (tap a time to jump map)">
                {selected.samples.map((sample, i) => (
                  <li key={sample.minutesFromStart}>
                    <button
                      type="button"
                      className={`${styles.stripBtn} ${step === i ? styles.stripBtnActive : ''}`}
                      aria-current={step === i ? 'step' : undefined}
                      aria-label={`${clockAt(i)}: ${STATUS_LABEL[sample.status]}. Show map at this time.`}
                      onClick={() => setStep(i)}
                    >
                      <span className={`${styles.cell} ${styles[sample.status]}`} aria-hidden="true" />
                      <span className={styles.cellStatus}>{STATUS_SHORT[sample.status]}</span>
                      <span className={styles.cellLabel}>{clockAt(i)}</span>
                    </button>
                  </li>
                ))}
              </ol>

              <div className={styles.shareRow}>
                <button type="button" className={styles.button} onClick={share}>
                  <ShareIcon size={15} />
                  <span>Share this section</span>
                </button>
                <button
                  type="button"
                  className={`${styles.button} ${styles.buttonSecondary}`}
                  onClick={() => {
                    if (compareId === selected.sectionId) {
                      setCompareId(undefined);
                    } else {
                      setCompareId(selected.sectionId);
                    }
                  }}
                >
                  <LayersIcon size={15} />
                  <span>
                    {compareId === selected.sectionId
                      ? 'Pinned for comparison'
                      : compareId
                        ? `Replace Sec ${compareId} pin`
                        : 'Compare section'}
                  </span>
                </button>
                {shareNote && (
                  <span className={styles.shareNote} role="status">
                    {!shareFallbackUrl && <CheckIcon size={14} />}
                    <span>{shareNote}</span>
                  </span>
                )}
              </div>
              {shareFallbackUrl && (
                <div className={styles.shareFallback}>
                  <input
                    type="text"
                    readOnly
                    value={shareFallbackUrl}
                    aria-label="Shareable section link"
                    className={styles.shareFallbackInput}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                </div>
              )}
            </div>
          )}
          {selectedId && !selected && (
            <p className={styles.notice}>
              <InfoIcon size={16} className={styles.noticeIcon} />
              <span>Section {selectedId} isn&apos;t rated (standing room or a table area).</span>
            </p>
          )}

          {/* Side-by-side 2-section comparison */}
          {compared && selected && compared.sectionId !== selected.sectionId && (() => {
            const aAvg = meanShade(compared);
            const bAvg = meanShade(selected);
            const winner = Math.abs(aAvg - bAvg) < 0.05 ? 'tie' : aAvg > bAvg ? 'a' : 'b';
            return (
              <div className={styles.compareCard} aria-label="Section shade comparison">
                <div className={styles.compareHeader}>
                  <h3 className={styles.compareTitle}>
                    Comparing Section {compared.sectionId} vs Section {selected.sectionId}
                  </h3>
                  <button
                    type="button"
                    className={styles.linkButton}
                    onClick={() => setCompareId(undefined)}
                  >
                    Clear comparison
                  </button>
                </div>
                <div className={styles.compareGrid}>
                  {[
                    { sec: compared, isWinner: winner === 'a', pct: Math.round(aAvg * 100) },
                    { sec: selected, isWinner: winner === 'b', pct: Math.round(bAvg * 100) },
                  ].map(({ sec, isWinner, pct }) => (
                    <div key={sec.sectionId} className={`${styles.compareCol} ${isWinner ? styles.compareWinner : ''}`}>
                      <p className={styles.compareColTitle}>
                        <span>Section {sec.sectionId}</span>
                        {isWinner && <span className={styles.compareWinnerTag}>More shade</span>}
                      </p>
                      <p className={styles.cardMeta}>
                        <span>{sec.tierLabel}</span>
                        <span className={styles.metaDot} aria-hidden="true">·</span>
                        <span className={styles.tabular}>~{pct}% avg shade</span>
                        <span className={styles.metaDot} aria-hidden="true">·</span>
                        <span>{CONFIDENCE_LABEL[sec.confidence]}</span>
                      </p>
                      <ol className={styles.strip} aria-label={`Section ${sec.sectionId} shade timeline`}>
                        {sec.samples.map((sample, i) => (
                          <li key={sample.minutesFromStart}>
                            <button
                              type="button"
                              className={`${styles.stripBtn} ${step === i ? styles.stripBtnActive : ''}`}
                              onClick={() => setStep(i)}
                              aria-label={`Section ${sec.sectionId} at ${clockAt(i)}: ${STATUS_LABEL[sample.status]}`}
                            >
                              <span className={`${styles.cell} ${styles[sample.status]}`} aria-hidden="true" />
                              <span className={styles.cellStatus}>{STATUS_SHORT[sample.status]}</span>
                              <span className={styles.cellLabel}>{clockAt(i)}</span>
                            </button>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {compared && (!selected || compared.sectionId === selected.sectionId) && (
            <p className={`${styles.notice} ${styles.noticeInfo}`} role="status">
              <InfoIcon size={16} className={styles.noticeIcon} />
              <span>
                Section {compared.sectionId} pinned for comparison — tap any other section to compare side by side.{' '}
                <button type="button" className={styles.linkButton} onClick={() => setCompareId(undefined)}>Cancel</button>
              </span>
            </p>
          )}

          {/* Direct Section Lookup */}
          <form className={styles.search} onSubmit={onFind}>
            <label htmlFor={`${uid}-find`} className={styles.label}>Find your section</label>
            <div className={styles.searchRow}>
              <div className={styles.searchInputWrap}>
                <SearchIcon size={16} className={styles.searchIcon} />
                <input
                  id={`${uid}-find`}
                  className={styles.searchInput}
                  value={query}
                  inputMode="text"
                  autoComplete="off"
                  placeholder={best0?.sectionId ?? '214A'}
                  aria-describedby={`${uid}-find-error`}
                  onChange={(e) => { setQuery(e.target.value); setQueryError(''); }}
                />
              </div>
              <button type="submit" className={styles.findBtn}>Find</button>
            </div>
            <p id={`${uid}-find-error`} className={styles.error} role="status">{queryError}</p>
          </form>

          {/* Compact Filter Pills & Sparkbar Ranked List */}
          {park.roof !== 'fixed' && !sunDown && rankedAll.length > 0 && (
            <div className={styles.best}>
              <div className={styles.bestHeader}>
                <h3 className={styles.bestTitle}>
                  {sectionFilter === 'all' && !showAllSections
                    ? 'Most shade this game'
                    : `Sections ranked by shade (${totalListCount})`}
                </h3>
              </div>

              <div className={styles.filterBar} role="group" aria-label="Filter sections by level or side">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`${styles.filterPill} ${sectionFilter === opt.id ? styles.filterPillActive : ''}`}
                    aria-pressed={sectionFilter === opt.id}
                    onClick={() => {
                      setSectionFilter(opt.id);
                      setShowAllSections(false);
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {listSections.length > 0 ? (
                <ul className={styles.rankedList}>
                  {listSections.map((s) => {
                    const currentStatus = s.samples[step]?.status ?? 'shaded';
                    const isActive = selectedId === s.sectionId;
                    return (
                      <li key={s.sectionId}>
                        <button
                          type="button"
                          className={`${styles.bestItem} ${isActive ? styles.bestItemActive : ''}`}
                          onClick={() => choose(s.sectionId)}
                        >
                          <span className={styles.bestIdentity}>
                            <span className={styles.bestSecCode}>Section {s.sectionId}</span>
                            <span className={styles.bestTier}>{s.tierLabel}</span>
                          </span>
                          <span className={styles.bestRight}>
                            <span
                              className={styles.sparkbar}
                              aria-hidden="true"
                              title={`7-step shade timeline (${Math.round(meanShade(s) * 100)}% avg)`}
                            >
                              {s.samples.map((sample, idx) => (
                                <span
                                  key={sample.minutesFromStart}
                                  className={`${styles.sparkCell} ${styles[sample.status]} ${idx === step ? styles.sparkCellNow : ''}`}
                                />
                              ))}
                            </span>
                            <span className={`${styles.statusChip} ${styles[`status_${currentStatus}`]}`}>
                              {STATUS_SHORT[currentStatus]}
                            </span>
                            <span className={`${styles.pill} ${styles.pillCompact} ${styles[s.confidence]}`}>
                              {CONFIDENCE_SHORT[s.confidence]}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className={styles.hint}>No rated sections match this filter at {park.name}.</p>
              )}

              {totalListCount > listSections.length && (
                <div className={styles.showAllRow}>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.buttonSecondary}`}
                    onClick={() => setShowAllSections(true)}
                  >
                    Show all {totalListCount} sections
                  </button>
                </div>
              )}
              {showAllSections && totalListCount > 5 && (
                <div className={styles.showAllRow}>
                  <button
                    type="button"
                    className={`${styles.button} ${styles.buttonSecondary}`}
                    onClick={() => setShowAllSections(false)}
                  >
                    Show top picks
                  </button>
                </div>
              )}
            </div>
          )}

          <p className={styles.footnote}>
            Confidence is how sure we are: High means the answer holds even if our ballpark measurements are a little off.
          </p>
        </>
      )}
    </section>
  );
}
