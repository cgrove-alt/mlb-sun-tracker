/**
 * Canonical row-level shade calculator backed by `shadeEngine.ts` (`rowLight()`)
 * and `stadiumStructures.ts`.
 *
 * Keeps `/api/stadium/[stadiumId]/rows/shade` 100% consistent with the live
 * `ShadeFinder` (`gameShade.ts`) for every real MLB section that has a stand
 * direction (`standCompass`) and a stadium structure profile, while returning
 * `null` for unprofiled/synthetic inputs so callers can fall back cleanly.
 */
import type { DetailedSection } from '../types/stadium-complete';
import type { Stadium } from '../data/stadiums';
import { getStadiumStructure } from '../data/stadiumStructures';
import { standFor } from './gameShade';
import { rowLight, type SunAngles } from './shadeEngine';
import type {
  RowWindowShade,
  SectionWindowShade,
  RowShadowResult,
  RowShadowRow,
  ShadeProgression,
  SunSample,
} from './sunCalculator';

function recommendForCoverage(coverage: number): 'excellent' | 'good' | 'fair' | 'poor' {
  if (coverage >= 80) return 'excellent';
  if (coverage >= 60) return 'good';
  if (coverage >= 40) return 'fair';
  return 'poor';
}

function classifyProgression(startCoverage: number, endCoverage: number, minCoverage: number, maxCoverage: number): ShadeProgression {
  if (minCoverage >= 50) return 'shaded-all';
  if (maxCoverage < 50) return 'sunny-all';
  const startShaded = startCoverage >= 50;
  const endShaded = endCoverage >= 50;
  if (!startShaded && endShaded) return 'sun-to-shade';
  if (startShaded && !endShaded) return 'shade-to-sun';
  return 'mixed';
}

function rowCoverageFromEngine(
  section: DetailedSection,
  stadium: Pick<Stadium, 'id' | 'roof' | 'orientation'>,
  sun: SunAngles,
): number[] | null {
  const structure = getStadiumStructure(stadium.id);
  if (!structure) return null;
  // Only engage the canonical structure path on real sections that carry a
  // stand compass vector (synthetic test stubs omit `standCompass`).
  if (section.standCompass === undefined && !section.standFaces?.length) return null;

  const resolved = standFor(structure, section.id, section.rows?.length);
  if (!resolved) return null;

  const faces = section.standFaces?.length ? section.standFaces : [section.standCompass!];
  const park = { ...structure.park, roof: stadium.roof };
  const faceLights = faces.map((face) => rowLight(resolved.stand, face, park, sun));
  const rowCount = faceLights[0]?.length ?? 0;
  if (rowCount === 0) return null;

  return Array.from({ length: rowCount }, (_, r) => {
    const shadedFaces = faceLights.reduce((acc, fl) => acc + (fl[r] === 'shade' ? 1 : 0), 0);
    return Math.round((shadedFaces / faceLights.length) * 100);
  });
}

/**
 * Single-instant canonical row shadow result matching `RowShadowResult`.
 * Returns `null` when the stadium/section has no structure profile or standCompass.
 */
export function calculateCanonicalRowShadows(
  section: DetailedSection,
  stadium: Pick<Stadium, 'id' | 'roof' | 'orientation'>,
  sunAltitudeDeg: number,
  sunAzimuthDeg: number,
): RowShadowResult | null {
  const coverages = rowCoverageFromEngine(section, stadium, {
    altitudeDeg: sunAltitudeDeg,
    azimuthDeg: sunAzimuthDeg,
  });
  if (!coverages) return null;

  const sectionRows = section.rows ?? [];
  const rows: RowShadowRow[] = coverages.map((coverage, idx) => {
    const meta = sectionRows[idx];
    const rowNumber = meta?.rowNumber ?? String(idx + 1);
    return {
      rowNumber,
      seats: meta?.seats ?? 20,
      elevation: meta?.elevation ?? 0,
      depth: meta?.depth ?? idx * 2.75,
      coverage,
      sunExposure: 100 - coverage,
      inShadow: coverage >= 50,
      shadowSources: {
        roof: stadium.roof === 'fixed' ? coverage : 0,
        upperDeck: stadium.roof === 'fixed' ? 0 : coverage,
        overhang: 0,
        bowl: sunAltitudeDeg <= 0 ? 100 : 0,
      },
      recommendation: recommendForCoverage(coverage),
    };
  });

  const averageCoverage = rows.length
    ? Math.round(rows.reduce((sum, r) => sum + r.coverage, 0) / rows.length)
    : 0;
  const sorted = [...rows].sort((a, b) => b.coverage - a.coverage);

  return {
    sectionId: section.id,
    sectionName: section.name,
    rows,
    averageCoverage,
    bestRows: sorted.slice(0, 5).map((r) => r.rowNumber),
    worstRows: sorted.slice(-5).reverse().map((r) => r.rowNumber),
  };
}

/**
 * Whole-game-window canonical row shadow result matching `SectionWindowShade`.
 * Returns `null` when the stadium/section has no structure profile or standCompass.
 */
export function calculateCanonicalGameWindowShade(
  section: DetailedSection,
  stadium: Pick<Stadium, 'id' | 'roof' | 'orientation'>,
  sunSamples: readonly SunSample[],
): SectionWindowShade | null {
  if (sunSamples.length === 0) return null;
  const perSample = sunSamples.map((s) =>
    calculateCanonicalRowShadows(section, stadium, s.altitudeDegrees, s.azimuthDegrees),
  );
  if (perSample.some((r) => r === null)) return null;
  const results = perSample as RowShadowResult[];

  const timeline = results.map((res, i) => ({
    minutesFromStart: sunSamples[i].minutesFromStart,
    coverage: res.averageCoverage,
  }));
  const sectionCovs = timeline.map((t) => t.coverage);
  const startCoverage = sectionCovs[0];
  const endCoverage = sectionCovs[sectionCovs.length - 1];
  const coverageMin = Math.min(...sectionCovs);
  const coverageMax = Math.max(...sectionCovs);
  const averageCoverage = Math.round(sectionCovs.reduce((a, b) => a + b, 0) / sectionCovs.length);

  const rowCount = results[0].rows.length;
  const rows: RowWindowShade[] = Array.from({ length: rowCount }, (_, rIdx) => {
    const baseRow = results[0].rows[rIdx];
    const rowTimeline = results.map((res, sIdx) => ({
      minutesFromStart: sunSamples[sIdx].minutesFromStart,
      coverage: res.rows[rIdx].coverage,
    }));
    const covs = rowTimeline.map((t) => t.coverage);
    const coverageStart = covs[0];
    const coverageEnd = covs[covs.length - 1];
    const rMin = Math.min(...covs);
    const rMax = Math.max(...covs);
    const coverageAvg = Math.round(covs.reduce((a, b) => a + b, 0) / covs.length);
    return {
      rowNumber: baseRow.rowNumber,
      seats: baseRow.seats,
      elevation: baseRow.elevation,
      depth: baseRow.depth,
      coverageStart,
      coverageEnd,
      coverageAvg,
      coverageMin: rMin,
      coverageMax: rMax,
      recommendation: recommendForCoverage(coverageAvg),
      timeline: rowTimeline,
    };
  });

  const sortedRows = [...rows].sort((a, b) => b.coverageAvg - a.coverageAvg);
  return {
    sectionId: section.id,
    sectionName: section.name,
    startCoverage,
    endCoverage,
    averageCoverage,
    coverageMin,
    coverageMax,
    progression: classifyProgression(startCoverage, endCoverage, coverageMin, coverageMax),
    bestRows: sortedRows.slice(0, 5).map((r) => r.rowNumber),
    worstRows: sortedRows.slice(-5).reverse().map((r) => r.rowNumber),
    timeline,
    rows,
  };
}
