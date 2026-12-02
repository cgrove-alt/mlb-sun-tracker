'use client';

/**
 * Precision Deck-Separated Architectural Bowl Map for all 30 MLB parks.
 *
 * Replaces the legacy Voronoi bounding-box diagram with clean parametric
 * concentric deck arcs, interactive deck tabs, legible section numbers,
 * a regulation-proportioned baseball diamond, and an external Sun-Path
 * Compass Ring strictly outside the bowl perimeter (0% seat collisions).
 */
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { DetailedSection } from '../../types/stadium-complete';
import type { SectionGameShade } from '../../utils/gameShade';
import type { ShadeStatus, SunAngles } from '../../utils/shadeEngine';
import {
  BOWL_COMPASS_R,
  BOWL_SUN_ORB_R,
  bowlPolarToXY,
  circularArcPath,
  layoutArchitecturalBowl,
  matchesSectionFilter,
  zoomedViewBox,
  type ArchitecturalWedge,
  type SectionFilter,
} from './finderModel';
import styles from './ArchitecturalBowlMap.module.css';

export interface ArchitecturalBowlMapProps {
  park: {
    id: string;
    name: string;
    orientation: number;
    roof: 'open' | 'retractable' | 'fixed';
  };
  sections: readonly DetailedSection[];
  shadeById: ReadonlyMap<string, SectionGameShade>;
  /** Game-window solar positions (typically 7 half-hour samples). */
  sunPath: ReadonlyArray<SunAngles & { minutesFromStart: number }>;
  /** Active half-hour step index into `sunPath`. */
  step: number;
  /** Formatted stadium-local clock time for the active step. */
  clockLabel: string;
  /** Optional formatted clock labels per step for sun-arc markers. */
  stepClockLabels?: readonly string[];
  /** Currently selected section ID (may be an alias such as Fenway D15). */
  selectedId?: string;
  /** Currently pinned comparison section ID. */
  compareId?: string;
  /** Optional side/level filter from parent controls (dims non-matching wedges). */
  sectionFilter?: SectionFilter;
  /** Optional controlled deck tab ID (`'all'` or a deck ID). */
  activeDeckId?: string;
  onActiveDeckChange?: (deckId: string) => void;
  onSelectSection: (sectionId: string) => void;
}

const ZOOM_LEVELS = [1, 1.5, 2.2] as const;

const STATUS_LABEL: Record<ShadeStatus, string> = {
  shaded: 'Shaded',
  partial: 'Partial shade',
  sun: 'In direct sun',
};

const CARDINALS: ReadonlyArray<{ label: 'N' | 'E' | 'S' | 'W'; bearing: number }> = [
  { label: 'N', bearing: 0 },
  { label: 'E', bearing: 90 },
  { label: 'S', bearing: 180 },
  { label: 'W', bearing: 270 },
];

const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;

/**
 * Compute unwrapped clockwise path angles for the daylight portion of `sunPath`
 * along the external compass ring.
 */
function buildSunArcGeometry(
  sunPath: ReadonlyArray<SunAngles & { minutesFromStart: number }>,
  orientationDeg: number,
  radius: number,
): {
  arcPath: string | null;
  points: Array<{ stepIdx: number; x: number; y: number; thetaDeg: number; altDeg: number }>;
} {
  const lit: Array<{ stepIdx: number; thetaDeg: number; altDeg: number }> = [];
  sunPath.forEach((sample, idx) => {
    if (sample.altitudeDeg > 0) {
      lit.push({
        stepIdx: idx,
        thetaDeg: norm360(sample.azimuthDeg - orientationDeg),
        altDeg: sample.altitudeDeg,
      });
    }
  });

  const points = lit.map((p) => {
    const [x, y] = bowlPolarToXY(radius, p.thetaDeg);
    return { ...p, x, y };
  });

  if (lit.length < 2) {
    return { arcPath: null, points };
  }

  // Unwrap consecutive sun steps along shortest angular delta so the arc tracks
  // the real solar path smoothly across 0°/360°.
  const unwrapped: number[] = [lit[0].thetaDeg];
  for (let i = 1; i < lit.length; i++) {
    let delta = lit[i].thetaDeg - lit[i - 1].thetaDeg;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    unwrapped.push(unwrapped[i - 1] + delta);
  }
  const start = unwrapped[0];
  const end = unwrapped[unwrapped.length - 1];
  const deltaTotal = end - start;
  if (Math.abs(deltaTotal) < 0.5) {
    return { arcPath: null, points };
  }
  const sweepStart = deltaTotal >= 0 ? start : end;
  const sweepEnd = deltaTotal >= 0 ? end : start;
  return {
    arcPath: circularArcPath(radius, sweepStart, sweepEnd),
    points,
  };
}

/** High-contrast text color class for labels rendered inside a shaded/sunlit wedge. */
function labelToneClass(status: ShadeStatus | 'none'): string {
  return status === 'shaded' ? styles.wedgeLabelLight : styles.wedgeLabelDark;
}

export default function ArchitecturalBowlMap({
  park,
  sections,
  shadeById,
  sunPath,
  step,
  clockLabel,
  stepClockLabels,
  selectedId,
  compareId,
  sectionFilter = 'all',
  activeDeckId: controlledDeckId,
  onActiveDeckChange,
  onSelectSection,
}: ArchitecturalBowlMapProps) {
  const uid = useId();
  const [internalDeckId, setInternalDeckId] = useState<string>('all');
  const [zoomIdx, setZoomIdx] = useState<number>(0);
  const [hoveredId, setHoveredId] = useState<string | undefined>(undefined);
  const [focusedId, setFocusedId] = useState<string | undefined>(undefined);
  const wedgeRefs = useRef<Record<string, SVGPathElement | null>>({});

  // Reset local deck/zoom when switching parks.
  useEffect(() => {
    setInternalDeckId('all');
    setZoomIdx(0);
    setHoveredId(undefined);
    setFocusedId(undefined);
  }, [park.id]);

  const activeDeckId = controlledDeckId ?? internalDeckId;
  const setDeck = (nextDeckId: string) => {
    if (onActiveDeckChange) onActiveDeckChange(nextDeckId);
    else setInternalDeckId(nextDeckId);
    setZoomIdx(0);
  };

  const layout = useMemo(
    () => layoutArchitecturalBowl(park.id, sections, park.orientation, park.roof, activeDeckId),
    [park.id, sections, park.orientation, park.roof, activeDeckId],
  );

  const resolvedSelectedId = selectedId ? layout.resolveWedgeId(selectedId) : undefined;
  const resolvedCompareId = compareId ? layout.resolveWedgeId(compareId) : undefined;

  const wedgeById = useMemo(
    () => new Map(layout.wedges.map((w) => [w.id, w])),
    [layout.wedges],
  );

  const interactiveIds = useMemo(
    () => layout.wedges.filter((w) => shadeById.has(w.id)).map((w) => w.id),
    [layout.wedges, shadeById],
  );

  const activeTabWedgeId =
    focusedId && wedgeById.has(focusedId) && shadeById.has(focusedId)
      ? focusedId
      : resolvedSelectedId && wedgeById.has(resolvedSelectedId) && shadeById.has(resolvedSelectedId)
        ? resolvedSelectedId
        : interactiveIds[0];

  const zoom = ZOOM_LEVELS[zoomIdx];
  const focusWedge = resolvedSelectedId ? wedgeById.get(resolvedSelectedId) : undefined;
  const activeViewBox = useMemo(
    () => zoomedViewBox(layout.bounds, zoom, focusWedge?.cx, focusWedge?.cy),
    [layout.bounds, zoom, focusWedge],
  );

  const currentSun = sunPath[step];
  const sunUp = Boolean(currentSun && currentSun.altitudeDeg > 0 && park.roof !== 'fixed');
  const sunArc = useMemo(
    () => buildSunArcGeometry(sunPath, park.orientation, BOWL_COMPASS_R),
    [sunPath, park.orientation],
  );

  const currentSunTheta = currentSun ? norm360(currentSun.azimuthDeg - park.orientation) : 0;
  const [sunX, sunY] = bowlPolarToXY(BOWL_COMPASS_R, currentSunTheta);
  // Subtle inward sunbeam ticks stay strictly at r = 248..263 (still >= 16 units outside bowlOuterR = 232).
  const sunRays = useMemo(() => {
    if (!sunUp) return [];
    return [-4.5, 0, 4.5].map((offset) => {
      const [x1, y1] = bowlPolarToXY(BOWL_COMPASS_R - BOWL_SUN_ORB_R - 4, currentSunTheta + offset);
      const [x2, y2] = bowlPolarToXY(BOWL_COMPASS_R - BOWL_SUN_ORB_R - (offset === 0 ? 18 : 13), currentSunTheta + offset * 0.7);
      return { x1, y1, x2, y2, main: offset === 0 };
    });
  }, [sunUp, currentSunTheta]);

  const hoveredShade = hoveredId ? shadeById.get(hoveredId) : undefined;
  const hoveredWedge = hoveredId ? wedgeById.get(hoveredId) : undefined;
  const showAllLabels = layout.activeDeckId !== 'all' || zoom >= 1.5;

  // Render selected and compared wedges last so their highlight strokes sit crisp on top.
  const orderedWedges = useMemo(() => {
    const rank = (w: ArchitecturalWedge) =>
      w.id === resolvedSelectedId ? 3 : w.id === resolvedCompareId ? 2 : w.id === hoveredId ? 1 : 0;
    return [...layout.wedges].sort((a, b) => rank(a) - rank(b));
  }, [layout.wedges, resolvedSelectedId, resolvedCompareId, hoveredId]);

  const handleWedgeKeyDown = (e: KeyboardEvent<SVGPathElement>, id: string, rated: boolean) => {
    if (!rated) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectSection(id);
      return;
    }
    if (interactiveIds.length < 2) return;
    const idx = interactiveIds.indexOf(id);
    if (idx < 0) return;

    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % interactiveIds.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + interactiveIds.length) % interactiveIds.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = interactiveIds.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const nextId = interactiveIds[nextIdx];
      setFocusedId(nextId);
      wedgeRefs.current[nextId]?.focus();
    }
  };

  const grassClipId = `${uid}-outfield-clip`;

  return (
    <div className={styles.wrapper}>
      {/* Interactive Deck Level Tabs */}
      <div className={styles.deckBar}>
        <div className={styles.deckTabs} role="group" aria-label="Select seating deck level">
          <button
            type="button"
            className={`${styles.deckTab} ${layout.activeDeckId === 'all' ? styles.deckTabActive : ''}`}
            aria-pressed={layout.activeDeckId === 'all'}
            onClick={() => setDeck('all')}
          >
            <span>All Decks</span>
          </button>
          {layout.decks.map((deck) => (
            <button
              key={deck.id}
              type="button"
              className={`${styles.deckTab} ${layout.activeDeckId === deck.id ? styles.deckTabActive : ''}`}
              aria-label={deck.label}
              aria-pressed={layout.activeDeckId === deck.id}
              onClick={() => setDeck(deck.id)}
            >
              <span className={styles.deckLabelFull} aria-hidden="true">{deck.label}</span>
              <span className={styles.deckLabelShort} aria-hidden="true">{deck.shortLabel}</span>
            </button>
          ))}
        </div>
        <p className={styles.schematicCaption}>
          {park.roof === 'fixed'
            ? 'Architectural deck schematic · fixed roof dome'
            : 'Architectural deck schematic · true compass orientation'}
        </p>
      </div>

      {/* Hover/Focus Readout Bar */}
      <div className={styles.readoutBar} aria-live="polite">
        {hoveredShade && hoveredWedge ? (
          <span className={styles.readoutActive}>
            <strong>Section {hoveredShade.sectionId}</strong>
            <span className={styles.readoutDot} aria-hidden="true">·</span>
            <span>{hoveredWedge.ringLabel}</span>
            <span className={styles.readoutDot} aria-hidden="true">·</span>
            <span className={`${styles.statusBadge} ${styles[`badge_${hoveredShade.samples[step]?.status ?? 'none'}`]}`}>
              {hoveredShade.samples[step] ? STATUS_LABEL[hoveredShade.samples[step].status] : 'Not rated'}
            </span>
          </span>
        ) : (
          <span className={styles.readoutIdle}>
            {layout.activeDeckId === 'all'
              ? 'Select a deck tab for section numbers, or tap any section'
              : 'Tap any section for row-by-row shade & overhang cut'}
          </span>
        )}
      </div>

      {/* Main Architectural SVG Stage */}
      <div className={styles.stage}>
        <div className={styles.zoomOverlay} role="group" aria-label="Seat map zoom">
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

        <svg
          className={styles.svg}
          viewBox={activeViewBox}
          role="group"
          aria-label={`${park.name} seat map colored by shade at ${clockLabel}`}
        >
          <defs>
            <clipPath id={grassClipId}>
              <path d={layout.field.outfieldGrassPath} />
            </clipPath>
          </defs>

          {/* Subtle architectural blueprint outer compass track */}
          <circle
            cx={0}
            cy={0}
            r={BOWL_COMPASS_R}
            className={styles.compassRing}
            aria-hidden="true"
          />
          <circle
            cx={0}
            cy={0}
            r={246}
            className={styles.perimeterRing}
            aria-hidden="true"
          />

          {/* Compass degree ticks every 30° rotated to true aerial orientation */}
          <g aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => {
              const deg = norm360(i * 30 - park.orientation);
              const isCardinal = i % 3 === 0;
              const [x1, y1] = bowlPolarToXY(BOWL_COMPASS_R - (isCardinal ? 5 : 3), deg);
              const [x2, y2] = bowlPolarToXY(BOWL_COMPASS_R + (isCardinal ? 5 : 3), deg);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  className={isCardinal ? styles.tickMajor : styles.tickMinor}
                />
              );
            })}
          </g>

          {/* True N / E / S / W cardinal indicators with architectural North arrowhead */}
          <g aria-hidden="true">
            {CARDINALS.map(({ label, bearing }) => {
              const theta = norm360(bearing - park.orientation);
              const [tx, ty] = bowlPolarToXY(BOWL_COMPASS_R + (label === 'N' ? 25 : 22), theta);
              if (label === 'N') {
                const [tipX, tipY] = bowlPolarToXY(BOWL_COMPASS_R + 10, theta);
                const [blX, blY] = bowlPolarToXY(BOWL_COMPASS_R, theta - 2.4);
                const [brX, brY] = bowlPolarToXY(BOWL_COMPASS_R, theta + 2.4);
                return (
                  <g key={label} className={styles.northMarker}>
                    <polygon
                      points={`${tipX},${tipY} ${blX},${blY} ${brX},${brY}`}
                      className={styles.northArrow}
                    />
                    <circle cx={tx} cy={ty} r={11.5} className={styles.northBadge} />
                    <text x={tx} y={ty} className={styles.northText}>N</text>
                  </g>
                );
              }
              return (
                <text key={label} x={tx} y={ty} className={styles.cardinalText}>
                  {label}
                </text>
              );
            })}
          </g>

          {/* Precision Architectural Baseball Diamond */}
          <g aria-hidden="true">
            <path d={layout.field.outfieldGrassPath} className={styles.outfieldGrass} />
            <g clipPath={`url(#${grassClipId})`}>
              {layout.field.stripeLines.map((line, i) => (
                <line
                  key={i}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  className={styles.grassStripe}
                />
              ))}
            </g>
            <path d={layout.field.warningTrackPath} className={styles.warningTrack} />
            <path d={layout.field.outfieldGrassPath} className={styles.outfieldWall} />
            <path d={layout.field.infieldDirtPath} className={styles.infieldDirt} />
            <path d={layout.field.infieldGrassPath} className={styles.infieldGrass} />

            {/* Chalk foul lines */}
            <line
              x1={layout.field.foulLineLF.x1}
              y1={layout.field.foulLineLF.y1}
              x2={layout.field.foulLineLF.x2}
              y2={layout.field.foulLineLF.y2}
              className={styles.foulLine}
            />
            <line
              x1={layout.field.foulLineRF.x1}
              y1={layout.field.foulLineRF.y1}
              x2={layout.field.foulLineRF.x2}
              y2={layout.field.foulLineRF.y2}
              className={styles.foulLine}
            />

            {/* Pitcher's mound + rubber */}
            <circle cx={layout.field.mound[0]} cy={layout.field.mound[1]} r={5.2} className={styles.mound} />
            <rect
              x={layout.field.mound[0] - 2.4}
              y={layout.field.mound[1] - 0.8}
              width={4.8}
              height={1.6}
              rx={0.5}
              className={styles.base}
            />

            {/* Bases (1B, 2B, 3B) & Home Plate */}
            {[layout.field.firstBase, layout.field.secondBase, layout.field.thirdBase].map(([bx, by], i) => (
              <rect
                key={i}
                x={bx - 2.6}
                y={by - 2.6}
                width={5.2}
                height={5.2}
                transform={`rotate(45 ${bx} ${by})`}
                className={styles.base}
              />
            ))}
            <polygon
              points={`${layout.field.home[0]},${layout.field.home[1] + 2.5} ${layout.field.home[0] - 2.8},${layout.field.home[1]} ${layout.field.home[0] - 2.8},${layout.field.home[1] - 2.6} ${layout.field.home[0] + 2.8},${layout.field.home[1] - 2.6} ${layout.field.home[0] + 2.8},${layout.field.home[1]}`}
              className={styles.base}
            />

            {/* Clean non-overlapping field markers */}
            {layout.field.labels.map((lbl) => (
              <text key={lbl.key} x={lbl.x} y={lbl.y} className={styles.fieldLabel}>
                {lbl.text}
              </text>
            ))}
          </g>

          {/* Concentric Seating Deck Wedges */}
          <g>
            {orderedWedges.map((w) => {
              const s = shadeById.get(w.id);
              const status: ShadeStatus | 'none' = s ? (s.samples[step]?.status ?? 'none') : 'none';
              const isSelected = resolvedSelectedId === w.id;
              const isCompared = resolvedCompareId === w.id && resolvedCompareId !== resolvedSelectedId;
              const matches =
                !s ||
                sectionFilter === 'all' ||
                matchesSectionFilter(s, { cx: w.cx / 232, cy: w.cy / 232 }, 0.44, sectionFilter);

              const pathClasses = [
                styles.wedge,
                styles[`fill_${status}`],
                isSelected ? styles.wedgeSelected : '',
                isCompared ? styles.wedgeCompared : '',
                !matches && !isSelected && !isCompared ? styles.wedgeDimmed : '',
              ]
                .filter(Boolean)
                .join(' ');

              const shouldRenderLabel = showAllLabels || w.showInOverview || isSelected || isCompared;

              return (
                <g key={w.id}>
                  <path
                    ref={
                      s
                        ? (el) => {
                            if (el) wedgeRefs.current[w.id] = el;
                            else delete wedgeRefs.current[w.id];
                          }
                        : undefined
                    }
                    d={w.path}
                    className={pathClasses}
                    role={s ? 'button' : undefined}
                    tabIndex={s ? (w.id === activeTabWedgeId ? 0 : -1) : undefined}
                    aria-label={
                      s
                        ? `Section ${w.id}, ${s.tierLabel}: ${STATUS_LABEL[s.samples[step]?.status ?? 'shaded']}`
                        : undefined
                    }
                    aria-pressed={s ? isSelected : undefined}
                    onClick={() => {
                      if (s) onSelectSection(w.id);
                    }}
                    onKeyDown={(e) => handleWedgeKeyDown(e, w.id, Boolean(s))}
                    onMouseEnter={() => {
                      if (s) setHoveredId(w.id);
                    }}
                    onMouseLeave={() => setHoveredId((prev) => (prev === w.id ? undefined : prev))}
                    onFocus={() => {
                      if (s) {
                        setHoveredId(w.id);
                        setFocusedId(w.id);
                      }
                    }}
                    onBlur={() => setHoveredId((prev) => (prev === w.id ? undefined : prev))}
                  >
                    <title>
                      {s
                        ? `Section ${w.id} (${w.ringLabel}): ${STATUS_LABEL[s.samples[step]?.status ?? 'shaded']}`
                        : `Section ${w.id}: not rated`}
                    </title>
                  </path>

                  {shouldRenderLabel && (
                    <text
                      x={w.cx}
                      y={w.cy}
                      fontSize={w.labelFontSize}
                      transform={w.labelRotateDeg !== 0 ? `rotate(${w.labelRotateDeg} ${w.cx} ${w.cy})` : undefined}
                      className={`${styles.wedgeLabel} ${labelToneClass(status)} ${!matches && !isSelected ? styles.wedgeDimmed : ''}`}
                      aria-hidden="true"
                    >
                      {w.label}
                    </text>
                  )}
                </g>
              );
            })}
          </g>

          {/* Fixed-Roof Dome Architectural Overlay (e.g. Tropicana Field) */}
          {park.roof === 'fixed' && (
            <g className={styles.domeOverlay} aria-hidden="true">
              <circle cx={0} cy={0} r={layout.bowlOuterR + 8} className={styles.domeShell} />
              {[0, 45, 90, 135].map((deg) => {
                const [x1, y1] = bowlPolarToXY(layout.bowlOuterR + 8, deg);
                const [x2, y2] = bowlPolarToXY(layout.bowlOuterR + 8, deg + 180);
                return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} className={styles.domeRib} />;
              })}
              <rect x={-94} y={-14} width={188} height={28} rx={14} className={styles.domePill} />
              <text x={0} y={0} className={styles.domePillText}>
                Fixed dome · all seats shaded
              </text>
            </g>
          )}

          {/* External Game-Window Sun Trajectory Arc & Live Sun Orb (strictly outside bowlOuterR + 18%) */}
          {park.roof !== 'fixed' && (
            <g aria-hidden="true">
              {sunArc.arcPath && <path d={sunArc.arcPath} className={styles.sunArcTrack} />}
              {sunArc.points.map((pt) => (
                <circle
                  key={pt.stepIdx}
                  cx={pt.x}
                  cy={pt.y}
                  r={pt.stepIdx === step ? 0 : 3.2}
                  className={styles.sunStepDot}
                >
                  {stepClockLabels?.[pt.stepIdx] && <title>{stepClockLabels[pt.stepIdx]}</title>}
                </circle>
              ))}

              {sunUp && currentSun ? (
                <g className={styles.sunGroup}>
                  {sunRays.map((ray, idx) => (
                    <line
                      key={idx}
                      x1={ray.x1}
                      y1={ray.y1}
                      x2={ray.x2}
                      y2={ray.y2}
                      className={ray.main ? styles.sunRayMain : styles.sunRaySide}
                    />
                  ))}
                  <circle cx={sunX} cy={sunY} r={BOWL_SUN_ORB_R + 6} className={styles.sunHalo} />
                  <circle cx={sunX} cy={sunY} r={BOWL_SUN_ORB_R} className={styles.sunOrb} />
                  <text x={sunX} y={sunY} className={styles.sunAltText}>
                    {Math.round(currentSun.altitudeDeg)}°
                  </text>
                </g>
              ) : (
                <g className={styles.nightBadgeGroup}>
                  <rect x={-64} y={-BOWL_COMPASS_R - 11} width={128} height={22} rx={11} className={styles.nightPill} />
                  <text x={0} y={-BOWL_COMPASS_R} className={styles.nightPillText}>
                    Sun below horizon
                  </text>
                </g>
              )}
            </g>
          )}
        </svg>
      </div>

      {/* Compact Colorblind-Safe Legend */}
      <ul className={styles.legend} aria-label="Seat map shade key">
        <li>
          <span className={`${styles.swatch} ${styles.swatchShaded}`} aria-hidden="true" />
          Shaded
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchPartial}`} aria-hidden="true" />
          Partial shade
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchSun}`} aria-hidden="true" />
          Sun
        </li>
        {park.roof !== 'fixed' && sunUp && (
          <li className={styles.legendSunNote}>
            <span className={styles.swatchSunOrb} aria-hidden="true" />
            Sun path ({clockLabel})
          </li>
        )}
      </ul>
    </div>
  );
}
