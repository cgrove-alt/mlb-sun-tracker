import { MLB_STADIUMS } from '../stadiums';
import { NFL_STADIUMS } from '../nflStadiums';
import { ALL_MILB_STADIUMS } from '../milbStadiums';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById } from '../unifiedVenues';
import { MILB_FIELD_DIRECTIONS } from '../milbOrientationMeasurements';
import {
  getMiLBTeamMapping,
  getTeamIdFromStringId,
  getVenueIdFromStringId,
} from '../milbTeamMapping';
import { getMiLBStadiumSections } from '../milbStadiumSections';
import { NFL_STADIUM_SECTIONS, getNFLStadiumSections } from '../nflStadiumSections';

describe('Venue Data Accuracy & Sync Regressions (P0-3, P0-8, P1)', () => {
  describe('P0-3: Translucent, open-sided, glass-wall, and high-canopy NFL stadiums', () => {
    test('SoFi Stadium carries translucent-open-sides metadata and 335° orientation in both NFL_STADIUMS and ALL_UNIFIED_VENUES', () => {
      for (const id of ['sofi-stadium-rams', 'sofi-stadium-chargers']) {
        const nfl = NFL_STADIUMS.find((s) => s.id === id)!;
        const unified = getUnifiedVenueById(id)!;
        expect(nfl.roofTranslucency).toBe('translucent-open-sides');
        expect(nfl.orientation).toBe(335);
        expect(nfl.sunGlareNote).toMatch(/ETFE|translucent|open sides/i);
        expect(unified.roofTranslucency).toBe('translucent-open-sides');
        expect(unified.orientation).toBe(335);
        expect(unified.sunGlareNote).toBe(nfl.sunGlareNote);
      }
    });

    test('U.S. Bank Stadium and Allegiant Stadium carry translucent roof glare metadata', () => {
      const usBank = getUnifiedVenueById('us-bank-stadium')!;
      expect(usBank.roofTranslucency).toBe('translucent');
      expect(usBank.orientation).toBe(116);
      expect(usBank.sunGlareNote).toMatch(/ETFE|translucent/i);

      const allegiant = getUnifiedVenueById('allegiant-stadium')!;
      expect(allegiant.roofTranslucency).toBe('translucent');
      expect(allegiant.sunGlareNote).toMatch(/ETFE|translucent/i);
    });

    test('AT&T Stadium carries measured 65° orientation and west glass-wall glare note', () => {
      const att = getUnifiedVenueById('at-t-stadium')!;
      expect(att.orientation).toBe(65);
      expect(att.sunGlareNote).toMatch(/west-facing.*glass/i);
    });

    test('High-canopy open NFL stadiums carry accurate canopyCoveragePct', () => {
      expect(getUnifiedVenueById('hard-rock-stadium')!.canopyCoveragePct).toBe(92);
      expect(getUnifiedVenueById('lumen-field')!.canopyCoveragePct).toBe(70);
      expect(getUnifiedVenueById('highmark-stadium')!.canopyCoveragePct).toBe(65);
    });
  });

  describe('P0-8 & P1: MiLB mapping, 2025/2026 updates, and unifiedVenues sync', () => {
    test('100% of 120 MiLB stadiums resolve matching { venueId, teamId } in milbTeamMapping', () => {
      expect(ALL_MILB_STADIUMS).toHaveLength(120);
      for (const stadium of ALL_MILB_STADIUMS) {
        const mapping = getMiLBTeamMapping(stadium.id);
        expect(mapping).toBeDefined();
        expect(mapping!.venueId).toBe(stadium.venueId);
        expect(mapping!.teamId).toBeGreaterThan(0);
        expect(getTeamIdFromStringId(stadium.id)).toBe(mapping!.teamId);
        expect(getVenueIdFromStringId(stadium.id)).toBe(stadium.venueId);
      }
    });

    test('Shared Roger Dean venue resolves distinct teamIds for Palm Beach Cardinals and Jupiter Hammerheads', () => {
      expect(getMiLBTeamMapping('palm-beach-cardinals')).toEqual({ venueId: 2520, teamId: 279 });
      expect(getMiLBTeamMapping('jupiter-hammerheads')).toEqual({ venueId: 2520, teamId: 479 });
    });

    test('Hub City Spartanburgers replaces retired Down East Wood Ducks, and Hickory Crawdads is Single-A', () => {
      expect(getUnifiedVenueById('down-east-wood-ducks')).toBeNull();
      const hubCity = getUnifiedVenueById('hub-city-spartanburgers')!;
      expect(hubCity).not.toBeNull();
      expect(hubCity.name).toBe('Fifth Third Park');
      expect(hubCity.city).toBe('Spartanburg');
      expect(hubCity.state).toBe('SC');
      expect(hubCity.level).toBe('A+');
      expect(getMiLBTeamMapping('hub-city-spartanburgers')).toEqual({ venueId: 6134, teamId: 6324 });

      const hickory = getUnifiedVenueById('hickory-crawdads')!;
      expect(hickory.level).toBe('A');
    });

    test('Athletics (Sutter Health Park) and Rays (Tropicana Field) have accurate coordinates and addresses', () => {
      const athletics = getUnifiedVenueById('athletics')!;
      expect(athletics.latitude).toBeCloseTo(38.5803, 4);
      expect(athletics.longitude).toBeCloseTo(-121.5132, 4);
      expect(athletics.city).toBe('West Sacramento');
      expect(athletics.address).toBe('West Sacramento, CA');

      const rays = getUnifiedVenueById('rays')!;
      expect(rays.city).toBe('St. Petersburg');
      expect(rays.address).toBe('St. Petersburg, FL');
    });

    test('Every venue in ALL_UNIFIED_VENUES (182 total) stays synced with stadiums.ts / nflStadiums.ts / milbStadiums.ts', () => {
      expect(ALL_UNIFIED_VENUES).toHaveLength(
        MLB_STADIUMS.length + NFL_STADIUMS.length + ALL_MILB_STADIUMS.length,
      );
      for (const s of ALL_MILB_STADIUMS) {
        const u = getUnifiedVenueById(s.id)!;
        const dir = MILB_FIELD_DIRECTIONS[s.id]!;
        expect(Math.abs(u.latitude - dir.mound[0])).toBeLessThan(0.0005);
        expect(Math.abs(u.longitude - dir.mound[1])).toBeLessThan(0.0005);
        expect(u.orientation).toBe(dir.orientation);
      }
      // Specific regression: Worcester Red Sox Polar Park coords (mound from NAIP/USGS)
      const wooSox = getUnifiedVenueById('worcester-red-sox')!;
      expect(wooSox.latitude).toBeCloseTo(42.25715, 4);
      expect(wooSox.longitude).toBeCloseTo(-71.8001, 3);
    });

    test('MiLB generic section generator follows canonical baseAngle convention (90°=CF, 270°=Home)', () => {
      const sections = getMiLBStadiumSections('worcester-red-sox');
      const lawn = sections.find((s) => s.id === 'LAWN')!;
      expect(lawn).toBeDefined();
      const lawnCenter = (lawn.baseAngle + lawn.angleSpan / 2) % 360;
      expect(lawnCenter).toBe(90); // Center field
      const fieldBoxes = sections.filter((s) => s.id.startsWith('FB'));
      expect(fieldBoxes.length).toBeGreaterThan(0);
      // Field boxes sit behind home plate (210°..330°, centered around 270°)
      const fbMid = fieldBoxes[Math.floor(fieldBoxes.length / 2)];
      expect(fbMid.baseAngle).toBeGreaterThanOrEqual(210);
      expect(fbMid.baseAngle).toBeLessThanOrEqual(330);
      // Hand-authored MiLB entries also follow canonical convention (Las Vegas Pavilion centered at 90° CF)
      const lvPav = getMiLBStadiumSections('las-vegas-aviators').find((s) => s.id === 'PAV')!;
      expect((lvPav.baseAngle + lvPav.angleSpan / 2) % 360).toBe(90);
    });

    test('NFL_STADIUM_SECTIONS uses canonical split-tenant keys for MetLife and SoFi', () => {
      const ids = new Set(NFL_STADIUM_SECTIONS.map((s) => s.stadiumId));
      expect(ids.has('metlife-stadium-giants')).toBe(true);
      expect(ids.has('metlife-stadium-jets')).toBe(true);
      expect(ids.has('sofi-stadium-rams')).toBe(true);
      expect(ids.has('sofi-stadium-chargers')).toBe(true);
      expect(getNFLStadiumSections('sofi-stadium-rams').length).toBeGreaterThan(0);
    });
  });
});
