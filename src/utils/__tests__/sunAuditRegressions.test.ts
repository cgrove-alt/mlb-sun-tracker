import {
  GAME_MINUTES,
  hostsEarlyEasternSlot,
  kickoffSunSides,
  fieldSunSideAt,
} from '../nflSunSide';
import { SEASON_SUNDAYS } from '../shadeSide';
import { parkGameShade } from '../parkShade';
import { shadeSentence, type ShadeSample } from '../gameShade';
import { calculateCanonicalRowShadows, calculateCanonicalGameWindowShade } from '../canonicalRowShade';
import { OptimizedShadeCalculator3D, createSunPosition } from '../shadeCalculation3DOptimized';
import { createStadiumDate, isDST } from '../stadiumTimezone';
import { getStadiumStructure } from '../../data/stadiumStructures';
import { getStadiumObstructions } from '../../data/stadiumObstructions';
import { getStadiumSections } from '../../data/stadium-data-aggregator';
import { getUnifiedVenueById } from '../../data/unifiedVenues';
import { MLB_STADIUMS } from '../../data/stadiums';
import { stadiumLocalToUTC } from '../stadiumTime';
import { getSolarPosition } from '../solarPosition';
import { getStadium3DModel } from '../../data/stadium3DGeometry';

function avgShade(samples: readonly ShadeSample[]): number {
  return samples.reduce((sum, s) => sum + s.shadedFraction, 0) / samples.length;
}

describe('Sun & Shade Audit P0 Regressions', () => {
  describe('P0-1: NFL broadcast kickoff timezones & 2026 defaults', () => {
    test('GAME_MINUTES spans a full 3.5-hour NFL game (210 minutes)', () => {
      expect(GAME_MINUTES).toBe(210);
    });

    test('hostsEarlyEasternSlot is true for ET/CT and false for MT/PT/Phoenix', () => {
      expect(hostsEarlyEasternSlot('America/New_York')).toBe(true);
      expect(hostsEarlyEasternSlot('America/Chicago')).toBe(true);
      expect(hostsEarlyEasternSlot('America/Denver')).toBe(false);
      expect(hostsEarlyEasternSlot('America/Phoenix')).toBe(false);
      expect(hostsEarlyEasternSlot('America/Los_Angeles')).toBe(false);
    });

    test('West Coast NFL venue omits 1 PM ET home slot and shows local PT afternoon + pre-sunset SNF', () => {
      const levis = getUnifiedVenueById('levis-stadium')!;
      const res = kickoffSunSides(levis);
      expect(res.hostsEarlySlot).toBe(false);
      expect(res.earlyLabel).toMatch(/1:25 PM\s+P[DS]T/);
      expect(res.lateLabel).toMatch(/1:25 PM\s+P[DS]T/);
      expect(res.nightLabel).toMatch(/5:20 PM\s+P[DS]T/);
      expect(res.nightAfterSunset).toBe(false);
      expect(res.nightSide).not.toBeNull();
      expect(res.sampleDate).toBe('2026-09-13');
      // Backward compatibility: legacy callers reading `early` receive the true afternoon slot
      expect(res.early).toEqual(res.late);
    });

    test('East Coast NFL venue hosts both 1:00 PM EDT and 4:25 PM EDT slots', () => {
      const gillette = getUnifiedVenueById('gillette-stadium')!;
      const res = kickoffSunSides(gillette);
      expect(res.hostsEarlySlot).toBe(true);
      expect(res.earlyLabel).toMatch(/1:00 PM\s+EDT/);
      expect(res.lateLabel).toMatch(/4:25 PM\s+EDT/);
      expect(res.nightLabel).toMatch(/8:20 PM\s+EDT/);
      expect(res.nightAfterSunset).toBe(true);
      expect(res.sampleDate).toBe('2026-09-13');
    });

    test('fieldSunSideAt is invariant under 180-degree field axis reversal', () => {
      const levis = getUnifiedVenueById('levis-stadium')!;
      const flipped = { ...levis, orientation: (levis.orientation + 180) % 360 };
      const kickoff = stadiumLocalToUTC('2026-09-13', '13:25', levis.timezone);
      expect(fieldSunSideAt(levis, kickoff)).toEqual(fieldSunSideAt(flipped, kickoff));
    });

    test('SEASON_SUNDAYS uses 2026 dates', () => {
      expect(SEASON_SUNDAYS.every((d) => d.startsWith('2026-'))).toBe(true);
    });
  });

  describe('P0-2: Rogers Centre (bluejays) & Globe Life Field (rangers) profiles', () => {
    test.each(['bluejays', 'rangers'] as const)('%s has an explicit structure profile and produces rated sections', async (parkId) => {
      expect(getStadiumStructure(parkId)).toBeDefined();
      const stadium = MLB_STADIUMS.find((s) => s.id === parkId)!;
      const sections = await getStadiumSections(parkId, 'MLB');
      const start = stadiumLocalToUTC('2026-07-18', '13:05', stadium.timezone);
      const result = parkGameShade(stadium, sections, start, 2);
      expect(result.profiled).toBe(true);
      const rated = result.sections.filter((s) => s.confidence !== 'low');
      expect(rated.length).toBeGreaterThan(50);
      const shadedPicks = rated.filter((s) => avgShade(s.samples) >= 0.7);
      expect(shadedPicks.length).toBeGreaterThan(5);
    });

    test('Rangers concourse suites (CS*) are classified as suite tier, not general lower bowl', () => {
      const rangers = getStadiumStructure('rangers')!;
      expect(rangers.tierOf('CS1')).toBe('suite');
      expect(rangers.tierOf('112')).not.toBe('suite');
    });
  });

  describe('P0-4 & P0-5: Canonical row API parity, 3D LOD clamp, DST timezone, obstructions', () => {
    test('Canonical row shade matches parkGameShade for profiled MLB sections', async () => {
      const stadium = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const sections = await getStadiumSections('yankees', 'MLB');
      const sec128 = sections.find((s) => s.id === '128')!;
      const start = stadiumLocalToUTC('2026-07-18', '13:05', stadium.timezone);

      const finder = parkGameShade(stadium, sections, start, 1);
      const finderSec = finder.sections.find((s) => s.sectionId === '128')!;

      const sunSamples = [0, 30, 60, 90, 120, 150, 180].map((minutesFromStart) => {
        const t = new Date(start.getTime() + minutesFromStart * 60_000);
        const pos = getSolarPosition(t, stadium.latitude, stadium.longitude);
        return { minutesFromStart, altitudeDegrees: pos.altitudeDegrees, azimuthDegrees: pos.azimuthDegrees };
      });
      const apiWindow = calculateCanonicalGameWindowShade(sec128, stadium, sunSamples);
      expect(apiWindow).not.toBeNull();
      expect(apiWindow!.rows.length).toBeGreaterThan(0);

      // Single-instant canonical row shade stays within [0, 100] and increases toward back overhang rows
      const solar = getSolarPosition(start, stadium.latitude, stadium.longitude);
      const single = calculateCanonicalRowShadows(sec128, stadium, solar.altitudeDegrees, solar.azimuthDegrees);
      expect(single).not.toBeNull();
      expect(single!.rows.every((r) => r.coverage >= 0 && r.coverage <= 100)).toBe(true);
      const front = single!.rows[0];
      const back = single!.rows[single!.rows.length - 1];
      expect(back.coverage).toBeGreaterThanOrEqual(front.coverage);
      expect(finderSec.samples.length).toBe(7);
      // Average coverage across the 7 game samples agrees within 2 percentage points
      expect(Math.abs(apiWindow!.averageCoverage - Math.round(avgShade(finderSec.samples) * 100))).toBeLessThanOrEqual(2);
    });

    test('OptimizedShadeCalculator3D never exceeds 100% shade on low/medium/high LOD and is deterministic', () => {
      const stadium = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const mockSection = {
        id: 'sec-128',
        name: 'Section 128',
        level: 'lower' as const,
        baseAngle: 200,
        angleSpan: 15,
        rows: 20,
        covered: true,
        price: 'moderate' as const,
      };
      const model = getStadium3DModel(stadium, [mockSection]);
      const sun = createSunPosition(200, 55);
      const calc = new OptimizedShadeCalculator3D(model);

      for (const lod of ['low', 'medium', 'high'] as const) {
        const a = calc.calculateAllSectionsOptimized(sun, 16, lod).get('sec-128')!;
        const b = calc.calculateAllSectionsOptimized(sun, 16, lod).get('sec-128')!;
        expect(a.percentageInShade).toBeGreaterThanOrEqual(0);
        expect(a.percentageInShade).toBeLessThanOrEqual(100);
        expect(a.percentageInShade).toBe(b.percentageInShade);
      }
    });

    test('stadiumTimezone handles DST accurately and returns isDST=false year-round for America/Phoenix', () => {
      // Winter EST (UTC-5): 2026-01-15 13:00 EST -> 18:00 UTC
      const winter = createStadiumDate('2026-01-15 13:00', 'America/New_York');
      expect(winter.toISOString()).toBe('2026-01-15T18:00:00.000Z');
      // Summer EDT (UTC-4): 2026-07-15 13:00 EDT -> 17:00 UTC
      const summer = createStadiumDate('2026-07-15 13:00', 'America/New_York');
      expect(summer.toISOString()).toBe('2026-07-15T17:00:00.000Z');
      expect(isDST(winter, 'America/New_York')).toBe(false);
      expect(isDST(summer, 'America/New_York')).toBe(true);
      // Arizona does not observe DST
      expect(isDST(winter, 'America/Phoenix')).toBe(false);
      expect(isDST(summer, 'America/Phoenix')).toBe(false);
    });

    test('Retired obstructions (Oakland Mt. Davis & Marlins sculpture) are removed', () => {
      expect(getStadiumObstructions('athletics').some((o) => o.id === 'mt-davis')).toBe(false);
      expect(getStadiumObstructions('marlins').some((o) => o.id === 'home-run-sculpture')).toBe(false);
    });
  });

  describe('P0-6: Flipped standCompass normals corrected', () => {
    test('Previously flipped sections point outward within 90° of their outward radial bearing', async () => {
      const checks: Array<[string, string]> = [
        ['redsox', 'JBDBX'],
        ['redsox', 'SK2'],
        ['bluejays', '336'],
        ['rangers', 'DCLUB3'],
        ['reds', 'STE108'],
        ['mets', 'CADI'],
      ];
      for (const [parkId, sectionId] of checks) {
        const stadium = MLB_STADIUMS.find((s) => s.id === parkId)!;
        const sections = await getStadiumSections(parkId, 'MLB');
        const sec = sections.find((s) => s.id === sectionId)!;
        expect(sec).toBeDefined();
        expect(sec.standCompass).toBeDefined();
        const center = sec.baseAngle + sec.angleSpan / 2;
        const radial = ((stadium.orientation + (90 - center)) % 360 + 360) % 360;
        const diff = Math.abs((((sec.standCompass! - radial) % 360) + 540) % 360 - 180);
        expect(diff).toBeLessThan(90);
      }
    });
  });

  describe('P0-7: Non-monotonic shadeSentence & rowSummary breakdown', () => {
    test('summarizes a brief mid-game sun dip without falsely claiming sun for the rest of the game', () => {
      const samples: ShadeSample[] = [
        { minutesFromStart: 0, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 30, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 60, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 90, shadedFraction: 0, status: 'sun' },
        { minutesFromStart: 120, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 150, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 180, shadedFraction: 1, status: 'shaded' },
      ];
      const text = shadeSentence('Section 210F', samples, false);
      expect(text).toContain('shaded most of the game');
      expect(text).toContain('sun around');
      expect(text).not.toMatch(/sun from .* on/);
    });

    test('summarizes late-game shade loss accurately instead of claiming shaded from X on', () => {
      const samples: ShadeSample[] = [
        { minutesFromStart: 0, shadedFraction: 0, status: 'sun' },
        { minutesFromStart: 30, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 60, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 90, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 120, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 150, shadedFraction: 1, status: 'shaded' },
        { minutesFromStart: 180, shadedFraction: 0.5, status: 'partial' },
      ];
      const text = shadeSentence('Section 313W', samples, false);
      expect(text).toContain('shaded from about the 2nd inning');
      expect(text).toContain('partial shade');
      expect(text).not.toMatch(/shaded from .* on\./);
    });

    test('emits rowSummary when overhanging back rows differ meaningfully from exposed front rows', async () => {
      const stadium = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const sections = await getStadiumSections('yankees', 'MLB');
      const start = stadiumLocalToUTC('2026-07-18', '13:05', stadium.timezone);
      const result = parkGameShade(stadium, sections, start, 1);
      const withRowSummary = result.sections.filter((s) => typeof s.rowSummary === 'string' && s.rowSummary.length > 0);
      expect(withRowSummary.length).toBeGreaterThan(10);
      expect(withRowSummary[0].rowSummary).toMatch(/Rows?\s+\d+/);
    });
  });
});
