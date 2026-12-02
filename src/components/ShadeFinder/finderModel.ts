/**
 * Pure helpers for the shade finder: share links, parametric architectural
 * bowl layout, spatial section grid grouping, sun vector, section
 * filtering/ranking, and game labels. Kept free of React so they can be tested.
 */
import type { DetailedSection } from '../../types/stadium-complete';
import type { SectionGameShade } from '../../utils/gameShade';
import type { MLBGame } from '../../services/mlbApi';
import { statusFor } from '../../utils/shadeEngine';
import {
  genericStructure,
  getStadiumStructure,
  type StadiumStructure,
} from '../../data/stadiumStructures';
import {
  getParkDeckRingManifest,
  isPrimaryPublicSection,
  resolvePrimarySectionId,
  type DeckTabConfig,
} from '../../data/mlbDeckRings';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

export interface ShareParams {
  gamePk?: number;
  sectionId?: string;
  date?: string;
  time?: string;
}

/**
 * `https://theshadium.com/stadium/yankees?game=852989&section=214A`
 * or for custom date/time:
 * `https://theshadium.com/stadium/yankees?date=2026-07-15&time=13:05&section=214A`
 */
export function buildShareUrl(
  origin: string,
  stadiumId: string,
  gamePk?: number,
  sectionId?: string,
  custom?: { date?: string; time?: string },
): string {
  const params = new URLSearchParams();
  if (gamePk) {
    params.set('game', String(gamePk));
  } else if (custom?.date && DATE_RE.test(custom.date) && custom?.time && TIME_RE.test(custom.time)) {
    params.set('date', custom.date);
    params.set('time', custom.time);
  }
  if (sectionId) params.set('section', sectionId);
  const query = params.toString();
  return `${origin}/stadium/${stadiumId}${query ? `?${query}` : ''}`;
}

export function parseShareParams(search: string): ShareParams {
  const params = new URLSearchParams(search);
  const game = Number(params.get('game'));
  const section = params.get('section')?.trim();
  const date = params.get('date')?.trim();
  const time = params.get('time')?.trim();
  const parsed: ShareParams = {
    gamePk: Number.isInteger(game) && game > 0 ? game : undefined,
    sectionId: section ? section.toUpperCase() : undefined,
  };
  if (date && DATE_RE.test(date)) parsed.date = date;
  if (time && TIME_RE.test(time)) parsed.time = time;
  return parsed;
}

/**
 * Default preview date when no MLB games are scheduled (off-season).
 * During MLB season (Apr–Sep) returns today in the park's timezone; during
 * off-season (Oct–Mar) returns the first Saturday of July in the upcoming season
 * so fans see meaningful summer baseball sun angles instead of winter sun.
 */
export function defaultSummerGameDate(now: Date = new Date(), timeZone = 'America/New_York'): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const year = Number(parts.find((p) => p.type === 'year')?.value ?? now.getUTCFullYear());
  const month = Number(parts.find((p) => p.type === 'month')?.value ?? now.getUTCMonth() + 1);
  const day = Number(parts.find((p) => p.type === 'day')?.value ?? now.getUTCDate());

  if (month >= 4 && month <= 9) {
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }
  const targetYear = month >= 10 ? year + 1 : year;
  // Find first Saturday of July in targetYear (UTC calendar date is timezone-agnostic).
  const july1 = new Date(Date.UTC(targetYear, 6, 1));
  const offsetToSaturday = (6 - july1.getUTCDay() + 7) % 7;
  const satDay = 1 + offsetToSaturday;
  return `${targetYear}-07-${String(satDay).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Geometry & Polar Coordinate Utilities (Engine-independent rounded coords)
// ---------------------------------------------------------------------------

const round2 = (n: number): number => Math.round(n * 100) / 100;
const round3 = (n: number): number => Math.round(n * 1000) / 1000;

/**
 * Unit vector pointing FROM the field center TOWARD a compass bearing in the
 * map coordinate frame (where center field `orientationDeg` points UP `(0, -1)`
 * and clockwise bearings rotate clockwise on screen).
 */
export function compassVectorInMapFrame(bearingDeg: number, orientationDeg: number): { dx: number; dy: number } {
  const rad = ((bearingDeg - orientationDeg) * Math.PI) / 180;
  return { dx: Math.sin(rad), dy: -Math.cos(rad) };
}

/** Convert bowl polar `(r, thetaDeg)` (0° = CF up, 90° = 1B right, 180° = Home down, 270° = 3B left) to SVG `(x, y)`. */
export function bowlPolarToXY(r: number, thetaDeg: number): [number, number] {
  const rad = (thetaDeg * Math.PI) / 180;
  return [round2(r * Math.sin(rad)), round2(-r * Math.cos(rad))];
}

/** Normalized angle in [0, 360). */
function norm360(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/** Signed angle in (-180, 180], where 0 = CF, +90 = 1B, -90 = 3B, ±180 = Home. */
export function relativeBearingFromCF(section: DetailedSection, orientationDeg: number): number {
  const bearing = norm360(orientationDeg + 90 - section.baseAngle - section.angleSpan / 2);
  const diff = norm360(bearing - orientationDeg);
  return diff > 180 ? diff - 360 : diff;
}

/** Build an SVG annular-arc wedge path sweeping clockwise from `startDeg` to `endDeg`. */
export function annularWedgePath(
  rIn: number,
  rOut: number,
  startDeg: number,
  endDeg: number,
): string {
  const span = Math.max(0.1, endDeg - startDeg);
  const large = span > 180 ? 1 : 0;
  const [x0o, y0o] = bowlPolarToXY(rOut, startDeg);
  const [x1o, y1o] = bowlPolarToXY(rOut, endDeg);
  const [x1i, y1i] = bowlPolarToXY(rIn, endDeg);
  const [x0i, y0i] = bowlPolarToXY(rIn, startDeg);
  const ro = round2(rOut);
  const ri = round2(rIn);
  return `M ${x0o} ${y0o} A ${ro} ${ro} 0 ${large} 1 ${x1o} ${y1o} L ${x1i} ${y1i} A ${ri} ${ri} 0 ${large} 0 ${x0i} ${y0i} Z`;
}

/** Build an open circular arc SVG path sweeping clockwise from `startDeg` to `endDeg`. */
export function circularArcPath(r: number, startDeg: number, endDeg: number): string {
  const span = Math.max(0.1, endDeg - startDeg);
  const large = span > 180 ? 1 : 0;
  const [x0, y0] = bowlPolarToXY(r, startDeg);
  const [x1, y1] = bowlPolarToXY(r, endDeg);
  const rr = round2(r);
  return `M ${x0} ${y0} A ${rr} ${rr} 0 ${large} 1 ${x1} ${y1}`;
}

/** Compact section label suitable for rendering inside a wedge. */
export function compactSectionLabel(id: string): string {
  if (id.length <= 5) return id;
  if (/^SEC(\d+[A-Z]*)$/i.test(id)) return id.slice(3);
  if (/^CLUB(\d+[A-Z]*)$/i.test(id)) return `C${id.slice(4)}`;
  if (/^HPBX(\d+[A-Z]*)$/i.test(id)) return `HP${id.slice(4)}`;
  if (/^HPC(\d+[A-Z]*)$/i.test(id)) return `HP${id.slice(3)}`;
  if (/^SUITE(\d+[A-Z]*)$/i.test(id)) return `S${id.slice(5)}`;
  const words = id.split(/[\s-]+/).filter(Boolean);
  if (words.length >= 2) {
    return words.map((w) => w[0]).join('').slice(0, 4).toUpperCase();
  }
  return id.slice(0, 5);
}

// ---------------------------------------------------------------------------
// Architectural Parametric Bowl Constants & Types
// ---------------------------------------------------------------------------

export const BOWL_FIELD_R = 102;
export const BOWL_INNER_R = 114;
export const BOWL_OUTER_R = 232;
/** Strictly > BOWL_OUTER_R * 1.18 (= 273.76) so sun orb NEVER collides with seats. */
export const BOWL_COMPASS_R = 278;
export const BOWL_SUN_ORB_R = 11;
export const BOWL_VIEW_HALF = 324;

export interface ArchitecturalWedge {
  id: string;
  label: string;
  deckId: string;
  ringId: string;
  ringLabel: string;
  radialBand: number;
  rIn: number;
  rOut: number;
  /** Monotonic unwrapped clockwise degrees (0° = CF up, 90° = 1B right, 180° = Home down, 270° = 3B left). */
  startDeg: number;
  endDeg: number;
  midDeg: number;
  /** Arc span in degrees (`endDeg - startDeg`). */
  spanDeg: number;
  /** True SVG annular-arc path `d`. */
  path: string;
  /** Center point of the wedge in SVG coordinates. */
  cx: number;
  cy: number;
  /** Approximate arc width in SVG units at mid-radius. */
  arcWidth: number;
  /** Radial thickness in SVG units (`rOut - rIn`). */
  radialDepth: number;
  /** Label rotation angle in degrees (kept right-side up in [-90, 90]). */
  labelRotateDeg: number;
  /** Suggested font size in SVG units when individual section labels are displayed. */
  labelFontSize: number;
  /** True when the wedge is selected as a non-overlapping anchor callout in All-Decks overview. */
  showInOverview: boolean;
  /** Signed relative bearing from CF (-180..180) used for side filters. */
  relCFDeg: number;
}

export interface ArchitecturalRingGuide {
  ringId: string;
  deckId: string;
  label: string;
  radialBand: number;
  rIn: number;
  rOut: number;
  sectionCount: number;
}

export interface ArchitecturalDeckTab extends DeckTabConfig {
  sectionCount: number;
}

export interface ArchitecturalFieldGeometry {
  /** Radius of the curved outfield wall centered at (0, 0). */
  wallR: number;
  /** Outfield grass wedge path from home plate to curved wall. */
  outfieldGrassPath: string;
  /** Warning track arc path just inside the outfield wall. */
  warningTrackPath: string;
  /** Subtle mowed grass stripe clip/lines inside outfield. */
  stripeLines: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  /** Infield dirt arc + home plate apron path. */
  infieldDirtPath: string;
  /** Infield grass diamond cutout path. */
  infieldGrassPath: string;
  /** Foul lines from home plate to LF and RF foul poles. */
  foulLineLF: { x1: number; y1: number; x2: number; y2: number };
  foulLineRF: { x1: number; y1: number; x2: number; y2: number };
  /** Exact coordinates for Home, 1B, 2B, 3B, pitcher's mound. */
  home: [number, number];
  firstBase: [number, number];
  secondBase: [number, number];
  thirdBase: [number, number];
  mound: [number, number];
  /** Clean non-overlapping field labels. */
  labels: FieldLabel[];
}

export interface ArchitecturalBowlLayout {
  parkId: string;
  roof: 'open' | 'retractable' | 'fixed';
  activeDeckId: string;
  viewBox: string;
  bounds: { minX: number; minY: number; width: number; height: number };
  /** Max outer radius of any rendered seating wedge (always <= BOWL_OUTER_R). */
  bowlOuterR: number;
  /** Radius of the external sun-path compass ring (always >= bowlOuterR * 1.18). */
  compassRingR: number;
  decks: ArchitecturalDeckTab[];
  rings: ArchitecturalRingGuide[];
  wedges: ArchitecturalWedge[];
  /** Lookup from any section ID (including excluded aliases like Fenway D15 or Yankees 120AW) to its primary wedge ID. */
  resolveWedgeId: (sectionId: string) => string | undefined;
  field: ArchitecturalFieldGeometry;
}

interface RawBandItem {
  section: DetailedSection;
  deckId: string;
  ringId: string;
  ringLabel: string;
  radialBand: number;
  theta360: number;
  relCFDeg: number;
}

const RUN_GAP_THRESHOLD_DEG = 20;
const MIN_RUN_GAP_DEG = 3.5;
const MIN_WEDGE_DEG = 3.0;
const MAX_WEDGE_DEG = 14.0;
const RADIAL_GAP = 4.5;

/** Build regulation-proportioned architectural baseball field geometry centered inside rField = 102. */
export function buildArchitecturalFieldGeometry(): ArchitecturalFieldGeometry {
  const wallR = BOWL_FIELD_R;
  const hpY = 66;
  // Intersection of 45° foul lines from (0, hpY) with circle x^2 + y^2 = wallR^2:
  // t^2 + (hpY - t)^2 = wallR^2 => 2t^2 - 2*hpY*t + (hpY^2 - wallR^2) = 0
  const tPole = (hpY + Math.sqrt(2 * wallR * wallR - hpY * hpY)) / 2;
  const poleX = round2(tPole);
  const poleY = round2(hpY - tPole);

  const trackR = wallR - 7.5;
  const tTrack = (hpY + Math.sqrt(2 * trackR * trackR - hpY * hpY)) / 2;
  const trackX = round2(tTrack);
  const trackY = round2(hpY - tTrack);

  // Outfield grass wedge + curved wall (clockwise from LF pole to RF pole along circle wallR)
  const outfieldGrassPath = `M 0 ${hpY} L ${-poleX} ${poleY} A ${wallR} ${wallR} 0 0 1 ${poleX} ${poleY} Z`;
  const warningTrackPath =
    `M ${-poleX} ${poleY} A ${wallR} ${wallR} 0 0 1 ${poleX} ${poleY} ` +
    `L ${trackX} ${trackY} A ${trackR} ${trackR} 0 0 0 ${-trackX} ${trackY} Z`;

  // Infield diamond: 90 ft bases scaled to 38 units (~26.8 along diagonal)
  const d = 26.8;
  const home: [number, number] = [0, hpY];
  const firstBase: [number, number] = [round2(d), round2(hpY - d)];
  const secondBase: [number, number] = [0, round2(hpY - 2 * d)];
  const thirdBase: [number, number] = [round2(-d), round2(hpY - d)];
  const mound: [number, number] = [0, round2(hpY - 25.5)];

  // Infield dirt arc (95 ft radius centered at pitcher's mound -> ~40.5 SVG units)
  const dirtArcR = 41.5;
  const dirtStartX = round2(d + 8.5);
  const dirtStartY = round2(hpY - d - 8.5);
  const infieldDirtPath =
    `M 0 ${round2(hpY + 6)} ` +
    `L ${-dirtStartX} ${dirtStartY} ` +
    `A ${dirtArcR} ${dirtArcR} 0 0 1 ${dirtStartX} ${dirtStartY} ` +
    `Z`;

  // Infield grass diamond (slightly inset inside the basepaths)
  const gInset = 4.2;
  const infieldGrassPath =
    `M 0 ${round2(hpY - gInset * 1.4)} ` +
    `L ${round2(d - gInset)} ${round2(hpY - d)} ` +
    `L 0 ${round2(hpY - 2 * d + gInset * 1.4)} ` +
    `L ${round2(-(d - gInset))} ${round2(hpY - d)} Z`;

  // Subtle horizontal mowing stripes clipped to outfield grass in SVG
  const stripeLines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
  for (let y = -94; y <= 54; y += 14) {
    stripeLines.push({ x1: -wallR, y1: y, x2: wallR, y2: y });
  }

  const labels: FieldLabel[] = [
    { key: 'CF', text: 'CF', x: 0, y: -74 },
    { key: 'LF', text: 'LF', x: -56, y: -32 },
    { key: 'RF', text: 'RF', x: 56, y: -32 },
    { key: '3B', text: '3B', x: -42, y: 39 },
    { key: '1B', text: '1B', x: 42, y: 39 },
    { key: 'HOME', text: 'HOME', x: 0, y: 84 },
  ];

  return {
    wallR,
    outfieldGrassPath,
    warningTrackPath,
    stripeLines,
    infieldDirtPath,
    infieldGrassPath,
    foulLineLF: { x1: 0, y1: hpY, x2: -poleX, y2: poleY },
    foulLineRF: { x1: 0, y1: hpY, x2: poleX, y2: poleY },
    home,
    firstBase,
    secondBase,
    thirdBase,
    mound,
    labels,
  };
}

/**
 * Allocate strictly non-overlapping clockwise angular intervals `[startDeg, endDeg]`
 * for all items sharing one concentric `radialBand`, preserving real architectural
 * gaps (like the center-field batter's eye and open outfield).
 */
function allocateBandAngles(
  items: readonly RawBandItem[],
): Array<{ item: RawBandItem; startDeg: number; endDeg: number }> {
  const n = items.length;
  if (n === 0) return [];
  if (n === 1) {
    const t = items[0].theta360;
    return [{ item: items[0], startDeg: t - 7, endDeg: t + 7 }];
  }

  const sorted = [...items].sort(
    (a, b) => a.theta360 - b.theta360 || a.section.id.localeCompare(b.section.id, undefined, { numeric: true }),
  );

  // Circular gaps between consecutive sorted items
  let maxGap = -1;
  let cutIdx = 0;
  for (let i = 0; i < n; i++) {
    const next = (i + 1) % n;
    const gap = norm360(sorted[next].theta360 - sorted[i].theta360);
    if (gap > maxGap) {
      maxGap = gap;
      cutIdx = i;
    }
  }

  // Unwrap starting right after the largest circular gap so angles strictly increase.
  const unwrapped: Array<{ item: RawBandItem; u: number }> = [];
  const startIdx = (cutIdx + 1) % n;
  const baseAngle = sorted[startIdx].theta360;
  for (let k = 0; k < n; k++) {
    const it = sorted[(startIdx + k) % n];
    const rel = norm360(it.theta360 - baseAngle);
    unwrapped.push({ item: it, u: baseAngle + rel });
  }

  // Closed 360° ring: no large architectural break anywhere around the circle.
  if (maxGap <= RUN_GAP_THRESHOLD_DEG) {
    const step = 360 / n;
    const halfAisle = Math.min(0.28, step * 0.08);
    const origin = unwrapped[0].u - step / 2;
    return unwrapped.map((entry, idx) => ({
      item: entry.item,
      startDeg: origin + idx * step + halfAisle,
      endDeg: origin + (idx + 1) * step - halfAisle,
    }));
  }

  // Split unwrapped sequence into contiguous runs separated by gaps > RUN_GAP_THRESHOLD_DEG.
  interface Run {
    entries: Array<{ item: RawBandItem; u: number }>;
    start: number;
    end: number;
    span: number;
  }
  const runs: Run[] = [];
  let current: Array<{ item: RawBandItem; u: number }> = [unwrapped[0]];
  for (let i = 1; i < n; i++) {
    if (unwrapped[i].u - unwrapped[i - 1].u > RUN_GAP_THRESHOLD_DEG) {
      runs.push({ entries: current, start: 0, end: 0, span: 0 });
      current = [unwrapped[i]];
    } else {
      current.push(unwrapped[i]);
    }
  }
  runs.push({ entries: current, start: 0, end: 0, span: 0 });

  // Desired span for each run, respecting minimum legible wedge width & maximum stretch.
  for (const run of runs) {
    const m = run.entries.length;
    const u0 = run.entries[0].u;
    const uLast = run.entries[m - 1].u;
    const mid = (u0 + uLast) / 2;
    const natural = m > 1 ? ((uLast - u0) * m) / (m - 1) : 11;
    const clamped = Math.max(m * MIN_WEDGE_DEG, Math.min(m * MAX_WEDGE_DEG, natural));
    run.span = clamped;
    run.start = mid - clamped / 2;
    run.end = mid + clamped / 2;
  }

  // Ensure total angular footprint + gaps fits strictly inside 360°.
  const totalGapBudget = runs.length * MIN_RUN_GAP_DEG;
  const maxSpanBudget = 356 - totalGapBudget;
  const totalSpans = runs.reduce((acc, r) => acc + r.span, 0);
  if (totalSpans > maxSpanBudget && totalSpans > 0) {
    const scale = maxSpanBudget / totalSpans;
    for (const run of runs) {
      const mid = (run.start + run.end) / 2;
      run.span *= scale;
      run.start = mid - run.span / 2;
      run.end = mid + run.span / 2;
    }
  }

  // Relax neighboring runs so every run is separated by >= MIN_RUN_GAP_DEG
  // including across the circular wraparound seam.
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < runs.length - 1; i++) {
      const overlap = runs[i].end + MIN_RUN_GAP_DEG - runs[i + 1].start;
      if (overlap > 0) {
        runs[i].start -= overlap / 2;
        runs[i].end -= overlap / 2;
        runs[i + 1].start += overlap / 2;
        runs[i + 1].end += overlap / 2;
      }
    }
    if (runs.length >= 1) {
      const first = runs[0];
      const last = runs[runs.length - 1];
      const wrapOverlap = last.end + MIN_RUN_GAP_DEG - (first.start + 360);
      if (wrapOverlap > 0) {
        if (runs.length === 1) {
          const mid = (first.start + first.end) / 2;
          first.span = Math.min(first.span, 360 - MIN_RUN_GAP_DEG);
          first.start = mid - first.span / 2;
          first.end = mid + first.span / 2;
        } else {
          last.start -= wrapOverlap / 2;
          last.end -= wrapOverlap / 2;
          first.start += wrapOverlap / 2;
          first.end += wrapOverlap / 2;
        }
      }
    }
  }

  // Final deterministic forward clamp guaranteeing zero overlap mathematically.
  const floorStart = runs[0].start;
  for (let i = 1; i < runs.length; i++) {
    const minStart = runs[i - 1].end + MIN_RUN_GAP_DEG;
    if (runs[i].start < minStart) {
      const shift = minStart - runs[i].start;
      runs[i].start += shift;
      runs[i].end += shift;
    }
  }
  const maxEnd = floorStart + 360 - MIN_RUN_GAP_DEG;
  if (runs[runs.length - 1].end > maxEnd) {
    const excess = runs[runs.length - 1].end - maxEnd;
    runs[runs.length - 1].end -= excess;
    runs[runs.length - 1].span = Math.max(1, runs[runs.length - 1].end - runs[runs.length - 1].start);
  }

  // Partition each run into crisp uniform wedges with aisle gaps.
  const result: Array<{ item: RawBandItem; startDeg: number; endDeg: number }> = [];
  for (const run of runs) {
    const m = run.entries.length;
    const slot = (run.end - run.start) / m;
    const halfAisle = Math.min(0.28, slot * 0.08);
    for (let i = 0; i < m; i++) {
      const s = run.start + i * slot + halfAisle;
      const e = run.start + (i + 1) * slot - halfAisle;
      result.push({ item: run.entries[i].item, startDeg: s, endDeg: Math.max(s + 0.4, e) });
    }
  }

  return result;
}

/** Upright readable rotation angle for a label at bowl angle `thetaDeg` (0° = CF up). */
function wedgeLabelRotation(thetaDeg: number, radialMode: boolean): number {
  const t = norm360(thetaDeg);
  if (radialMode) {
    // Orient along radial spoke, keeping text right-side up in [-90, 90].
    let rot = t - 90;
    if (rot > 90) rot -= 180;
    if (rot < -90) rot += 180;
    return round2(rot);
  }
  // Tangential orientation, kept right-side up in [-90, 90].
  let rot = t;
  if (rot > 90 && rot < 270) rot -= 180;
  if (rot >= 270) rot -= 360;
  return round2(rot);
}

/**
 * Build the clean, zero-Voronoi parametric architectural bowl layout for an MLB park.
 * Guarantees 0 overlaps, 0 slivers, 0 non-public clutter, and external compass clearance.
 */
export function layoutArchitecturalBowl(
  parkId: string,
  sections: readonly DetailedSection[],
  orientationDeg: number,
  roof: 'open' | 'retractable' | 'fixed' = 'open',
  activeDeckId: string = 'all',
  structureOverride?: StadiumStructure,
): ArchitecturalBowlLayout {
  const structure =
    structureOverride ??
    getStadiumStructure(parkId) ??
    genericStructure(parkId, roof, sections);
  const manifest = getParkDeckRingManifest(parkId, structure);
  const allIds = new Set(sections.map((s) => s.id));

  // Build tierKey -> RingConfig lookup (with safe fallback for any unexpected tier).
  const ringByTier = new Map<string, (typeof manifest.rings)[number]>();
  for (const ring of manifest.rings) {
    for (const tk of ring.tierKeys) {
      ringByTier.set(tk, ring);
    }
  }

  const allRawItems: RawBandItem[] = [];
  const primaryIds = new Set<string>();
  const deckCounts = new Map<string, number>();

  for (const section of sections) {
    if (!isPrimaryPublicSection(parkId, section, structure, allIds)) continue;
    const tierKey = structure.tierOf(section.id);
    if (!tierKey) continue;

    const ring = ringByTier.get(tierKey) ?? manifest.rings[0];
    if (!ring) continue;

    primaryIds.add(section.id);
    deckCounts.set(ring.deckId, (deckCounts.get(ring.deckId) ?? 0) + 1);

    const relCFDeg = relativeBearingFromCF(section, orientationDeg);
    allRawItems.push({
      section,
      deckId: ring.deckId,
      ringId: ring.id,
      ringLabel: ring.label,
      radialBand: ring.radialBand,
      theta360: norm360(relCFDeg),
      relCFDeg,
    });
  }

  const decks: ArchitecturalDeckTab[] = manifest.decks
    .map((d) => ({ ...d, sectionCount: deckCounts.get(d.id) ?? 0 }))
    .filter((d) => d.sectionCount > 0);

  const normalizedDeckId =
    activeDeckId === 'all' || decks.some((d) => d.id === activeDeckId) ? activeDeckId : 'all';

  const visibleItems =
    normalizedDeckId === 'all'
      ? allRawItems
      : allRawItems.filter((item) => item.deckId === normalizedDeckId);

  // Group visible items by radialBand and compute strictly disjoint radii [rIn, rOut].
  const byBand = new Map<number, RawBandItem[]>();
  for (const item of visibleItems) {
    byBand.set(item.radialBand, [...(byBand.get(item.radialBand) ?? []), item]);
  }
  const bandKeys = [...byBand.keys()].sort((a, b) => a - b);
  const bandCount = bandKeys.length;

  const bandRadii = new Map<number, { rIn: number; rOut: number }>();
  if (bandCount > 0) {
    const isSingleDeck = normalizedDeckId !== 'all';
    const innerStart = isSingleDeck && bandCount === 1 ? 132 : BOWL_INNER_R;
    const outerLimit = isSingleDeck && bandCount === 1 ? 216 : BOWL_OUTER_R;
    const maxBandThickness = isSingleDeck ? 84 : 42;
    const totalAvail = outerLimit - innerStart - RADIAL_GAP * (bandCount - 1);
    const thickness = Math.min(maxBandThickness, Math.max(12, totalAvail / bandCount));
    const totalUsed = thickness * bandCount + RADIAL_GAP * (bandCount - 1);
    // Center compact 1–2 band layouts gracefully inside the bowl zone.
    const startR = isSingleDeck ? innerStart + (outerLimit - innerStart - totalUsed) / 2 : innerStart;

    bandKeys.forEach((bKey, idx) => {
      const rIn = round2(startR + idx * (thickness + RADIAL_GAP));
      const rOut = Math.min(outerLimit, round2(rIn + thickness));
      bandRadii.set(bKey, { rIn, rOut });
    });
  }

  const wedges: ArchitecturalWedge[] = [];
  const ringGuideMap = new Map<string, ArchitecturalRingGuide>();

  for (const bKey of bandKeys) {
    const bandItems = byBand.get(bKey)!;
    const radii = bandRadii.get(bKey)!;
    const allocated = allocateBandAngles(bandItems);
    const rMid = (radii.rIn + radii.rOut) / 2;
    const radialDepth = round2(radii.rOut - radii.rIn);

    // Track overview anchor labels per ring so labels stay >= 26° apart without overlap.
    let lastAnchorDeg = -999;

    for (let i = 0; i < allocated.length; i++) {
      const { item, startDeg, endDeg } = allocated[i];
      const spanDeg = round3(endDeg - startDeg);
      const midDeg = (startDeg + endDeg) / 2;
      const [cx, cy] = bowlPolarToXY(rMid, midDeg);
      const arcWidth = round2(rMid * ((spanDeg * Math.PI) / 180));
      const label = compactSectionLabel(item.section.id);

      // Decide radial vs tangential label orientation for maximum legibility.
      const useRadialText = radialDepth >= 28 && arcWidth < radialDepth * 0.58;
      const fitWidth = useRadialText ? radialDepth * 0.84 : arcWidth * 0.88;
      const fitHeight = useRadialText ? arcWidth * 0.78 : radialDepth * 0.72;
      const charFactor = Math.max(1.8, label.length * 0.62);
      const labelFontSize = round2(Math.max(5.5, Math.min(11, fitWidth / charFactor, fitHeight)));

      const isEdge = i === 0 || i === allocated.length - 1;
      const farEnough = midDeg - lastAnchorDeg >= 26;
      const showInOverview =
        (Math.max(arcWidth, useRadialText ? radialDepth * 0.5 : 0) >= 12 && (isEdge || farEnough)) ||
        (allocated.length <= 10 && i % 2 === 0);
      if (showInOverview) lastAnchorDeg = midDeg;

      wedges.push({
        id: item.section.id,
        label,
        deckId: item.deckId,
        ringId: item.ringId,
        ringLabel: item.ringLabel,
        radialBand: bKey,
        rIn: radii.rIn,
        rOut: radii.rOut,
        startDeg: round3(startDeg),
        endDeg: round3(endDeg),
        midDeg: round3(midDeg),
        spanDeg,
        path: annularWedgePath(radii.rIn, radii.rOut, startDeg, endDeg),
        cx,
        cy,
        arcWidth,
        radialDepth,
        labelRotateDeg: wedgeLabelRotation(midDeg, useRadialText),
        labelFontSize,
        showInOverview,
        relCFDeg: round2(item.relCFDeg),
      });

      const existingGuide = ringGuideMap.get(item.ringId);
      if (existingGuide) {
        existingGuide.sectionCount += 1;
      } else {
        ringGuideMap.set(item.ringId, {
          ringId: item.ringId,
          deckId: item.deckId,
          label: item.ringLabel,
          radialBand: bKey,
          rIn: radii.rIn,
          rOut: radii.rOut,
          sectionCount: 1,
        });
      }
    }
  }

  const bowlOuterR = wedges.reduce((m, w) => Math.max(m, w.rOut), BOWL_INNER_R);
  const bounds = {
    minX: -BOWL_VIEW_HALF,
    minY: -BOWL_VIEW_HALF,
    width: BOWL_VIEW_HALF * 2,
    height: BOWL_VIEW_HALF * 2,
  };
  const viewBox = `${bounds.minX} ${bounds.minY} ${bounds.width} ${bounds.height}`;

  return {
    parkId,
    roof,
    activeDeckId: normalizedDeckId,
    viewBox,
    bounds,
    bowlOuterR,
    compassRingR: BOWL_COMPASS_R,
    decks,
    rings: [...ringGuideMap.values()].sort((a, b) => a.radialBand - b.radialBand),
    wedges,
    resolveWedgeId: (sectionId: string) => resolvePrimarySectionId(parkId, sectionId, primaryIds),
    field: buildArchitecturalFieldGeometry(),
  };
}

// ---------------------------------------------------------------------------
// Spatial Section Grid Grouping (for SpatialSectionGrid.tsx)
// ---------------------------------------------------------------------------

export type SpatialZoneId = 'third-base' | 'home' | 'first-base' | 'outfield';

export interface SpatialZoneGroup {
  zoneId: SpatialZoneId;
  zoneLabel: string;
  sectionIds: string[];
}

export interface SpatialDeckGroup {
  deckId: string;
  deckLabel: string;
  shortLabel: string;
  totalSections: number;
  zones: SpatialZoneGroup[];
}

const ZONE_META: ReadonlyArray<{ id: SpatialZoneId; label: string }> = [
  { id: 'third-base', label: '3B Line' },
  { id: 'home', label: 'Behind Home' },
  { id: 'first-base', label: '1B Line' },
  { id: 'outfield', label: 'Outfield' },
];

/** Classify a section's signed bearing from CF (-180..180) into a spatial field zone. */
function classifySpatialZone(relCFDeg: number, isOutfieldRing: boolean): SpatialZoneId {
  if (isOutfieldRing || Math.abs(relCFDeg) <= 46) return 'outfield';
  if (Math.abs(relCFDeg) >= 145) return 'home';
  return relCFDeg < 0 ? 'third-base' : 'first-base';
}

/**
 * Group all primary public sections by Deck Level and spatial field zone,
 * ordered left-to-right: 3B Line → Behind Home → 1B Line → Outfield.
 */
export function groupSectionsSpatially(
  parkId: string,
  sections: readonly DetailedSection[],
  orientationDeg: number,
  roof: 'open' | 'retractable' | 'fixed' = 'open',
  structureOverride?: StadiumStructure,
): SpatialDeckGroup[] {
  const structure =
    structureOverride ??
    getStadiumStructure(parkId) ??
    genericStructure(parkId, roof, sections);
  const manifest = getParkDeckRingManifest(parkId, structure);
  const allIds = new Set(sections.map((s) => s.id));

  const ringByTier = new Map<string, (typeof manifest.rings)[number]>();
  for (const ring of manifest.rings) {
    for (const tk of ring.tierKeys) ringByTier.set(tk, ring);
  }

  interface Entry {
    id: string;
    relCFDeg: number;
    homeOrder: number;
    ringBand: number;
  }

  const byDeckAndZone = new Map<string, Map<SpatialZoneId, Entry[]>>();
  for (const deck of manifest.decks) {
    byDeckAndZone.set(deck.id, new Map());
  }

  for (const section of sections) {
    if (!isPrimaryPublicSection(parkId, section, structure, allIds)) continue;
    const tierKey = structure.tierOf(section.id);
    if (!tierKey) continue;
    const ring = ringByTier.get(tierKey) ?? manifest.rings[0];
    if (!ring) continue;

    const relCFDeg = relativeBearingFromCF(section, orientationDeg);
    const zone = classifySpatialZone(relCFDeg, Boolean(ring.outfield));
    // Home-centered sweep order: LF (-135) -> 3B (-90) -> Home (0) -> 1B (+90) -> RF (+135).
    const homeOrder = relCFDeg >= 0 ? 180 - relCFDeg : -180 - relCFDeg;

    const zoneMap = byDeckAndZone.get(ring.deckId) ?? new Map<SpatialZoneId, Entry[]>();
    byDeckAndZone.set(ring.deckId, zoneMap);
    const list = zoneMap.get(zone) ?? [];
    list.push({ id: section.id, relCFDeg, homeOrder, ringBand: ring.radialBand });
    zoneMap.set(zone, list);
  }

  const groups: SpatialDeckGroup[] = [];
  for (const deck of manifest.decks) {
    const zoneMap = byDeckAndZone.get(deck.id);
    if (!zoneMap) continue;
    const zones: SpatialZoneGroup[] = [];
    let totalSections = 0;

    for (const meta of ZONE_META) {
      const entries = zoneMap.get(meta.id);
      if (!entries || entries.length === 0) continue;
      entries.sort((a, b) => {
        if (meta.id === 'outfield') {
          return (
            a.ringBand - b.ringBand ||
            a.relCFDeg - b.relCFDeg ||
            a.id.localeCompare(b.id, undefined, { numeric: true })
          );
        }
        return (
          a.ringBand - b.ringBand ||
          a.homeOrder - b.homeOrder ||
          a.id.localeCompare(b.id, undefined, { numeric: true })
        );
      });
      totalSections += entries.length;
      zones.push({
        zoneId: meta.id,
        zoneLabel: meta.label,
        sectionIds: entries.map((e) => e.id),
      });
    }

    if (totalSections > 0) {
      groups.push({
        deckId: deck.id,
        deckLabel: deck.label,
        shortLabel: deck.shortLabel,
        totalSections,
        zones,
      });
    }
  }

  return groups;
}

// ---------------------------------------------------------------------------
// Backward-Compatible Parametric SeatMapLayout (Zero Voronoi)
// Kept until Wave 2 replaces the legacy SVG in ShadeFinder.tsx with
// ArchitecturalBowlMap.tsx so `tsc --noEmit` & legacy tests stay 100% green.
// ---------------------------------------------------------------------------

export interface MapTile {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  /** Degrees to rotate the tile so its long side runs along the stand. */
  rotate: number;
  /** Parametric wedge polygon corners (zero Voronoi clipping, zero overlaps). */
  cell: Array<[number, number]>;
}

export interface FieldLabel {
  key: 'HOME' | '1B' | '3B' | 'LF' | 'CF' | 'RF';
  text: string;
  x: number;
  y: number;
}

export interface SeatMapLayout {
  tiles: MapTile[];
  viewBox: string;
  bounds: { minX: number; minY: number; width: number; height: number };
  wall: number;
  grassPath: string;
  dirtPath: string;
  fieldLabels: FieldLabel[];
}

const LEVEL_BAND: Record<string, number> = {
  field: 0,
  lower: 1,
  club: 2,
  suite: 3,
  upper: 4,
  standing: 5,
};

/**
 * Clean parametric seat-map layout (no Voronoi `trimToNeighbours`).
 * Places sections into non-overlapping concentric radial arc-trapezoids
 * grouped by level so Wave 1 preserves 100% compatibility with ShadeFinder.tsx.
 */
export function layoutSeatMap(sections: readonly DetailedSection[], orientationDeg: number): SeatMapLayout {
  const byBand = new Map<number, RawBandItem[]>();
  for (const section of sections) {
    const band = LEVEL_BAND[section.level] ?? 2;
    const relCFDeg = relativeBearingFromCF(section, orientationDeg);
    byBand.set(band, [
      ...(byBand.get(band) ?? []),
      {
        section,
        deckId: section.level,
        ringId: section.level,
        ringLabel: section.level,
        radialBand: band,
        theta360: norm360(relCFDeg),
        relCFDeg,
      },
    ]);
  }

  const bandKeys = [...byBand.keys()].sort((a, b) => a - b);
  const count = Math.max(1, bandKeys.length);
  const inner = 0.42;
  const outer = 0.96;
  const gap = 0.014;
  const thick = Math.max(0.05, (outer - inner - gap * (count - 1)) / count);

  const tiles: MapTile[] = [];
  bandKeys.forEach((bKey, idx) => {
    const rIn = inner + idx * (thick + gap);
    const rOut = rIn + thick;
    const rMid = (rIn + rOut) / 2;
    const allocated = allocateBandAngles(byBand.get(bKey)!);
    for (const { item, startDeg, endDeg } of allocated) {
      const midDeg = (startDeg + endDeg) / 2;
      const spanRad = ((endDeg - startDeg) * Math.PI) / 180;
      const pt = (r: number, deg: number): [number, number] => {
        const rad = (deg * Math.PI) / 180;
        return [r * Math.sin(rad), -r * Math.cos(rad)];
      };
      const [cx, cy] = pt(rMid, midDeg);
      const cell: Array<[number, number]> = [
        pt(rIn, startDeg),
        pt(rOut, startDeg),
        pt(rOut, endDeg),
        pt(rIn, endDeg),
      ];
      tiles.push({
        id: item.section.id,
        cx,
        cy,
        w: Math.max(0.012, rMid * spanRad),
        h: thick,
        rotate: midDeg,
        cell,
      });
    }
  });

  const wall = 0.36;
  const corner = wall * 0.78;
  const c45 = Math.SQRT1_2;
  const grassPath = `M0 0 L${-corner * c45} ${-corner * c45} Q0 ${-wall * 1.35} ${corner * c45} ${-corner * c45} Z`;
  const base = wall * 0.24;
  const dirtPath = `M0 0 L${base * c45} ${-base * c45} L0 ${-base * 2 * c45} L${-base * c45} ${-base * c45} Z`;
  const fieldLabels: FieldLabel[] = [
    { key: 'HOME', text: 'HOME', x: 0, y: wall * 0.16 },
    { key: '1B', text: '1B', x: base * c45 * 1.7, y: -base * c45 * 0.95 },
    { key: '3B', text: '3B', x: -base * c45 * 1.7, y: -base * c45 * 0.95 },
    { key: 'LF', text: 'LF', x: -corner * c45 * 0.72, y: -corner * c45 * 0.92 },
    { key: 'CF', text: 'CF', x: 0, y: -wall * 0.78 },
    { key: 'RF', text: 'RF', x: corner * c45 * 0.72, y: -corner * c45 * 0.92 },
  ];

  const half = 1.06;
  const bounds = { minX: -half, minY: -half, width: half * 2, height: half * 2 };
  const viewBox = [bounds.minX, bounds.minY, bounds.width, bounds.height].map((v) => v.toFixed(4)).join(' ');
  return { tiles, viewBox, bounds, wall, grassPath, dirtPath, fieldLabels };
}

/** Zoomed viewBox centered around `(focusX, focusY)`, clamped inside `bounds`. */
export function zoomedViewBox(
  bounds: SeatMapLayout['bounds'],
  zoom: number,
  focusX?: number,
  focusY?: number,
): string {
  if (zoom <= 1) {
    return [bounds.minX, bounds.minY, bounds.width, bounds.height].map((v) => v.toFixed(4)).join(' ');
  }
  const w = bounds.width / zoom;
  const h = bounds.height / zoom;
  const cx = focusX ?? bounds.minX + bounds.width / 2;
  const cy = focusY ?? bounds.minY + bounds.height / 2;
  const minX = Math.max(bounds.minX, Math.min(bounds.minX + bounds.width - w, cx - w / 2));
  const minY = Math.max(bounds.minY, Math.min(bounds.minY + bounds.height - h, cy - h / 2));
  return [minX, minY, w, h].map((v) => v.toFixed(4)).join(' ');
}

const confidenceRank = { high: 2, medium: 1, low: 0 } as const;

export function meanShade(s: SectionGameShade): number {
  return s.samples.reduce((sum, x) => sum + x.shadedFraction, 0) / s.samples.length;
}

/**
 * Sections with the most shade over the game, most-confident first among
 * ties. At most one per seating area first, so fans see options across
 * price levels rather than five boxes of the same club.
 */
export function bestSections(sections: readonly SectionGameShade[], count = 5): SectionGameShade[] {
  const ranked = [...sections]
    // Suites are enclosed boxes sold whole, not seats a fan picks, and are
    // always shaded: they would top every park's list. Wheelchair platforms
    // are a few spaces kept for fans who need them, not a pick for everyone.
    .filter((s) => s.confidence !== 'low' && s.tier !== 'suite' && s.tier !== 'wheelchair')
    // A section that is in the sun on average is not "most shade", even as
    // the best of its seating area.
    .filter((s) => statusFor(meanShade(s)) !== 'sun')
    .sort((a, b) => meanShade(b) - meanShade(a) || confidenceRank[b.confidence] - confidenceRank[a.confidence]);
  const seenTiers = new Set<string>();
  const onePerTier = ranked.filter((s) => (seenTiers.has(s.tier) ? false : (seenTiers.add(s.tier), true)));
  const rest = ranked.filter((s) => !onePerTier.includes(s));
  return [...onePerTier, ...rest].slice(0, count);
}

export type SectionFilter = 'all' | 'lower' | 'club' | 'upper' | 'first-base' | 'third-base' | 'outfield';

export function matchesSectionFilter(
  section: SectionGameShade,
  tile: Pick<MapTile, 'cx' | 'cy'> | undefined,
  wall: number,
  filter: SectionFilter,
): boolean {
  if (filter === 'all') return true;
  const key = `${section.tier} ${section.tierLabel}`.toLowerCase();
  if (filter === 'club') {
    return /club|suite|legends|champions|delta|diamond|premier|press|hall|vip|executive|sterling/.test(key) && !/upper/.test(key);
  }
  if (filter === 'upper') {
    return /upper|grandstand|view|reserve|roof|top|terrace|pavilion|gallery|vista|promenade|excelsior|300|400|500|nosebleed|deck/.test(key)
      && !/club|suite/.test(key);
  }
  if (filter === 'lower') {
    return /field|lower|main|infield|baseline|dugout|loge|plaza|box|first|third|home|100|101|hundred|orch/.test(key)
      && !/upper|grandstand|club|suite|200|300|400|500|terrace|pavilion|view|roof|vista|gallery|promenade|mezzanine|top deck|reserve|porch/.test(key);
  }
  if (!tile) return false;
  if (filter === 'outfield') {
    return tile.cy <= -wall * 0.45 || /outfield|bleacher|pavilion|monster|porch|berm|lawn/.test(key);
  }
  if (filter === 'first-base') {
    return tile.cx > 0.06 && tile.cy > -wall * 0.55;
  }
  if (filter === 'third-base') {
    return tile.cx < -0.06 && tile.cy > -wall * 0.55;
  }
  return true;
}

/** All public (non-suite, non-wheelchair) rated sections ranked shadiest-first. */
export function rankSections(sections: readonly SectionGameShade[]): SectionGameShade[] {
  return [...sections]
    .filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair')
    .sort((a, b) => meanShade(b) - meanShade(a) || confidenceRank[b.confidence] - confidenceRank[a.confidence]);
}

/** Find a section by what a fan types: exact id, then an id that starts with it. */
export function findSection(sections: readonly SectionGameShade[], query: string): SectionGameShade | undefined {
  const q = query.trim().toUpperCase().replace(/^SECTION\s+/, '');
  if (!q) return undefined;
  return sections.find((s) => s.sectionId.toUpperCase() === q)
    ?? sections.find((s) => s.sectionId.toUpperCase().startsWith(q));
}

export function formatGameOption(game: MLBGame, timeZone: string): string {
  const when = new Date(game.gameDate);
  const day = new Intl.DateTimeFormat('en-US', { timeZone, weekday: 'short', month: 'short', day: 'numeric' }).format(when);
  const time = game.status.startTimeTBD
    ? 'time TBD'
    : new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(when);
  return `${day} · ${time} · vs ${game.teams.away.team.name}`;
}

export function formatClock(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit' }).format(date);
}
