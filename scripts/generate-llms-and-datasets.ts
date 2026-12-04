import fs from 'node:fs';
import path from 'node:path';
import { MLB_STADIUMS, type Stadium } from '../src/data/stadiums';
import { ALL_UNIFIED_VENUES, type UnifiedVenue } from '../src/data/unifiedVenues';
import { getStadiumSections } from '../src/data/stadium-data-aggregator';
import { computeMlbSsrShadeSummary } from '../app/stadium/[stadiumId]/mlbShadeSummary';
import { getStadiumStructure } from '../src/data/stadiumStructures';
import { getStadiumSectionProvenance } from '../src/data/stadiumSectionProvenance';
import { getOrientationProvenance } from '../src/data/stadiumOrientationProvenance';
import { SHADE_DATA_VERIFIED_ISO } from '../src/data/shadeDataVerified';
import { NFL_FIELD_AXES, isFieldAxisMeasured } from '../src/data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../src/data/milbOrientationMeasurements';
import { EARLY_SEASON_DATE, kickoffSunSides, type FieldSunSide } from '../src/utils/nflSunSide';
import { dayGameShadeSides, shadeSides } from '../src/utils/shadeSide';
import { stadiumLocalToUTC } from '../src/utils/stadiumTime';
import { compassPoint } from '../src/utils/compass';
import { getAllPosts } from '../lib/blog';
import { findVenueForPost } from '../src/utils/venueForPost';
import { addressCountryForState, SITE_URL } from '../src/utils/pageMetadata';

const REPO_ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(REPO_ROOT, 'public');
const DATA_DIR = path.join(PUBLIC_DIR, 'data');

const REFERENCE_SUMMER_DATE = '2026-07-15';
const REFERENCE_SUMMER_LABEL = 'mid-July (July 15)';
const REFERENCE_NFL_LABEL = 'early-season Sunday (September 13, 2026)';

const COMPASS_16 = [
  'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
  'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW',
] as const;

function compassDir(deg: number | undefined): string {
  if (typeof deg !== 'number' || Number.isNaN(deg)) return 'Unmeasured';
  const normalized = ((deg % 360) + 360) % 360;
  return `${COMPASS_16[Math.round(normalized / 22.5) % 16]} (${Math.round(normalized)}°)`;
}

function isOpaqueFixedRoof(v: UnifiedVenue): boolean {
  return (
    v.roof === 'fixed' &&
    v.roofTranslucency !== 'translucent' &&
    v.roofTranslucency !== 'translucent-open-sides'
  );
}

function formatRoof(v: UnifiedVenue): string {
  if (v.roof === 'fixed') {
    if (v.roofTranslucency === 'translucent-open-sides') {
      return 'Fixed translucent ETFE canopy (open sides)';
    }
    if (v.roofTranslucency === 'translucent') {
      return 'Fixed translucent ETFE roof';
    }
    return 'Fixed roof';
  }
  if (v.roof === 'retractable') return 'Retractable roof';
  if (v.canopyCoveragePct) return `Open air (~${v.canopyCoveragePct}% permanent canopy)`;
  return 'Open air';
}

function formatOrientation(v: UnifiedVenue): string {
  if (isOpaqueFixedRoof(v)) return 'Opaque covered bowl (all seats shaded)';
  if (v.league === 'NFL' && NFL_FIELD_AXES[v.id]?.method === 'not-measured') {
    return 'Orientation: Unmeasured (pending aerial verification; roof closed in aerial imagery)';
  }
  if (v.league === 'MiLB' && MILB_FIELD_DIRECTIONS[v.id]?.method === 'unverified') {
    return 'Orientation: Unmeasured (pending aerial verification)';
  }
  return `Orientation: ${compassDir(v.orientation)}`;
}

function venueHeaderLine(v: UnifiedVenue): string {
  const url = `${SITE_URL}/stadium/${v.id}`;
  const loc = `${v.city}, ${v.state}`;
  const roof = formatRoof(v);
  const orient = formatOrientation(v);
  const glarePart = v.sunGlareNote ? ` | Sun/Glare: ${v.sunGlareNote}` : '';
  const levelPart = v.level ? ` [${v.level}]` : '';
  const capPart = v.capacity ? ` | Capacity: ${v.capacity.toLocaleString('en-US')}` : '';
  return `- ${v.name} (${v.team}${levelPart}) — ${loc} | ${roof} | ${orient}${glarePart}${capPart} | ${url}`;
}

function latestIsoDate(...dates: Array<string | undefined>): string | undefined {
  return dates.filter((d): d is string => Boolean(d && /^\d{4}-\d{2}-\d{2}$/.test(d))).sort().pop();
}

function coveredTiersForMlb(stadium: Stadium): string {
  if (stadium.roof === 'fixed') return 'Entire seating bowl (fixed roof)';
  const profile = getStadiumStructure(stadium.id);
  if (!profile) {
    return stadium.roof === 'retractable'
      ? 'All seats when roof closed; upper overhangs when open'
      : 'Back rows beneath decks and roofs';
  }
  const labels = Array.from(
    new Set(
      Object.entries(profile.tiers)
        .filter(([key, tier]) => key !== 'suite' && key !== 'wheelchair' && tier.stand.overhang?.coveredFromRow != null)
        .map(([, tier]) => tier.label),
    ),
  ).slice(0, 3);
  if (labels.length === 0) {
    return stadium.roof === 'retractable'
      ? 'Full bowl when closed; check map when open'
      : 'Back rows of covered stands';
  }
  const suffix = stadium.roof === 'retractable' ? ' (roof open; all seats when closed)' : '';
  return `${labels.join(', ')}${suffix}`;
}

function formatNflSide(side: FieldSunSide): string {
  if (side.clear) {
    return `${side.shadedSideline} sideline shaded first (${side.sunnySideline} sideline in sun)`;
  }
  if (side.shadedEndZone) {
    return `sun runs along field (${side.shadedEndZone} end zone shaded; ${side.sunFacingEndZone} end zone faces sun)`;
  }
  return 'sun runs along field (overhangs offer best shade)';
}

function formatNflShadeAnswer(v: UnifiedVenue): string {
  if (isOpaqueFixedRoof(v)) {
    return 'All seats shaded at every kickoff (permanent opaque fixed roof).';
  }
  if (v.roof === 'fixed' && v.roofTranslucency === 'translucent-open-sides') {
    return `Translucent ETFE canopy with open sides (not an opaque dome). ${v.sunGlareNote ?? 'Overhead sunlight is diffused while low afternoon sun enters through the open sides.'}`;
  }
  if (v.roof === 'fixed' && v.roofTranslucency === 'translucent') {
    return `Translucent ETFE roof (not an opaque dome). ${v.sunGlareNote ?? 'Overhead sun is diffused; glass walls/ETFE panels admit daylight and glare.'}`;
  }
  if (!isFieldAxisMeasured(v.id)) {
    return v.roof === 'retractable'
      ? 'Retractable roof (all seats shaded when closed); open-roof sideline shade withheld pending aerial field-axis verification.'
      : 'Orientation unmeasured (pending aerial verification); seats under upper-deck overhangs offer the most reliable shade.';
  }

  const sides = kickoffSunSides(v);
  const slotSummaries: string[] = [];
  if (sides.hostsEarlySlot === false) {
    slotSummaries.push(`${sides.lateLabel ?? 'Afternoon'}: ${formatNflSide(sides.late)}`);
  } else {
    slotSummaries.push(`${sides.earlyLabel ?? '1:00 PM'}: ${formatNflSide(sides.early)}`);
    slotSummaries.push(`${sides.lateLabel ?? '4:25 PM'}: ${formatNflSide(sides.late)}`);
  }
  if (!sides.nightAfterSunset && sides.nightSide && sides.nightLabel) {
    slotSummaries.push(`${sides.nightLabel} early prime-time: ${formatNflSide(sides.nightSide)}`);
  }

  const prefix = v.roof === 'retractable'
    ? v.sunGlareNote
      ? 'Roof closed blocks overhead sun (end-zone glass glare still applies); when open — '
      : 'Roof closed shades all seats; when open — '
    : v.canopyCoveragePct
    ? `~${v.canopyCoveragePct}% permanent canopy; `
    : '';

  return `${prefix}${slotSummaries.join(' | ')}`;
}

function formatMilbShadeAnswer(v: UnifiedVenue): string {
  if (MILB_FIELD_DIRECTIONS[v.id]?.method === 'unverified') {
    return 'Orientation unmeasured (pending aerial verification) — covered rows under roof or press-box overhang offer the most reliable shade.';
  }
  const sides = dayGameShadeSides(v);
  if (sides.length > 0) {
    const verb = sides.length === 1 ? 'shades' : 'shade';
    return `1:05 PM day games — ${sides.join(' & ')} ${verb} earliest.`;
  }
  return '1:05 PM day games — sun sits behind the outfield (covered rows under roof or press-box overhang shade best).';
}

function csvEscape(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function mdCell(value: string | number | null | undefined): string {
  if (value === null || value === undefined) return '—';
  const text = String(value).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
  return text.length > 0 ? text : '—';
}

interface MlbWindowDatasetEntry {
  firstPitchLocal: string;
  shadedCount: number;
  totalRated: number;
  shadedPct: number;
  confidence: string;
  shadedSummary: string;
  sunExposedSummary: string;
}

interface MlbParkDatasetEntry {
  id: string;
  name: string;
  team: string;
  city: string;
  state: string;
  country: 'US' | 'CA';
  timezone: string;
  latitude: number;
  longitude: number;
  capacity: number;
  roof: Stadium['roof'];
  orientationDeg: number;
  orientationCompass: string;
  orientationPrecisionDeg: number;
  orientationConfidence: string;
  profiled: boolean;
  confidence: string;
  coveredTiers: string;
  dayShadeSides: string[];
  lateAfternoonShadeSides: string[];
  windows: {
    day_1305: MlbWindowDatasetEntry;
    afternoon_1605: MlbWindowDatasetEntry;
    night_1905: MlbWindowDatasetEntry;
  };
  summaryParagraph: string;
  verifiedOn: string;
  canonicalUrl: string;
  embedUrl: string;
  deepDiveUrl: string | null;
}

interface NflKickoffSlotEntry {
  localKickoffLabel: string;
  clear: boolean;
  shadedSideline: string | null;
  sunnySideline: string | null;
  shadedEndZone: string | null;
  sunFacingEndZone: string;
  summary: string;
}

interface NflVenueDatasetEntry {
  id: string;
  name: string;
  team: string;
  city: string;
  state: string;
  country: 'US' | 'CA';
  timezone: string;
  latitude: number;
  longitude: number;
  capacity: number | null;
  roof: 'open' | 'retractable' | 'fixed';
  roofTranslucency: 'opaque' | 'translucent' | 'translucent-open-sides' | null;
  roofLabel: string;
  canopyCoveragePct: number | null;
  sunGlareNote: string | null;
  fieldAxisMeasured: boolean;
  fieldAxisDeg: number | null;
  fieldAxisCompass: string | null;
  fieldAxisPrecisionDeg: number | null;
  fieldAxisMethod: string;
  fieldAxisSource: string;
  hostsEarlySlot: boolean | null;
  earlySlot: NflKickoffSlotEntry | null;
  lateSlot: NflKickoffSlotEntry | null;
  nightKickoffLabel: string | null;
  nightAfterSunset: boolean | null;
  nightSummary: string | null;
  kickoffShadeSummary: string;
  verifiedOn: string;
  canonicalUrl: string;
  embedUrl: string;
}

function toNflSlotEntry(label: string, side: FieldSunSide): NflKickoffSlotEntry {
  return {
    localKickoffLabel: label,
    clear: side.clear,
    shadedSideline: side.clear ? side.shadedSideline : null,
    sunnySideline: side.clear ? side.sunnySideline : null,
    shadedEndZone: side.shadedEndZone,
    sunFacingEndZone: side.sunFacingEndZone,
    summary: formatNflSide(side),
  };
}

function buildNflDatasetEntry(venue: UnifiedVenue): NflVenueDatasetEntry {
  const axis = NFL_FIELD_AXES[venue.id];
  const measured = isFieldAxisMeasured(venue.id);
  const opaqueFixed = isOpaqueFixedRoof(venue);
  const translucentFixed =
    venue.roof === 'fixed' &&
    (venue.roofTranslucency === 'translucent' || venue.roofTranslucency === 'translucent-open-sides');

  const roof = venue.roof ?? 'open';
  const roofTranslucency = venue.roofTranslucency ?? (roof === 'fixed' ? 'opaque' : null);
  const roofLabel = formatRoof(venue);
  const kickoffShadeSummary = formatNflShadeAnswer(venue);

  let hostsEarlySlot: boolean | null = null;
  let earlySlot: NflKickoffSlotEntry | null = null;
  let lateSlot: NflKickoffSlotEntry | null = null;
  let nightKickoffLabel: string | null = null;
  let nightAfterSunset: boolean | null = null;
  let nightSummary: string | null = null;

  if (!opaqueFixed && !translucentFixed && measured) {
    const sides = kickoffSunSides(venue);
    hostsEarlySlot = sides.hostsEarlySlot !== false;
    if (hostsEarlySlot) {
      earlySlot = toNflSlotEntry(sides.earlyLabel ?? '1:00 PM', sides.early);
    }
    lateSlot = toNflSlotEntry(sides.lateLabel ?? '4:25 PM', sides.late);
    nightKickoffLabel = sides.nightLabel ?? null;
    nightAfterSunset = sides.nightAfterSunset;
    nightSummary = sides.nightAfterSunset
      ? 'After sunset'
      : sides.nightSide
        ? formatNflSide(sides.nightSide)
        : 'Before sunset';
  }

  return {
    id: venue.id,
    name: venue.name,
    team: venue.team,
    city: venue.city,
    state: venue.state,
    country: addressCountryForState(venue.state),
    timezone: venue.timezone,
    latitude: venue.latitude,
    longitude: venue.longitude,
    capacity: venue.capacity ?? null,
    roof,
    roofTranslucency,
    roofLabel,
    canopyCoveragePct: venue.canopyCoveragePct ?? null,
    sunGlareNote: venue.sunGlareNote ?? null,
    fieldAxisMeasured: measured,
    fieldAxisDeg: measured ? Math.round(venue.orientation) : null,
    fieldAxisCompass: measured ? compassPoint(venue.orientation) : null,
    fieldAxisPrecisionDeg: measured ? (axis?.precisionDeg ?? null) : null,
    fieldAxisMethod: axis?.method ?? 'not-measured',
    fieldAxisSource: axis?.source ?? 'Pending aerial verification.',
    hostsEarlySlot,
    earlySlot,
    lateSlot,
    nightKickoffLabel,
    nightAfterSunset,
    nightSummary,
    kickoffShadeSummary,
    verifiedOn: SHADE_DATA_VERIFIED_ISO,
    canonicalUrl: `${SITE_URL}/stadium/${venue.id}`,
    embedUrl: `${SITE_URL}/embed/${venue.id}`,
  };
}

function buildMlbMarkdownTable(parks: readonly MlbParkDatasetEntry[]): string {
  const rows = parks.map((p) => {
    const roofText =
      p.roof === 'fixed' ? 'Fixed dome' : p.roof === 'retractable' ? 'Retractable' : 'Open air';
    const orientText =
      p.roof === 'fixed' ? 'Fixed dome' : `${p.orientationCompass} (${p.orientationDeg}°)`;
    const earlySide =
      p.roof === 'fixed'
        ? 'All seats (100%)'
        : `${p.dayShadeSides.length > 0 ? p.dayShadeSides.join(' & ') : 'Covered back rows'} (${p.windows.day_1305.shadedPct}%)`;
    return `| [${mdCell(p.name)}](${p.canonicalUrl}) | ${mdCell(p.team)} | ${mdCell(roofText)} | ${mdCell(orientText)} | ${mdCell(earlySide)} | ${p.windows.afternoon_1605.shadedPct}% | ${p.windows.night_1905.shadedPct}% | ${mdCell(p.coveredTiers)} | ${mdCell(p.confidence)} |`;
  });

  return [
    '# MLB 30-Ballpark Shade & Orientation Reference Table',
    '',
    `> Source: [The Shadium](${SITE_URL}) · [Interactive Comparison Guide](${SITE_URL}/guide/best-shaded-seats-mlb) · [Methodology](${SITE_URL}/how-it-works) · Verified ${SHADE_DATA_VERIFIED_ISO}`,
    `> Representative ${REFERENCE_SUMMER_LABEL} local starts (1:05 PM, 4:05 PM, 7:05 PM) computed with NREL SPA (±0.0003°) and USGS 3DEP lidar stand geometry (24 parks; 5 modeled retractable roofs; Tropicana Field fixed dome). Retractable roofs are evaluated open; every seat is shaded when closed.`,
    '',
    '| Ballpark | Team | Roof | Orientation (HP→CF) | 1:05 PM Earliest Shade (%) | 4:05 PM Shaded % | 7:05 PM Shaded % | Covered Tiers | Confidence |',
    '| --- | --- | --- | --- | --- | ---: | ---: | --- | --- |',
    ...rows,
    '',
    `Machine-readable exports: [JSON](${SITE_URL}/data/mlb-shade-summary.json) · [CSV](${SITE_URL}/data/mlb-shade-summary.csv) · Embeddable card: \`${SITE_URL}/embed/{id}\``,
    '',
  ].join('\n');
}

function buildNflMarkdownTable(venues: readonly NflVenueDatasetEntry[]): string {
  const rows = venues.map((v) => {
    const orientText =
      v.roof === 'fixed' && v.roofTranslucency === 'opaque'
        ? 'Fixed opaque dome'
        : v.fieldAxisMeasured && v.fieldAxisDeg !== null && v.fieldAxisCompass
          ? `${v.fieldAxisCompass} (${v.fieldAxisDeg}°)`
          : 'Unmeasured (pending aerial survey)';
    const earlyText =
      v.roof === 'fixed' && v.roofTranslucency === 'opaque'
        ? 'All seats shaded'
        : v.roofTranslucency === 'translucent' || v.roofTranslucency === 'translucent-open-sides'
          ? 'Translucent ETFE (see glare note)'
          : !v.fieldAxisMeasured
            ? 'Withheld (unmeasured open-roof axis)'
            : v.hostsEarlySlot === false
              ? 'No 1:00 PM ET slot (Mountain/Pacific)'
              : v.earlySlot
                ? `${v.earlySlot.localKickoffLabel}: ${v.earlySlot.summary}`
                : '—';
    const lateText =
      v.roof === 'fixed' && v.roofTranslucency === 'opaque'
        ? 'All seats shaded'
        : v.roofTranslucency === 'translucent-open-sides'
          ? 'Translucent ETFE + open sides (see glare note)'
          : v.roofTranslucency === 'translucent'
            ? 'Translucent ETFE roof (see glare note)'
            : !v.fieldAxisMeasured
              ? 'Closed roof shades all; open axis unmeasured'
              : v.lateSlot
                ? `${v.lateSlot.localKickoffLabel}: ${v.lateSlot.summary}`
                : '—';
    const notesText = v.sunGlareNote
      ? v.sunGlareNote
      : v.canopyCoveragePct
        ? `~${v.canopyCoveragePct}% permanent canopy`
        : v.roof === 'retractable'
          ? 'All seats shaded when roof closed'
          : '—';
    return `| [${mdCell(v.name)}](${v.canonicalUrl}) | ${mdCell(v.team)} | ${mdCell(v.roofLabel)} | ${mdCell(orientText)} | ${mdCell(earlyText)} | ${mdCell(lateText)} | ${mdCell(notesText)} |`;
  });

  return [
    '# NFL 32-Team (30-Stadium) Shade, Sideline & Glare Reference Table',
    '',
    `> Source: [The Shadium](${SITE_URL}) · [Interactive NFL Comparison Guide](${SITE_URL}/guide/best-shaded-seats-nfl) · [Methodology](${SITE_URL}/how-it-works) · Verified ${SHADE_DATA_VERIFIED_ISO}`,
    `> Computed for ${REFERENCE_NFL_LABEL} NFL national broadcast windows in each stadium's true local time zone (Mountain/Pacific teams host the 4:25 PM ET afternoon window at 2:25 PM MT / 1:25 PM PT rather than 10–11 AM local). Translucent ETFE roofs, open sides, end-zone glass glare, canopy ratios, and unmeasured roofs are noted explicitly.`,
    '',
    '| Stadium | Team | Roof / Canopy | Field Axis | Early Kickoff (1:00 PM ET) | Late / Afternoon Kickoff (4:25 PM ET) | Canopy & Glare Notes |',
    '| --- | --- | --- | --- | --- | --- | --- |',
    ...rows,
    '',
    `Machine-readable exports: [JSON](${SITE_URL}/data/nfl-shade-summary.json) · [CSV](${SITE_URL}/data/nfl-shade-summary.csv) · Embeddable card: \`${SITE_URL}/embed/{id}\``,
    '',
  ].join('\n');
}

async function main() {
  const publishedPosts = getAllPosts();
  const blogUrlByVenueId = new Map<string, string>();
  for (const post of publishedPosts) {
    const matched = findVenueForPost(post);
    if (matched && !blogUrlByVenueId.has(matched.id)) {
      blogUrlByVenueId.set(matched.id, `${SITE_URL}/blog/${post.slug}`);
    }
  }

  const unifiedById = new Map<string, UnifiedVenue>(ALL_UNIFIED_VENUES.map((v) => [v.id, v]));
  const sortedMlb = [...MLB_STADIUMS].sort((a, b) => a.name.localeCompare(b.name));
  const sortedNfl = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL').sort(
    (a, b) => a.name.localeCompare(b.name) || a.team.localeCompare(b.team),
  );
  const sortedMilb = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MiLB').sort((a, b) => a.name.localeCompare(b.name));
  const physicalNflStadiums = new Set(sortedNfl.map((v) => v.name)).size;

  // 1. Compute real MLB shade dataset & llms-full entries
  const mlbDatasetParks: MlbParkDatasetEntry[] = [];
  const mlbLlmsLines: string[] = [];

  for (const stadium of sortedMlb) {
    const venue = unifiedById.get(stadium.id)!;
    const sections = await getStadiumSections(stadium.id, 'MLB');
    const summary = computeMlbSsrShadeSummary(stadium, sections);
    const isDome = stadium.roof === 'fixed';
    const lateStart = stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '16:05', stadium.timezone);
    const lateAfternoonShadeSides = isDome ? [] : (shadeSides(stadium, [lateStart]) ?? []);
    const coveredTiers = coveredTiersForMlb(stadium);
    const orientProv = getOrientationProvenance(stadium.id);
    const verifiedOn =
      latestIsoDate(
        getStadiumSectionProvenance(stadium.id)?.reviewedOn,
        getStadiumStructure(stadium.id)?.reviewedOn,
        orientProv?.lastReviewed,
      ) ?? SHADE_DATA_VERIFIED_ISO;
    const canonicalUrl = `${SITE_URL}/stadium/${stadium.id}`;
    const embedUrl = `${SITE_URL}/embed/${stadium.id}`;
    const deepDiveUrl = blogUrlByVenueId.get(stadium.id) ?? null;

    const toWindowEntry = (w: (typeof summary.windows)[number]): MlbWindowDatasetEntry => ({
      firstPitchLocal: w.firstPitchLocal,
      shadedCount: w.shadedCount,
      totalRated: w.totalRated,
      shadedPct: w.totalRated > 0 ? Math.round((w.shadedCount / w.totalRated) * 100) : isDome ? 100 : 0,
      confidence: w.confidenceLabel,
      shadedSummary: w.shadedSummary,
      sunExposedSummary: w.sunExposedSummary,
    });

    const w1305 = toWindowEntry(summary.windows[0]);
    const w1605 = toWindowEntry(summary.windows[1]);
    const w1905 = toWindowEntry(summary.windows[2]);

    mlbDatasetParks.push({
      id: stadium.id,
      name: stadium.name,
      team: stadium.team,
      city: stadium.city,
      state: stadium.state,
      country: addressCountryForState(stadium.state),
      timezone: stadium.timezone,
      latitude: stadium.latitude,
      longitude: stadium.longitude,
      capacity: stadium.capacity,
      roof: stadium.roof,
      orientationDeg: stadium.orientation,
      orientationCompass: compassPoint(stadium.orientation),
      orientationPrecisionDeg: orientProv?.precisionDeg ?? 15,
      orientationConfidence: orientProv?.confidence ?? 'estimated',
      profiled: summary.profiled,
      confidence: w1305.confidence,
      coveredTiers,
      dayShadeSides: summary.dayShadeSides,
      lateAfternoonShadeSides,
      windows: {
        day_1305: w1305,
        afternoon_1605: w1605,
        night_1905: w1905,
      },
      summaryParagraph: summary.summaryParagraph,
      verifiedOn,
      canonicalUrl,
      embedUrl,
      deepDiveUrl,
    });

    // Build answer-bearing llms-full block (preserving single-line P0 header ending with `| ${url}`)
    mlbLlmsLines.push(venueHeaderLine(venue));
    if (isDome) {
      mlbLlmsLines.push(
        `  - Shade (1:05 / 4:05 / 7:05 PM): All seating sections shaded (100%, permanent fixed roof) | Confidence: ${w1305.confidence}`,
      );
    } else {
      const side1305 = summary.dayShadeSides.length > 0
        ? summary.dayShadeSides.join(' & ')
        : 'covered back rows (sun behind outfield)';
      const side1605 = lateAfternoonShadeSides.length > 0
        ? lateAfternoonShadeSides.join(' & ')
        : 'covered back rows';
      const roofCaveat = stadium.roof === 'retractable' ? 'Roof closed shades all seats; when open — ' : '';
      const dayDetail = w1305.shadedSummary.includes('%')
        ? w1305.shadedSummary
        : `${w1305.shadedPct}% mostly shaded; ${w1305.shadedSummary}`;
      const nightDetail = w1905.shadedSummary.includes('%')
        ? w1905.shadedSummary
        : `${w1905.shadedPct}% mostly shaded; ${w1905.shadedSummary}`;
      mlbLlmsLines.push(
        `  - 1:05 PM shade: ${roofCaveat}${side1305} — ${dayDetail} | Confidence: ${w1305.confidence}`,
      );
      mlbLlmsLines.push(
        `  - 4:05 PM shade: ${side1605} (${w1605.shadedPct}% mostly shaded) | 7:05 PM shade: ${nightDetail}`,
      );
      mlbLlmsLines.push(
        `  - Covered tiers: ${coveredTiers}${deepDiveUrl ? ` | Verified deep-dive: ${deepDiveUrl}` : ''}`,
      );
    }
  }

  // 2. Build NFL dataset & answer-bearing llms-full lines
  const nflDatasetVenues: NflVenueDatasetEntry[] = [];
  const nflLlmsLines: string[] = [];
  for (const venue of sortedNfl) {
    nflDatasetVenues.push(buildNflDatasetEntry(venue));
    nflLlmsLines.push(venueHeaderLine(venue));
    nflLlmsLines.push(`  - Kickoff shade: ${formatNflShadeAnswer(venue)}`);
  }

  // 3. Build MiLB answer-bearing llms-full lines
  const milbLlmsLines: string[] = [];
  for (const venue of sortedMilb) {
    milbLlmsLines.push(venueHeaderLine(venue));
    milbLlmsLines.push(`  - Day-game shade: ${formatMilbShadeAnswer(venue)}`);
  }

  // 4. Write public/data/mlb-shade-summary.{json,csv,md}
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const mlbJsonPayload = {
    schemaVersion: '1.0',
    name: `All ${mlbDatasetParks.length} MLB Ballparks Shade & Orientation Summary Dataset`,
    description:
      'NREL Solar Position Algorithm (SPA), USGS 3DEP lidar stand profiles, and NAIP GIS-measured compass orientations for all 30 Major League Baseball ballparks across representative mid-July (July 15) 1:05 PM, 4:05 PM, and 7:05 PM local start times.',
    publisher: 'The Shadium',
    publisherUrl: SITE_URL,
    verifiedDate: SHADE_DATA_VERIFIED_ISO,
    referenceDate: REFERENCE_SUMMER_DATE,
    referenceDateLabel: REFERENCE_SUMMER_LABEL,
    methodologyUrl: `${SITE_URL}/how-it-works`,
    comparisonGuideUrl: `${SITE_URL}/guide/best-shaded-seats-mlb`,
    termsUrl: `${SITE_URL}/terms`,
    totalParks: mlbDatasetParks.length,
    parks: mlbDatasetParks,
  };
  fs.writeFileSync(
    path.join(DATA_DIR, 'mlb-shade-summary.json'),
    `${JSON.stringify(mlbJsonPayload, null, 2)}\n`,
  );

  const mlbCsvHeaders = [
    'id',
    'name',
    'team',
    'city',
    'state',
    'country',
    'timezone',
    'roof',
    'orientation_deg',
    'orientation_compass',
    'orientation_precision_deg',
    'profiled',
    'confidence',
    'covered_tiers',
    'day_shade_sides_1305',
    'afternoon_shade_sides_1605',
    'day_1305_shaded_pct',
    'day_1305_shaded_sections',
    'day_1305_total_rated',
    'day_1305_summary',
    'afternoon_1605_shaded_pct',
    'afternoon_1605_summary',
    'night_1905_shaded_pct',
    'night_1905_summary',
    'verified_on',
    'canonical_url',
    'deep_dive_url',
  ];

  const mlbCsvRows = [
    mlbCsvHeaders.join(','),
    ...mlbDatasetParks.map((p) =>
      [
        p.id,
        p.name,
        p.team,
        p.city,
        p.state,
        p.country,
        p.timezone,
        p.roof,
        p.orientationDeg,
        p.orientationCompass,
        p.orientationPrecisionDeg,
        p.profiled,
        p.confidence,
        p.coveredTiers,
        p.dayShadeSides.join('; '),
        p.lateAfternoonShadeSides.join('; '),
        p.windows.day_1305.shadedPct,
        p.windows.day_1305.shadedCount,
        p.windows.day_1305.totalRated,
        p.windows.day_1305.shadedSummary,
        p.windows.afternoon_1605.shadedPct,
        p.windows.afternoon_1605.shadedSummary,
        p.windows.night_1905.shadedPct,
        p.windows.night_1905.shadedSummary,
        p.verifiedOn,
        p.canonicalUrl,
        p.deepDiveUrl ?? '',
      ]
        .map(csvEscape)
        .join(','),
    ),
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'mlb-shade-summary.csv'), `${mlbCsvRows.join('\n')}\n`);
  fs.writeFileSync(path.join(DATA_DIR, 'mlb-shade-summary.md'), buildMlbMarkdownTable(mlbDatasetParks));

  // 5. Write public/data/nfl-shade-summary.{json,csv,md}
  const nflJsonPayload = {
    schemaVersion: '1.0',
    name: `All ${nflDatasetVenues.length} NFL Teams (${physicalNflStadiums} Stadiums) Shade, Sideline & Glare Summary Dataset`,
    description:
      'NREL Solar Position Algorithm (SPA), OpenStreetMap/NAIP/Sentinel-2 measured field axes, true local NFL broadcast kickoff slots (1:00 PM ET / 4:25 PM ET / 2:25 PM MT / 1:25 PM PT), canopy coverage percentages, and translucent ETFE/glass glare notes for all 32 NFL teams across 30 physical stadiums.',
    publisher: 'The Shadium',
    publisherUrl: SITE_URL,
    verifiedDate: SHADE_DATA_VERIFIED_ISO,
    referenceDate: EARLY_SEASON_DATE,
    referenceDateLabel: REFERENCE_NFL_LABEL,
    methodologyUrl: `${SITE_URL}/how-it-works`,
    comparisonGuideUrl: `${SITE_URL}/guide/best-shaded-seats-nfl`,
    termsUrl: `${SITE_URL}/terms`,
    totalTeamGuides: nflDatasetVenues.length,
    totalPhysicalStadiums: physicalNflStadiums,
    venues: nflDatasetVenues,
  };
  fs.writeFileSync(
    path.join(DATA_DIR, 'nfl-shade-summary.json'),
    `${JSON.stringify(nflJsonPayload, null, 2)}\n`,
  );

  const nflCsvHeaders = [
    'id',
    'name',
    'team',
    'city',
    'state',
    'country',
    'timezone',
    'roof',
    'roof_translucency',
    'roof_label',
    'canopy_coverage_pct',
    'field_axis_measured',
    'field_axis_deg',
    'field_axis_compass',
    'field_axis_precision_deg',
    'field_axis_method',
    'hosts_early_slot',
    'early_kickoff_local',
    'early_shaded_sideline',
    'early_sunny_sideline',
    'early_summary',
    'late_kickoff_local',
    'late_shaded_sideline',
    'late_sunny_sideline',
    'late_summary',
    'night_kickoff_local',
    'night_after_sunset',
    'sun_glare_note',
    'kickoff_shade_summary',
    'canonical_url',
    'embed_url',
  ];

  const nflCsvRows = [
    nflCsvHeaders.join(','),
    ...nflDatasetVenues.map((v) =>
      [
        v.id,
        v.name,
        v.team,
        v.city,
        v.state,
        v.country,
        v.timezone,
        v.roof,
        v.roofTranslucency ?? '',
        v.roofLabel,
        v.canopyCoveragePct ?? '',
        v.fieldAxisMeasured,
        v.fieldAxisDeg ?? '',
        v.fieldAxisCompass ?? '',
        v.fieldAxisPrecisionDeg ?? '',
        v.fieldAxisMethod,
        v.hostsEarlySlot ?? '',
        v.earlySlot?.localKickoffLabel ?? '',
        v.earlySlot?.shadedSideline ?? '',
        v.earlySlot?.sunnySideline ?? '',
        v.earlySlot?.summary ?? '',
        v.lateSlot?.localKickoffLabel ?? '',
        v.lateSlot?.shadedSideline ?? '',
        v.lateSlot?.sunnySideline ?? '',
        v.lateSlot?.summary ?? '',
        v.nightKickoffLabel ?? '',
        v.nightAfterSunset ?? '',
        v.sunGlareNote ?? '',
        v.kickoffShadeSummary,
        v.canonicalUrl,
        v.embedUrl,
      ]
        .map(csvEscape)
        .join(','),
    ),
  ];
  fs.writeFileSync(path.join(DATA_DIR, 'nfl-shade-summary.csv'), `${nflCsvRows.join('\n')}\n`);
  fs.writeFileSync(path.join(DATA_DIR, 'nfl-shade-summary.md'), buildNflMarkdownTable(nflDatasetVenues));

  // 6. Write answer-bearing public/llms-full.txt
  const llmsFull = [
    '# The Shadium — Complete Answer-Bearing Venue Directory (llms-full.txt)',
    '',
    `> Machine-readable shade reference for all ${ALL_UNIFIED_VENUES.length} MLB, NFL, and MiLB sports venues covered by The Shadium (${SITE_URL}). Computed directly from NREL Solar Position Algorithm (SPA), USGS 3DEP lidar stand profiles, and NAIP/Sentinel-2 aerial orientation measurements. Dataset verified ${SHADE_DATA_VERIFIED_ISO}.`,
    '',
    '## Structured Datasets & Tools',
    `- [MLB 30-Ballpark Shade Dataset (JSON)](${SITE_URL}/data/mlb-shade-summary.json): Complete structured 1:05/4:05/7:05 PM shade percentages, covered tiers, orientations, and confidence ratings`,
    `- [MLB 30-Ballpark Shade Dataset (CSV)](${SITE_URL}/data/mlb-shade-summary.csv): RFC-4180 tabular export of all 30 MLB ballparks`,
    `- [MLB 30-Ballpark Shade Table (Markdown)](${SITE_URL}/data/mlb-shade-summary.md): Copy-paste Markdown table of all 30 MLB ballparks for team wikis, blogs, and AI prompts`,
    `- [NFL 32-Team / 30-Stadium Shade Dataset (JSON)](${SITE_URL}/data/nfl-shade-summary.json): Structured NFL early/late local kickoff sidelines, roof translucency, glare notes, canopy %, and orientation provenance`,
    `- [NFL 32-Team / 30-Stadium Shade Dataset (CSV)](${SITE_URL}/data/nfl-shade-summary.csv): RFC-4180 tabular export of all 32 NFL team guides across 30 stadiums`,
    `- [NFL 32-Team / 30-Stadium Shade Table (Markdown)](${SITE_URL}/data/nfl-shade-summary.md): Copy-paste Markdown table of all 32 NFL team guides across 30 stadiums`,
    `- [30-Ballpark MLB Comparison Guide](${SITE_URL}/guide/best-shaded-seats-mlb): Side-by-side MLB shade and orientation table`,
    `- [30-Stadium NFL Shade & Sideline Comparison Guide](${SITE_URL}/guide/best-shaded-seats-nfl): NREL-computed 32-team / 30-stadium NFL sideline, canopy, and ETFE glare comparison table`,
    `- [MLB Retractable Roof & Twilight Glare Guide](${SITE_URL}/guide/mlb-retractable-roof-twilight-glare): Open/close roof context and 7:05 PM twilight sun-glare breakdown across all 30 MLB ballparks`,
    `- [Methodology & Data Sources (MLB, NFL & MiLB)](${SITE_URL}/how-it-works): NREL SPA + USGS 3DEP lidar + NAIP/OSM/Sentinel-2 orientation + MLB StatsAPI + ESPN + Open-Meteo`,
    `- [About The Shadium & Editorial Standards](${SITE_URL}/about): Who builds The Shadium, primary data provenance, verification cadence, and correction policy`,
    `- MLB interactive section-by-section shade map: ${SITE_URL}/stadium/{id} (direct link: ?game={mlbGamePk}&section={sectionId})`,
    `- NFL & MiLB specific-game shade lookup: ${SITE_URL}/stadium/{id} or ${SITE_URL}/seats-shade-finder?venue={id}&datetime={ISO8601}`,
    `- Embeddable iframe stadium shade card (all 182 venues): ${SITE_URL}/embed/{id} (noindex, follow; canonical -> /stadium/{id})`,
    `- Search all venues: ${SITE_URL}/stadiums?q={query}`,
    ...(publishedPosts.length > 0
      ? [
          '',
          '## Engine-Verified Ballpark Deep-Dive Guides',
          ...publishedPosts.map(
            (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`,
          ),
        ]
      : []),
    '',
    `## Major League Baseball (${sortedMlb.length} Ballparks)`,
    `Computed for representative ${REFERENCE_SUMMER_LABEL} local starts (1:05 PM, 4:05 PM, 7:05 PM) using NREL SPA and ballpark stand profiles. Retractable roofs are evaluated open; when closed, the entire seating bowl is shaded.`,
    '',
    ...mlbLlmsLines,
    '',
    `## National Football League (${sortedNfl.length} Team Guides across ${physicalNflStadiums} Stadiums)`,
    'Computed for early-season September NFL broadcast kickoffs in each venue’s true local timezone (Mountain/Pacific venues evaluate the 4:25 PM ET late window rather than 10–11 AM local). Translucent ETFE roofs, open sides, end-zone glass glare, canopy percentages, and unmeasured roofed axes are noted explicitly.',
    '',
    ...nflLlmsLines,
    '',
    `## Minor League Baseball (${sortedMilb.length} Parks)`,
    'Computed for representative 1:05 PM local Sunday day games across the 2026 season (April–September). Six newly opened/relocated parks pending aerial orientation survey are explicitly marked unmeasured.',
    '',
    ...milbLlmsLines,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), llmsFull);

  // 7. Write llmstxt.org-formatted public/llms.txt
  const llmsTxt = [
    '# The Shadium',
    '',
    `> The Shadium helps fans find shaded seats at all ${ALL_UNIFIED_VENUES.length} MLB, NFL, and MiLB stadiums for specific games. Pick a stadium and a game to see which sections (MLB) or sidelines/sides (NFL, MiLB) sit in sun or shade at that game's real local start time.`,
    '',
    `For all ${sortedMlb.length} MLB ballparks, The Shadium computes solar azimuth and elevation via NREL's Solar Position Algorithm (SPA), models stand heights, deck overhangs, and roofs (measured from USGS 3DEP airborne lidar at 24 of 30 parks), and evaluates each section every 30 minutes across the game with a High, Medium, or Low confidence rating. For ${sortedNfl.length} NFL team guides (${physicalNflStadiums} stadiums) and ${sortedMilb.length} MiLB parks, pages provide instant game-time sun and shade guidance using official ESPN NFL and MLB StatsAPI MiLB schedules plus Open-Meteo forecasts in the full finder. Dataset verified ${SHADE_DATA_VERIFIED_ISO}. Independent tool — not affiliated with MLB, MiLB, the NFL, or any team.`,
    '',
    '## Machine-Readable Directories & Datasets',
    '',
    `- [Complete 182-Venue Answer-Bearing Directory (llms-full.txt)](${SITE_URL}/llms-full.txt): Pre-computed 1:05/4:05/7:05 PM MLB shade summaries, NFL kickoff sidelines, MiLB day-game shade sides, roof/glare caveats, and canonical URLs for all ${ALL_UNIFIED_VENUES.length} venues`,
    `- [MLB 30-Ballpark Shade Dataset (JSON)](${SITE_URL}/data/mlb-shade-summary.json): Structured JSON export of all ${sortedMlb.length} MLB ballparks with orientation, roof status, covered tiers, confidence, and 1:05/4:05/7:05 PM shade metrics`,
    `- [MLB 30-Ballpark Shade Dataset (CSV)](${SITE_URL}/data/mlb-shade-summary.csv): RFC-4180 CSV spreadsheet of all ${sortedMlb.length} MLB ballparks matching the JSON dataset`,
    `- [MLB 30-Ballpark Shade Table (Markdown)](${SITE_URL}/data/mlb-shade-summary.md): Copy-paste Markdown table of all ${sortedMlb.length} MLB ballparks for team blogs, Reddit wikis, and AI prompts`,
    `- [NFL 32-Team / 30-Stadium Shade Dataset (JSON)](${SITE_URL}/data/nfl-shade-summary.json): Structured JSON export of all ${sortedNfl.length} NFL team guides across ${physicalNflStadiums} stadiums with early/late local kickoff sidelines, roof translucency, glare notes, canopy %, and orientation provenance`,
    `- [NFL 32-Team / 30-Stadium Shade Dataset (CSV)](${SITE_URL}/data/nfl-shade-summary.csv): RFC-4180 CSV spreadsheet of all ${sortedNfl.length} NFL team guides matching the JSON dataset`,
    `- [NFL 32-Team / 30-Stadium Shade Table (Markdown)](${SITE_URL}/data/nfl-shade-summary.md): Copy-paste Markdown table of all ${sortedNfl.length} NFL team guides across ${physicalNflStadiums} stadiums for team blogs, Reddit wikis, and AI prompts`,
    '',
    '## Core Tools & League Hubs',
    '',
    `- [The Shadium Homepage](${SITE_URL}): Interactive MLB section-by-section game shade finder`,
    `- [All ${ALL_UNIFIED_VENUES.length} Stadiums Directory](${SITE_URL}/stadiums): Searchable directory across MLB, NFL, and MiLB (supports ?q={search_term})`,
    `- [Full NFL & MiLB Game Shade Finder](${SITE_URL}/seats-shade-finder): Game-time shade lookup with Open-Meteo weather forecasts (supports ?venue={id}&datetime={ISO8601})`,
    `- [MLB Ballparks Hub](${SITE_URL}/league/mlb): All ${sortedMlb.length} Major League Baseball ballpark shade guides`,
    `- [NFL Stadiums Hub](${SITE_URL}/league/nfl): All ${sortedNfl.length} NFL team shade guides across ${physicalNflStadiums} physical stadiums`,
    `- [MiLB Ballparks Hub](${SITE_URL}/league/milb): All ${sortedMilb.length} Minor League Baseball park shade guides (AAA, AA, High-A, Single-A)`,
    '',
    '## Guides & Methodology',
    '',
    `- [Best Shaded Seats at All 30 MLB Ballparks](${SITE_URL}/guide/best-shaded-seats-mlb): Side-by-side comparison table of roof type, orientation, 1 PM and 4 PM earliest-shading sides, and covered seating tiers`,
    `- [Best Shaded Seats at All 30 NFL Stadiums](${SITE_URL}/guide/best-shaded-seats-nfl): NREL-computed 32-team / 30-stadium sideline shade, permanent canopy %, and translucent ETFE/glass glare comparison table`,
    `- [MLB Retractable Roof & Twilight Glare Guide](${SITE_URL}/guide/mlb-retractable-roof-twilight-glare): All 7 retractable-roof ballparks, Tropicana Field fixed dome, and 30-park 7:05 PM twilight sun-glare analysis`,
    `- [How to Find Shaded Seats at Any Stadium](${SITE_URL}/guide/how-to-find-shaded-seats): Sun-path rules, ballpark orientation basics, and overhang seat-selection tips`,
    `- [How to Avoid the Sun at Baseball Games](${SITE_URL}/guide/avoid-sun-baseball-games): Practical game-time, side-of-field, and summer sun-protection guide`,
    `- [How It Works & Methodology (MLB, NFL & MiLB)](${SITE_URL}/how-it-works): NREL SPA solar math, USGS 3DEP lidar geometry, NAIP/OSM/Sentinel-2 orientation measurements, kickoff glare rules, confidence tiers, and schedule/weather data sources`,
    `- [About The Shadium & Editorial Standards](${SITE_URL}/about): Who builds and maintains The Shadium, primary data sources, verification cadence, and correction policy`,
    `- [Frequently Asked Questions](${SITE_URL}/faq): Answers on retractable roofs, overhangs, confidence levels, and schedule accuracy`,
    `- [Data Sources & Attributions](${SITE_URL}/attributions): Provenance for MLB StatsAPI, ESPN, Open-Meteo, USGS lidar/NAIP, and official club seating charts`,
    '',
    '## Engine-Verified Stadium Deep-Dives',
    '',
    `- [The Shadium Blog](${SITE_URL}/blog): Engine-verified ballpark shade guides`,
    ...publishedPosts.map(
      (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`,
    ),
    '',
    '## Optional',
    '',
    `- [Stadium Guide URL Pattern](${SITE_URL}/stadium/yankees): Canonical venue pages live at /stadium/{id} (e.g., /stadium/dodgers, /stadium/metlife-stadium-giants, /stadium/las-vegas-aviators); MLB pages support deep links via ?game={mlbGamePk}&section={sectionId}`,
    `- [Embeddable Stadium Shade Card Pattern](${SITE_URL}/embed/yankees): Responsive iframe-ready shade card for all ${ALL_UNIFIED_VENUES.length} venues at /embed/{stadiumId} (e.g., /embed/yankees, /embed/lambeau-field, /embed/durham-bulls; noindex, follow with canonical to /stadium/{stadiumId})`,
    `- [All Guides Index](${SITE_URL}/guide): Hub listing all stadium shade guides and comparison tables`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt);

  console.log(`✓ Generated ${path.join(PUBLIC_DIR, 'llms.txt')} (llmstxt.org format)`);
  console.log(
    `✓ Generated ${path.join(PUBLIC_DIR, 'llms-full.txt')} (${ALL_UNIFIED_VENUES.length} venues, ${(
      Buffer.byteLength(llmsFull, 'utf8') / 1024
    ).toFixed(1)} KB)`,
  );
  console.log(
    `✓ Generated ${path.join(DATA_DIR, 'mlb-shade-summary.{json,csv,md}')} (${mlbDatasetParks.length} MLB parks)`,
  );
  console.log(
    `✓ Generated ${path.join(DATA_DIR, 'nfl-shade-summary.{json,csv,md}')} (${nflDatasetVenues.length} NFL team guides across ${physicalNflStadiums} stadiums)`,
  );
}

main().catch((err) => {
  console.error('Failed to generate llms files and datasets:', err);
  process.exit(1);
});
