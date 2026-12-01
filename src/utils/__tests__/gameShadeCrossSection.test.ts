import { computeSectionCrossSection, standFor } from '../gameShade';
import { rowLight } from '../shadeEngine';
import { STADIUM_STRUCTURES } from '../../data/stadiumStructures';
import { MLB_STADIUMS } from '../../data/stadiums';
import { yankeesSections } from '../../data/sections/mlb/yankees';
import { athleticsSections } from '../../data/sections/mlb/athletics';
import { raysSections } from '../../data/sections/mlb/rays';

describe('computeSectionCrossSection', () => {
  const yankeesPark = MLB_STADIUMS.find((p) => p.id === 'yankees')!;
  const athleticsPark = MLB_STADIUMS.find((p) => p.id === 'athletics')!;
  const raysPark = MLB_STADIUMS.find((p) => p.id === 'rays')!;

  it('matches shadeEngine.rowLight() 1:1 for every row on Yankee Stadium sections', () => {
    const structure = STADIUM_STRUCTURES.yankees;
    const sun = { azimuthDeg: 215, altitudeDeg: 52 };

    for (const sectionId of ['107', '214A', '320B', '420B', '203']) {
      const section = yankeesSections.find((s) => s.id === sectionId)!;
      const snap = computeSectionCrossSection(yankeesPark, section, sun);
      expect(snap).not.toBeNull();

      const resolved = standFor(structure, sectionId, section.rows?.length)!;
      const face = section.standCompass!;
      const directLights = rowLight(resolved.stand, face, structure.park, sun);

      expect(snap!.rowStates).toHaveLength(directLights.length);
      snap!.rowStates.forEach((rowState, idx) => {
        expect(rowState.row).toBe(idx + 1);
        expect(rowState.lit).toBe(directLights[idx] === 'sun');
      });
      expect(snap!.shadedRowCount + snap!.sunlitRowCount).toBe(directLights.length);
    }
  });

  it('reports USGS Lidar provenance on lidar-measured tiers and sourced provenance on cover-sourced tiers', () => {
    const sun = { azimuthDeg: 200, altitudeDeg: 55 };
    const sec320B = yankeesSections.find((s) => s.id === '320B')!;
    const sec107 = yankeesSections.find((s) => s.id === '107')!;
    const sec112 = athleticsSections.find((s) => s.id === '112')!;

    const lidarSnap = computeSectionCrossSection(yankeesPark, sec320B, sun)!;
    expect(lidarSnap.provenance).toBe('lidar');
    expect(lidarSnap.provenanceLabel).toBe('USGS Lidar Stand Profile');

    const overhangSnap = computeSectionCrossSection(yankeesPark, sec107, sun)!;
    expect(overhangSnap.metrics.coveredFromRow).toBe(6);
    expect(overhangSnap.metrics.soffitHeightFt).toBe(19);
    expect(overhangSnap.provenance).toBe('sourced');
    expect(overhangSnap.provenanceLabel).toBe('Verified Overhang Data');

    const sutterSnap = computeSectionCrossSection(athleticsPark, sec112, sun)!;
    expect(sutterSnap.provenance).toBe('sourced');
  });

  it('computes effective cross-section elevation angle and sunBehindStand accurately', () => {
    const sec214A = yankeesSections.find((s) => s.id === '214A')!;
    const face = sec214A.standCompass!;

    // Sun directly behind the stand (psi = 0 -> effectiveAltitudeDeg === altitudeDeg).
    const behindSnap = computeSectionCrossSection(yankeesPark, sec214A, { azimuthDeg: face, altitudeDeg: 40 })!;
    expect(behindSnap.sunBehindStand).toBe(true);
    expect(behindSnap.effectiveAltitudeDeg).toBeCloseTo(40, 3);

    // Sun directly facing the stand (psi = 180 -> sunBehindStand = false).
    const frontSnap = computeSectionCrossSection(yankeesPark, sec214A, {
      azimuthDeg: (face + 180) % 360,
      altitudeDeg: 40,
    })!;
    expect(frontSnap.sunBehindStand).toBe(false);
    expect(frontSnap.effectiveAltitudeDeg).toBeCloseTo(40, 3);

    // Sun angled 60° off normal -> cos(60°) = 0.5 -> tan(eff) = 2 * tan(40°).
    const obliqueSnap = computeSectionCrossSection(yankeesPark, sec214A, {
      azimuthDeg: (face + 60) % 360,
      altitudeDeg: 40,
    })!;
    const expectedEff = (Math.atan(Math.tan((40 * Math.PI) / 180) / 0.5) * 180) / Math.PI;
    expect(obliqueSnap.effectiveAltitudeDeg).toBeCloseTo(expectedEff, 2);
  });

  it('handles fixed domes and night games cleanly with all rows shaded', () => {
    const raySec = raysSections.find((s) => s.level === 'lower')!;
    const domeSnap = computeSectionCrossSection(raysPark, raySec, { azimuthDeg: 180, altitudeDeg: 65 })!;
    expect(domeSnap.roof).toBe('fixed');
    expect(domeSnap.rowStates.every((r) => !r.lit)).toBe(true);
    expect(domeSnap.shadedFromRow).toBe(1);

    const sec107 = yankeesSections.find((s) => s.id === '107')!;
    const nightSnap = computeSectionCrossSection(yankeesPark, sec107, { azimuthDeg: 280, altitudeDeg: -8 })!;
    expect(nightSnap.sunDown).toBe(true);
    expect(nightSnap.effectiveAltitudeDeg).toBe(0);
    expect(nightSnap.rowStates.every((r) => !r.lit)).toBe(true);
    expect(nightSnap.shadedFromRow).toBe(1);
  });
});
