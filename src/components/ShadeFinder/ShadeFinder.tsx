'use client';

/**
 * The fan-facing shade finder: pick a stadium, pick a game, see every section
 * colored Shaded / Partial / Sun at each half hour of the game, find your own
 * section, compare two sections side by side, and share a link to it.
 */
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import styles from './ShadeFinder.module.css';
import type { DetailedSection } from '../../types/stadium-complete';
import { mlbApi, type MLBGame } from '../../services/mlbApi';
import { getStadiumSections } from '../../data/stadium-data-aggregator';
import { parkGameShade } from '../../utils/parkShade';
import { inningAt, type SectionGameShade } from '../../utils/gameShade';
import type { ShadeStatus } from '../../utils/shadeEngine';
import { stadiumLocalToUTC } from '../../utils/stadiumTime';
import { compassPoint } from '../../utils/compass';
import {
  bestSections,
  buildShareUrl,
  compassVectorInMapFrame,
  defaultSummerGameDate,
  findSection,
  formatClock,
  formatGameOption,
  layoutSeatMap,
  matchesSectionFilter,
  meanShade,
  parseShareParams,
  rankSections,
  zoomedViewBox,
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

const CUSTOM = 'custom';
const STATUS_LABEL: Record<ShadeStatus, string> = { shaded: 'Shaded', partial: 'Partial shade', sun: 'Sun' };
const STATUS_SHORT: Record<ShadeStatus, string> = { shaded: 'Shade', partial: 'Part', sun: 'Sun' };
const CONFIDENCE_LABEL = { high: 'High confidence', medium: 'Medium confidence', low: 'Low confidence' } as const;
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
const ZOOM_LEVELS = [1, 1.5, 2.25] as const;

const dateIn = (timeZone: string, when: Date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(when);
const ASSUMED_FIRST_PITCH = '13:05';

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
  const [selectedId, setSelectedId] = useState<string>();
  const [compareId, setCompareId] = useState<string>();
  const [hoveredId, setHoveredId] = useState<string>();
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('all');
  const [showAllSections, setShowAllSections] = useState(false);
  const [zoomIdx, setZoomIdx] = useState(0);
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

  // Only mutate the address bar via history.replaceState after an explicit user interaction,
  // never on initial auto-load (preserves clean canonical URLs for crawlers and initial loads).
  const userInteractedRef = useRef(false);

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
    setCompareId(undefined);
    setSectionFilter('all');
    setShowAllSections(false);
    setZoomIdx(0);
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
  const layout = useMemo(
    () => (park && sections && sections.length ? layoutSeatMap(sections, park.orientation) : null),
    [park, sections],
  );
  const byId = useMemo(() => new Map((result?.sections ?? []).map((s) => [s.sectionId, s])), [result]);
  const tileById = useMemo(() => new Map((layout?.tiles ?? []).map((t) => [t.id, t])), [layout]);
  const ratedTileIds = useMemo(
    () => (layout ? layout.tiles.filter((t) => byId.has(t.id)).map((t) => t.id) : []),
    [layout, byId],
  );
  const [focusedTileId, setFocusedTileId] = useState<string | undefined>(undefined);
  const tileRefs = useRef<Record<string, SVGPolygonElement | null>>({});
  const activeTabTileId =
    focusedTileId && byId.has(focusedTileId)
      ? focusedTileId
      : selectedId && byId.has(selectedId)
        ? selectedId
        : ratedTileIds[0];
  const best = useMemo(() => (result ? bestSections(result.sections, 5) : []), [result]);
  const rankedAll = useMemo(() => (result ? rankSections(result.sections) : []), [result]);
  const filteredRanked = useMemo(() => {
    if (!layout) return rankedAll;
    return rankedAll.filter((s) => matchesSectionFilter(s, tileById.get(s.sectionId), layout.wall, sectionFilter));
  }, [rankedAll, layout, tileById, sectionFilter]);

  const shadedSectionCount = useMemo(
    () => (result ? result.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair' && meanShade(s) >= 0.5).length : 0),
    [result],
  );

  const selected = (selectedId ? byId.get(selectedId) : undefined) as (SectionGameShade & { rowSummary?: string }) | undefined;
  const compared = (compareId ? byId.get(compareId) : undefined) as (SectionGameShade & { rowSummary?: string }) | undefined;
  const hovered = hoveredId ? byId.get(hoveredId) : undefined;
  const sunDown = result ? result.sun.every((s) => s.altitudeDeg <= 0) : false;

  const zoom = ZOOM_LEVELS[zoomIdx];
  const selectedTile = selectedId ? tileById.get(selectedId) : undefined;
  const activeViewBox = useMemo(() => {
    if (!layout) return '';
    return zoomedViewBox(layout.bounds, zoom, selectedTile?.cx, selectedTile?.cy);
  }, [layout, zoom, selectedTile]);

  // A section picked on the map, in the list or by search: its card, right
  // under the map, scrolls into view (on a phone it is often below the screen).
  const cardRef = useRef<HTMLDivElement>(null);
  const [cardRequest, setCardRequest] = useState(0);
  const choose = (id: string) => {
    userInteractedRef.current = true;
    setSelectedId(id);
    setFocusedTileId(id);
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

  const handleTileKeyDown = (e: KeyboardEvent<SVGPolygonElement>, id: string, rated: boolean) => {
    if (!rated) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      choose(id);
      return;
    }
    if (ratedTileIds.length < 2) return;
    const idx = ratedTileIds.indexOf(id);
    if (idx < 0) return;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % ratedTileIds.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + ratedTileIds.length) % ratedTileIds.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = ratedTileIds.length - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const nextId = ratedTileIds[nextIdx];
      setFocusedTileId(nextId);
      tileRefs.current[nextId]?.focus();
    }
  };

  const clockAt = (i: number) => (firstPitch && park ? formatClock(new Date(firstPitch.getTime() + i * 30 * 60000), park.timezone) : '');
  const inningLabel = (i: number) => inningAt(i * 30)?.replace(/^the /, '') ?? 'end of game';
  const best0 = best[0];
  const currentSun = result?.sun[step];
  const sunVec = currentSun && park && currentSun.altitudeDeg > 0
    ? compassVectorInMapFrame(currentSun.azimuthDeg, park.orientation)
    : null;
  const northVec = park ? compassVectorInMapFrame(0, park.orientation) : null;

  // Sections shown in the ranked list: filtered (or best/all depending on filter & toggle).
  const listSections = useMemo(() => {
    if (sectionFilter !== 'all') {
      return showAllSections ? filteredRanked : filteredRanked.slice(0, 8);
    }
    if (showAllSections) return rankedAll;
    return best.length > 0 ? best : rankedAll.slice(0, 5);
  }, [sectionFilter, showAllSections, filteredRanked, rankedAll, best]);

  const totalListCount = sectionFilter === 'all' ? rankedAll.length : filteredRanked.length;

  return (
    <section className={styles.finder} aria-label="Shade finder">
      <div className={styles.pickers}>
        {!lockedStadiumId && (
          <label className={styles.field}>
            <span className={styles.label}>Stadium</span>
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
            <span className={styles.label}>Game</span>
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
              {!games && <option value="">Loading games…</option>}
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
                <span className={styles.label}>Date</span>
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
                <span className={styles.label}>First pitch (local time)</span>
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
            <div className={styles.presetRow} role="group" aria-label="Quick start time presets">
              <span className={styles.presetLabel}>Quick start:</span>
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
          </>
        )}
      </div>

      {!park && <p className={styles.hint}>Pick a stadium to see which seats are in the shade.</p>}
      {park && gamesFailed && (
        <p className={styles.notice} role="alert">
          Couldn&apos;t load the schedule.{' '}
          <button type="button" className={styles.linkButton} onClick={() => setAttempt((n) => n + 1)}>Try again</button>
          {' '}or pick any date and time above.
        </p>
      )}
      {park && offseasonPreview && gameKey === CUSTOM && (
        <p className={`${styles.notice} ${styles.noticeInfo}`} role="status">
          No upcoming MLB games scheduled — previewing a typical summer day game, or pick any date &amp; time above.
        </p>
      )}
      {park && assumedStart && gameKey === CUSTOM && (
        <p className={styles.notice}>MLB hasn&apos;t set start times for the next home games yet, so this shows a 1:05 PM start. Change the date or time above.</p>
      )}
      {park && isTbdSelected && (
        <div className={styles.notice} role="status">
          <span>MLB hasn&apos;t set the start time for this game yet. Preview a typical start time:</span>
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
      )}
      {park && (!sections || (firstPitch && !result)) && !gamesFailed && <p className={styles.hint}>Working out the shade…</p>}

      {park && result && layout && (
        <>
          <div className={styles.answer}>
            {park.roof === 'fixed' ? (
              <p><strong>{park.name} has a fixed roof:</strong> every seat is out of the sun.</p>
            ) : sunDown ? (
              <p><strong>Night game:</strong> the sun is down by first pitch, so every seat is out of the sun.</p>
            ) : best0 ? (
              <p>
                <strong>Best bet:</strong> Section {best0.sectionId}, {best0.tierLabel}:{' '}
                {best0.sentence.includes(': ') ? best0.sentence.slice(best0.sentence.indexOf(': ') + 2) : best0.sentence}
              </p>
            ) : shadedSectionCount > 0 ? (
              <p>
                <strong>Early estimate:</strong> {shadedSectionCount} sections show shade for this game, though
                confidence is low until {park.name}&apos;s decks are fully profiled. Tap any section or browse the list below.
              </p>
            ) : (
              <p>Most of the park is in the sun for this game.</p>
            )}
          </div>
          {park.roof === 'retractable' && (
            <p className={styles.notice}>The roof can close. If it does, every seat is in the shade; the map shows it open.</p>
          )}
          {!result.profiled && park.roof !== 'fixed' && (
            <p className={styles.notice}>Early estimate: we haven&apos;t measured this ballpark&apos;s decks and roof yet, so treat these colors as a rough guide.</p>
          )}

          <div className={styles.timeRow}>
            <div className={styles.timeHeader}>
              <label htmlFor={`${uid}-time`} className={styles.timeLabel}>
                {clockAt(step)} · {step === 6 ? 'end of game' : `about the ${inningLabel(step)}`}
              </label>
              {currentSun && (
                <span className={styles.sunCue}>
                  {currentSun.altitudeDeg > 0
                    ? `☀️ Sun from ${compassPoint(currentSun.azimuthDeg)} · ${Math.round(currentSun.altitudeDeg)}° high`
                    : '🌙 Sun is below horizon'}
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
          </div>

          <div className={styles.mapToolbar}>
            <span className={styles.hoverReadout} aria-live="polite">
              {hovered
                ? `Section ${hovered.sectionId} (${hovered.tierLabel}): ${STATUS_LABEL[hovered.samples[step].status]}`
                : 'Tap or select any section on the map'}
            </span>
            <div className={styles.zoomControls} role="group" aria-label="Seat map zoom">
              <button
                type="button"
                className={styles.zoomBtn}
                aria-label="Zoom out seat map"
                disabled={zoomIdx === 0}
                onClick={() => setZoomIdx((z) => Math.max(0, z - 1))}
              >
                −
              </button>
              <button
                type="button"
                className={styles.zoomBtn}
                aria-label="Reset seat map zoom"
                disabled={zoomIdx === 0}
                onClick={() => setZoomIdx(0)}
              >
                {zoom === 1 ? '1×' : 'Reset'}
              </button>
              <button
                type="button"
                className={styles.zoomBtn}
                aria-label="Zoom in seat map"
                disabled={zoomIdx === ZOOM_LEVELS.length - 1}
                onClick={() => setZoomIdx((z) => Math.min(ZOOM_LEVELS.length - 1, z + 1))}
              >
                +
              </button>
            </div>
          </div>

          <svg
            className={styles.map}
            viewBox={activeViewBox}
            role="group"
            aria-label={`${park.name} seat map colored by shade at ${clockAt(step)}`}
          >
            <path d={layout.grassPath} className={styles.grass} />
            <path d={layout.dirtPath} className={styles.dirt} />

            {/* Field orientation labels: Home, 1B, 3B, LF, CF, RF */}
            {layout.fieldLabels.map((lbl) => (
              <text
                key={lbl.key}
                x={lbl.x}
                y={lbl.y}
                fontSize={layout.wall * 0.095}
                className={styles.fieldLabel}
                aria-hidden="true"
              >
                {lbl.text}
              </text>
            ))}

            {/* Selected and compared sections drawn last so their outlines stay crisp above neighbours. */}
            {[...layout.tiles]
              .sort((a, b) => {
                const rank = (id: string) => (id === selectedId ? 2 : id === compareId ? 1 : 0);
                return rank(a.id) - rank(b.id);
              })
              .map((t) => {
                const s = byId.get(t.id);
                const status = s ? s.samples[step].status : 'none';
                const matches = !s || sectionFilter === 'all' || matchesSectionFilter(s, t, layout.wall, sectionFilter);
                const tileClasses = [
                  styles.tile,
                  styles[status],
                  selectedId === t.id ? styles.selected : '',
                  compareId === t.id && compareId !== selectedId ? styles.compared : '',
                  !matches && selectedId !== t.id && compareId !== t.id ? styles.tileDimmed : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                return (
                  <polygon
                    key={t.id}
                    ref={s ? (el) => {
                      if (el) tileRefs.current[t.id] = el;
                      else delete tileRefs.current[t.id];
                    } : undefined}
                    points={t.cell.map(([x, y]) => `${x.toFixed(4)},${y.toFixed(4)}`).join(' ')}
                    className={tileClasses}
                    role={s ? 'button' : undefined}
                    tabIndex={s ? (t.id === activeTabTileId ? 0 : -1) : undefined}
                    aria-label={s ? `Section ${t.id}, ${s.tierLabel}: ${STATUS_LABEL[s.samples[step].status]}` : undefined}
                    aria-pressed={s ? selectedId === t.id : undefined}
                    onClick={() => { if (s) choose(t.id); }}
                    onKeyDown={(e) => handleTileKeyDown(e, t.id, Boolean(s))}
                    onMouseEnter={() => { if (s) setHoveredId(t.id); }}
                    onMouseLeave={() => setHoveredId((prev) => (prev === t.id ? undefined : prev))}
                    onFocus={() => {
                      if (s) {
                        setHoveredId(t.id);
                        setFocusedTileId(t.id);
                      }
                    }}
                    onBlur={() => setHoveredId((prev) => (prev === t.id ? undefined : prev))}
                  >
                    <title>{s ? `Section ${t.id}: ${STATUS_LABEL[s.samples[step].status]}` : `${t.id}: not rated`}</title>
                  </polygon>
                );
              })}

            {/* Live sun direction marker & ray on bowl perimeter */}
            {sunVec && (() => {
              const cx = layout.bounds.minX + layout.bounds.width / 2;
              const cy = layout.bounds.minY + layout.bounds.height / 2;
              const rOuter = Math.min(layout.bounds.width, layout.bounds.height) * 0.46;
              const rInner = rOuter * 0.80;
              const sx = cx + sunVec.dx * rOuter;
              const sy = cy + sunVec.dy * rOuter;
              const ex = cx + sunVec.dx * rInner;
              const ey = cy + sunVec.dy * rInner;
              const sunRadius = Math.min(layout.bounds.width, layout.bounds.height) * 0.028;
              return (
                <g aria-hidden="true">
                  <line x1={sx} y1={sy} x2={ex} y2={ey} className={styles.sunRay} />
                  <circle cx={sx} cy={sy} r={sunRadius} className={styles.sunDisc} />
                </g>
              );
            })()}

            {/* Compact North indicator */}
            {northVec && (() => {
              const nx = layout.bounds.minX + layout.bounds.width - layout.bounds.width * 0.06;
              const ny = layout.bounds.minY + layout.bounds.height * 0.07;
              const len = layout.bounds.width * 0.032;
              return (
                <g aria-hidden="true">
                  <line
                    x1={nx - northVec.dx * len * 0.5}
                    y1={ny - northVec.dy * len * 0.5}
                    x2={nx + northVec.dx * len}
                    y2={ny + northVec.dy * len}
                    stroke="#374151"
                    strokeWidth="2px"
                    vectorEffect="non-scaling-stroke"
                  />
                  <text
                    x={nx + northVec.dx * len * 1.65}
                    y={ny + northVec.dy * len * 1.65}
                    fontSize={layout.wall * 0.085}
                    className={styles.compassText}
                  >
                    N
                  </text>
                </g>
              );
            })()}
          </svg>

          <ul className={styles.legend} aria-label="Map key">
            <li><span className={`${styles.swatch} ${styles.shaded}`} />Shaded</li>
            <li><span className={`${styles.swatch} ${styles.partial}`} />Partial shade</li>
            <li><span className={`${styles.swatch} ${styles.sun}`} />Sun</li>
            <li><span className={`${styles.swatch} ${styles.none}`} />Not rated</li>
          </ul>

          {selected && (
            <div ref={cardRef} className={styles.card}>
              <p className={styles.cardTitle}>{selected.sentence}</p>
              <p className={styles.cardMeta}>
                {selected.tierLabel} · <span className={`${styles.pill} ${styles[selected.confidence]}`}>{CONFIDENCE_LABEL[selected.confidence]}</span>
              </p>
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
                <button type="button" className={styles.button} onClick={share}>Share this section</button>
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
                  {compareId === selected.sectionId
                    ? 'Pinned for comparison'
                    : compareId
                      ? `Replace Sec ${compareId} pin`
                      : 'Compare section'}
                </button>
                <span className={styles.shareNote} role="status">{shareNote}</span>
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
            <p className={styles.notice}>Section {selectedId} isn&apos;t rated (standing room or a table area).</p>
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
                      <p className={styles.cardTitle}>
                        Section {sec.sectionId}
                        {isWinner && <span className={styles.compareWinnerTag}>More shade</span>}
                      </p>
                      <p className={styles.cardMeta}>
                        {sec.tierLabel} · ~{pct}% avg shade · {CONFIDENCE_LABEL[sec.confidence]}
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
              Section {compared.sectionId} pinned for comparison — tap any other section to compare side by side.{' '}
              <button type="button" className={styles.linkButton} onClick={() => setCompareId(undefined)}>Cancel</button>
            </p>
          )}

          <form className={styles.search} onSubmit={onFind}>
            <label htmlFor={`${uid}-find`} className={styles.label}>Find your section</label>
            <div className={styles.searchRow}>
              <input
                id={`${uid}-find`}
                className={styles.input}
                value={query}
                inputMode="text"
                autoComplete="off"
                placeholder={best0?.sectionId ?? '214A'}
                aria-describedby={`${uid}-find-error`}
                onChange={(e) => { setQuery(e.target.value); setQueryError(''); }}
              />
              <button type="submit" className={styles.button}>Find</button>
            </div>
            <p id={`${uid}-find-error`} className={styles.error} role="status">{queryError}</p>
          </form>

          {park.roof !== 'fixed' && !sunDown && rankedAll.length > 0 && (
            <div className={styles.best}>
              <div className={styles.bestHeader}>
                <h3 className={styles.bestTitle}>
                  {sectionFilter === 'all' && !showAllSections ? 'Most shade this game' : `Sections ranked by shade (${totalListCount})`}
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
                <ul style={{ marginTop: '10px' }}>
                  {listSections.map((s) => (
                    <li key={s.sectionId}>
                      <button type="button" className={styles.bestItem} onClick={() => choose(s.sectionId)}>
                        <span>Section {s.sectionId} · {s.tierLabel}</span>
                        <span className={styles.bestConfidence}>
                          {STATUS_SHORT[s.samples[step].status]} now · {CONFIDENCE_LABEL[s.confidence]}
                        </span>
                      </button>
                    </li>
                  ))}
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
