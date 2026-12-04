import { Metadata } from 'next';
import Link from 'next/link';
import { ALL_UNIFIED_VENUES, type UnifiedVenue } from '../../../src/data/unifiedVenues';
import {
  EARLY_SEASON_DATE,
  KICKOFF,
  LATE_KICKOFF,
  NFL_BROADCAST_TIMEZONE,
  formatKickoffLocalTime,
  hostsEarlyEasternSlot,
  kickoffSunSides,
  type FieldSunSide,
  type KickoffSunSides,
} from '../../../src/utils/nflSunSide';
import { calendarDateAndTimeToUTC } from '../../../src/utils/stadiumTime';
import {
  NFL_FIELD_AXES,
  isFieldAxisMeasured,
  type NflFieldAxis,
} from '../../../src/data/nflOrientationMeasurements';
import { compassPoint } from '../../../src/utils/compass';
import {
  SHADE_DATA_VERIFIED_ISO,
  SHADE_DATA_VERIFIED_LABEL,
} from '../../../src/data/shadeDataVerified';
import {
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import { SafeSchema } from '../../../components/SafeSchema';
import { VenueIconSprite, VenueSpriteIcon } from '../../../components/VenueIconSprite';
import { ArrowRightIcon, ChevronRightIcon, FootballIcon } from '../../../src/components/Icons';

const PAGE_PATH = '/guide/best-shaded-seats-nfl';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = 'Best Shaded Seats at All 30 NFL Stadiums (32 Teams) | The Shadium';
const PAGE_DESCRIPTION =
  'NREL-computed shade comparison for all 30 NFL stadiums (32 teams): shaded sidelines by local kickoff slot, canopy coverage, ETFE roof glare, and CSV/JSON data.';

const DATASET_JSON_PATH = '/data/nfl-shade-summary.json';
const DATASET_CSV_PATH = '/data/nfl-shade-summary.csv';
const DATASET_MD_PATH = '/data/nfl-shade-summary.md';
const DATASET_JSON_URL = `${SITE_URL}${DATASET_JSON_PATH}`;
const DATASET_CSV_URL = `${SITE_URL}${DATASET_CSV_PATH}`;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogType: 'article',
  publishedTime: SHADE_DATA_VERIFIED_ISO,
  modifiedTime: SHADE_DATA_VERIFIED_ISO,
  keywords: [
    'best shaded seats NFL',
    'NFL stadium shade chart',
    'NFL sideline shade',
    'Hard Rock Stadium shade',
    'SoFi Stadium sun glare',
    'NFL stadium sun exposure',
  ],
});

interface PhysicalNflStadiumRow {
  primary: UnifiedVenue;
  teams: UnifiedVenue[];
  shared: boolean;
  axis: NflFieldAxis | undefined;
  measured: boolean;
  sunSides: KickoffSunSides | null;
  hostsEarly: boolean;
  earlySlotLabel: string;
  lateSlotLabel: string;
}

const EARLY_UTC = calendarDateAndTimeToUTC(
  EARLY_SEASON_DATE,
  KICKOFF.hour,
  KICKOFF.minute,
  NFL_BROADCAST_TIMEZONE,
);
const LATE_UTC = calendarDateAndTimeToUTC(
  EARLY_SEASON_DATE,
  LATE_KICKOFF.hour,
  LATE_KICKOFF.minute,
  NFL_BROADCAST_TIMEZONE,
);

function capitalize(str: string): string {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
}

function buildPhysicalStadiumRows(): PhysicalNflStadiumRow[] {
  const nflVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL');
  const byStadiumName = new Map<string, UnifiedVenue[]>();

  for (const venue of nflVenues) {
    const group = byStadiumName.get(venue.name) ?? [];
    group.push(venue);
    byStadiumName.set(venue.name, group);
  }

  return Array.from(byStadiumName.values())
    .map((group) => {
      const teams = [...group].sort((a, b) => a.team.localeCompare(b.team));
      const primary = teams[0];
      const axis = NFL_FIELD_AXES[primary.id];
      const measured = isFieldAxisMeasured(primary.id);
      const sunSides = primary.roof !== 'fixed' && measured ? kickoffSunSides(primary) : null;
      const hostsEarly = sunSides?.hostsEarlySlot ?? hostsEarlyEasternSlot(primary.timezone);
      const earlySlotLabel = formatKickoffLocalTime(EARLY_UTC, primary.timezone);
      const lateSlotLabel = sunSides?.lateLabel ?? formatKickoffLocalTime(LATE_UTC, primary.timezone);

      return {
        primary,
        teams,
        shared: teams.length > 1,
        axis,
        measured,
        sunSides,
        hostsEarly,
        earlySlotLabel,
        lateSlotLabel,
      };
    })
    .sort((a, b) => a.primary.name.localeCompare(b.primary.name));
}

function formatAxisMethod(axis: NflFieldAxis | undefined, venue: UnifiedVenue): string {
  if (!axis || axis.method === 'not-measured') {
    if (venue.roof === 'fixed') return 'Fixed opaque dome (axis N/A)';
    return 'Pending survey (roof closed on NAIP; not in OSM)';
  }
  const bearing = `${compassPoint(axis.orientation)} (${axis.orientation}°)`;
  const precision = axis.precisionDeg != null ? ` ±${axis.precisionDeg}°` : '';
  if (axis.method === 'osm-pitch') return `${bearing} · OSM + NAIP${precision}`;
  if (axis.method === 'osm-grass-tray') return `${bearing} · OSM grass tray${precision}`;
  if (axis.method === 'satellite') return `${bearing} · Sentinel-2${precision}`;
  return `${bearing} · Aerial imagery${precision}`;
}

function formatSideSummary(side: FieldSunSide): string {
  if (side.clear) {
    const ezNote = side.shadedEndZone ? `; ${side.shadedEndZone} end zone` : '';
    return `${capitalize(side.shadedSideline)} sideline shaded (${side.sunnySideline} faces sun${ezNote})`;
  }
  if (side.shadedEndZone) {
    return `Sun along field; ${side.shadedEndZone} end zone shaded first`;
  }
  return 'Sun along field; overhang seats shade first';
}

function formatEarlyCell(row: PhysicalNflStadiumRow): { slot: string; summary: string } {
  const { primary, hostsEarly, earlySlotLabel, sunSides, measured } = row;
  if (!hostsEarly) {
    return {
      slot: '—',
      summary: 'Late-only home slot (MT/PT parks do not host 10–11 AM local kickoffs)',
    };
  }
  if (primary.roof === 'fixed') {
    if (primary.roofTranslucency === 'translucent') {
      return {
        slot: earlySlotLabel,
        summary: 'Translucent ETFE roof — diffused daylight & direct sun via south ETFE / glass gate',
      };
    }
    return {
      slot: earlySlotLabel,
      summary: 'All seats shaded (opaque fixed dome)',
    };
  }
  if (primary.roof === 'retractable') {
    if (!measured || !sunSides) {
      return {
        slot: earlySlotLabel,
        summary: 'Closed: all seats shaded · Open: pending field orientation survey',
      };
    }
    const closedNote = primary.sunGlareNote
      ? 'Closed: overhead blocked (west glass-wall glare)'
      : 'Closed: all seats shaded';
    return {
      slot: earlySlotLabel,
      summary: `${closedNote} · Open: ${formatSideSummary(sunSides.early)}`,
    };
  }
  if (!sunSides) {
    return { slot: earlySlotLabel, summary: 'Pending survey' };
  }
  return {
    slot: earlySlotLabel,
    summary: formatSideSummary(sunSides.early),
  };
}

function formatLateCell(row: PhysicalNflStadiumRow): { slot: string; summary: string } {
  const { primary, lateSlotLabel, sunSides, measured } = row;
  if (primary.roof === 'fixed') {
    if (primary.roofTranslucency === 'translucent-open-sides') {
      return {
        slot: lateSlotLabel,
        summary: 'Diffused ETFE canopy; open sides admit direct low afternoon sun into bowls & end zones',
      };
    }
    if (primary.roofTranslucency === 'translucent') {
      const detail =
        primary.id === 'us-bank-stadium'
          ? 'South-half ETFE roof & WNW glass gate flood field and north stands'
          : 'Diffused ETFE daylight; north lanai glass doors add glare when open';
      return { slot: lateSlotLabel, summary: detail };
    }
    return {
      slot: lateSlotLabel,
      summary: 'All seats shaded (opaque fixed dome)',
    };
  }
  if (primary.roof === 'retractable') {
    if (!measured || !sunSides) {
      return {
        slot: lateSlotLabel,
        summary: 'Closed: all seats shaded · Open: pending field orientation survey',
      };
    }
    const closedNote = primary.sunGlareNote
      ? 'Closed: west glass wall sends direct sun beams across field into east end'
      : 'Closed: all seats shaded';
    return {
      slot: lateSlotLabel,
      summary: `${closedNote} · Open: ${formatSideSummary(sunSides.late)}`,
    };
  }
  if (!sunSides) {
    return { slot: lateSlotLabel, summary: 'Pending survey' };
  }
  return {
    slot: lateSlotLabel,
    summary: formatSideSummary(sunSides.late),
  };
}

function RoofBadge({ venue }: { venue: UnifiedVenue }) {
  if (venue.roof === 'fixed') {
    if (venue.roofTranslucency === 'translucent-open-sides') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 whitespace-nowrap">
          <VenueSpriteIcon name="roof-fixed" size={12} />
          <span>Translucent ETFE · Open Sides</span>
        </span>
      );
    }
    if (venue.roofTranslucency === 'translucent') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 whitespace-nowrap">
          <VenueSpriteIcon name="roof-fixed" size={12} />
          <span>Translucent ETFE Roof</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 whitespace-nowrap">
        <VenueSpriteIcon name="roof-fixed" size={12} />
        <span>Fixed Dome</span>
      </span>
    );
  }
  if (venue.roof === 'retractable') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-100 text-brand-900 whitespace-nowrap">
        <VenueSpriteIcon name="roof-retractable" size={12} />
        <span>{venue.sunGlareNote ? 'Retractable · Glare Caveat' : 'Retractable Roof'}</span>
      </span>
    );
  }
  if (venue.canopyCoveragePct) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-950 whitespace-nowrap">
        <VenueSpriteIcon name="roof-open" size={12} />
        <span>Open-Air · {venue.canopyCoveragePct}% Canopy</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sun-100 text-amber-900 whitespace-nowrap">
      <VenueSpriteIcon name="roof-open" size={12} />
      <span>Open-Air</span>
    </span>
  );
}

const NFL_GUIDE_FAQS = [
  {
    question: 'Which sideline gets shade first at most open-air NFL stadiums?',
    answer:
      'At most open-air NFL stadiums, the west or southwest sideline has the afternoon sun at its back and shades first from the upper rows forward during 1:00 PM ET / 12:00 PM CT and 4:25 PM ET / 1:25 PM PT kickoffs, while the opposite east or northeast sideline faces direct sunlight. Stadiums angled east-west, such as M&T Bank Stadium, shade the south sideline first instead.',
  },
  {
    question: 'Why do Mountain and Pacific NFL stadiums omit the 1:00 PM ET early kickoff slot?',
    answer:
      'NFL teams in the Mountain and Pacific time zones — Denver, Las Vegas, Los Angeles, Santa Clara, Seattle, and Arizona — do not host 10:00 AM or 11:00 AM local home games. Their standard afternoon home window is the national late slot at 2:25 PM MDT, 1:25 PM PDT, or 1:25 PM MST, so our table marks the early window as late-only instead of fabricating a morning kickoff.',
  },
  {
    question: 'Are SoFi Stadium, U.S. Bank Stadium, Allegiant Stadium, and AT&T Stadium completely shaded?',
    answer:
      'No. Only Caesars Superdome and Ford Field have solid opaque fixed domes. SoFi Stadium uses a translucent ETFE canopy with open sides that let low afternoon sun reach lower bowls and end zones; U.S. Bank Stadium has a 60% transparent ETFE south roof and WNW glass Legacy Gate; Allegiant Stadium has a translucent ETFE roof and north lanai glass doors; and AT&T Stadium has a west-facing end-zone glass wall that sends late-afternoon sun beams across the field even with the roof closed.',
  },
  {
    question: 'Which open-air NFL stadiums have permanent overhead seating canopies?',
    answer:
      'Three open-air NFL venues feature large permanent canopies in our stadium dataset: Hard Rock Stadium in Miami Gardens (~92% canopy coverage), Lumen Field in Seattle (~70% canopy coverage), and the 2026 Highmark Stadium in Orchard Park (~65% canopy coverage). Overhead canopies supplement directional sideline shade, though lower front rows and the sun-facing sideline can still catch angled rays.',
  },
  {
    question: 'Why does Lucas Oil Stadium show Pending survey for open-roof orientation?',
    answer:
      'Lucas Oil Stadium has a retractable roof that shields every seat when closed, but its roof was closed in every available NAIP aerial photo and no playing-field outline is mapped in OpenStreetMap. Rather than guessing a compass bearing, The Shadium marks its open-roof axis as Pending survey until an open-roof orthoimage or verified field survey is available.',
  },
] as const;

const pageGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: 'Best Shaded Seats at All 30 NFL Stadiums (32 Teams)',
      description: PAGE_DESCRIPTION,
      image: [DEFAULT_OG_IMAGE],
      url: PAGE_URL,
      datePublished: SHADE_DATA_VERIFIED_ISO,
      dateModified: SHADE_DATA_VERIFIED_ISO,
      author: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
      publisher: {
        '@type': 'Organization',
        '@id': SITE_ORG_ID,
        name: SITE_NAME,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png`, width: 512, height: 512 },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.shade-answer-speakable'],
      },
    },
    {
      '@type': 'Dataset',
      '@id': `${PAGE_URL}#dataset`,
      name: 'All 30 NFL Stadiums (32 Teams) Shade, Orientation & Roof Comparison Dataset',
      description:
        'NREL Solar Position Algorithm sideline shade comparison for all 30 NFL stadiums and 32 teams across early and late afternoon local kickoff windows, including OSM/NAIP/Sentinel-2 field bearings, permanent canopy coverage percentages, and translucent ETFE or glass-wall glare notes.',
      url: PAGE_URL,
      creator: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
      dateModified: SHADE_DATA_VERIFIED_ISO,
      isAccessibleForFree: true,
      variableMeasured: [
        'Stadium roof, canopy coverage percentage, and ETFE translucency',
        'Measured field long-axis compass orientation (degrees) and provenance',
        'Early afternoon kickoff shaded sideline (1:00 PM EDT / 12:00 PM CDT)',
        'Late afternoon kickoff shaded sideline (4:25 PM EDT / 3:25 PM CDT / 2:25 PM MDT / 1:25 PM PDT / 1:25 PM MST)',
        'Translucent ETFE roof and end-zone glass-wall sun glare notes',
      ],
      spatialCoverage: {
        '@type': 'Place',
        name: 'United States (all 30 NFL stadiums / 32 teams)',
      },
      distribution: [
        {
          '@type': 'DataDownload',
          encodingFormat: 'application/json',
          contentUrl: DATASET_JSON_URL,
        },
        {
          '@type': 'DataDownload',
          encodingFormat: 'text/csv',
          contentUrl: DATASET_CSV_URL,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: NFL_GUIDE_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guide` },
        { '@type': 'ListItem', position: 3, name: 'Best Shaded Seats at NFL Stadiums', item: PAGE_URL },
      ],
    },
  ],
};

export default function BestShadedSeatsNFLPage() {
  const rows = buildPhysicalStadiumRows();
  const totalTeams = rows.reduce((sum, r) => sum + r.teams.length, 0);

  const canopyVenues = rows
    .filter((r) => Boolean(r.primary.canopyCoveragePct))
    .sort((a, b) => (b.primary.canopyCoveragePct ?? 0) - (a.primary.canopyCoveragePct ?? 0));

  const openAirMeasured = rows.filter(
    (r) => r.primary.roof === 'open' && r.measured && r.sunSides !== null,
  );

  const strongestLateContrast = [...openAirMeasured]
    .filter((r) => !r.primary.canopyCoveragePct && r.sunSides!.late.clear)
    .sort((a, b) => b.sunSides!.late.sidelineContrast - a.sunSides!.late.sidelineContrast)
    .slice(0, 8);

  const sidelineFlipVenues = openAirMeasured.filter(
    (r) =>
      r.hostsEarly &&
      r.sunSides!.early.clear &&
      r.sunSides!.late.clear &&
      r.sunSides!.early.shadedSideline !== r.sunSides!.late.shadedSideline,
  );

  const glareVenues = rows.filter(
    (r) =>
      r.primary.roofTranslucency === 'translucent' ||
      r.primary.roofTranslucency === 'translucent-open-sides' ||
      Boolean(r.primary.sunGlareNote),
  );

  const opaqueDomes = rows.filter(
    (r) => r.primary.roof === 'fixed' && r.primary.roofTranslucency === 'opaque',
  );

  const sharedVenues = rows.filter((r) => r.shared);

  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={pageGraphJsonLd} />
      <VenueIconSprite />

      <div className="max-w-[1180px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <Link href="/guide" className="font-medium hover:text-brand-700 hover:underline">Guides</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Best Shaded Seats at NFL Stadiums</span>
        </nav>

        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-8 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <FootballIcon size={14} />
              <span>{rows.length}-Stadium ({totalTeams}-Team) NREL Comparison</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] mb-3">
              Best Shaded Seats at All {rows.length} NFL Stadiums ({totalTeams} Teams)
            </h1>
            <p className="shade-answer-speakable text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              At open-air NFL stadiums, afternoon shade follows the sun&apos;s arc from south to west across
              1:00 PM ET, 4:25 PM ET, 2:25 PM MT, and 1:25 PM PT kickoffs: the west, southwest, or south sideline
              typically shades first from upper rows forward, while the opposite east or northeast sideline — often
              the visitor side at notorious sun traps like Hard Rock Stadium, Raymond James Stadium, Empower Field,
              and Levi&apos;s Stadium — faces direct glare. Even roofed venues are not equal: translucent ETFE roofs
              and glass walls at SoFi, Allegiant, U.S. Bank, and AT&amp;T Stadium still transmit glare.
            </p>
            <p className="mt-4 mb-0 text-xs text-slate-200 tabular-nums">
              Shade dataset last verified:{' '}
              <time dateTime={SHADE_DATA_VERIFIED_ISO} className="font-semibold text-white">
                {SHADE_DATA_VERIFIED_LABEL}
              </time>{' '}
              · Sample kickoff date: September 13, 2026 (early-season heat) ·{' '}
              <Link href="/how-it-works" className="underline text-amber-100 hover:text-white font-semibold">
                NREL SPA methodology
              </Link>
            </p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card mb-8">
          <section>
            <h2>All {rows.length} NFL Stadiums ({totalTeams} Teams): Side-by-Side Shade Table</h2>
            <p>
              Every open-air and retractable NFL stadium below is computed with the{' '}
              <Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">
                NREL Solar Position Algorithm
              </Link>{' '}
              across a 3.5-hour game window on early-season Sunday (September 13, 2026), using measured field axes
              from OpenStreetMap, USGS NAIP aerial orthoimagery, and Sentinel-2 satellite imagery. Shared venues
              (MetLife Stadium and SoFi Stadium) list direct links to both home teams.
            </p>

            <div className="overflow-x-auto rounded-[12px] border border-slate-200 bg-white shadow-xs my-5">
              <table className="w-full border-collapse text-sm min-w-[960px] tabular-nums">
                <thead>
                  <tr className="bg-paper-soft border-b border-slate-300 text-left">
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Stadium &amp; Team
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Roof / Canopy Type
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Early Kickoff Shaded Side
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Late Afternoon Shaded Side
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Orientation &amp; Provenance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {rows.map((row) => {
                    const { primary, teams, shared, axis } = row;
                    const earlyCell = formatEarlyCell(row);
                    const lateCell = formatLateCell(row);

                    return (
                      <tr key={primary.name} className="hover:bg-brand-50/60 transition-colors">
                        <th scope="row" className="px-3.5 py-3 text-left font-semibold align-top">
                          {shared ? (
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-display font-bold text-ink-900">{primary.name}</span>
                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-800 border border-brand-200">
                                  Shared venue
                                </span>
                              </div>
                              <div className="text-xs font-normal text-ink-500 mt-0.5">
                                {primary.city}, {primary.state}
                              </div>
                              <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                                {teams.map((t) => (
                                  <Link
                                    key={t.id}
                                    href={`/stadium/${t.id}`}
                                    className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                                  >
                                    {t.team}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div>
                              <Link
                                href={`/stadium/${primary.id}`}
                                className="font-display font-bold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                              >
                                {primary.name}
                              </Link>
                              <div className="text-xs font-medium text-ink-700 mt-0.5">{primary.team}</div>
                              <div className="text-xs font-normal text-ink-500">
                                {primary.city}, {primary.state}
                              </div>
                            </div>
                          )}
                        </th>
                        <td className="px-3.5 py-3 align-top">
                          <RoofBadge venue={primary} />
                        </td>
                        <td className="px-3.5 py-3 text-ink-700 align-top">
                          <div className="font-semibold text-ink-900 text-xs mb-0.5">{earlyCell.slot}</div>
                          <div>{earlyCell.summary}</div>
                        </td>
                        <td className="px-3.5 py-3 text-ink-700 align-top">
                          <div className="font-semibold text-ink-900 text-xs mb-0.5">{lateCell.slot}</div>
                          <div>{lateCell.summary}</div>
                        </td>
                        <td className="px-3.5 py-3 text-ink-700 align-top text-xs">
                          <span className="inline-flex items-start gap-1.5">
                            <VenueSpriteIcon name="compass" size={13} className="text-ink-500 shrink-0 mt-0.5" />
                            <span>{formatAxisMethod(axis, primary)}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="text-sm text-ink-600 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-semibold text-ink-800">Download Dataset:</span>
              <a
                href={DATASET_JSON_PATH}
                download
                className="inline-flex items-center gap-1.5 text-brand-700 font-medium hover:underline"
              >
                <VenueSpriteIcon name="download" size={14} />
                <span>Download JSON</span>
              </a>
              <a
                href={DATASET_CSV_PATH}
                download
                className="inline-flex items-center gap-1.5 text-brand-700 font-medium hover:underline"
              >
                <VenueSpriteIcon name="download" size={14} />
                <span>Download CSV</span>
              </a>
              <a
                href={DATASET_MD_PATH}
                download
                className="inline-flex items-center gap-1.5 text-brand-700 font-medium hover:underline"
              >
                <VenueSpriteIcon name="download" size={14} />
                <span>Download Markdown</span>
              </a>
              <Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">
                How we calculate shade (methodology)
              </Link>
            </p>
          </section>

          <section>
            <h2>Sunniest &amp; Shadiest Open-Air NFL Sidelines</h2>
            <p>
              Every ranking below comes directly from our NREL <code>kickoffSunSides</code> cross-field solar
              projection (<code>sidelineContrast</code>) and measured overhead canopy coverage — never anecdotal
              rules of thumb.
            </p>

            <h3>Shadiest Open-Air NFL Stadiums (Permanent Overhead Canopies)</h3>
            <p>
              Three open-air NFL stadiums add substantial permanent overhead canopies on top of directional sideline
              shade:
            </p>
            <ul>
              {canopyVenues.map((row) => (
                <li key={row.primary.id}>
                  <Link
                    href={`/stadium/${row.primary.id}`}
                    className="font-semibold text-brand-700 hover:underline"
                  >
                    {row.primary.name}
                  </Link>{' '}
                  ({row.primary.team}, {row.primary.city}, {row.primary.state}):{' '}
                  <strong>~{row.primary.canopyCoveragePct}% canopy coverage</strong>.{' '}
                  {row.sunSides && (
                    <>
                      Directionally, the <strong>{row.sunSides.late.shadedSideline} sideline</strong> has the sun at
                      its back first ({row.hostsEarly ? `${row.earlySlotLabel} & ` : ''}
                      {row.lateSlotLabel}), while the {row.sunSides.late.sunnySideline} sideline and open field face
                      angled sun.
                    </>
                  )}
                </li>
              ))}
            </ul>

            <h3>Sharpest Open-Air Sideline Sun-vs-Shade Split (Uncovered Bowls)</h3>
            <p>
              In open-air stadiums without full canopies, north–south and NNW–SSE field axes create the sharpest
              contrast between the shaded sideline (sun behind upper deck) and the sun-facing sideline (direct
              glare across 3+ quarters). Ranked by late-afternoon cross-field solar contrast:
            </p>
            <ul>
              {strongestLateContrast.map((row) => {
                const { primary, sunSides, lateSlotLabel, hostsEarly, earlySlotLabel } = row;
                const contrastPct = Math.round(sunSides!.late.sidelineContrast * 100);
                return (
                  <li key={primary.id}>
                    {row.shared ? (
                      <>
                        <strong>{primary.name}</strong> (
                        {row.teams.map((t, i) => (
                          <span key={t.id}>
                            {i > 0 && ' / '}
                            <Link href={`/stadium/${t.id}`} className="font-semibold text-brand-700 hover:underline">
                              {t.team}
                            </Link>
                          </span>
                        ))}
                        )
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/stadium/${primary.id}`}
                          className="font-semibold text-brand-700 hover:underline"
                        >
                          {primary.name}
                        </Link>{' '}
                        ({primary.team})
                      </>
                    )}
                    : <strong>{capitalize(sunSides!.late.shadedSideline)} sideline shaded first</strong> vs.{' '}
                    {sunSides!.late.sunnySideline} sideline in direct sun ({contrastPct}% cross-field solar component
                    at {lateSlotLabel}
                    {hostsEarly ? `; ${sunSides!.early.shadedSideline} also shaded first at ${earlySlotLabel}` : ''}).
                  </li>
                );
              })}
            </ul>

            {sidelineFlipVenues.length > 0 && (
              <div className="rounded-[12px] border border-brand-200 border-l-4 border-l-brand-700 bg-brand-50 p-5 my-5">
                <h3 className="mt-0 text-brand-900">Watch Out for Kickoff-Time Sideline Flips</h3>
                <p className="mb-0">
                  Not every open-air field keeps the same shaded sideline all afternoon.{' '}
                  {sidelineFlipVenues.map((row) => (
                    <span key={row.primary.id}>
                      At{' '}
                      <Link
                        href={`/stadium/${row.primary.id}`}
                        className="font-semibold text-brand-700 hover:underline"
                      >
                        {row.primary.name}
                      </Link>{' '}
                      ({row.primary.team}, axis {row.primary.orientation}°), the{' '}
                      <strong>{row.sunSides!.early.shadedSideline} sideline</strong> shades first for a{' '}
                      {row.earlySlotLabel} game, but by {row.lateSlotLabel} the sun swings past the field axis so the{' '}
                      <strong>{row.sunSides!.late.shadedSideline} sideline</strong> shades first instead.
                    </span>
                  ))}
                </p>
              </div>
            )}
          </section>

          <section>
            <h2>Translucent ETFE Roofs &amp; End-Zone Glare</h2>
            <p>
              Only {opaqueDomes.length} NFL stadiums —{' '}
              {opaqueDomes.map((row, index) => (
                <span key={row.primary.id}>
                  {index > 0 && ' and '}
                  <Link href={`/stadium/${row.primary.id}`} className="font-semibold text-brand-700 hover:underline">
                    {row.primary.name}
                  </Link>
                </span>
              ))}{' '}
              — are fully opaque fixed domes that eliminate sunlight at every kickoff. Four other roofed NFL stadiums
              use translucent ETFE membranes, open sides, or end-zone glass walls that admit glare even when covered:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
              {glareVenues.map((row) => (
                <div
                  key={row.primary.name}
                  className="rounded-[12px] border border-amber-200 bg-sun-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="font-display font-bold text-ink-900 text-base">
                      {row.shared ? (
                        row.primary.name
                      ) : (
                        <Link
                          href={`/stadium/${row.primary.id}`}
                          className="text-brand-800 hover:text-brand-900 underline underline-offset-2"
                        >
                          {row.primary.name}
                        </Link>
                      )}
                    </div>
                    <RoofBadge venue={row.primary} />
                  </div>
                  <div className="text-xs font-medium text-ink-600 mb-2">
                    {row.shared ? (
                      <>
                        {row.teams.map((t, idx) => (
                          <span key={t.id}>
                            {idx > 0 && ' · '}
                            <Link href={`/stadium/${t.id}`} className="text-brand-700 font-semibold hover:underline">
                              {t.team}
                            </Link>
                          </span>
                        ))}{' '}
                        · {row.primary.city}, {row.primary.state}
                      </>
                    ) : (
                      `${row.primary.team} · ${row.primary.city}, ${row.primary.state}`
                    )}
                  </div>
                  <p className="text-sm text-ink-800 leading-relaxed m-0">
                    {row.primary.sunGlareNote}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Shared NFL Venues: MetLife Stadium &amp; SoFi Stadium</h2>
            <p>
              Thirty-two NFL franchises share {rows.length} physical stadiums because two metropolitan venues host
              two clubs each. The sun&apos;s geometry over the field is identical for co-tenants, while home-versus-visitor
              sideline assignments and home schedules belong to each team&apos;s game-day page:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
              {sharedVenues.map((row) => (
                <div
                  key={row.primary.name}
                  className="rounded-[12px] border border-slate-200 bg-paper-soft p-5"
                >
                  <h3 className="mt-0 mb-1.5 text-brand-900">{row.primary.name}</h3>
                  <p className="text-xs text-ink-600 mb-3">
                    {row.primary.city}, {row.primary.state} · Axis: {formatAxisMethod(row.axis, row.primary)}
                  </p>
                  {row.primary.roof === 'open' && row.sunSides ? (
                    <p className="text-sm text-ink-700 mb-3">
                      Both co-tenants share the same open-air {row.primary.orientation}° field axis: the{' '}
                      <strong>{row.sunSides.early.shadedSideline} sideline</strong> shades first at{' '}
                      {row.earlySlotLabel} and {row.lateSlotLabel}, while the {row.sunSides.early.sunnySideline}{' '}
                      sideline faces direct afternoon sun. Check your team&apos;s page below to pair the shaded
                      sideline with home/visitor bench seating and your exact kickoff date.
                    </p>
                  ) : (
                    <p className="text-sm text-ink-700 mb-3">
                      Both co-tenants play under the same translucent ETFE canopy with open sides and host afternoon
                      games in the {row.lateSlotLabel} Pacific window (no 10:00 AM PT slot).{' '}
                      {row.primary.sunGlareNote}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3 text-sm">
                    {row.teams.map((t) => (
                      <Link
                        key={t.id}
                        href={`/stadium/${t.id}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                      >
                        <span>{t.team} Shade Guide</span>
                        <VenueSpriteIcon name="arrow-right" size={14} />
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2>Frequently Asked Questions</h2>
            {NFL_GUIDE_FAQS.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
          </section>

          <section>
            <h2>Related Guides</h2>
            <ul>
              <li>
                <Link href="/league/nfl" className="text-brand-700 font-medium hover:underline">
                  NFL Stadium Directory (All 32 Team Guides)
                </Link>
              </li>
              <li>
                <Link href="/guide/best-shaded-seats-mlb" className="text-brand-700 font-medium hover:underline">
                  Best Shaded Seats at All 30 MLB Ballparks (Comparison Table)
                </Link>
              </li>
              <li>
                <Link
                  href="/guide/mlb-retractable-roof-twilight-glare"
                  className="text-brand-700 font-medium hover:underline"
                >
                  MLB Retractable-Roof &amp; 7 PM Twilight Sun-Glare Guide
                </Link>
              </li>
              <li>
                <Link href="/guide/how-to-find-shaded-seats" className="text-brand-700 font-medium hover:underline">
                  How to Find Shaded Seats Guide
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">
                  How It Works: Our NREL Shade Methodology
                </Link>
              </li>
              <li>
                <Link href="/guide" className="text-brand-700 font-medium hover:underline">
                  View All Guides
                </Link>
              </li>
            </ul>
          </section>
        </article>

        <section
          className="rounded-[20px] p-8 md:p-10 text-center text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <h2 className="font-display text-2xl font-extrabold text-white mt-0 mb-2.5">
            Check Your Exact NFL Kickoff Date
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Open any NFL team&apos;s stadium page to test early-season September heat versus lower November and
            December winter sun angles.
          </p>
          <Link
            href="/league/nfl"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-brand-900 font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm"
          >
            <span>Browse All 32 NFL Stadiums</span>
            <ArrowRightIcon size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
