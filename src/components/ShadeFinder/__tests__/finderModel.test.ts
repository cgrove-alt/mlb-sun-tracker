import {
  annularWedgePath,
  bestSections,
  buildShareUrl,
  compactSectionLabel,
  compassVectorInMapFrame,
  defaultSummerGameDate,
  findSection,
  formatGameOption,
  groupSectionsSpatially,
  layoutSeatMap,
  matchesSectionFilter,
  parseShareParams,
  zoomedViewBox,
} from '../finderModel';
import type { SectionGameShade } from '../../../utils/gameShade';
import { STADIUM_STRUCTURES } from '../../../data/stadiumStructures';
import type { MLBGame } from '../../../services/mlbApi';
import { yankeesSections } from '../../../data/sections/mlb/yankees';
import { MLB_STADIUMS } from '../../../data/stadiums';
import { getStadiumSections } from '../../../data/stadium-data-aggregator';

const shade = (id: string, fractions: number[], confidence: SectionGameShade['confidence'] = 'high'): SectionGameShade => ({
  sectionId: id,
  sectionName: `Section ${id}`,
  tier: 'main',
  tierLabel: 'Main level',
  samples: fractions.map((f, i) => ({ minutesFromStart: i * 30, shadedFraction: f, status: f >= 0.75 ? 'shaded' : f <= 0.25 ? 'sun' : 'partial' })),
  confidence,
  sentence: `Section ${id}: test.`,
});

describe('share links', () => {
  it('round-trips a game and a section', () => {
    const url = buildShareUrl('https://theshadium.com', 'yankees', 852989, '214A');
    expect(url).toBe('https://theshadium.com/stadium/yankees?game=852989&section=214A');
    expect(parseShareParams(new URL(url).search)).toEqual({ gamePk: 852989, sectionId: '214A' });
  });

  it('ignores junk', () => {
    expect(parseShareParams('?game=abc&section=')).toEqual({ gamePk: undefined, sectionId: undefined });
  });

  it('round-trips a custom date, time, and section', () => {
    const url = buildShareUrl('https://theshadium.com', 'yankees', undefined, '214A', { date: '2026-07-15', time: '13:05' });
    expect(url).toBe('https://theshadium.com/stadium/yankees?date=2026-07-15&time=13%3A05&section=214A');
    expect(parseShareParams(new URL(url).search)).toEqual({
      gamePk: undefined,
      sectionId: '214A',
      date: '2026-07-15',
      time: '13:05',
    });
  });
});

describe('off-season default date and map helpers', () => {
  it('picks a summer Saturday in July during off-season (Dec 2026 -> Jul 3, 2027)', () => {
    expect(defaultSummerGameDate(new Date('2026-12-01T15:00:00Z'), 'America/New_York')).toBe('2027-07-03');
  });

  it('maps compass bearings into the center-field-up map frame', () => {
    // CF faces North (0°): East (90°) is +x right, South (180°) is +y down, West (270°) is -x left.
    const east = compassVectorInMapFrame(90, 0);
    expect(east.dx).toBeCloseTo(1, 5);
    expect(east.dy).toBeCloseTo(0, 5);
    const south = compassVectorInMapFrame(180, 0);
    expect(south.dx).toBeCloseTo(0, 5);
    expect(south.dy).toBeCloseTo(1, 5);
  });

  it('zooms the viewBox cleanly while staying inside bounds', () => {
    const layout = layoutSeatMap(yankeesSections, 75);
    const zoomed = zoomedViewBox(layout.bounds, 2, 0, 0).split(' ').map(Number);
    expect(zoomed[2]).toBeCloseTo(layout.bounds.width / 2, 3);
    expect(zoomed[3]).toBeCloseTo(layout.bounds.height / 2, 3);
  });
});

describe('finding a section', () => {
  const list = [shade('214A', [0]), shade('214B', [0]), shade('020', [0])];
  it('matches exactly, then by prefix, ignoring case and "Section"', () => {
    expect(findSection(list, '214b')?.sectionId).toBe('214B');
    expect(findSection(list, 'Section 214')?.sectionId).toBe('214A');
    expect(findSection(list, '999')).toBeUndefined();
  });
});

describe('best sections', () => {
  it('ranks by shade over the game and leaves out low-confidence answers', () => {
    const list = [shade('A', [0.2, 0.2]), shade('B', [1, 1], 'low'), shade('C', [0.9, 0.9]), shade('D', [0.5, 0.5])]
      .map((s, i) => ({ ...s, tier: `tier${i}` }));
    expect(bestSections(list, 2).map((s) => s.sectionId)).toEqual(['C', 'D']);
  });

  it('never recommends a suite', () => {
    const suite = { ...shade('S1', [1, 1]), tier: 'suite' };
    const club = { ...shade('C1', [0.8, 0.8]), tier: 'club' };
    expect(bestSections([suite, club], 2).map((s) => s.sectionId)).toEqual(['C1']);
  });

  it('never recommends a wheelchair platform', () => {
    const platform = { ...shade('429V', [1, 1]), tier: 'wheelchair' };
    const club = { ...shade('C1', [0.8, 0.8]), tier: 'club' };
    expect(bestSections([platform, club], 2).map((s) => s.sectionId)).toEqual(['C1']);
  });

  it('never lists a section that is in the sun most of the game, even as the best of its area', () => {
    const club = { ...shade('C1', [0.8, 0.8]), tier: 'club' };
    const outfield = { ...shade('O1', [0.1, 0.2]), tier: 'outfield' };
    expect(bestSections([club, outfield], 5).map((s) => s.sectionId)).toEqual(['C1']);
    expect(bestSections([outfield], 5)).toEqual([]);
  });

  it('offers one section per seating area before repeating an area', () => {
    const club = (id: string) => ({ ...shade(id, [1, 1]), tier: 'club' });
    const loge = { ...shade('L1', [0.6, 0.6]), tier: 'loge' };
    expect(bestSections([club('C1'), club('C2'), club('C3'), loge], 3).map((s) => s.sectionId)).toEqual(['C1', 'L1', 'C2']);
  });
});

describe('game labels', () => {
  const game = (gameDate: string, tbd = false): MLBGame => ({
    gamePk: 1,
    gameDate,
    status: { abstractGameState: 'Preview', statusCode: 'S', detailedState: 'Scheduled', startTimeTBD: tbd },
    teams: { away: { team: { id: 141, name: 'Toronto Blue Jays' } }, home: { team: { id: 147, name: 'New York Yankees' } } },
    venue: { id: 3313, name: 'Yankee Stadium' },
    gameType: 'R',
    scheduledInnings: 9,
  });

  it('shows the stadium-local day and first pitch', () => {
    expect(formatGameOption(game('2027-03-25T17:35:00Z'), 'America/New_York')).toBe('Thu, Mar 25 · 1:35 PM · vs Toronto Blue Jays');
  });

  it('never shows MLB\'s placeholder time', () => {
    expect(formatGameOption(game('2027-03-31T07:33:00Z', true), 'America/New_York')).toContain('time TBD');
  });
});

describe('seat map layout', () => {
  it('puts first base on the right and center field up, inside the view box', () => {
    const layout = layoutSeatMap(yankeesSections, 75);
    const tile = (id: string) => layout.tiles.find((t) => t.id === id)!;
    expect(tile('015A').cx).toBeGreaterThan(0);
    expect(tile('025').cx).toBeLessThan(0);
    expect(tile('203').cy).toBeLessThan(0);
    expect(tile('020').cy).toBeGreaterThan(0);
    const [x, y, w, h] = layout.viewBox.split(' ').map(Number);
    for (const t of layout.tiles) {
      expect(t.cx).toBeGreaterThanOrEqual(x);
      expect(t.cx).toBeLessThanOrEqual(x + w);
      expect(t.cy).toBeGreaterThanOrEqual(y);
      expect(t.cy).toBeLessThanOrEqual(y + h);
    }
  });

  // Convex polygons overlap unless some edge's normal separates them. Sharing
  // an edge, or touching at a corner, is not overlapping.
  type Point = readonly [number, number];
  const overlaps = (a: readonly Point[], b: readonly Point[]) => {
    for (const poly of [a, b]) {
      for (let i = 0; i < poly.length; i++) {
        const [x1, y1] = poly[i];
        const [x2, y2] = poly[(i + 1) % poly.length];
        const nx = y1 - y2;
        const ny = x2 - x1;
        const len = Math.hypot(nx, ny);
        if (len < 1e-12) continue;
        const project = (p: readonly Point[]) => p.map(([px, py]) => (px * nx + py * ny) / len);
        const pa = project(a);
        const pb = project(b);
        if (Math.min(Math.max(...pa), Math.max(...pb)) - Math.max(Math.min(...pa), Math.min(...pb)) < 1e-6) return false;
      }
    }
    return true;
  };
  const contains = (poly: readonly Point[], [px, py]: Point) => {
    let sign = 0;
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i];
      const [x2, y2] = poly[(i + 1) % poly.length];
      const cross = (x2 - x1) * (py - y1) - (y2 - y1) * (px - x1);
      if (Math.abs(cross) < 1e-9) continue;
      if (sign && Math.sign(cross) !== sign) return false;
      sign = Math.sign(cross);
    }
    return true;
  };

  it.each(MLB_STADIUMS.map((s) => [s.id, s] as const))(
    '%s: every section is drawn where it is, and no two sections overlap',
    async (_id, stadium) => {
      const { tiles } = layoutSeatMap(await getStadiumSections(stadium.id, 'MLB'), stadium.orientation);
      for (const t of tiles) {
        expect(t.cell.length).toBeGreaterThanOrEqual(3);
        expect(contains(t.cell, [t.cx, t.cy])).toBe(true);
      }
      const clashes: string[] = [];
      for (let i = 0; i < tiles.length; i++) {
        for (let j = i + 1; j < tiles.length; j++) {
          const a = tiles[i];
          const b = tiles[j];
          // Some sections share one box on the club's chart: drawn as one.
          if (a.cx === b.cx && a.cy === b.cy) continue;
          if (Math.hypot(a.cx - b.cx, a.cy - b.cy) > (Math.hypot(a.w, a.h) + Math.hypot(b.w, b.h)) / 2) continue;
          if (overlaps(a.cell, b.cell)) clashes.push(`${a.id}/${b.id}`);
        }
      }
      expect(clashes).toEqual([]);
    },
  );
});

describe('matchesSectionFilter across MLB park tier schemes', () => {
  const tierSection = (tier: string, tierLabel: string): SectionGameShade => ({
    sectionId: '101',
    sectionName: 'Section 101',
    tier,
    tierLabel,
    samples: [{ minutesFromStart: 0, shadedFraction: 1, status: 'shaded' }],
    confidence: 'high',
    sentence: 'test',
  });

  const matchingTiers = (stadiumId: string, filter: 'lower' | 'club' | 'upper') => {
    const struct = STADIUM_STRUCTURES[stadiumId];
    return Object.entries(struct.tiers)
      .filter(([tier, def]) => matchesSectionFilter(tierSection(tier, def.label), undefined, 1, filter))
      .map(([tier]) => tier);
  };

  it('classifies athletics (Sutter Health Park) lower bowl and club accurately', () => {
    expect(matchingTiers('athletics', 'lower')).toEqual(expect.arrayContaining(['first', 'home', 'third']));
    expect(matchingTiers('athletics', 'club')).toEqual(['club']);
  });

  it('does not misclassify upperBox or field/front boxes as club on cubs and guardians', () => {
    const cubsClub = matchingTiers('cubs', 'club');
    expect(cubsClub).toContain('clubBox');
    expect(cubsClub).not.toContain('upperBox');
    expect(cubsClub).not.toContain('box');
    expect(matchingTiers('cubs', 'upper')).toEqual(expect.arrayContaining(['upperBox', 'upperReserved']));
    expect(matchingTiers('cubs', 'lower')).toContain('box');

    const guardiansClub = matchingTiers('guardians', 'club');
    expect(guardiansClub).toContain('club');
    expect(guardiansClub).not.toContain('upperBox');
    expect(matchingTiers('guardians', 'upper')).toEqual(expect.arrayContaining(['upperBox', 'upper']));
    expect(matchingTiers('guardians', 'lower')).toEqual(expect.arrayContaining(['first', 'home', 'third']));
  });

  it('classifies yankees lower, club, and upper tiers accurately', () => {
    expect(matchingTiers('yankees', 'lower')).toContain('field');
    expect(matchingTiers('yankees', 'club')).toContain('legends');
    expect(matchingTiers('yankees', 'upper')).toEqual(expect.arrayContaining(['terrace', 'grandstand']));
  });
});

describe('spatial section grouping & architectural path helpers', () => {
  it('groups Yankees public sections by deck ordered 3B Line -> Behind Home -> 1B Line -> Outfield', () => {
    const groups = groupSectionsSpatially('yankees', yankeesSections, 75, 'open');
    expect(groups.map((g) => g.deckId)).toEqual(['lower', 'club', 'upper', 'outfield']);
    const main = groups.find((g) => g.deckId === 'club')!;
    expect(main.zones.map((z) => z.zoneId)).toEqual(['third-base', 'home', 'first-base']);
    expect(main.zones.find((z) => z.zoneId === 'first-base')!.sectionIds).toContain('214A');
    expect(main.zones.find((z) => z.zoneId === 'home')!.sectionIds).toContain('220B');
    expect(main.zones.find((z) => z.zoneId === 'third-base')!.sectionIds).toContain('228');
  });

  it('produces compact labels and valid rounded SVG annular wedge paths', () => {
    expect(compactSectionLabel('214A')).toBe('214A');
    expect(compactSectionLabel('SEC228')).toBe('228');
    expect(compactSectionLabel('CLUB106')).toBe('C106');
    expect(compactSectionLabel('HPBX109')).toBe('HP109');

    const d = annularWedgePath(120, 180, 90, 120);
    expect(d).toMatch(/^M [\d.-]+ [\d.-]+ A 180 180 0 0 1 [\d.-]+ [\d.-]+ L [\d.-]+ [\d.-]+ A 120 120 0 0 0 [\d.-]+ [\d.-]+ Z$/);
  });
});
