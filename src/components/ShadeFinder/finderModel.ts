/**
 * Pure helpers for the shade finder: share links, seat-map layout, sun vector,
 * section filtering/ranking, and game labels. Kept free of React so they can be tested.
 */
import type { DetailedSection } from '../../types/stadium-complete';
import type { SectionGameShade } from '../../utils/gameShade';
import type { MLBGame } from '../../services/mlbApi';
import { statusFor } from '../../utils/shadeEngine';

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

export interface MapTile {
  id: string;
  cx: number;
  cy: number;
  w: number;
  h: number;
  /** Degrees to rotate the tile so its long side runs along the stand. */
  rotate: number;
  /**
   * The outline to draw: the tile's box, trimmed where it reaches past the
   * halfway line to a neighbour. The boxes are bounding boxes from the club's
   * chart, often far bigger than an angled section, so drawn whole they pile
   * on top of each other; trimmed, neighbours meet edge to edge. Corners in
   * order, in the map frame.
   */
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

const LEVEL_RADIUS: Record<string, number> = { field: 0.34, lower: 0.5, club: 0.66, suite: 0.74, upper: 0.86, standing: 0.94 };

type Corner = [number, number];

/** The four corners of a tile's box, rotated into place. */
function boxCorners(t: Omit<MapTile, 'cell'>): Corner[] {
  const a = (t.rotate * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => {
    const x = (u * t.w) / 2;
    const y = (v * t.h) / 2;
    return [t.cx + x * cos - y * sin, t.cy + x * sin + y * cos];
  });
}

/** The part of a convex polygon where nx·x + ny·y <= k. */
function clipToHalfPlane(polygon: Corner[], nx: number, ny: number, k: number): Corner[] {
  const kept: Corner[] = [];
  polygon.forEach((p, i) => {
    const q = polygon[(i + 1) % polygon.length];
    const fp = nx * p[0] + ny * p[1] - k;
    const fq = nx * q[0] + ny * q[1] - k;
    if (fp <= 0) kept.push(p);
    if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) {
      const r = fp / (fp - fq);
      kept.push([p[0] + (q[0] - p[0]) * r, p[1] + (q[1] - p[1]) * r]);
    }
  });
  return kept;
}

/**
 * Each tile's box, less whatever is closer to another tile's centre: two
 * tiles split the ground between them at the halfway line, so they never
 * overlap and each keeps its own centre. Tiles sharing a centre (sections the
 * club's chart draws as one) are drawn as one.
 */
function trimToNeighbours(tiles: Omit<MapTile, 'cell'>[]): MapTile[] {
  return tiles.map((a) => {
    let cell = boxCorners(a);
    const reach = Math.hypot(a.w, a.h) / 2;
    for (const b of tiles) {
      if (b === a || (b.cx === a.cx && b.cy === a.cy)) continue;
      if (Math.hypot(b.cx - a.cx, b.cy - a.cy) > reach + Math.hypot(b.w, b.h) / 2) continue;
      // Closer to a than to b: |p − a|² ≤ |p − b|², i.e. 2(b − a)·p ≤ |b|² − |a|².
      cell = clipToHalfPlane(cell, 2 * (b.cx - a.cx), 2 * (b.cy - a.cy), b.cx ** 2 + b.cy ** 2 - a.cx ** 2 - a.cy ** 2);
    }
    return { ...a, cell };
  });
}

/**
 * Unit vector pointing FROM the field center TOWARD a compass bearing in the
 * map coordinate frame (where center field `orientationDeg` points UP `(0, -1)`
 * and clockwise bearings rotate clockwise on screen).
 */
export function compassVectorInMapFrame(bearingDeg: number, orientationDeg: number): { dx: number; dy: number } {
  const rad = ((bearingDeg - orientationDeg) * Math.PI) / 180;
  return { dx: Math.sin(rad), dy: -Math.cos(rad) };
}

/**
 * Seat-map layout in a frame with home plate at (0, 0) and center field up.
 * Club-map parks use each section's real position; the others are laid out
 * in rings by seating level at their bearing from home plate.
 */
export function layoutSeatMap(sections: readonly DetailedSection[], orientationDeg: number): SeatMapLayout {
  const boxes = sections.map((section) => {
    let x: number;
    let y: number;
    let w: number;
    let h: number;
    if (section.map) {
      ({ x, y, w, h } = section.map);
    } else {
      const bearing = orientationDeg + 90 - section.baseAngle - section.angleSpan / 2;
      const offset = ((bearing - orientationDeg) * Math.PI) / 180;
      const r = LEVEL_RADIUS[section.level] ?? 0.6;
      x = r * Math.sin(offset);
      y = -r * Math.cos(offset);
      w = Math.max(0.02, (r * section.angleSpan * Math.PI) / 180 * 0.9);
      h = 0.12;
    }
    const rotate = (Math.atan2(y, x) * 180) / Math.PI + 90;
    return { id: section.id, cx: x, cy: y, w: Math.max(w, 0.012), h: Math.max(h, 0.012), rotate };
  });
  const tiles = trimToNeighbours(boxes);

  // Outfield wall just inside the nearest seats toward center field.
  const outfield = tiles
    .filter((t) => t.cy < 0 && Math.abs(Math.atan2(t.cx, -t.cy)) < (35 * Math.PI) / 180)
    .map((t) => Math.hypot(t.cx, t.cy) - t.h / 2);
  const wall = outfield.length ? Math.max(0.3, Math.min(...outfield) * 0.94) : 0.55;
  const corner = wall * 0.78;
  const c45 = Math.SQRT1_2;
  const grassPath = `M0 0 L${-corner * c45} ${-corner * c45} Q0 ${-wall * 1.35} ${corner * c45} ${-corner * c45} Z`;
  const base = wall * 0.22;
  const dirtPath = `M0 0 L${base * c45} ${-base * c45} L0 ${-base * 2 * c45} L${-base * c45} ${-base * c45} Z`;

  const fieldLabels: FieldLabel[] = [
    { key: 'HOME', text: 'HOME', x: 0, y: wall * 0.09 },
    { key: '1B', text: '1B', x: base * c45 * 1.65, y: -base * c45 * 0.95 },
    { key: '3B', text: '3B', x: -base * c45 * 1.65, y: -base * c45 * 0.95 },
    { key: 'LF', text: 'LF', x: -corner * c45 * 0.72, y: -corner * c45 * 0.92 },
    { key: 'CF', text: 'CF', x: 0, y: -wall * 0.78 },
    { key: 'RF', text: 'RF', x: corner * c45 * 0.72, y: -corner * c45 * 0.92 },
  ];

  let minX = -wall;
  let maxX = wall;
  let minY = -wall * 1.2;
  let maxY = 0.1;
  for (const t of tiles) {
    const r = Math.max(t.w, t.h) / 2;
    minX = Math.min(minX, t.cx - r);
    maxX = Math.max(maxX, t.cx + r);
    minY = Math.min(minY, t.cy - r);
    maxY = Math.max(maxY, t.cy + r);
  }
  const pad = 0.06;
  const bounds = {
    minX: minX - pad,
    minY: minY - pad,
    width: maxX - minX + 2 * pad,
    height: maxY - minY + 2 * pad,
  };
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
  tile: MapTile | undefined,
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
