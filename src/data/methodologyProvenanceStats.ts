import { MLB_STADIUMS } from './stadiums';
import { ALL_UNIFIED_VENUES } from './unifiedVenues';
import { STADIUM_SECTION_PROVENANCE } from './stadiumSectionProvenance';
import { MLB_ORIENTATION_PROVENANCE } from './stadiumOrientationProvenance';
import { STADIUM_GEOMETRY_EVIDENCE } from './stadiumGeometryEvidence';
import { STADIUM_STRUCTURES } from './stadiumStructures';
import { NFL_FIELD_AXES, isFieldAxisMeasured } from './nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from './milbOrientationMeasurements';

/**
 * Automated real-game shade reference suites verified in
 * `src/utils/__tests__/*ShadeReference.test.ts` (all 27 open-air and
 * open-roof-documented MLB ballparks; excludes fixed-roof Tropicana Field plus
 * closed-roof-only Globe Life Field and Rogers Centre).
 */
export const MLB_REAL_GAME_REFERENCE_PARKS: readonly string[] = [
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
  'reds',
  'redsox',
  'rockies',
  'royals',
  'tigers',
  'twins',
  'whitesox',
  'yankees',
];

export interface CanopyVenueSummary {
  id: string;
  name: string;
  team: string;
  canopyCoveragePct: number;
}

export interface GlareVenueSummary {
  id: string;
  name: string;
  roof: 'open' | 'retractable' | 'fixed';
  roofTranslucency?: 'opaque' | 'translucent' | 'translucent-open-sides';
  sunGlareNote: string;
}

export interface UnmeasuredVenueSummary {
  id: string;
  name: string;
  team: string;
  city: string;
  state: string;
}

export interface MethodologyProvenanceStats {
  totalVenues: number;
  mlb: {
    totalParks: number;
    sourceBackedSectionCharts: number;
    reconciledSectionCharts: number;
    sectionSourceBreakdown: {
      clubLinked3dMap: number;
      officialStaticChart: number;
      clubLinkedVirtualVenue: number;
    };
    lidarMeasuredParks: number;
    modeledRetractableParks: string[];
    fixedRoofParks: string[];
    gisMeasuredOrientations: number;
    verifiedOrientations: number;
    estimatedOrientations: number;
    geometryEvidenceAuditedParks: number;
    realGameReferenceValidatedParks: number;
  };
  nfl: {
    totalTeamGuides: number;
    physicalStadiums: number;
    measuredTeamGuides: number;
    measuredPhysicalStadiums: number;
    methodBreakdown: {
      osmPitch: number;
      osmGrassTray: number;
      imagery: number;
      satellite: number;
      notMeasured: number;
    };
    openAirTeamGuides: number;
    retractableTeamGuides: number;
    opaqueFixedTeamGuides: number;
    translucentFixedTeamGuides: number;
    canopyVenues: CanopyVenueSummary[];
    translucentAndGlareVenues: GlareVenueSummary[];
    unmeasuredRetractableVenues: UnmeasuredVenueSummary[];
  };
  milb: {
    totalParks: number;
    measuredParks: number;
    aerialPhotoParks: number;
    photoFitParks: number;
    gisMeasuredParks: number;
    satelliteMeasuredParks: number;
    pendingSurveyParks: UnmeasuredVenueSummary[];
  };
}

let cachedStats: MethodologyProvenanceStats | null = null;

/**
 * Compute live provenance and coverage counts directly from the checked-in
 * stadium, geometry, and orientation measurement registries so `/how-it-works`
 * and `/about` never drift out of sync with the underlying data.
 */
export function getMethodologyProvenanceStats(): MethodologyProvenanceStats {
  if (cachedStats) return cachedStats;

  const mlbById = new Map(MLB_STADIUMS.map((s) => [s.id, s]));

  // MLB section chart provenance
  const sectionEntries = Object.values(STADIUM_SECTION_PROVENANCE);
  let clubLinked3dMap = 0;
  let officialStaticChart = 0;
  let clubLinkedVirtualVenue = 0;
  for (const entry of sectionEntries) {
    if (entry.sourceKind === 'club-linked-3d-map') clubLinked3dMap += 1;
    else if (entry.sourceKind === 'official-static-chart') officialStaticChart += 1;
    else if (entry.sourceKind === 'club-linked-virtual-venue') clubLinkedVirtualVenue += 1;
  }

  // MLB stand geometry (USGS 3DEP lidar vs modeled retractable vs fixed dome)
  const structureEntries = Object.values(STADIUM_STRUCTURES);
  const lidarParkIds = new Set(
    structureEntries
      .filter((s) =>
        Object.values(s.tiers).some((t) => t.heightsSourced && t.sources.some((src) => /lidar/i.test(src))),
      )
      .map((s) => s.stadiumId),
  );
  const modeledRetractableParks = structureEntries
    .filter((s) => !lidarParkIds.has(s.stadiumId))
    .map((s) => mlbById.get(s.stadiumId)?.name ?? s.stadiumId)
    .sort((a, b) => a.localeCompare(b));
  const fixedRoofParks = MLB_STADIUMS.filter((s) => s.roof === 'fixed').map((s) => s.name);

  // MLB compass orientation provenance
  const gisMeasuredOrientations = MLB_ORIENTATION_PROVENANCE.filter((p) => p.method === 'gis-measured').length;
  const verifiedOrientations = MLB_ORIENTATION_PROVENANCE.filter((p) => p.confidence === 'verified').length;
  const estimatedOrientations = MLB_ORIENTATION_PROVENANCE.filter((p) => p.confidence === 'estimated').length;

  // NFL measurements, canopies, translucent roofs, glare & unmeasured venues
  const nflVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL');
  const nflMeasured = nflVenues.filter((v) => isFieldAxisMeasured(v.id));
  const nflMethods = {
    osmPitch: 0,
    osmGrassTray: 0,
    imagery: 0,
    satellite: 0,
    notMeasured: 0,
  };
  for (const venue of nflVenues) {
    const method = NFL_FIELD_AXES[venue.id]?.method ?? 'not-measured';
    if (method === 'osm-pitch') nflMethods.osmPitch += 1;
    else if (method === 'osm-grass-tray') nflMethods.osmGrassTray += 1;
    else if (method === 'imagery') nflMethods.imagery += 1;
    else if (method === 'satellite') nflMethods.satellite += 1;
    else nflMethods.notMeasured += 1;
  }

  const canopyVenues: CanopyVenueSummary[] = nflVenues
    .filter((v): v is typeof v & { canopyCoveragePct: number } => typeof v.canopyCoveragePct === 'number')
    .map((v) => ({
      id: v.id,
      name: v.name,
      team: v.team,
      canopyCoveragePct: v.canopyCoveragePct,
    }))
    .sort((a, b) => b.canopyCoveragePct - a.canopyCoveragePct);

  const seenGlareNames = new Set<string>();
  const translucentAndGlareVenues: GlareVenueSummary[] = [];
  for (const v of nflVenues) {
    if (!v.sunGlareNote || seenGlareNames.has(v.name)) continue;
    seenGlareNames.add(v.name);
    translucentAndGlareVenues.push({
      id: v.id,
      name: v.name,
      roof: v.roof ?? 'open',
      roofTranslucency: v.roofTranslucency,
      sunGlareNote: v.sunGlareNote,
    });
  }
  translucentAndGlareVenues.sort((a, b) => a.name.localeCompare(b.name));

  const unmeasuredRetractableVenues: UnmeasuredVenueSummary[] = nflVenues
    .filter((v) => v.roof === 'retractable' && !isFieldAxisMeasured(v.id))
    .map((v) => ({
      id: v.id,
      name: v.name,
      team: v.team,
      city: v.city,
      state: v.state,
    }));

  // MiLB measurements & pending-survey parks
  const milbVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MiLB');
  let photoFitParks = 0;
  let gisMeasuredParks = 0;
  let satelliteMeasuredParks = 0;
  const pendingSurveyParks: UnmeasuredVenueSummary[] = [];

  for (const venue of milbVenues) {
    const dir = MILB_FIELD_DIRECTIONS[venue.id];
    if (!dir || dir.method === 'unverified') {
      pendingSurveyParks.push({
        id: venue.id,
        name: venue.name,
        team: venue.team,
        city: venue.city,
        state: venue.state,
      });
    } else if (dir.method === 'photo') {
      photoFitParks += 1;
    } else if (dir.method === 'gis-measured') {
      gisMeasuredParks += 1;
    } else if (dir.method === 'satellite') {
      satelliteMeasuredParks += 1;
    }
  }
  pendingSurveyParks.sort((a, b) => a.name.localeCompare(b.name));
  const aerialPhotoParks = photoFitParks + gisMeasuredParks;
  const measuredParks = aerialPhotoParks + satelliteMeasuredParks;

  cachedStats = {
    totalVenues: ALL_UNIFIED_VENUES.length,
    mlb: {
      totalParks: MLB_STADIUMS.length,
      sourceBackedSectionCharts: sectionEntries.filter((e) => e.sectionIdentity === 'source-backed').length,
      reconciledSectionCharts: sectionEntries.filter((e) => e.inventoryStatus === 'reconciled').length,
      sectionSourceBreakdown: {
        clubLinked3dMap,
        officialStaticChart,
        clubLinkedVirtualVenue,
      },
      lidarMeasuredParks: lidarParkIds.size,
      modeledRetractableParks,
      fixedRoofParks,
      gisMeasuredOrientations,
      verifiedOrientations,
      estimatedOrientations,
      geometryEvidenceAuditedParks: Object.keys(STADIUM_GEOMETRY_EVIDENCE).length,
      realGameReferenceValidatedParks: MLB_REAL_GAME_REFERENCE_PARKS.length,
    },
    nfl: {
      totalTeamGuides: nflVenues.length,
      physicalStadiums: new Set(nflVenues.map((v) => v.name)).size,
      measuredTeamGuides: nflMeasured.length,
      measuredPhysicalStadiums: new Set(nflMeasured.map((v) => v.name)).size,
      methodBreakdown: nflMethods,
      openAirTeamGuides: nflVenues.filter((v) => v.roof === 'open').length,
      retractableTeamGuides: nflVenues.filter((v) => v.roof === 'retractable').length,
      opaqueFixedTeamGuides: nflVenues.filter(
        (v) =>
          v.roof === 'fixed' &&
          v.roofTranslucency !== 'translucent' &&
          v.roofTranslucency !== 'translucent-open-sides',
      ).length,
      translucentFixedTeamGuides: nflVenues.filter(
        (v) =>
          v.roof === 'fixed' &&
          (v.roofTranslucency === 'translucent' || v.roofTranslucency === 'translucent-open-sides'),
      ).length,
      canopyVenues,
      translucentAndGlareVenues,
      unmeasuredRetractableVenues,
    },
    milb: {
      totalParks: milbVenues.length,
      measuredParks,
      aerialPhotoParks,
      photoFitParks,
      gisMeasuredParks,
      satelliteMeasuredParks,
      pendingSurveyParks,
    },
  };

  return cachedStats;
}
