'use client';

/**
 * Architectural Sun-Compass Field Diagram for NFL (32) and MiLB (120) venues.
 *
 * Strictly honest to each league's verified data fidelity:
 * - Measured open/retractable NFL stadiums: crisp 100-yard football field
 *   aligned to the verified aerial/OSM field axis, surrounded by an external
 *   Sun-Path Compass Ring and directional shaded-sideline / end-zone arcs
 *   matching `nflGameShade()`.
 * - Measured MiLB ballparks: crisp baseball diamond aligned to verified HP->CF
 *   orientation, surrounded by the same external Sun-Path Compass Ring and
 *   shaded 1B / 3B / Home directional arcs matching `gameShade()`.
 * - Translucent fixed domes (SoFi, U.S. Bank, Allegiant): translucent ETFE
 *   canopy visual with honest filtered-daylight / glare callout.
 * - Opaque fixed domes (Ford Field, Superdome): opaque dome visual.
 * - Pending/unmeasured orientations (Lucas Oil open-roof, new 2026 MiLB parks):
 *   honest pending-survey state (never invents an orientation angle).
 */
import { useId, useMemo, useState } from 'react';
import { getSolarPosition } from '../utils/solarPosition';
import { compassName, nflGameShade, type NflGameShade } from '../utils/nflSunSide';
import { gameShade, type GameShade } from '../utils/shadeSide';
import {
  bowlPolarToXY,
  buildArchitecturalFieldGeometry,
  circularArcPath,
} from './ShadeFinder/finderModel';
import styles from './SunCompassField.module.css';

export interface SunCompassFieldProps {
  venue: {
    id: string;
    name: string;
    league: 'NFL' | 'MiLB' | 'MLB';
    latitude: number;
    longitude: number;
    timezone: string;
    orientation: number;
    roof?: 'open' | 'retractable' | 'fixed';
  };
  /** Kickoff or first-pitch instant (UTC). */
  gameStart: Date | null;
  /**
   * True when the venue's orientation is verified from aerial/OSM/satellite data.
   * When false (and roof !== 'fixed'), displays an honest unmeasured state.
   */
  orientationMeasured?: boolean;
  /** Optional pre-computed NFL shade summary (computed internally if omitted). */
  nflShade?: NflGameShade;
  /** Optional pre-computed MiLB shade summary (computed internally if omitted). */
  milbShade?: GameShade;
  /** Optional roof transparency override for fixed domes. */
  roofStyle?: 'opaque' | 'translucent';
}

const TRANSLUCENT_DOME_IDS = new Set([
  'sofi-stadium-rams',
  'sofi-stadium-chargers',
  'us-bank-stadium',
  'allegiant-stadium',
]);

const VIEW_HALF = 264;
const COMPASS_R = 214;
const ARC_R = 166;
const SUN_ORB_R = 11;

const CARDINALS: ReadonlyArray<{ label: 'N' | 'E' | 'S' | 'W'; bearing: number }> = [
  { label: 'N', bearing: 0 },
  { label: 'E', bearing: 90 },
  { label: 'S', bearing: 180 },
  { label: 'W', bearing: 270 },
];

const norm360 = (deg: number): number => ((deg % 360) + 360) % 360;
const round2 = (n: number): number => Math.round(n * 100) / 100;

function shortCompass(name: string): string {
  const map: Record<string, string> = {
    north: 'N',
    northeast: 'NE',
    east: 'E',
    southeast: 'SE',
    south: 'S',
    southwest: 'SW',
    west: 'W',
    northwest: 'NW',
  };
  return map[name.toLowerCase()] ?? name.toUpperCase();
}

function titleCase(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

interface SunSamplePoint {
  minutes: number;
  label: string;
  azimuthDeg: number;
  altitudeDeg: number;
  thetaDeg: number;
  x: number;
  y: number;
}

function formatLocalTime(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

export default function SunCompassField({
  venue,
  gameStart,
  orientationMeasured = true,
  nflShade: providedNflShade,
  milbShade: providedMilbShade,
  roofStyle,
}: SunCompassFieldProps) {
  const uid = useId();
  const isNfl = venue.league === 'NFL';
  const [phaseIdx, setPhaseIdx] = useState<number>(0);

  const isTranslucentDome =
    venue.roof === 'fixed' &&
    (roofStyle === 'translucent' || (roofStyle !== 'opaque' && TRANSLUCENT_DOME_IDS.has(venue.id)));

  // Normalize NFL orientation onto [0, 180) so opposite ends match nflSunSide.ts identically.
  const axisDeg = isNfl ? ((venue.orientation % 180) + 180) % 180 : norm360(venue.orientation);

  const nflResult = useMemo(() => {
    if (providedNflShade) return providedNflShade;
    if (!isNfl || venue.roof === 'fixed' || !orientationMeasured || !gameStart) return undefined;
    return nflGameShade(venue, gameStart);
  }, [providedNflShade, isNfl, venue, orientationMeasured, gameStart]);

  const milbResult = useMemo(() => {
    if (providedMilbShade) return providedMilbShade;
    if (isNfl || venue.roof === 'fixed' || !orientationMeasured || !gameStart) return undefined;
    return gameShade(venue, gameStart);
  }, [providedMilbShade, isNfl, venue, orientationMeasured, gameStart]);

  // Sample solar trajectory across the game window (NFL: 0..210m, Baseball: 0..180m).
  const sunSamples = useMemo<SunSamplePoint[]>(() => {
    if (!gameStart || !orientationMeasured || venue.roof === 'fixed') return [];
    const offsets = isNfl
      ? [
          { m: 0, label: 'Kickoff' },
          { m: 60, label: '2nd Qtr' },
          { m: 105, label: 'Halftime' },
          { m: 150, label: '3rd Qtr' },
          { m: 210, label: '4th Qtr' },
        ]
      : [
          { m: 0, label: '1st Inn' },
          { m: 60, label: '4th Inn' },
          { m: 120, label: '7th Inn' },
          { m: 180, label: '9th Inn' },
        ];
    return offsets.map(({ m, label }) => {
      const when = new Date(gameStart.getTime() + m * 60_000);
      const pos = getSolarPosition(when, venue.latitude, venue.longitude);
      const thetaDeg = norm360(pos.azimuthDegrees - axisDeg);
      const [x, y] = bowlPolarToXY(COMPASS_R, thetaDeg);
      return {
        minutes: m,
        label,
        azimuthDeg: pos.azimuthDegrees,
        altitudeDeg: pos.altitudeDegrees,
        thetaDeg,
        x,
        y,
      };
    });
  }, [gameStart, orientationMeasured, venue.roof, venue.latitude, venue.longitude, isNfl, axisDeg]);

  const safePhaseIdx = Math.min(phaseIdx, Math.max(0, sunSamples.length - 1));
  const activeSample = sunSamples[safePhaseIdx];
  const litSamples = sunSamples.filter((s) => s.altitudeDeg > 0);
  const sunArcPath = useMemo(() => {
    if (litSamples.length < 2) return null;
    const unwrapped = [litSamples[0].thetaDeg];
    for (let i = 1; i < litSamples.length; i++) {
      let delta = litSamples[i].thetaDeg - litSamples[i - 1].thetaDeg;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      unwrapped.push(unwrapped[i - 1] + delta);
    }
    const start = unwrapped[0];
    const end = unwrapped[unwrapped.length - 1];
    if (Math.abs(end - start) < 0.5) return null;
    return circularArcPath(COMPASS_R, Math.min(start, end), Math.max(start, end));
  }, [litSamples]);

  const baseballField = useMemo(() => buildArchitecturalFieldGeometry(), []);

  // Fixed dome view (opaque or translucent ETFE)
  if (venue.roof === 'fixed') {
    return (
      <figure className={styles.card} aria-label={`${venue.name} roof coverage diagram`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>{isNfl ? 'NFL Stadium Roof' : 'Stadium Roof'}</span>
          <span className={`${styles.badge} ${isTranslucentDome ? styles.badgeTranslucent : styles.badgeShaded}`}>
            {isTranslucentDome ? 'Translucent ETFE Canopy' : 'Opaque Fixed Dome'}
          </span>
        </div>

        <svg
          className={styles.svg}
          viewBox={`-${VIEW_HALF} -${VIEW_HALF} ${VIEW_HALF * 2} ${VIEW_HALF * 2}`}
          role="img"
          aria-label={
            isTranslucentDome
              ? `${venue.name} has a translucent ETFE roof canopy filtering direct sun across the field.`
              : `${venue.name} has an opaque fixed roof shading every seat all game.`
          }
        >
          <circle
            cx={0}
            cy={0}
            r={186}
            className={isTranslucentDome ? styles.domeTranslucent : styles.domeOpaque}
          />
          {[0, 30, 60, 90, 120, 150].map((deg) => {
            const [x1, y1] = bowlPolarToXY(186, deg);
            const [x2, y2] = bowlPolarToXY(186, deg + 180);
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className={isTranslucentDome ? styles.domeRibTranslucent : styles.domeRibOpaque}
              />
            );
          })}

          {isNfl ? (
            <g aria-hidden="true" transform="scale(0.86)">
              <rect x={-52} y={-96} width={104} height={192} rx={4} className={styles.footballTurf} />
              <rect x={-52} y={-96} width={104} height={18} className={styles.endZone} />
              <rect x={-52} y={78} width={104} height={18} className={styles.endZone} />
              {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((y) => (
                <line key={y} x1={-52} y1={y} x2={52} y2={y} className={styles.yardLine} />
              ))}
              <rect x={-52} y={-96} width={104} height={192} rx={4} className={styles.fieldOutline} />
            </g>
          ) : (
            <g aria-hidden="true" transform="scale(1.1)">
              <path d={baseballField.outfieldGrassPath} className={styles.baseballGrass} />
              <path d={baseballField.infieldDirtPath} className={styles.baseballDirt} />
              <path d={baseballField.infieldGrassPath} className={styles.baseballGrass} />
            </g>
          )}

          <rect x={-146} y={-18} width={292} height={36} rx={18} className={styles.centerPill} />
          <text x={0} y={0} className={styles.centerPillText}>
            {isTranslucentDome
              ? 'Translucent roof · filtered light & glare'
              : 'Fixed dome · every seat fully shaded'}
          </text>
        </svg>

        <figcaption className={styles.caption}>
          {isTranslucentDome
            ? `${venue.name} has a translucent ETFE canopy that blocks harsh direct sun while admitting filtered daylight; low afternoon sun can still create glare near open plazas or glass end walls.`
            : `${venue.name} is fully enclosed by an opaque fixed roof — every seat stays shaded regardless of kickoff time or season.`}
        </figcaption>
      </figure>
    );
  }

  // Honest unmeasured state (never fakes an orientation angle!)
  if (!orientationMeasured) {
    return (
      <figure className={styles.card} aria-label={`${venue.name} field orientation pending`}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Field Sun Compass</span>
          <span className={`${styles.badge} ${styles.badgePending}`}>Orientation Pending Survey</span>
        </div>
        <div className={styles.unmeasuredBox}>
          <p className={styles.unmeasuredTitle}>Aerial orientation verification in progress</p>
          <p className={styles.unmeasuredCopy}>
            {venue.roof === 'retractable'
              ? `With the retractable roof closed, every seat at ${venue.name} is shaded. Open-roof field orientation has not been verified from aerial imagery yet, so we omit the compass instead of guessing.`
              : `We have not verified ${venue.name}'s exact home-to-center-field bearing from aerial imagery yet, so we omit the directional sun compass rather than display an unverified angle.`}
          </p>
        </div>
      </figure>
    );
  }

  // Measured NFL or MiLB Sun-Compass Field Diagram
  const topCompass = compassName(axisDeg);
  const bottomCompass = compassName(axisDeg + 180);
  const rightCompass = compassName(axisDeg + 90);
  const leftCompass = compassName(axisDeg + 270);

  // Determine directional shaded / sunny arc segments on radius ARC_R.
  interface DirectionalArc {
    key: string;
    startDeg: number;
    endDeg: number;
    tone: 'shaded' | 'sun';
    label: string;
    labelDeg: number;
  }
  const directionalArcs: DirectionalArc[] = [];

  if (isNfl && nflResult?.side) {
    const side = nflResult.side;
    if (side.clear) {
      const rightIsShaded = side.shadedSideline === rightCompass;
      directionalArcs.push(
        {
          key: 'right-sideline',
          startDeg: 45,
          endDeg: 135,
          tone: rightIsShaded ? 'shaded' : 'sun',
          label: rightIsShaded ? 'Shades first' : 'Faces sun',
          labelDeg: 90,
        },
        {
          key: 'left-sideline',
          startDeg: 225,
          endDeg: 315,
          tone: rightIsShaded ? 'sun' : 'shaded',
          label: rightIsShaded ? 'Faces sun' : 'Shades first',
          labelDeg: 270,
        },
      );
    }
    if (side.shadedEndZone) {
      const topIsShaded = side.shadedEndZone === topCompass;
      directionalArcs.push({
        key: 'shaded-ez',
        startDeg: topIsShaded ? -28 : 152,
        endDeg: topIsShaded ? 28 : 208,
        tone: 'shaded',
        label: 'Shaded EZ',
        labelDeg: topIsShaded ? 0 : 180,
      });
    }
    if (side.sunFacingEndZone) {
      const topIsSunny = side.sunFacingEndZone === topCompass;
      directionalArcs.push({
        key: 'sunny-ez',
        startDeg: topIsSunny ? -28 : 152,
        endDeg: topIsSunny ? 28 : 208,
        tone: 'sun',
        label: 'Sun-facing EZ',
        labelDeg: topIsSunny ? 0 : 180,
      });
    }
  } else if (!isNfl && milbResult?.sides) {
    const shadedSet = new Set(milbResult.sides);
    const has1B = shadedSet.has('first base side');
    const has3B = shadedSet.has('third base side');
    const hasHome = shadedSet.has('seating behind home plate');

    if (has1B) {
      directionalArcs.push({ key: '1b-shade', startDeg: 58, endDeg: 132, tone: 'shaded', label: '1B shades', labelDeg: 95 });
    } else if (has3B) {
      directionalArcs.push({ key: '1b-sun', startDeg: 58, endDeg: 132, tone: 'sun', label: '1B sun', labelDeg: 95 });
    }
    if (has3B) {
      directionalArcs.push({ key: '3b-shade', startDeg: 228, endDeg: 302, tone: 'shaded', label: '3B shades', labelDeg: 265 });
    } else if (has1B) {
      directionalArcs.push({ key: '3b-sun', startDeg: 228, endDeg: 302, tone: 'sun', label: '3B sun', labelDeg: 265 });
    }
    if (hasHome) {
      directionalArcs.push({ key: 'home-shade', startDeg: 146, endDeg: 214, tone: 'shaded', label: 'Home shades', labelDeg: 180 });
    }
  }

  const sunUpAtActive = Boolean(activeSample && activeSample.altitudeDeg > 0);
  const allNight = sunSamples.length > 0 && litSamples.length === 0;
  const activeClock =
    gameStart && activeSample
      ? formatLocalTime(new Date(gameStart.getTime() + activeSample.minutes * 60_000), venue.timezone)
      : '';
  const grassClipId = `${uid}-milb-grass`;

  return (
    <figure
      className={styles.card}
      aria-label={`${venue.name} field orientation and game-time sun compass`}
    >
      <div className={styles.header}>
        <div>
          <span className={styles.eyebrow}>
            {isNfl ? 'Field Axis & Sun Compass' : 'Ballpark Orientation & Sun Compass'}
          </span>
          <p className={styles.subline}>
            {venue.roof === 'retractable'
              ? 'Shown with roof open · closed roof shades all seats'
              : 'Measured aerial orientation · directional side guide'}
          </p>
        </div>
        {allNight ? (
          <span className={`${styles.badge} ${styles.badgeShaded}`}>Night game · All shaded</span>
        ) : sunUpAtActive && activeSample ? (
          <span className={`${styles.badge} ${styles.badgeSun}`}>
            {activeClock ? `${activeClock} · ` : ''}
            {Math.round(activeSample.altitudeDeg)}° alt
          </span>
        ) : (
          <span className={`${styles.badge} ${styles.badgeShaded}`}>Sun down</span>
        )}
      </div>

      {/* Game-phase sun progression pills */}
      {sunSamples.length > 1 && (
        <div className={styles.phaseBar} role="group" aria-label="Check sun position through the game">
          {sunSamples.map((sample, idx) => (
            <button
              key={sample.minutes}
              type="button"
              className={`${styles.phaseBtn} ${safePhaseIdx === idx ? styles.phaseBtnActive : ''}`}
              aria-pressed={safePhaseIdx === idx}
              onClick={() => setPhaseIdx(idx)}
            >
              {sample.label}
            </button>
          ))}
        </div>
      )}

      <svg
        className={styles.svg}
        viewBox={`-${VIEW_HALF} -${VIEW_HALF} ${VIEW_HALF * 2} ${VIEW_HALF * 2}`}
        role="img"
        aria-label={`${venue.name} ${isNfl ? 'football field' : 'baseball diamond'} sun compass diagram${activeClock ? ` at ${activeClock}` : ''}.`}
      >
        <defs>
          <clipPath id={grassClipId}>
            <path d={baseballField.outfieldGrassPath} />
          </clipPath>
        </defs>

        {/* Outer Sun-Path Compass Track */}
        <circle cx={0} cy={0} r={COMPASS_R} className={styles.compassRing} aria-hidden="true" />
        <g aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => {
            const deg = norm360(i * 30 - axisDeg);
            const major = i % 3 === 0;
            const [x1, y1] = bowlPolarToXY(COMPASS_R - (major ? 5 : 3), deg);
            const [x2, y2] = bowlPolarToXY(COMPASS_R + (major ? 5 : 3), deg);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={major ? styles.tickMajor : styles.tickMinor} />;
          })}

          {CARDINALS.map(({ label, bearing }) => {
            const theta = norm360(bearing - axisDeg);
            const [tx, ty] = bowlPolarToXY(COMPASS_R + (label === 'N' ? 25 : 22), theta);
            if (label === 'N') {
              const [tipX, tipY] = bowlPolarToXY(COMPASS_R + 10, theta);
              const [blX, blY] = bowlPolarToXY(COMPASS_R, theta - 2.8);
              const [brX, brY] = bowlPolarToXY(COMPASS_R, theta + 2.8);
              return (
                <g key={label}>
                  <polygon points={`${tipX},${tipY} ${blX},${blY} ${brX},${brY}`} className={styles.northArrow} />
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

        {/* Directional Shaded / Sunny Side Arcs */}
        <g aria-hidden="true">
          {directionalArcs.map((arc) => {
            const d = circularArcPath(ARC_R, arc.startDeg, arc.endDeg);
            return (
              <path
                key={arc.key}
                d={d}
                className={arc.tone === 'shaded' ? styles.arcShaded : styles.arcSun}
              />
            );
          })}
        </g>

        {/* Center Architectural Field Graphic */}
        {isNfl ? (
          <g aria-hidden="true">
            {/* Outer stadium bowl hairline */}
            <rect x={-96} y={-136} width={192} height={272} rx={58} className={styles.bowlOutline} />
            {/* 100-yd playing surface + two 10-yd end zones */}
            <rect x={-56} y={-106} width={112} height={212} rx={4} className={styles.footballTurf} />
            <rect x={-56} y={-106} width={112} height={20} className={styles.endZone} />
            <rect x={-56} y={86} width={112} height={20} className={styles.endZone} />

            {/* Every 10-yard line + hash marks */}
            {[-68, -51, -34, -17, 0, 17, 34, 51, 68].map((y, idx) => (
              <g key={y}>
                <line x1={-56} y1={y} x2={56} y2={y} className={idx === 4 ? styles.midfieldLine : styles.yardLine} />
                <line x1={-16} y1={y - 2} x2={-16} y2={y + 2} className={styles.hashMark} />
                <line x1={16} y1={y - 2} x2={16} y2={y + 2} className={styles.hashMark} />
              </g>
            ))}
            <line x1={-56} y1={-86} x2={56} y2={-86} className={styles.goalLine} />
            <line x1={-56} y1={86} x2={56} y2={86} className={styles.goalLine} />
            <rect x={-56} y={-106} width={112} height={212} rx={4} className={styles.fieldOutline} />

            {/* Compass-labeled sidelines & end zones */}
            <text x={0} y={-96} className={styles.endZoneText}>
              {shortCompass(topCompass)} END ZONE
            </text>
            <text x={0} y={96} className={styles.endZoneText}>
              {shortCompass(bottomCompass)} END ZONE
            </text>
            <text x={-76} y={0} transform="rotate(-90 -76 0)" className={styles.sidelineText}>
              {titleCase(leftCompass)} Sideline
            </text>
            <text x={76} y={0} transform="rotate(90 76 0)" className={styles.sidelineText}>
              {titleCase(rightCompass)} Sideline
            </text>
            <text x={0} y={0} className={styles.midfieldBadge}>50</text>
          </g>
        ) : (
          <g aria-hidden="true" transform="scale(1.18)">
            <path d={baseballField.outfieldGrassPath} className={styles.baseballGrass} />
            <g clipPath={`url(#${grassClipId})`}>
              {baseballField.stripeLines.map((line, i) => (
                <line
                  key={i}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  className={styles.baseballStripe}
                />
              ))}
            </g>
            <path d={baseballField.warningTrackPath} className={styles.baseballTrack} />
            <path d={baseballField.outfieldGrassPath} className={styles.baseballWall} />
            <path d={baseballField.infieldDirtPath} className={styles.baseballDirt} />
            <path d={baseballField.infieldGrassPath} className={styles.baseballGrass} />
            <line
              x1={baseballField.foulLineLF.x1}
              y1={baseballField.foulLineLF.y1}
              x2={baseballField.foulLineLF.x2}
              y2={baseballField.foulLineLF.y2}
              className={styles.foulLine}
            />
            <line
              x1={baseballField.foulLineRF.x1}
              y1={baseballField.foulLineRF.y1}
              x2={baseballField.foulLineRF.x2}
              y2={baseballField.foulLineRF.y2}
              className={styles.foulLine}
            />
            <circle cx={baseballField.mound[0]} cy={baseballField.mound[1]} r={5} className={styles.mound} />
            {[baseballField.firstBase, baseballField.secondBase, baseballField.thirdBase].map(([bx, by], i) => (
              <rect
                key={i}
                x={bx - 2.4}
                y={by - 2.4}
                width={4.8}
                height={4.8}
                transform={`rotate(45 ${bx} ${by})`}
                className={styles.base}
              />
            ))}
            {baseballField.labels.map((lbl) => (
              <text key={lbl.key} x={lbl.x} y={lbl.y} className={styles.baseballLabel}>
                {lbl.text}
              </text>
            ))}
          </g>
        )}

        {/* External Game-Window Sun Trajectory Arc & Live Sun Orb */}
        <g aria-hidden="true">
          {sunArcPath && <path d={sunArcPath} className={styles.sunArcTrack} />}
          {litSamples.map((pt) => (
            <circle
              key={pt.minutes}
              cx={pt.x}
              cy={pt.y}
              r={activeSample && pt.minutes === activeSample.minutes ? 0 : 3}
              className={styles.sunStepDot}
            />
          ))}
          {sunUpAtActive && activeSample && (() => {
            const [rx1, ry1] = bowlPolarToXY(COMPASS_R - SUN_ORB_R - 4, activeSample.thetaDeg);
            const [rx2, ry2] = bowlPolarToXY(COMPASS_R - SUN_ORB_R - 18, activeSample.thetaDeg);
            return (
              <g>
                <line x1={round2(rx1)} y1={round2(ry1)} x2={round2(rx2)} y2={round2(ry2)} className={styles.sunRay} />
                <circle cx={activeSample.x} cy={activeSample.y} r={SUN_ORB_R + 5} className={styles.sunHalo} />
                <circle cx={activeSample.x} cy={activeSample.y} r={SUN_ORB_R} className={styles.sunOrb} />
                <text x={activeSample.x} y={activeSample.y} className={styles.sunAltText}>
                  {Math.round(activeSample.altitudeDeg)}°
                </text>
              </g>
            );
          })()}
        </g>
      </svg>

      {/* Directional Key */}
      <ul className={styles.legend} aria-label="Sun compass key">
        <li>
          <span className={`${styles.swatch} ${styles.swatchShaded}`} aria-hidden="true" />
          Sun behind stand (shades first)
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.swatchSun}`} aria-hidden="true" />
          Facing sun
        </li>
        {!allNight && (
          <li>
            <span className={styles.swatchOrb} aria-hidden="true" />
            Game-window sun path
          </li>
        )}
      </ul>
    </figure>
  );
}
