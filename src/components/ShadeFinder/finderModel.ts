/**
 * Pure helpers for the shade finder: share links, seat-map layout, the best
 * sections list and game labels. Kept free of React so they can be tested.
 */
import type { DetailedSection } from '../../types/stadium-complete';
import type { SectionGameShade } from '../../utils/gameShade';
import type { MLBGame } from '../../services/mlbApi';
import { statusFor } from '../../utils/shadeEngine';

/** `https://theshadium.com/stadium/yankees?game=852989&section=214A` */
export function buildShareUrl(origin: string, stadiumId: string, gamePk?: number, sectionId?: string): string {
  const params = new URLSearchParams();
  if (gamePk) params.set('game', String(gamePk));
  if (sectionId) params.set('section', sectionId);
  const query = params.toString();
  return `${origin}/stadium/${stadiumId}${query ? `?${query}` : ''}`;
}

export function parseShareParams(search: string): { gamePk?: number; sectionId?: string } {
  const params = new URLSearchParams(search);
  const game = Number(params.get('game'));
  const section = params.get('section')?.trim();
  return {
    gamePk: Number.isInteger(game) && game > 0 ? game : undefined,
    sectionId: section ? section.toUpperCase() : undefined,
  };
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

export interface SeatMapLayout {
  tiles: MapTile[];
  viewBox: string;
  grassPath: string;
  dirtPath: string;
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
  const pad = 0.03;
  const viewBox = [minX - pad, minY - pad, maxX - minX + 2 * pad, maxY - minY + 2 * pad].map((v) => v.toFixed(4)).join(' ');
  return { tiles, viewBox, grassPath, dirtPath };
}

const confidenceRank = { high: 2, medium: 1, low: 0 } as const;

/**
 * Sections with the most shade over the game, most-confident first among
 * ties. At most one per seating area first, so fans see options across
 * price levels rather than five boxes of the same club.
 */
export function bestSections(sections: readonly SectionGameShade[], count = 5): SectionGameShade[] {
  const mean = (s: SectionGameShade) => s.samples.reduce((sum, x) => sum + x.shadedFraction, 0) / s.samples.length;
  const ranked = [...sections]
    // Suites are enclosed boxes sold whole, not seats a fan picks, and are
    // always shaded: they would top every park's list. Wheelchair platforms
    // are a few spaces kept for fans who need them, not a pick for everyone.
    .filter((s) => s.confidence !== 'low' && s.tier !== 'suite' && s.tier !== 'wheelchair')
    // A section that is in the sun on average is not "most shade", even as
    // the best of its seating area.
    .filter((s) => statusFor(mean(s)) !== 'sun')
    .sort((a, b) => mean(b) - mean(a) || confidenceRank[b.confidence] - confidenceRank[a.confidence]);
  const seenTiers = new Set<string>();
  const onePerTier = ranked.filter((s) => (seenTiers.has(s.tier) ? false : (seenTiers.add(s.tier), true)));
  const rest = ranked.filter((s) => !onePerTier.includes(s));
  return [...onePerTier, ...rest].slice(0, count);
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
