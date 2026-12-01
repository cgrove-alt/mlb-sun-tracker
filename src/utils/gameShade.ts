/**
 * The fan's answer: every section's shade from first pitch to about three
 * hours later, in half-hour steps, with a confidence label and one plain
 * sentence ("Section 214A: shade from about the 4th inning.").
 *
 * Sun position: NREL SPA (solarPosition.ts). Shade: the row-level engine
 * (shadeEngine.ts) on the park's structure profile (stadiumStructures.ts).
 *
 * Confidence is a robustness test, not a guess. Every answer is recomputed
 * with the park's orientation moved by its measured ± error and with the
 * structure around the seats moved as far as its data could plausibly be off
 * (estimated heights and setbacks ±50%; measured ones ±10–20%; a back over
 * the rows of a stand with a deck moves with the deck's edge). If no
 * half-hour step changes, the answer is High; one or two steps, Medium;
 * more, Low.
 */
import type { DetailedSection } from '../types/stadium-complete';
import { genericStructure, getStadiumStructure, type StadiumStructure, type TierStructure } from '../data/stadiumStructures';
import { getSolarPosition } from './solarPosition';
import { DEFAULT_TREAD_FT, rowLight, shadedFraction, statusFor, type ParkEnvelope, type ShadeStatus, type StandProfile, type SunAngles } from './shadeEngine';

export const GAME_WINDOW_MINUTES = 180;
export const STEP_MINUTES = 30;
/** MLB's 2025 average nine-inning game took 2:38, about 17.6 minutes per inning. */
export const MINUTES_PER_INNING = 158 / 9;

export type Confidence = 'high' | 'medium' | 'low';

export interface ShadeSample {
  minutesFromStart: number;
  shadedFraction: number;
  status: ShadeStatus;
}

export interface SectionGameShade {
  sectionId: string;
  sectionName: string;
  tier: string;
  tierLabel: string;
  samples: ShadeSample[];
  confidence: Confidence;
  sentence: string;
  /** Concise front-vs-back row breakdown when rows differ meaningfully over the game. */
  rowSummary?: string;
}

export interface GameShadeInput {
  sections: readonly DetailedSection[];
  structure: StadiumStructure;
  /** Bearing from home plate to center field, and its ± error, degrees. */
  orientationDeg: number;
  orientationPrecisionDeg: number;
  latitude: number;
  longitude: number;
  firstPitch: Date;
}

export interface GameShadeResult {
  sun: Array<SunAngles & { minutesFromStart: number }>;
  sections: SectionGameShade[];
}

export function sampleOffsets(): number[] {
  const offsets: number[] = [];
  for (let m = 0; m <= GAME_WINDOW_MINUTES; m += STEP_MINUTES) offsets.push(m);
  return offsets;
}

const ordinal = (n: number) => {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]}`;
};

/** "the 4th inning" for a time after first pitch; null once the game is likely over. */
export function inningAt(minutesFromStart: number): string | null {
  const inning = Math.floor(minutesFromStart / MINUTES_PER_INNING) + 1;
  return inning <= 9 ? `the ${ordinal(inning)} inning` : null;
}

/** One plain sentence for a section's game. */
export function shadeSentence(label: string, samples: readonly ShadeSample[], sunDown: boolean): string {
  const statuses = samples.map((s) => s.status);
  if (sunDown) return `${label}: out of the sun all game (the sun is down).`;
  if (statuses.every((s) => s === 'shaded')) return `${label}: shaded the whole game.`;
  if (statuses.every((s) => s === 'sun')) return `${label}: in the sun the whole game.`;

  const firstShaded = statuses.indexOf('shaded');
  if (firstShaded === 0) {
    const lost = statuses.findIndex((s) => s !== 'shaded');
    const returned = statuses.findIndex((s, i) => i > lost && s === 'shaded');
    if (returned !== -1) {
      const dipKind = statuses.slice(lost, returned).includes('sun') ? 'sun' : 'partial shade';
      const dipStart = inningAt(samples[lost].minutesFromStart);
      const dipEnd = inningAt(samples[returned].minutesFromStart);
      if (dipStart && dipEnd && dipStart !== dipEnd) {
        return `${label}: shaded most of the game, with ${dipKind} around ${dipStart} to ${dipEnd}.`;
      }
      return dipStart
        ? `${label}: shaded most of the game, with brief ${dipKind} around ${dipStart}.`
        : `${label}: shaded most of the game.`;
    }
    const next = statuses[lost] === 'sun' ? 'sun' : 'partial shade';
    const when = inningAt(samples[lost].minutesFromStart);
    return when ? `${label}: shaded until about ${when}, then ${next}.` : `${label}: shaded until late in the game.`;
  }
  if (firstShaded > 0) {
    const lostAfter = statuses.findIndex((s, i) => i > firstShaded && s !== 'shaded');
    const when = inningAt(samples[firstShaded].minutesFromStart);
    if (lostAfter !== -1) {
      const after = statuses[lostAfter] === 'sun' ? 'sun' : 'partial shade';
      const until = inningAt(samples[lostAfter].minutesFromStart);
      if (when && until) return `${label}: shaded from about ${when} to ${until}, then ${after}.`;
      if (when) return `${label}: shaded from about ${when}, then ${after} late in the game.`;
      return `${label}: briefly shaded late in the game.`;
    }
    return when ? `${label}: shade from about ${when}.` : `${label}: shade arrives by the end of the game.`;
  }
  const firstPartial = statuses.indexOf('partial');
  if (firstPartial === 0) {
    const sun = statuses.indexOf('sun');
    if (sun === -1) return `${label}: partly shaded, with sun on some rows all game.`;
    const returned = statuses.findIndex((s, i) => i > sun && s === 'partial');
    const until = inningAt(samples[sun].minutesFromStart);
    if (returned !== -1) {
      return until
        ? `${label}: partly shaded, with direct sun around ${until}.`
        : `${label}: partly shaded, with brief sun mid-game.`;
    }
    return until ? `${label}: partly shaded until about ${until}, then sun.` : `${label}: partly shaded until late in the game.`;
  }
  const sunAgain = statuses.findIndex((s, i) => i > firstPartial && s === 'sun');
  const when = inningAt(samples[firstPartial].minutesFromStart);
  if (sunAgain !== -1) {
    return when
      ? `${label}: mostly in the sun, with brief partial shade around ${when}.`
      : `${label}: mostly in the sun.`;
  }
  return when ? `${label}: partial shade from about ${when}.` : `${label}: mostly in the sun.`;
}

function describeRowBand(
  startRow: number,
  endRow: number,
  rowTrajectories: readonly (readonly ('sun' | 'shade')[])[],
  offsets: readonly number[],
): string {
  const rowLabel = startRow === endRow ? `Row ${startRow}` : `Rows ${startRow}–${endRow}`;
  const mid = rowTrajectories[Math.floor((startRow - 1 + endRow - 1) / 2)];
  const shadedSteps = mid.filter((l) => l === 'shade').length;
  if (shadedSteps === mid.length) return `${rowLabel} shaded all game`;
  if (shadedSteps === 0) return `${rowLabel} in the sun all game`;
  const firstShade = mid.indexOf('shade');
  if (firstShade === 0) {
    const firstSun = mid.indexOf('sun');
    const when = inningAt(offsets[firstSun]);
    return when ? `${rowLabel} shaded until about ${when}` : `${rowLabel} shaded most of the game`;
  }
  const when = inningAt(offsets[firstShade]);
  return when ? `${rowLabel} shade from about ${when}` : `${rowLabel} in the sun until late`;
}

/**
 * Concise front-vs-back row breakdown when a section has meaningful variation
 * across its rows (e.g. back rows tucked under an overhang vs sunny front rows).
 */
export function buildRowSummary(
  stand: StandProfile,
  faces: readonly number[],
  park: StadiumStructure['park'],
  sun: readonly (SunAngles & { minutesFromStart: number })[],
  sunDown: boolean,
): string | undefined {
  const rowCount = Math.max(1, Math.round(stand.rows));
  if (sunDown || park.roof === 'fixed' || rowCount < 4) return undefined;

  // For each row (0 = front row 1, rowCount - 1 = back row N) and each sample,
  // consider the row shaded when at least half of the section's faces shade it.
  const perStep = sun.map((s) => {
    const faceLights = faces.map((face) => rowLight(stand, face, park, s));
    return Array.from({ length: rowCount }, (_, r) => {
      const shadedCount = faceLights.reduce((acc, fl) => acc + (fl[r] === 'shade' ? 1 : 0), 0);
      return shadedCount * 2 >= faceLights.length ? ('shade' as const) : ('sun' as const);
    });
  });

  const rowTrajectories: ('sun' | 'shade')[][] = Array.from({ length: rowCount }, (_, r) =>
    perStep.map((step) => step[r]),
  );

  // Compare front row vs back row shaded-step counts; skip if nearly uniform.
  const shadedCounts = rowTrajectories.map((traj) => traj.filter((l) => l === 'shade').length);
  const minSteps = Math.min(...shadedCounts);
  const maxSteps = Math.max(...shadedCounts);
  if (maxSteps - minSteps < 2) return undefined;

  const offsets = sun.map((s) => s.minutesFromStart);
  // Find the split point separating back rows with the strongest shade from front rows.
  const backTarget = shadedCounts[rowCount - 1];
  let splitIdx = rowCount - 1;
  while (splitIdx > 0 && Math.abs(shadedCounts[splitIdx - 1] - backTarget) <= 1) {
    splitIdx -= 1;
  }
  if (splitIdx <= 0 || splitIdx >= rowCount) return undefined;

  const backDesc = describeRowBand(splitIdx + 1, rowCount, rowTrajectories, offsets);
  const frontDesc = describeRowBand(1, splitIdx, rowTrajectories, offsets);
  if (backDesc === frontDesc) return undefined;
  return `${backDesc} · ${frontDesc}`;
}

/**
 * The section's stand profile: its tier's, with the club map's row count when
 * the tier uses it (`mapRows`), and any section-specific changes on top. In a
 * tier whose sections share a front line (`backFromFront`), a section's back
 * that is the tier's keeps the tier's distance from the front row.
 */
export function standFor(
  structure: StadiumStructure,
  sectionId: string,
  mapRows?: number,
): { tierKey: string; tier: TierStructure; stand: StandProfile } | null {
  const tierKey = structure.tierOf(sectionId);
  if (!tierKey) return null;
  const tier = structure.tiers[tierKey];
  if (!tier) return null;
  const override = tier.sections?.[sectionId];
  const rows = tier.rowsFromMap && mapRows ? mapRows : tier.stand.rows;
  const stand: StandProfile = { ...tier.stand, rows, ...override };
  if (override?.noCover) delete stand.overhang;
  // Shorter sections whose rows end before the tier's overhang lip are uncovered.
  if (stand.overhang && stand.overhang.coveredFromRow > stand.rows) {
    delete stand.overhang;
  }
  // Its back where the tier's stands, measured from the front row.
  if (tier.backFromFront && override?.backSetbackFt === undefined) {
    stand.backSetbackFt = (tier.stand.backSetbackFt ?? 0) + (tier.stand.rows - stand.rows) * (stand.treadFt ?? DEFAULT_TREAD_FT);
  }
  return { tierKey, tier, stand };
}

/** The same stand with no deck overhead, and with one over its back half. */
function coverAlternatives(stand: StandProfile): StandProfile[] {
  const rise = (stand.treadFt ?? 2.75) * Math.tan((stand.rakeDeg * Math.PI) / 180);
  const halfway = Math.max(1, Math.ceil(stand.rows / 2));
  const { overhang: _omit, ...open } = stand;
  return [
    open,
    {
      ...stand,
      overhang: {
        coveredFromRow: halfway,
        soffitHeightFt: stand.frontRowHeightFt + (stand.rows - 1) * rise + 8,
      },
    },
  ];
}

/**
 * The structure around the seats moved by `factor`: how far the back wall and
 * the deck's underside and front rise above the front row, how far back the structure
 * stands and how far the deck reaches out. Scaling every height together
 * would barely change the geometry that matters; this changes the structure
 * relative to the seats.
 */
function perturbStructure(stand: StandProfile, heightFactor: number, setbackFactor: number): StandProfile {
  const base = stand.frontRowHeightFt;
  return {
    ...stand,
    backHeightFt: base + (stand.backHeightFt - base) * heightFactor,
    backSetbackFt: movedSetback(stand, setbackFactor),
    deckFrontFt: stand.deckFrontFt === undefined ? undefined : base + (stand.deckFrontFt - base) * heightFactor,
    overhang: stand.overhang
      ? {
          ...stand.overhang,
          soffitHeightFt: base + (stand.overhang.soffitHeightFt - base) * heightFactor,
          reachFt: stand.overhang.reachFt === undefined ? undefined : stand.overhang.reachFt * setbackFactor,
        }
      : undefined,
  };
}

/**
 * The back's setback with its distance from what it stands on moved by
 * `factor`. That is the last row, except for a back over the rows of a stand
 * with a deck: it stands on that deck (its front, or the deck above), so it
 * keeps its place relative to the deck's edge and moves with it, the way the
 * deck's reach is moved. A share of its distance from the last row would
 * slide it rows past that edge, out over the open rows.
 */
function movedSetback(stand: StandProfile, factor: number): number | undefined {
  const setback = stand.backSetbackFt;
  if (setback === undefined) return undefined;
  if (setback >= 0 || !stand.overhang) return setback * factor;
  // The deck's edge, in feet behind the last row (negative: in front of it),
  // before and after its reach is moved.
  const tread = stand.treadFt ?? DEFAULT_TREAD_FT;
  const coveredDepth = (Math.max(1, Math.round(stand.rows)) - Math.max(1, stand.overhang.coveredFromRow) + 1) * tread;
  const reach = stand.overhang.reachFt ?? 0;
  const edge = -(coveredDepth + reach);
  const movedEdge = -(coveredDepth + reach * factor);
  return movedEdge + (setback - edge) * factor;
}

/** Bearing from home plate to a section, for parks without stand directions. */
function bearingFromHome(section: DetailedSection, orientationDeg: number): number {
  return (((orientationDeg + 90 - section.baseAngle - section.angleSpan / 2) % 360) + 360) % 360;
}

export function computeGameShade(input: GameShadeInput): GameShadeResult {
  const offsets = sampleOffsets();
  const sun = offsets.map((minutesFromStart) => {
    const p = getSolarPosition(
      new Date(input.firstPitch.getTime() + minutesFromStart * 60000),
      input.latitude,
      input.longitude,
    );
    return { minutesFromStart, azimuthDeg: p.azimuthDegrees, altitudeDeg: p.altitudeDegrees };
  });
  const sunDown = sun.every((s) => s.altitudeDeg <= 0);
  const park = input.structure.park;

  const sections: SectionGameShade[] = [];
  for (const section of input.sections) {
    const resolved = standFor(input.structure, section.id, section.rows?.length);
    if (!resolved) continue;
    const { tierKey, tier, stand } = resolved;
    const facing = section.standCompass ?? bearingFromHome(section, input.orientationDeg);
    // Where the rows bend across the section, each face (an equal share of
    // it) gets its own shade; the section's is their mean.
    const faces = section.standFaces?.length ? section.standFaces : [facing];

    // The share of the section in shade, with every face turned by `turnDeg`.
    const fraction = (standUsed: StandProfile, turnDeg: number, s: SunAngles, rimScale = 1) =>
      faces.reduce((sum, face) => sum + shadedFraction(rowLight(
        standUsed,
        face + turnDeg,
        { ...park, farRimHeightFt: park.farRimHeightFt * rimScale },
        s,
      )), 0) / faces.length;
    const run = (standUsed: StandProfile, turnDeg: number, rimScale = 1) =>
      sun.map((s) => statusFor(fraction(standUsed, turnDeg, s, rimScale)));

    const fractions = sun.map((s) => fraction(stand, 0, s));
    const base = fractions.map(statusFor);

    // How far the structure could plausibly be off: estimated heights and
    // setbacks ±50%, measured ones ±10% and ±20%.
    const e = tier.heightsSourced ? 0.1 : 0.5;
    const setbackError = tier.heightsSourced ? 0.2 : 0.5;
    const precision = input.orientationPrecisionDeg;
    const variants = [
      run(stand, precision),
      run(stand, -precision),
      run(perturbStructure(stand, 1 + e, 1), 0, 1 + e),
      run(perturbStructure(stand, 1 - e, 1), 0, 1 - e),
      run(perturbStructure(stand, 1, 1 + setbackError), 0),
      run(perturbStructure(stand, 1, 1 - setbackError), 0),
      // When no source says which rows are covered, try both.
      ...(tier.coverSourced ? [] : coverAlternatives(stand).map((alt) => run(alt, 0))),
    ];
    const unstableSteps = base.filter((status, i) => variants.some((v) => v[i] !== status)).length;
    const confidence: Confidence = unstableSteps === 0 ? 'high' : unstableSteps <= 2 ? 'medium' : 'low';

    const samples = offsets.map((minutesFromStart, i) => ({
      minutesFromStart,
      shadedFraction: fractions[i],
      status: base[i],
    }));
    const rowSummary = buildRowSummary(stand, faces, park, sun, sunDown);
    sections.push({
      sectionId: section.id,
      sectionName: section.name,
      tier: tierKey,
      tierLabel: tier.label,
      samples,
      confidence,
      sentence: shadeSentence(`Section ${section.id}`, samples, sunDown),
      ...(rowSummary ? { rowSummary } : {}),
    });
  }
  return { sun, sections };
}

export interface RowLightState {
  /** 1-based row number (1 = front row closest to field). */
  row: number;
  /** True when the row is in direct sun; false when shaded. */
  lit: boolean;
}

export type StandProvenance = 'lidar' | 'sourced' | 'estimated';

export interface CrossSectionStandMetrics {
  rows: number;
  frontHeightFt: number;
  rakeDeg: number;
  rowDepthFt: number;
  coveredFromRow?: number;
  soffitHeightFt?: number;
  overhangReachFt: number;
  deckFrontFt?: number;
  backWallHeightFt: number;
  backSetbackFt: number;
}

export interface SectionCrossSectionSnapshot {
  parkId: string;
  sectionId: string;
  sectionName: string;
  tierKey: string;
  tierLabel: string;
  roof: ParkEnvelope['roof'];
  farRimHeightFt: number;
  fieldCrossingFt: number;
  stand: StandProfile;
  metrics: CrossSectionStandMetrics;
  /** Outward compass bearing(s) the stand's back faces. */
  facesDeg: readonly number[];
  primaryFaceDeg: number;
  /** Row-by-row light states 1..rows from shadeEngine.rowLight(). */
  rowStates: RowLightState[];
  shadedRowCount: number;
  sunlitRowCount: number;
  /** First 1-based row from which all remaining back rows are shaded, or null if back row is sunlit. */
  shadedFromRow: number | null;
  sunAltitudeDeg: number;
  sunAzimuthDeg: number;
  /** True when sun is behind the stand (within 90° of the stand's back normal). */
  sunBehindStand: boolean;
  /** In-plane cross-section sun elevation angle: atan(tan(alt) / |cos(psi)|), degrees (0–90). */
  effectiveAltitudeDeg: number;
  /** True when the sun is at or below the horizon. */
  sunDown: boolean;
  provenance: StandProvenance;
  provenanceLabel: string;
}

const CROSS_SECTION_DEG = Math.PI / 180;

function crossSectionAngleBetween(a: number, b: number): number {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

function classifyProvenance(tier: TierStructure): { provenance: StandProvenance; provenanceLabel: string } {
  const hasLidarSource = tier.sources.some((src) => /lidar/i.test(src));
  if (tier.heightsSourced && hasLidarSource) {
    return { provenance: 'lidar', provenanceLabel: 'USGS Lidar Stand Profile' };
  }
  if (tier.coverSourced || tier.heightsSourced) {
    return { provenance: 'sourced', provenanceLabel: 'Verified Overhang Data' };
  }
  return { provenance: 'estimated', provenanceLabel: 'Estimated Stand Profile' };
}

/**
 * Compute an exact 2D architectural cross-section snapshot for one MLB section
 * at a given solar position, using `standFor()` and `shadeEngine.rowLight()`
 * directly with zero duplicated shading physics.
 */
export function computeSectionCrossSection(
  park: { id: string; orientation: number; roof: ParkEnvelope['roof'] },
  section: DetailedSection,
  sun: SunAngles,
  structureOverride?: StadiumStructure,
): SectionCrossSectionSnapshot | null {
  const structure =
    structureOverride ??
    getStadiumStructure(park.id) ??
    genericStructure(park.id, park.roof, [section]);
  const resolved = standFor(structure, section.id, section.rows?.length);
  if (!resolved) return null;

  const { tierKey, tier, stand } = resolved;
  const rows = Math.max(1, Math.round(stand.rows));
  const facing = section.standCompass ?? bearingFromHome(section, park.orientation);
  const facesDeg = section.standFaces?.length ? section.standFaces : [facing];
  const primaryFaceDeg = facesDeg[Math.floor(facesDeg.length / 2)];

  const faceLights = facesDeg.map((face) => rowLight(stand, face, structure.park, sun));
  const rowStates: RowLightState[] = Array.from({ length: rows }, (_, idx) => {
    const shadedVotes = faceLights.reduce((acc, fl) => acc + (fl[idx] === 'shade' ? 1 : 0), 0);
    const isShaded = shadedVotes * 2 >= faceLights.length;
    return { row: idx + 1, lit: !isShaded };
  });

  const shadedRowCount = rowStates.filter((r) => !r.lit).length;
  const sunlitRowCount = rows - shadedRowCount;

  // Earliest contiguous back-row shade start (e.g., Rows 14–22 shaded -> 14).
  let shadedFromRow: number | null = null;
  if (!rowStates[rows - 1].lit) {
    let idx = rows - 1;
    while (idx > 0 && !rowStates[idx - 1].lit) idx -= 1;
    shadedFromRow = idx + 1;
  }

  const sunDown = sun.altitudeDeg <= 0;
  const psiRad = crossSectionAngleBetween(sun.azimuthDeg, primaryFaceDeg) * CROSS_SECTION_DEG;
  const cosPsi = Math.cos(psiRad);
  const sunBehindStand = cosPsi > 0;
  const effectiveAltitudeDeg = sunDown
    ? 0
    : (Math.atan(Math.tan(sun.altitudeDeg * CROSS_SECTION_DEG) / Math.max(Math.abs(cosPsi), 1e-9)) * 180) / Math.PI;

  const { provenance, provenanceLabel } = classifyProvenance(tier);
  const metrics: CrossSectionStandMetrics = {
    rows,
    frontHeightFt: stand.frontRowHeightFt,
    rakeDeg: stand.rakeDeg,
    rowDepthFt: stand.treadFt ?? DEFAULT_TREAD_FT,
    coveredFromRow: stand.overhang?.coveredFromRow,
    soffitHeightFt: stand.overhang?.soffitHeightFt,
    overhangReachFt: stand.overhang?.reachFt ?? 0,
    deckFrontFt: stand.deckFrontFt,
    backWallHeightFt: stand.backHeightFt,
    backSetbackFt: stand.backSetbackFt ?? 0,
  };

  return {
    parkId: park.id,
    sectionId: section.id,
    sectionName: section.name,
    tierKey,
    tierLabel: tier.label,
    roof: structure.park.roof,
    farRimHeightFt: structure.park.farRimHeightFt,
    fieldCrossingFt: structure.park.fieldCrossingFt,
    stand,
    metrics,
    facesDeg,
    primaryFaceDeg,
    rowStates,
    shadedRowCount,
    sunlitRowCount,
    shadedFromRow,
    sunAltitudeDeg: sun.altitudeDeg,
    sunAzimuthDeg: sun.azimuthDeg,
    sunBehindStand,
    effectiveAltitudeDeg,
    sunDown,
    provenance,
    provenanceLabel,
  };
}
