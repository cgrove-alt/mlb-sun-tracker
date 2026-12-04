/**
 * Pure server-side summary of an MLB ballpark's shade across representative
 * summer start times (1:05 PM, 4:05 PM, 7:05 PM), overhang-row & full-tier
 * section matrices, April/July/September seasonal sun-shift rows, per-park
 * provenance summaries for all 182 MLB/NFL/MiLB venues, Markdown export
 * tables, and a single source of truth for park-specific FAQs.
 */
import type { Stadium } from '../../../src/data/stadiums';
import type { DetailedSection } from '../../../src/types/stadium-complete';
import type { UnifiedVenue } from '../../../src/data/unifiedVenues';
import { parkGameShade, type ParkGameShade } from '../../../src/utils/parkShade';
import {
  getOrientationPrecision,
  getOrientationProvenance,
} from '../../../src/data/stadiumOrientationProvenance';
import { getStadiumSectionProvenance } from '../../../src/data/stadiumSectionProvenance';
import {
  genericStructure,
  getStadiumStructure,
  type StadiumStructure,
  type TierStructure,
} from '../../../src/data/stadiumStructures';
import { STADIUM_GEOMETRY_EVIDENCE } from '../../../src/data/stadiumGeometryEvidence';
import { NFL_FIELD_AXES } from '../../../src/data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../../../src/data/milbOrientationMeasurements';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../../src/data/shadeDataVerified';
import { formatStadiumLocal, stadiumLocalToUTC } from '../../../src/utils/stadiumTime';
import { DEFAULT_TREAD_FT, statusFor, type ShadeStatus } from '../../../src/utils/shadeEngine';
import { dayGameShadeSides, shadeSides } from '../../../src/utils/shadeSide';
import { getSolarPosition, getSunTimes } from '../../../src/utils/solarPosition';
import { compassPoint } from '../../../src/utils/compass';
import { shortTeamName, SITE_URL } from '../../../src/utils/pageMetadata';
import { standFor, type Confidence, type SectionGameShade } from '../../../src/utils/gameShade';
import type { KickoffSunSides } from '../../../src/utils/nflSunSide';

export interface MlbShadeWindowRow {
  label: string;
  firstPitchLocal: string;
  shadedSummary: string;
  confidenceLabel: string;
  sunExposedSummary: string;
  shadedCount: number;
  totalRated: number;
}

export interface MlbOverhangTierRow {
  tierKey: string;
  tierLabel: string;
  sectionCount: number;
  sectionRangeLabel: string;
  typicalRows: number;
  coveredSectionCount: number;
  coveredFromRowLabel: string;
  minCoveredFromRow: number | null;
  maxCoveredFromRow: number | null;
  overhangDepthFt: number | null;
  overhangDepthMeters: number | null;
  soffitHeightFt: number | null;
  coverSourced: boolean;
  heightsSourced: boolean;
  notes: string;
}

export interface MlbTierWindowMetric {
  avgShadePct: number;
  primaryStatus: ShadeStatus;
  shadedSectionCount: number;
  partialSectionCount: number;
  sunSectionCount: number;
}

export interface MlbSectionTierMatrixRow {
  tierKey: string;
  tierLabel: string;
  sectionCount: number;
  sectionRangeLabel: string;
  sectionIds: string[];
  dayShadedIds: string[];
  dayPartialIds: string[];
  daySunIds: string[];
  window105: MlbTierWindowMetric;
  window405: MlbTierWindowMetric;
  window705: MlbTierWindowMetric;
  coveredFromRowLabel: string;
}

export interface MlbSeasonalShiftRow {
  seasonLabel: string;
  isoDate: string;
  peakSolarAltitudeDeg: number;
  shadeSides105: string;
  shadeSides405: string;
  sunsetLocal: string;
}

export interface MlbSsrShadeSummary {
  referenceDateLabel: string;
  profiled: boolean;
  dayShadeSides: string[];
  summaryParagraph: string;
  metaDescription: string;
  articleDescription: string;
  windows: MlbShadeWindowRow[];
  overhangTiers: MlbOverhangTierRow[];
  sectionTierMatrix: MlbSectionTierMatrixRow[];
  seasonalShifts: MlbSeasonalShiftRow[];
}

export interface StadiumFaqItem {
  question: string;
  answer: string;
}

export interface VenueProvenanceFact {
  label: string;
  value: string;
  detail?: string;
  href?: string;
}

export interface VenueProvenanceSummary {
  venueId: string;
  venueName: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  badgeLabel: string;
  badgeTone: 'verified' | 'estimated' | 'pending' | 'dome';
  summaryLine: string;
  lastReviewedIso: string;
  lastReviewedLabel: string;
  facts: VenueProvenanceFact[];
}

const REFERENCE_SUMMER_DATE = '2026-07-15';
const REFERENCE_SUMMER_LABEL = 'mid-July (July 15)';

const SEASONAL_REFERENCE_DATES: ReadonlyArray<{ seasonLabel: string; isoDate: string }> = [
  { seasonLabel: 'Early Season (Apr 15)', isoDate: '2026-04-15' },
  { seasonLabel: 'Peak Summer (Jul 15)', isoDate: '2026-07-15' },
  { seasonLabel: 'Pennant Race (Sep 15)', isoDate: '2026-09-15' },
];

/**
 * The 27 MLB parks covered by automated real-game shade reference tests in
 * `src/utils/__tests__/*ShadeReference.test.ts` (all MLB parks except fixed-dome
 * `rays` and closed-roof-only retractable parks `bluejays` and `rangers`).
 */
export const REAL_GAME_CHECKED_MLB_PARKS: ReadonlySet<string> = new Set([
  'angels',
  'astros',
  'athletics',
  'braves',
  'brewers',
  'cardinals',
  'cubs',
  'diamondbacks',
  'dodgers',
  'giants',
  'guardians',
  'mariners',
  'marlins',
  'mets',
  'nationals',
  'orioles',
  'padres',
  'phillies',
  'pirates',
  'redsox',
  'reds',
  'rockies',
  'royals',
  'tigers',
  'twins',
  'whitesox',
  'yankees',
]);

const CONFIDENCE_RANK: Record<Confidence, number> = { high: 2, medium: 1, low: 0 };
const FEET_TO_METERS = 0.3048;

function meanShade(section: SectionGameShade): number {
  if (!section.samples.length) return 0;
  return section.samples.reduce((sum, s) => sum + s.shadedFraction, 0) / section.samples.length;
}

function compareSectionId(a: string, b: string): number {
  return a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' });
}

function formatSectionRangeLabel(sortedIds: readonly string[]): string {
  if (sortedIds.length === 0) return '—';
  if (sortedIds.length <= 4) return sortedIds.join(', ');
  const numericLeading = sortedIds.filter((id) => /^\d/.test(id));
  const letterLeading = sortedIds.filter((id) => !/^\d/.test(id));
  if (numericLeading.length >= 2 && letterLeading.length > 0 && letterLeading.length <= 4) {
    return `${numericLeading[0]}–${numericLeading[numericLeading.length - 1]} (+ ${letterLeading.join(', ')})`;
  }
  if (numericLeading.length >= 2 && letterLeading.length > 4) {
    return `${numericLeading[0]}–${numericLeading[numericLeading.length - 1]} (+ ${letterLeading.length} named)`;
  }
  return `${sortedIds[0]}–${sortedIds[sortedIds.length - 1]}`;
}

function medianNumber(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

function summarizeByTier(sections: SectionGameShade[], maxTiers = 3, maxIdsPerTier = 4): string {
  const byTier = new Map<string, string[]>();
  for (const s of sections) {
    const list = byTier.get(s.tierLabel) ?? [];
    if (list.length < maxIdsPerTier) {
      list.push(s.sectionId);
      byTier.set(s.tierLabel, list);
    }
  }
  const parts: string[] = [];
  for (const [tierLabel, ids] of Array.from(byTier.entries()).slice(0, maxTiers)) {
    parts.push(`${tierLabel} (e.g., Sec. ${ids.join(', ')})`);
  }
  return parts.join('; ');
}

function formatConfidenceSummary(sections: SectionGameShade[], profiled: boolean): string {
  if (!sections.length) return profiled ? 'High–Medium' : 'Low (estimated stands)';
  const counts: Record<Confidence, number> = { high: 0, medium: 0, low: 0 };
  for (const s of sections) counts[s.confidence] += 1;
  if (counts.high > 0 && counts.medium === 0 && counts.low === 0) return 'High';
  if (counts.high > 0 && counts.medium > 0) return 'High–Medium';
  if (counts.high > 0) return 'High';
  if (counts.medium > 0) return 'Medium';
  return profiled ? 'Low' : 'Low (estimated stands)';
}

function buildWindowRowFromResult(
  stadium: Stadium,
  result: ParkGameShade,
  label: string,
  firstPitchLocal: string,
): MlbShadeWindowRow {
  const fanSections = result.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair');
  const totalRated = fanSections.length;

  const sunDownAllGame = result.sun.every((s) => s.altitudeDeg <= 0);
  if (stadium.roof === 'fixed') {
    return {
      label,
      firstPitchLocal,
      shadedSummary: 'All seating sections (permanent fixed roof)',
      confidenceLabel: 'High',
      sunExposedSummary: 'None — entire seating bowl is covered',
      shadedCount: totalRated,
      totalRated,
    };
  }

  if (sunDownAllGame) {
    return {
      label,
      firstPitchLocal,
      shadedSummary: 'Every section — sun is below the horizon',
      confidenceLabel: 'High',
      sunExposedSummary: 'None',
      shadedCount: totalRated,
      totalRated,
    };
  }

  // Prefer High/Medium confidence shaded sections; fall back cleanly to Low
  // when a park uses estimated/unprofiled stand geometry.
  const shadedAllOrMostly = fanSections
    .filter((s) => statusFor(meanShade(s)) === 'shaded')
    .sort((a, b) => meanShade(b) - meanShade(a) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const partialShade = fanSections
    .filter((s) => statusFor(meanShade(s)) === 'partial')
    .sort((a, b) => meanShade(b) - meanShade(a) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const confidentShaded = shadedAllOrMostly.filter((s) => s.confidence !== 'low');
  const topShadedPool = confidentShaded.length > 0
    ? confidentShaded
    : shadedAllOrMostly.length > 0
    ? shadedAllOrMostly
    : partialShade;

  const fullSunSections = fanSections
    .filter((s) => s.samples.every((sample) => sample.status === 'sun'))
    .sort((a, b) => CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const sunExposedPool = fullSunSections.length > 0
    ? fullSunSections
    : fanSections
        .filter((s) => statusFor(meanShade(s)) === 'sun')
        .sort((a, b) => meanShade(a) - meanShade(b));

  const sunSetsDuringGame = result.sun.some((s) => s.altitudeDeg <= 0) && result.sun[0].altitudeDeg > 0;

  let shadedSummary: string;
  if (shadedAllOrMostly.length > 0) {
    const tierList = summarizeByTier(topShadedPool, 3, 4);
    const pct = totalRated > 0 ? Math.round((shadedAllOrMostly.length / totalRated) * 100) : 0;
    shadedSummary = `${tierList} (${pct}% of rated sections average mostly shaded${sunSetsDuringGame ? '; full bowl shaded after sunset' : ''})`;
  } else if (partialShade.length > 0) {
    shadedSummary = `Partial shade in back/covered rows: ${summarizeByTier(partialShade, 2, 4)}`;
  } else {
    shadedSummary = 'Minimal open-air shade; covered back rows and concourses offer best shelter';
  }

  const sunExposedSummary = sunExposedPool.length > 0
    ? summarizeByTier(sunExposedPool, 2, 4)
    : sunSetsDuringGame
    ? 'Brief early-inning sun before sunset'
    : 'Few sections stay in direct sun all game';

  const confidenceLabel = formatConfidenceSummary(topShadedPool.slice(0, 12), result.profiled);

  return {
    label,
    firstPitchLocal,
    shadedSummary,
    confidenceLabel,
    sunExposedSummary,
    shadedCount: shadedAllOrMostly.length,
    totalRated,
  };
}

function formatCoveredFromRowLabel(
  coveredCount: number,
  totalCount: number,
  minCoveredFromRow: number | null,
  maxCoveredFromRow: number | null,
  tierDefaultCoveredFrom: number | undefined,
): string {
  if (coveredCount === 0 || minCoveredFromRow === null || maxCoveredFromRow === null) {
    return 'Open sky (uncovered)';
  }
  const partialTierSuffix =
    coveredCount < totalCount ? ` (${coveredCount}/${totalCount} sec.)` : '';
  if (minCoveredFromRow === maxCoveredFromRow) {
    return minCoveredFromRow === 1
      ? `All rows (Row 1+)${partialTierSuffix}`
      : `Row ${minCoveredFromRow}+${partialTierSuffix}`;
  }
  if (
    tierDefaultCoveredFrom !== undefined &&
    tierDefaultCoveredFrom >= minCoveredFromRow &&
    tierDefaultCoveredFrom <= maxCoveredFromRow
  ) {
    return `Row ${tierDefaultCoveredFrom}+ (varies Row ${minCoveredFromRow}–${maxCoveredFromRow}+)${partialTierSuffix}`;
  }
  return `Rows ${minCoveredFromRow}–${maxCoveredFromRow}+${partialTierSuffix}`;
}

function buildOverhangNotes(
  stadium: Stadium,
  tier: TierStructure,
  coveredIds: readonly string[],
  openIds: readonly string[],
  soffitHeightFt: number | null,
): string {
  const notes: string[] = [];
  if (tier.notes) {
    notes.push(tier.notes);
  }
  if (coveredIds.length === 0) {
    notes.push('No overhead deck or canopy; shade relies on stand height behind the rows.');
  } else if (openIds.length > 0 && openIds.length <= 6) {
    notes.push(`Uncovered in Sec. ${openIds.join(', ')}.`);
  } else if (openIds.length > 6 && coveredIds.length <= 6) {
    notes.push(`Overhang limited to Sec. ${coveredIds.join(', ')}.`);
  } else if (openIds.length > 0) {
    notes.push(`${openIds.length} open-sky sections without overhead deck.`);
  } else {
    notes.push('Overhead deck or roof covers back rows across every section in this tier.');
  }

  if (soffitHeightFt !== null) {
    notes.push(`Clearance ~${Math.round(soffitHeightFt)} ft above field.`);
  }

  const hasLidar = tier.sources.some((src) => /lidar/i.test(src));
  if (tier.coverSourced && hasLidar && tier.heightsSourced) {
    notes.push('USGS lidar heights & sourced cover rows.');
  } else if (tier.coverSourced && hasLidar) {
    notes.push('Sourced cover rows; deck undersides modeled from lidar.');
  } else if (tier.coverSourced) {
    notes.push('Sourced overhang rows; stand heights modeled.');
  } else {
    notes.push('Modeled stand & overhang geometry.');
  }

  if (stadium.roof === 'retractable') {
    notes.push('Shown with retractable roof open.');
  }

  return notes.join(' ');
}

/**
 * Compute the "Covered & Overhang Rows by Seating Tier" matrix directly from
 * `src/data/stadiumStructures.ts` resolved per section via `standFor()`.
 * Returns an empty array for fixed-roof domes (handled with an explicit dome callout).
 */
export function computeMlbOverhangTiers(
  stadium: Stadium,
  sections: readonly DetailedSection[],
): MlbOverhangTierRow[] {
  if (stadium.roof === 'fixed') return [];
  const structure = getStadiumStructure(stadium.id);
  if (!structure) return [];

  const tierEntries = Object.entries(structure.tiers).filter(
    ([tierKey]) => tierKey !== 'suite' && tierKey !== 'wheelchair',
  );

  const grouped = new Map<
    string,
    {
      tier: TierStructure;
      sectionIds: string[];
      rowsList: number[];
      coveredIds: string[];
      openIds: string[];
      coveredFromRows: number[];
      depthFtList: number[];
      soffitList: number[];
    }
  >();

  for (const [tierKey, tier] of tierEntries) {
    grouped.set(tierKey, {
      tier,
      sectionIds: [],
      rowsList: [],
      coveredIds: [],
      openIds: [],
      coveredFromRows: [],
      depthFtList: [],
      soffitList: [],
    });
  }

  for (const sec of sections) {
    const resolved = standFor(structure, sec.id, sec.rows?.length);
    if (!resolved) continue;
    const bucket = grouped.get(resolved.tierKey);
    if (!bucket) continue;

    const totalRows = Math.max(1, Math.round(resolved.stand.rows));
    bucket.sectionIds.push(sec.id);
    bucket.rowsList.push(totalRows);

    if (resolved.stand.overhang) {
      const coveredFrom = Math.max(1, resolved.stand.overhang.coveredFromRow);
      const treadFt = resolved.stand.treadFt ?? DEFAULT_TREAD_FT;
      const coveredRowCount = Math.max(1, totalRows - coveredFrom + 1);
      const depthFt = coveredRowCount * treadFt + (resolved.stand.overhang.reachFt ?? 0);
      bucket.coveredIds.push(sec.id);
      bucket.coveredFromRows.push(coveredFrom);
      bucket.depthFtList.push(depthFt);
      bucket.soffitList.push(resolved.stand.overhang.soffitHeightFt);
    } else {
      bucket.openIds.push(sec.id);
    }
  }

  const rows: MlbOverhangTierRow[] = [];
  for (const [tierKey, bucket] of grouped.entries()) {
    if (bucket.sectionIds.length === 0) continue;
    bucket.sectionIds.sort(compareSectionId);
    bucket.coveredIds.sort(compareSectionId);
    bucket.openIds.sort(compareSectionId);

    const minCoveredFromRow =
      bucket.coveredFromRows.length > 0 ? Math.min(...bucket.coveredFromRows) : null;
    const maxCoveredFromRow =
      bucket.coveredFromRows.length > 0 ? Math.max(...bucket.coveredFromRows) : null;
    const medDepthFt = medianNumber(bucket.depthFtList);
    const medSoffitFt = medianNumber(bucket.soffitList);
    const medRows = medianNumber(bucket.rowsList) ?? bucket.tier.stand.rows;

    rows.push({
      tierKey,
      tierLabel: bucket.tier.label,
      sectionCount: bucket.sectionIds.length,
      sectionRangeLabel: formatSectionRangeLabel(bucket.sectionIds),
      typicalRows: Math.round(medRows),
      coveredSectionCount: bucket.coveredIds.length,
      coveredFromRowLabel: formatCoveredFromRowLabel(
        bucket.coveredIds.length,
        bucket.sectionIds.length,
        minCoveredFromRow,
        maxCoveredFromRow,
        bucket.tier.stand.overhang?.coveredFromRow,
      ),
      minCoveredFromRow,
      maxCoveredFromRow,
      overhangDepthFt: medDepthFt !== null ? Math.round(medDepthFt) : null,
      overhangDepthMeters: medDepthFt !== null ? Math.round(medDepthFt * FEET_TO_METERS * 10) / 10 : null,
      soffitHeightFt: medSoffitFt !== null ? Math.round(medSoffitFt) : null,
      coverSourced: bucket.tier.coverSourced,
      heightsSourced: bucket.tier.heightsSourced,
      notes: buildOverhangNotes(
        stadium,
        bucket.tier,
        bucket.coveredIds,
        bucket.openIds,
        medSoffitFt,
      ),
    });
  }

  return rows;
}

function summarizeTierWindow(items: readonly SectionGameShade[]): MlbTierWindowMetric {
  if (items.length === 0) {
    return {
      avgShadePct: 0,
      primaryStatus: 'sun',
      shadedSectionCount: 0,
      partialSectionCount: 0,
      sunSectionCount: 0,
    };
  }
  let sumFraction = 0;
  let shadedSectionCount = 0;
  let partialSectionCount = 0;
  let sunSectionCount = 0;

  for (const item of items) {
    const frac = meanShade(item);
    sumFraction += frac;
    const status = statusFor(frac);
    if (status === 'shaded') shadedSectionCount += 1;
    else if (status === 'partial') partialSectionCount += 1;
    else sunSectionCount += 1;
  }

  const avgFraction = sumFraction / items.length;
  return {
    avgShadePct: Math.round(avgFraction * 100),
    primaryStatus: statusFor(avgFraction),
    shadedSectionCount,
    partialSectionCount,
    sunSectionCount,
  };
}

function computeSectionTierMatrix(
  stadium: Stadium,
  structure: StadiumStructure,
  overhangTiers: readonly MlbOverhangTierRow[],
  result105: ParkGameShade,
  result405: ParkGameShade,
  result705: ParkGameShade,
): MlbSectionTierMatrixRow[] {
  const overhangByTier = new Map(overhangTiers.map((row) => [row.tierKey, row.coveredFromRowLabel]));
  const map405 = new Map(result405.sections.map((s) => [s.sectionId, s]));
  const map705 = new Map(result705.sections.map((s) => [s.sectionId, s]));

  const fan105 = result105.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair');
  const byTier = new Map<string, SectionGameShade[]>();

  // Preserve architectural tier ordering from StadiumStructure first.
  for (const tierKey of Object.keys(structure.tiers)) {
    if (tierKey === 'suite' || tierKey === 'wheelchair') continue;
    byTier.set(tierKey, []);
  }
  for (const sec of fan105) {
    const list = byTier.get(sec.tier) ?? [];
    list.push(sec);
    byTier.set(sec.tier, list);
  }

  const matrix: MlbSectionTierMatrixRow[] = [];
  for (const [tierKey, list105] of byTier.entries()) {
    if (list105.length === 0) continue;
    const sorted105 = [...list105].sort((a, b) => compareSectionId(a.sectionId, b.sectionId));
    const list405 = sorted105
      .map((s) => map405.get(s.sectionId))
      .filter((s): s is SectionGameShade => Boolean(s));
    const list705 = sorted105
      .map((s) => map705.get(s.sectionId))
      .filter((s): s is SectionGameShade => Boolean(s));

    const sectionIds = sorted105.map((s) => s.sectionId);
    const dayShadedIds: string[] = [];
    const dayPartialIds: string[] = [];
    const daySunIds: string[] = [];

    for (const sec of sorted105) {
      const st = stadium.roof === 'fixed' ? 'shaded' : statusFor(meanShade(sec));
      if (st === 'shaded') dayShadedIds.push(sec.sectionId);
      else if (st === 'partial') dayPartialIds.push(sec.sectionId);
      else daySunIds.push(sec.sectionId);
    }

    const coveredLabel =
      stadium.roof === 'fixed'
        ? 'All rows (fixed roof)'
        : overhangByTier.get(tierKey) ?? 'Open sky (uncovered)';

    matrix.push({
      tierKey,
      tierLabel: sorted105[0].tierLabel,
      sectionCount: sectionIds.length,
      sectionRangeLabel: formatSectionRangeLabel(sectionIds),
      sectionIds,
      dayShadedIds,
      dayPartialIds,
      daySunIds,
      window105: summarizeTierWindow(sorted105),
      window405: summarizeTierWindow(list405),
      window705: summarizeTierWindow(list705),
      coveredFromRowLabel: coveredLabel,
    });
  }

  return matrix;
}

function formatShadeSidesList(sides: readonly string[] | null, roof: Stadium['roof']): string {
  if (roof === 'fixed') return 'All seats (fixed roof)';
  if (sides === null) return 'All seats (sun down)';
  if (sides.length === 0) return 'Covered overhang rows (sun behind outfield)';
  return sides
    .map((side, idx) => (idx === 0 ? `${side.charAt(0).toUpperCase()}${side.slice(1)}` : side))
    .join(' & ');
}

/**
 * Compute April 15, July 15, and September 15 solar altitude, 1:05 PM & 4:05 PM
 * shade sides, and local sunset times using NREL SPA for this exact stadium.
 */
export function computeMlbSeasonalShifts(stadium: Stadium): MlbSeasonalShiftRow[] {
  return SEASONAL_REFERENCE_DATES.map(({ seasonLabel, isoDate }) => {
    const noonUtc = stadiumLocalToUTC(isoDate, '12:00', stadium.timezone);
    const sunTimes = getSunTimes(noonUtc, stadium.latitude, stadium.longitude);
    const peakAlt = Math.round(
      getSolarPosition(sunTimes.solarNoon, stadium.latitude, stadium.longitude).altitudeDegrees,
    );
    const sunsetLocal = formatStadiumLocal(sunTimes.sunset, stadium.timezone, 'h:mm a');

    if (stadium.roof === 'fixed') {
      return {
        seasonLabel,
        isoDate,
        peakSolarAltitudeDeg: peakAlt,
        shadeSides105: 'All seats (fixed roof)',
        shadeSides405: 'All seats (fixed roof)',
        sunsetLocal,
      };
    }

    const start105 = stadiumLocalToUTC(isoDate, '13:05', stadium.timezone);
    const start405 = stadiumLocalToUTC(isoDate, '16:05', stadium.timezone);
    const sides105 = shadeSides(stadium, [start105]);
    const sides405 = shadeSides(stadium, [start405]);

    return {
      seasonLabel,
      isoDate,
      peakSolarAltitudeDeg: peakAlt,
      shadeSides105: formatShadeSidesList(sides105, stadium.roof),
      shadeSides405: formatShadeSidesList(sides405, stadium.roof),
      sunsetLocal,
    };
  });
}

function pickMetaCandidate(candidates: readonly string[], maxLen = 155): string {
  for (const candidate of candidates) {
    if (candidate.length <= maxLen) return candidate;
  }
  return candidates[candidates.length - 1];
}

function inlineSentenceClause(text: string): string {
  if (/^(Partial shade|Minimal open-air shade|Brief early-inning|Few sections|Every section)\b/.test(text)) {
    return text.charAt(0).toLowerCase() + text.slice(1);
  }
  return text;
}

export function computeMlbSsrShadeSummary(
  stadium: Stadium,
  sections: readonly DetailedSection[],
): MlbSsrShadeSummary {
  const precisionDeg = getOrientationPrecision(stadium.id);
  const dayShadeSides = stadium.roof === 'fixed' ? [] : dayGameShadeSides(stadium);
  const direction = compassPoint(stadium.orientation);

  const result105 = parkGameShade(
    stadium,
    sections,
    stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '13:05', stadium.timezone),
    precisionDeg,
  );
  const result405 = parkGameShade(
    stadium,
    sections,
    stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '16:05', stadium.timezone),
    precisionDeg,
  );
  const result705 = parkGameShade(
    stadium,
    sections,
    stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '19:05', stadium.timezone),
    precisionDeg,
  );

  const windows: MlbShadeWindowRow[] = [
    buildWindowRowFromResult(stadium, result105, 'Day game', '1:05 PM'),
    buildWindowRowFromResult(stadium, result405, 'Late afternoon', '4:05 PM'),
    buildWindowRowFromResult(stadium, result705, 'Night game', '7:05 PM'),
  ];

  const structure =
    getStadiumStructure(stadium.id) ?? genericStructure(stadium.id, stadium.roof, sections);
  const overhangTiers = computeMlbOverhangTiers(stadium, sections);
  const sectionTierMatrix = computeSectionTierMatrix(
    stadium,
    structure,
    overhangTiers,
    result105,
    result405,
    result705,
  );
  const seasonalShifts = computeMlbSeasonalShifts(stadium);

  const isDome = stadium.roof === 'fixed';
  const isRetractable = stadium.roof === 'retractable';

  const sidePhrase = dayShadeSides.length === 2
    ? `the ${dayShadeSides[0]} and ${dayShadeSides[1]}`
    : dayShadeSides.length === 1
    ? `the ${dayShadeSides[0]}`
    : 'covered rows under upper decks and roofs';
  const shadeVerb = dayShadeSides.length === 1 ? 'shades' : 'shade';
  const shortTeam = shortTeamName(stadium.team);

  let summaryParagraph: string;
  let metaDescription: string;
  let articleDescription: string;

  if (isDome) {
    summaryParagraph = `${stadium.name} (${stadium.city}, ${stadium.state}) has a permanent fixed roof, keeping every seat for ${stadium.team} home games out of direct sunlight at any start time.`;
    articleDescription = summaryParagraph;
    metaDescription = pickMetaCandidate([
      `${stadium.name} has a fixed roof shading every seat for ${stadium.team} games. Check sections, layout, and game-day tips on The Shadium.`,
      `${stadium.name} (${shortTeam}) has a fixed roof shading every seat. Check sections, layout, and game-day tips on The Shadium.`,
      `${stadium.name} (${shortTeam}) has a fixed roof shading every seat at any start time.`,
    ]);
  } else {
    const roofLead = isRetractable
      ? `${stadium.name} has a retractable roof — when closed every seat is shaded, and when open `
      : `${stadium.name} faces ${direction} (${stadium.orientation}° from home plate to center field), so `;

    const dayBestInline = inlineSentenceClause(windows[0].shadedSummary);
    summaryParagraph = `${roofLead}for summer day games ${sidePhrase} generally ${shadeVerb} earliest as the sun moves west. In a typical ${REFERENCE_SUMMER_LABEL} 1:05 PM start, the shadiest options include ${dayBestInline}. For 7:05 PM night games, the sun drops low early and sets during play. Pick your specific ${stadium.team} home game above for inning-by-inning section shade.`;

    articleDescription = isRetractable
      ? `Shaded seats at ${stadium.name} (${stadium.team}): roof closed shades every seat; when open, ${sidePhrase} ${shadeVerb} earliest for day games. Check any ${stadium.team} home game to see every section in sun or shade, inning by inning.`
      : `Shaded seats at ${stadium.name} (${stadium.team}): ${sidePhrase} ${shadeVerb} earliest for day games. Check any ${stadium.team} home game to see every section in sun or shade, inning by inning.`;

    if (isRetractable) {
      const shortLead = dayShadeSides[0]
        ? `${dayShadeSides[0]} shades earliest`
        : 'covered rows stay shaded';
      metaDescription = pickMetaCandidate([
        `Shaded seats at ${stadium.name} (${stadium.team}): full shade with roof closed; when open, ${shortLead}. Check by inning.`,
        `Shaded seats at ${stadium.name} (${shortTeam}): full shade with roof closed; when open, ${shortLead}. Check by inning.`,
        `${stadium.name} (${shortTeam}): roof closed shades all; when open, ${shortLead}. Check shade by inning.`,
        `${stadium.name} (${shortTeam}): roof closed shades all; when open, ${shortLead}.`,
      ]);
    } else {
      const shortSide = dayShadeSides[0]
        ? `${dayShadeSides[0]} shades earliest for day games.`
        : 'covered rows stay shaded all game.';
      metaDescription = pickMetaCandidate([
        `Shaded seats at ${stadium.name} (${stadium.team}): ${shortSide} Check section shade by inning.`,
        `Shaded seats at ${stadium.name} (${shortTeam}): ${shortSide} Check section shade by inning.`,
        `${stadium.name} (${shortTeam}): ${shortSide} Check section shade by inning.`,
        `${stadium.name} (${shortTeam}): ${shortSide}`,
      ]);
    }
  }

  return {
    referenceDateLabel: REFERENCE_SUMMER_LABEL,
    profiled: result105.profiled,
    dayShadeSides,
    summaryParagraph,
    metaDescription,
    articleDescription,
    windows,
    overhangTiers,
    sectionTierMatrix,
    seasonalShifts,
  };
}

function formatIsoDateLabel(isoDate: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return SHADE_DATA_VERIFIED_LABEL;
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function maxIsoDate(...dates: Array<string | undefined>): string {
  const valid = dates.filter((d): d is string => Boolean(d && /^\d{4}-\d{2}-\d{2}$/.test(d)));
  if (!valid.length) return SHADE_DATA_VERIFIED_ISO;
  return valid.sort()[valid.length - 1];
}

function parseLidarSummaries(structure: StadiumStructure): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tier of Object.values(structure.tiers)) {
    for (const src of tier.sources) {
      if (!/lidar/i.test(src)) continue;
      const cleaned = src.replace(/\s*\(scripts\/[^)]+\)\s*$/i, '').trim();
      if (!seen.has(cleaned)) {
        seen.add(cleaned);
        out.push(cleaned);
      }
    }
  }
  return out;
}

function sectionSourceKindLabel(kind: string): string {
  switch (kind) {
    case 'club-linked-3d-map':
      return 'Official club 3D seating map';
    case 'club-linked-virtual-venue':
      return 'Official club virtual venue map';
    case 'official-static-chart':
      return 'Official club seating chart';
    default:
      return 'Official club seating chart';
  }
}

/**
 * Compact, source-backed provenance summary for an MLB venue page,
 * reading real records from stadiumOrientationProvenance, stadiumStructures,
 * stadiumGeometryEvidence, and stadiumSectionProvenance.
 */
export function computeMlbVenueProvenance(stadium: Stadium): VenueProvenanceSummary {
  const orientationProv = getOrientationProvenance(stadium.id);
  const structure = getStadiumStructure(stadium.id);
  const sectionProv = getStadiumSectionProvenance(stadium.id);
  const geomEvidence = STADIUM_GEOMETRY_EVIDENCE[stadium.id];

  const reviewedIso = maxIsoDate(
    orientationProv?.lastReviewed,
    structure?.reviewedOn,
    sectionProv?.reviewedOn,
    geomEvidence?.reviewedOn,
  );

  const facts: VenueProvenanceFact[] = [];
  const compass = compassPoint(stadium.orientation);

  // 1. Field Orientation & Aerial Orthoimagery
  let badgeTone: VenueProvenanceSummary['badgeTone'] = 'verified';
  let badgeLabel = 'USGS Lidar + NAIP GIS';

  if (stadium.roof === 'fixed') {
    badgeTone = 'dome';
    badgeLabel = 'Fixed Roof Bowl';
    facts.push({
      label: 'Orientation & Roof',
      value: 'Permanent fixed-roof dome',
      detail: `Nominal diamond bearing ${stadium.orientation}° ${compass}; enclosed roof blocks direct sun across every section.`,
    });
  } else if (orientationProv?.method === 'gis-measured') {
    const src0 = orientationProv.sources?.[0] ?? '';
    const flown =
      src0.match(/flown\s+(\d{4}-\d{2}-\d{2}(?:\s+to\s+\d{4}-\d{2}-\d{2})?)/i)?.[1] ??
      src0.match(/\b(20\d{2}-\d{2}-\d{2})\b/)?.[1];
    const imageryLabel = /City of Toronto/i.test(src0)
      ? 'City of Toronto 5 cm orthophoto'
      : 'USGS NAIP aerial orthoimagery';
    const prec = orientationProv.precisionDeg ?? 1.5;
    facts.push({
      label: 'Field Orientation',
      value: `${stadium.orientation}° ${compass} (±${prec}°)`,
      detail: flown
        ? `GIS-measured from ${imageryLabel} (flown ${flown}).`
        : `GIS-measured from ${imageryLabel}.`,
    });
  } else {
    badgeTone = 'pending';
    badgeLabel = 'Pending Open-Roof Aerial';
    const prec = orientationProv?.precisionDeg ?? 18;
    facts.push({
      label: 'Field Orientation',
      value: `${stadium.orientation}° ${compass} (±${prec}°, estimated)`,
      detail:
        'Pending open-roof aerial survey — retractable roof was closed in USGS NAIP flights; bearing reflects published orientation.',
    });
  }

  // 2. Lidar / Stand Geometry Model
  if (stadium.roof === 'fixed') {
    facts.push({
      label: 'Stand & Roof Geometry',
      value: 'Permanent full-bowl enclosure',
      detail: 'All seating tiers sit inside a fixed roof structure.',
    });
  } else if (structure) {
    const lidarList = parseLidarSummaries(structure);
    const fanTiers = Object.entries(structure.tiers).filter(
      ([k]) => k !== 'suite' && k !== 'wheelchair',
    );
    const coverSourcedCount = fanTiers.filter(([, t]) => t.coverSourced).length;
    if (lidarList.length > 0) {
      const primaryLidar = lidarList[0];
      const yearMatches = primaryLidar.match(/\b(20\d{2})\b/g);
      const latestYear = yearMatches ? yearMatches[yearMatches.length - 1] : undefined;
      facts.push({
        label: 'Stand & Overhang Geometry',
        value: latestYear ? `USGS 3DEP Airborne Lidar (${latestYear})` : 'USGS 3DEP Airborne Lidar',
        detail: `${primaryLidar}. Overhang cover rows sourced on ${coverSourcedCount} of ${fanTiers.length} fan tiers.`,
      });
    } else {
      if (badgeTone === 'verified') {
        badgeTone = 'estimated';
        badgeLabel = 'NAIP GIS + Modeled Stands';
      }
      const auditedPublicLidar = geomEvidence?.sources.find((s) => s.method === 'public-lidar');
      const auditedDetail = auditedPublicLidar
        ? ` Audited ${auditedPublicLidar.provider} scan (${auditedPublicLidar.acquiredOn ?? 'public record'}) captured closed-roof/exterior envelope; interior rows and overhangs remain modeled.`
        : ' No public open-roof lidar scan available; stand heights are modeled with sourced overhang rows.';
      facts.push({
        label: 'Stand & Overhang Geometry',
        value: 'Modeled stand heights + sourced overhangs',
        detail: `Overhang cover rows sourced on ${coverSourcedCount} of ${fanTiers.length} fan tiers.${auditedDetail}`,
      });
    }
  }

  // 3. Seating Chart Provenance
  if (sectionProv) {
    const countNote = sectionProv.currentInventoryCount
      ? ` (${sectionProv.currentInventoryCount} sections reconciled)`
      : '';
    facts.push({
      label: 'Seating Chart Source',
      value: `${sectionSourceKindLabel(sectionProv.sourceKind)}${countNote}`,
      detail: `Reconciled against the official club seating map (reviewed ${sectionProv.reviewedOn}).`,
      href: sectionProv.officialUrl,
    });
  }

  // 4. Solar Math & Real-Game Reference Check
  const isRealGameChecked = REAL_GAME_CHECKED_MLB_PARKS.has(stadium.id);
  facts.push({
    label: 'Solar Math & Validation',
    value:
      stadium.roof === 'fixed'
        ? 'NREL SPA (±0.0003°) · Fixed roof'
        : isRealGameChecked
        ? 'NREL SPA (±0.0003°) · Real-game checked'
        : 'NREL SPA (±0.0003°) · Pending game check',
    detail:
      stadium.roof === 'fixed'
        ? 'Fixed roof shades all rows; outdoor shadow validation not required.'
        : isRealGameChecked
        ? 'Section predictions cross-checked against published real-game shade observations and sensitivity-tested for High/Medium/Low confidence.'
        : 'Pending open-roof real-game shade reference check; confidence ratings reflect wider geometric uncertainty.',
  });

  const summaryLine =
    stadium.roof === 'fixed'
      ? `Permanent fixed-roof ballpark reconciled against the official ${stadium.team} seating chart.`
      : badgeTone === 'pending'
      ? `NREL SPA solar calculations with modeled stands; open-roof aerial orientation survey is still pending for ${stadium.name}.`
      : badgeTone === 'estimated'
      ? `GIS-measured aerial field orientation paired with NREL SPA solar math and modeled retractable-roof stand geometry for ${stadium.name}.`
      : `USGS 3DEP airborne lidar stand profile, GIS-measured NAIP field orientation, official club seating chart, and NREL SPA solar math for ${stadium.name}.`;

  return {
    venueId: stadium.id,
    venueName: stadium.name,
    league: 'MLB',
    badgeLabel,
    badgeTone,
    summaryLine,
    lastReviewedIso: reviewedIso,
    lastReviewedLabel: formatIsoDateLabel(reviewedIso),
    facts,
  };
}

function extractOsmWayLabel(source: string): string | null {
  const plural = source.match(/OSM ways\s+([0-9]+(?:\s+and\s+[0-9]+)?)/i);
  if (plural) return `OSM ways ${plural[1]}`;
  const single = source.match(/OSM(?:\s+way|\s*:.*?\bway)\s+([0-9]+)/i);
  if (single) return `OSM way ${single[1]}`;
  const bare = source.match(/\(way\s+([0-9]+)\)/i);
  if (bare) return `OSM way ${bare[1]}`;
  return null;
}

/**
 * Compact, source-backed provenance summary for NFL (32) and MiLB (120) venue pages,
 * reading real records from nflOrientationMeasurements and milbOrientationMeasurements.
 */
export function computeNonMlbVenueProvenance(venue: UnifiedVenue): VenueProvenanceSummary {
  const roof = venue.roof ?? 'open';
  const compass = compassPoint(venue.orientation);
  const facts: VenueProvenanceFact[] = [];

  if (venue.league === 'NFL') {
    const axis = NFL_FIELD_AXES[venue.id];
    const osmWay = axis ? extractOsmWayLabel(axis.source) : null;
    let badgeTone: VenueProvenanceSummary['badgeTone'] = 'verified';
    let badgeLabel = 'OSM + NAIP Measured';

    if (roof === 'fixed' && (!venue.roofTranslucency || venue.roofTranslucency === 'opaque')) {
      badgeTone = 'dome';
      badgeLabel = 'Fixed Opaque Roof';
      facts.push({
        label: 'Field Orientation & Roof',
        value: 'Fixed opaque roof',
        detail: 'Enclosed stadium bowl — field compass direction does not affect indoor sunlight.',
      });
    } else if (!axis || axis.method === 'not-measured') {
      badgeTone = 'pending';
      badgeLabel = 'Pending Aerial Survey';
      facts.push({
        label: 'Field Axis Orientation',
        value: 'Pending open-roof aerial survey',
        detail: axis?.source
          ? `${axis.source} Directional sideline calls are withheld until an open-roof survey confirms the field axis.`
          : 'Open-roof aerial survey pending; directional sideline calls are withheld rather than guessed.',
      });
    } else {
      const prec = axis.precisionDeg ?? 4;
      const methodLabel =
        axis.method === 'osm-pitch'
          ? 'OpenStreetMap pitch polygon & USGS NAIP aerial check'
          : axis.method === 'osm-grass-tray'
          ? 'OpenStreetMap roll-out grass tray axis'
          : axis.method === 'satellite'
          ? 'Sentinel-2 2026 satellite imagery'
          : 'Aerial / stadium alignment imagery';

      if (roof === 'fixed') {
        badgeTone = 'dome';
        badgeLabel =
          venue.roofTranslucency === 'translucent-open-sides'
            ? 'Translucent ETFE Canopy'
            : 'Translucent ETFE Roof';
      } else if (axis.method === 'satellite') {
        badgeLabel = 'Sentinel-2 Measured';
      } else if (axis.method === 'imagery') {
        badgeTone = 'estimated';
        badgeLabel = 'Aerial Imagery Measured';
      }

      facts.push({
        label: 'Field Axis Orientation',
        value: `${venue.orientation}° ${compass} axis (±${prec}°)`,
        detail: `${methodLabel}${osmWay ? ` (${osmWay})` : ''}.`,
      });
    }

    const roofDetailParts: string[] = [];
    if (venue.canopyCoveragePct) {
      roofDetailParts.push(`Permanent canopy covers ~${venue.canopyCoveragePct}% of seats.`);
    }
    if (venue.roofTranslucency === 'translucent-open-sides') {
      roofDetailParts.push('Translucent ETFE canopy with open sides allows low-angle side glare.');
    } else if (venue.roofTranslucency === 'translucent') {
      roofDetailParts.push('Translucent ETFE roof diffuses direct sun while admitting daylight glare.');
    } else if (roof === 'retractable') {
      roofDetailParts.push('Retractable roof shown open for directional sideline calls.');
    }
    roofDetailParts.push('Directional sideline & end-zone model (section-level lidar not yet modeled for NFL).');

    facts.push({
      label: 'Shade Model Scope',
      value: 'NREL SPA (±0.0003°) · Sideline & end-zone',
      detail: roofDetailParts.join(' '),
    });

    facts.push({
      label: 'Schedule & Weather Inputs',
      value: 'ESPN NFL schedule + Open-Meteo',
      detail: 'Broadcast kickoff windows evaluated in stadium local time with live cloud-cover forecasts in the full finder.',
    });

    const summaryLine =
      badgeTone === 'pending'
        ? `NREL SPA solar calculations ready; open-roof aerial field-axis verification is pending for ${venue.name}.`
        : badgeTone === 'dome'
        ? `${venue.name} roof and orientation specifications verified from aerial records and venue documentation.`
        : `Field axis measured via ${osmWay ? `${osmWay} & USGS NAIP` : 'aerial/satellite imagery'} and paired with NREL SPA solar math for NFL kickoff windows.`;

    return {
      venueId: venue.id,
      venueName: venue.name,
      league: 'NFL',
      badgeLabel,
      badgeTone,
      summaryLine,
      lastReviewedIso: SHADE_DATA_VERIFIED_ISO,
      lastReviewedLabel: SHADE_DATA_VERIFIED_LABEL,
      facts,
    };
  }

  // MiLB venues (120 ballparks)
  const dir = MILB_FIELD_DIRECTIONS[venue.id];
  const osmWay = dir ? extractOsmWayLabel(dir.source) : null;
  let badgeTone: VenueProvenanceSummary['badgeTone'] = 'verified';
  let badgeLabel = 'USGS NAIP Photo Fit';

  if (!dir || dir.method === 'unverified') {
    badgeTone = 'pending';
    badgeLabel = 'Pending Aerial Survey';
    facts.push({
      label: 'Ballpark Orientation',
      value: 'Pending aerial survey',
      detail: dir?.source
        ? `${dir.source}`
        : 'Newly built or relocated ballpark — site coordinates verified, home-plate-to-CF bearing awaiting post-construction orthoimagery.',
    });
  } else if (dir.method === 'gis-measured') {
    badgeLabel = 'USGS NAIP GIS Measured';
    facts.push({
      label: 'Ballpark Orientation',
      value: `${venue.orientation}° ${compass} (±${dir.precisionDeg}°)`,
      detail: 'GIS-measured directly on USGS NAIP orthophoto (shared MLB ballpark measurement).',
    });
  } else if (dir.method === 'satellite') {
    badgeLabel = 'Sentinel-2 Measured';
    facts.push({
      label: 'Ballpark Orientation',
      value: `${venue.orientation}° ${compass} (±${dir.precisionDeg}°)`,
      detail: `Sentinel-2 2025 multi-date satellite infield fit${osmWay ? ` cross-checked with ${osmWay}` : ''}.`,
    });
  } else {
    facts.push({
      label: 'Ballpark Orientation',
      value: `${venue.orientation}° ${compass} (±${dir.precisionDeg}°)`,
      detail: `Regulation infield fitted to USGS NAIP & USGS aerial orthoimagery${/Sentinel-2/i.test(dir.source) ? ', cross-checked with Sentinel-2 2025' : ''}.`,
    });
  }

  facts.push({
    label: 'Shade Model Scope',
    value: 'NREL SPA (±0.0003°) · Directional bowl sides',
    detail:
      'Models first-base, third-base, and behind-home-plate sun paths; section-by-section lidar geometry is not yet modeled for MiLB parks.',
  });

  facts.push({
    label: 'Schedule & Weather Inputs',
    value: 'MLB StatsAPI MiLB schedule + Open-Meteo',
    detail: 'Official minor league game start times in ballpark local time plus Open-Meteo weather forecasts.',
  });

  const summaryLine =
    badgeTone === 'pending'
      ? `Site coordinates confirmed for ${venue.name}; post-construction aerial survey is pending to finalize compass bearing.`
      : `Ballpark home-plate-to-center-field bearing measured from ${dir?.method === 'satellite' ? 'Sentinel-2 satellite imagery' : 'USGS NAIP aerial orthoimagery'} and combined with NREL SPA solar math.`;

  return {
    venueId: venue.id,
    venueName: venue.name,
    league: 'MiLB',
    badgeLabel,
    badgeTone,
    summaryLine,
    lastReviewedIso: SHADE_DATA_VERIFIED_ISO,
    lastReviewedLabel: SHADE_DATA_VERIFIED_LABEL,
    facts,
  };
}

function escapeMarkdownCell(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

/**
 * Pre-formatted Markdown shade table for MLB pages (computed server-side and
 * passed as a plain string to VenueShareEmbedBar for 1-click Reddit/blog copy).
 */
export function buildMlbMarkdownSummary(
  stadium: Stadium,
  summary: MlbSsrShadeSummary,
): string {
  const lines: string[] = [
    `### ${stadium.name} (${stadium.team}) — Shade Summary`,
    '',
    stadium.roof === 'fixed'
      ? `**Roof:** Fixed roof (every seat shaded at any start time).`
      : `**Orientation:** ${stadium.orientation}° ${compassPoint(stadium.orientation)} (home plate to center field) · **Roof:** ${stadium.roof === 'retractable' ? 'Retractable (shown open)' : 'Open air'}`,
    '',
    '| Start Time (Mid-July) | Most-Shaded Sections | Confidence | Most Sun-Exposed |',
    '| --- | --- | --- | --- |',
  ];

  for (const row of summary.windows) {
    lines.push(
      `| ${escapeMarkdownCell(`${row.label} (${row.firstPitchLocal})`)} | ${escapeMarkdownCell(row.shadedSummary)} | ${escapeMarkdownCell(row.confidenceLabel)} | ${escapeMarkdownCell(row.sunExposedSummary)} |`,
    );
  }

  const coveredTiers = summary.overhangTiers.filter((t) => t.coveredSectionCount > 0);
  if (coveredTiers.length > 0) {
    lines.push(
      '',
      '#### Covered & Overhang Rows by Tier',
      '',
      '| Seating Tier | Sections | Covered From | Est. Overhang Depth |',
      '| --- | --- | --- | --- |',
    );
    for (const tier of coveredTiers) {
      const depthText =
        tier.overhangDepthFt !== null && tier.overhangDepthMeters !== null
          ? `~${tier.overhangDepthFt} ft (${tier.overhangDepthMeters} m)`
          : '—';
      lines.push(
        `| ${escapeMarkdownCell(tier.tierLabel)} | ${escapeMarkdownCell(tier.sectionRangeLabel)} | ${escapeMarkdownCell(tier.coveredFromRowLabel)} | ${escapeMarkdownCell(depthText)} |`,
      );
    }
  }

  lines.push(
    '',
    `Source: [The Shadium — ${stadium.name} Shade Guide](${SITE_URL}/stadium/${stadium.id})`,
  );

  return lines.join('\n');
}

/**
 * Pre-formatted Markdown shade summary for NFL and MiLB pages (computed server-side).
 */
export function buildNonMlbMarkdownSummary(
  venue: UnifiedVenue,
  options: {
    nflSunSides?: KickoffSunSides;
    milbShadeSides?: string[];
    orientationMeasured: boolean;
  },
): string {
  const roof = venue.roof ?? 'open';
  const roofLabel =
    roof === 'fixed'
      ? venue.roofTranslucency === 'translucent-open-sides'
        ? 'Fixed translucent ETFE canopy (open sides)'
        : venue.roofTranslucency === 'translucent'
        ? 'Fixed translucent ETFE roof'
        : 'Fixed opaque roof'
      : roof === 'retractable'
      ? 'Retractable roof'
      : 'Open air';

  const orientationLine =
    options.orientationMeasured && roof !== 'fixed'
      ? `**Orientation:** ${venue.orientation}° ${compassPoint(venue.orientation)} · **Roof:** ${roofLabel}`
      : `**Roof:** ${roofLabel}`;

  const lines: string[] = [
    `### ${venue.name} (${venue.team}) — ${venue.league} Shade Summary`,
    '',
    orientationLine,
    '',
  ];

  if (roof === 'fixed') {
    lines.push(
      '| Window | Shade & Sun Notes |',
      '| --- | --- |',
      `| All game times | ${escapeMarkdownCell(venue.sunGlareNote ?? 'Covered seating bowl — out of direct outdoor sun at any start time.')} |`,
    );
  } else if (venue.league === 'NFL') {
    lines.push('| Kickoff Window | First Sideline / Area in Shade | Sun-Facing Area |', '| --- | --- | --- |');
    if (options.nflSunSides) {
      const { early, late, hostsEarlySlot, earlyLabel, lateLabel, nightLabel, nightAfterSunset, nightSide } =
        options.nflSunSides;
      if (hostsEarlySlot !== false) {
        lines.push(
          `| ${escapeMarkdownCell(earlyLabel ?? '1:00 PM')} | ${escapeMarkdownCell(early.clear ? `${early.shadedSideline} sideline` : early.shadedEndZone ? `${early.shadedEndZone} end zone / overhangs` : 'Overhang seats')} | ${escapeMarkdownCell(`${early.sunnySideline} sideline / ${early.sunFacingEndZone} end zone`)} |`,
        );
      }
      lines.push(
        `| ${escapeMarkdownCell(lateLabel ?? '4:25 PM')} | ${escapeMarkdownCell(late.clear ? `${late.shadedSideline} sideline` : late.shadedEndZone ? `${late.shadedEndZone} end zone / overhangs` : 'Overhang seats')} | ${escapeMarkdownCell(`${late.sunnySideline} sideline / ${late.sunFacingEndZone} end zone`)} |`,
      );
      lines.push(
        `| ${escapeMarkdownCell(nightLabel ?? '8:20 PM')} | ${escapeMarkdownCell(nightAfterSunset ? 'All seats (after sunset)' : nightSide?.clear ? `${nightSide.shadedSideline} sideline (early sunset)` : 'Brief twilight before sunset')} | ${escapeMarkdownCell(nightAfterSunset ? 'None' : nightSide ? `${nightSide.sunnySideline} sideline` : 'Minimal')} |`,
      );
    } else {
      lines.push('| All open-roof kickoffs | Pending open-roof aerial orientation survey — choose overhang seats | Pending field-axis measurement |');
    }
  } else {
    // MiLB
    lines.push('| Game Window | Shadiest Sides | Notes |', '| --- | --- | --- |');
    if (!options.orientationMeasured) {
      lines.push('| Day & evening games | Pending aerial orientation survey | Choose seats under canopy/overhangs until survey completes |');
    } else {
      const dayText =
        options.milbShadeSides && options.milbShadeSides.length > 0
          ? options.milbShadeSides.join(' & ')
          : 'Seats under overhangs & canopies';
      const afternoonSides = shadeSides(venue, [stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '16:05', venue.timezone)]);
      const eveningSides = shadeSides(venue, [stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '19:05', venue.timezone)]);
      lines.push(`| Day game (1:05 PM) | ${escapeMarkdownCell(dayText)} | Early afternoon sun behind these stands |`);
      lines.push(`| Late afternoon (4:05 PM) | ${escapeMarkdownCell(formatShadeSidesList(afternoonSides, roof))} | Shade stretches further across the infield |`);
      lines.push(`| Night game (7:05 PM) | ${escapeMarkdownCell(formatShadeSidesList(eveningSides, roof))} | Low western sun drops toward sunset |`);
    }
  }

  lines.push(
    '',
    `Source: [The Shadium — ${venue.name} Shade Guide](${SITE_URL}/stadium/${venue.id})`,
  );

  return lines.join('\n');
}

export function buildMlbStadiumFaqs(stadium: Stadium, summary: MlbSsrShadeSummary): StadiumFaqItem[] {
  const isDome = stadium.roof === 'fixed';
  const isRetractable = stadium.roof === 'retractable';
  const sideText = summary.dayShadeSides.length
    ? `the ${summary.dayShadeSides.join(' and ')}`
    : 'rows beneath upper decks and roofs';
  const shadeVerb = summary.dayShadeSides.length === 1 ? 'shades' : 'shade';
  const dayBestInline = inlineSentenceClause(summary.windows[0].shadedSummary);
  const daySunInline = inlineSentenceClause(summary.windows[0].sunExposedSummary);
  const nightShadeInline = inlineSentenceClause(summary.windows[2].shadedSummary);

  return [
    {
      question: `Where are the best shaded seats at ${stadium.name}?`,
      answer: isDome
        ? `${stadium.name} has a fixed roof, so every seat is out of direct sun for any ${stadium.team} game.`
        : isRetractable
        ? `When ${stadium.name}'s retractable roof is closed, every seat is shaded. With the roof open for a summer 1:05 PM start, the shadiest areas include ${dayBestInline}. Pick your specific game above for inning-by-inning section shade.`
        : `For a summer 1:05 PM game at ${stadium.name}, ${sideText} ${shadeVerb} earliest and the shadiest areas include ${dayBestInline}. Pick your specific ${stadium.team} home game above to check any section inning by inning.`,
    },
    {
      question: `Which sections at ${stadium.name} stay in the sun during day games?`,
      answer: isDome
        ? `No seats at ${stadium.name} receive direct outdoor sunlight because the seating bowl is fully enclosed by a fixed roof.`
        : `For a typical mid-July 1:05 PM game at ${stadium.name}, the most sun-exposed open areas include ${daySunInline}. Later 4:05 PM starts shift shade further across the stands as the sun drops.`,
    },
    {
      question: `How does shade change for 4:05 PM and 7:05 PM games at ${stadium.name}?`,
      answer: isDome
        ? `Start time does not affect sun exposure inside ${stadium.name} because of its fixed roof.`
        : `At a 4:05 PM start, the sun is lower in the west: ${summary.windows[1].shadedSummary}. At a 7:05 PM night game, ${nightShadeInline}.`,
    },
    {
      question: `Are rows under upper decks and roofs modeled at ${stadium.name}?`,
      answer: isDome
        ? `Yes — ${stadium.name}'s permanent roof covers the entire seating bowl.`
        : `Yes. Overhangs from upper decks and roofs are built into The Shadium's map of ${stadium.name}, so covered back rows show as shaded even at midday. Each section also displays a High, Medium, or Low confidence rating.`,
    },
  ];
}

export function buildNonMlbStadiumFaqs(
  venue: UnifiedVenue,
  options: { nflSunSides?: KickoffSunSides; milbShadeSides?: string[] },
): StadiumFaqItem[] {
  const { nflSunSides, milbShadeSides = [] } = options;
  const isDome = venue.roof === 'fixed';
  const isRetractable = venue.roof === 'retractable';

  let bestShadeAnswer: string;
  if (isDome) {
    if (venue.roofTranslucency === 'translucent-open-sides') {
      bestShadeAnswer = `${venue.name} has a translucent ETFE canopy with open sides rather than an opaque dome. ${venue.sunGlareNote ?? 'Overhead sunlight is diffused while low afternoon sun can enter through the open sides.'}`;
    } else if (venue.roofTranslucency === 'translucent') {
      bestShadeAnswer = `${venue.name} has a translucent ETFE roof rather than a solid opaque dome. ${venue.sunGlareNote ?? 'Direct sunburn is reduced, though diffused daylight and glass glare still enter the bowl.'}`;
    } else {
      bestShadeAnswer = `${venue.name} has a fixed roof covering the seating bowl for ${venue.team} games. Check the sun summary above for seating layout and game-day tips.`;
    }
  } else if (venue.league === 'NFL' && nflSunSides) {
    const primarySide = nflSunSides.hostsEarlySlot === false ? nflSunSides.late : nflSunSides.early;
    const kickoffSlotLabel = nflSunSides.hostsEarlySlot === false
      ? (nflSunSides.lateLabel ?? nflSunSides.earlyLabel ?? 'afternoon')
      : (nflSunSides.earlyLabel ?? '1:00 PM');
    const earlyText = primarySide.clear
      ? `the ${primarySide.shadedSideline} sideline has the sun at its back and shades first`
      : primarySide.shadedEndZone
      ? `the sun runs along the field while the ${primarySide.shadedEndZone} end zone has the sun at its back`
      : `the sun runs along the length of the field, making seats under an overhang the surest shade`;
    const roofPrefix = isRetractable
      ? (venue.sunGlareNote
          ? `With the roof closed, overhead sun at ${venue.name} is blocked, though ${venue.sunGlareNote.charAt(0).toLowerCase()}${venue.sunGlareNote.slice(1)} With it open, `
          : `With the roof closed, every seat at ${venue.name} is shaded. With it open, `)
      : '';
    bestShadeAnswer = `${roofPrefix}for a ${kickoffSlotLabel} kickoff at ${venue.name}, ${earlyText}. Use the game lookup above to check your exact ${venue.team} kickoff date and time.`;
  } else if (venue.league === 'NFL') {
    bestShadeAnswer = isRetractable
      ? `With the retractable roof closed, every seat at ${venue.name} is shaded. When open, choose seats under an upper-deck overhang or club cover, and check your specific game time in the lookup tool above.`
      : `Seats under upper-deck overhangs and club canopies stay out of the sun longest at ${venue.name}. Use the game lookup above to check sun angles for your kickoff.`;
  } else if (milbShadeSides.length > 0) {
    const tendVerb = milbShadeSides.length === 1 ? 'tends' : 'tend';
    bestShadeAnswer = `For a typical 1:05 PM day game at ${venue.name}, the ${milbShadeSides.join(' and ')} ${tendVerb} to shade first based on the ballpark's compass orientation (${compassPoint(venue.orientation)}). Pick your ${venue.team} game above to check evening or afternoon sun.`;
  } else {
    bestShadeAnswer = `For daytime ${venue.team} games at ${venue.name}, the sun sits behind the outfield for much of the afternoon, so seats under a roof, press-box overhang, or covered concourse provide the most reliable shade.`;
  }

  return [
    {
      question: `Where are the best shaded seats at ${venue.name}?`,
      answer: bestShadeAnswer,
    },
    {
      question: `How can I check shade for a specific ${venue.team} game at ${venue.name}?`,
      answer: `Use the game lookup tool at the top of this page to select an upcoming ${venue.team} home game or enter any custom date and start time. You can also open the full stadium finder for live weather forecasts.`,
    },
    {
      question: `Does ${venue.name} have a roof or covered seating?`,
      answer: isDome
        ? `${venue.name} has a fixed roof covering the seating bowl.`
        : isRetractable
        ? `${venue.name} has a retractable roof. When closed, the bowl is shaded; teams decide roof status on game day based on weather.`
        : `${venue.name} is an open-air stadium (${venue.city}, ${venue.state}). Overhead coverage is limited to rows beneath upper decks, press boxes, or canopies.`,
    },
  ];
}
