import { Metadata } from 'next';
import Link from 'next/link';
import { ALL_UNIFIED_VENUES, type UnifiedVenue } from '../../../src/data/unifiedVenues';
import { MLB_STADIUMS, type Stadium } from '../../../src/data/stadiums';
import { STADIUM_STRUCTURES } from '../../../src/data/stadiumStructures';
import { getStadiumSections } from '../../../src/data/stadium-data-aggregator';
import { getOrientationProvenance } from '../../../src/data/stadiumOrientationProvenance';
import {
  computeMlbSsrShadeSummary,
  type MlbSsrShadeSummary,
} from '../../stadium/[stadiumId]/mlbShadeSummary';
import { SunCalculator } from '../../../src/utils/sunCalculator';
import { formatStadiumLocal, stadiumLocalToUTC } from '../../../src/utils/stadiumTime';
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
import { ArrowRightIcon, ChevronRightIcon, SunIcon } from '../../../src/components/Icons';

const PAGE_PATH = '/guide/mlb-retractable-roof-twilight-glare';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_TITLE = 'MLB Retractable-Roof Shade & 7 PM Twilight Glare Guide | The Shadium';
const PAGE_DESCRIPTION =
  'Open-roof shade for all 7 MLB retractable-roof parks plus Tropicana Field, and an NREL 7:05 PM twilight sun-glare matrix across all 30 MLB ballparks.';

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PAGE_PATH,
  ogType: 'article',
  publishedTime: SHADE_DATA_VERIFIED_ISO,
  modifiedTime: SHADE_DATA_VERIFIED_ISO,
  keywords: [
    'MLB retractable roof stadiums',
    'MLB 7 PM sun glare',
    'right field sun glare baseball',
    'retractable roof shade guide',
    'night game twilight sun MLB',
    'MLB sunset times ballparks',
  ],
});

const TWILIGHT_DATES = {
  solstice: { iso: '2026-06-21', label: 'June 21 (Solstice)' },
  midsummer: { iso: '2026-08-01', label: 'August 1 (Mid-Summer)' },
  lateSeason: { iso: '2026-09-15', label: 'September 15 (Late Season)' },
} as const;

const ROOF_CLIMATE_CONTEXT: Record<string, string> = {
  diamondbacks:
    'Phoenix desert heat regularly pushes summer game temperatures past 100°F, so the roof typically stays closed with A/C from late spring through early autumn and opens mostly for spring and mild evening games.',
  astros:
    'Houston heat, high Gulf humidity, and afternoon storm risk keep the roof closed for most summer games; open-roof dates occur primarily in April, May, and mild evenings.',
  rangers:
    'Built specifically to beat North Texas summer heat in Arlington, Globe Life Field operates closed across virtually all summer dates and opens selectively in mild spring or fall weather.',
  marlins:
    'South Florida heat, humidity, and frequent afternoon showers mean loanDepot park keeps its roof closed for the majority of home games, opening mainly on dry, temperate nights.',
  brewers:
    'Milwaukee enjoys comfortable summer afternoons, so American Family Field opens whenever temperatures are mild and dry and closes for rain, chilly April/May games, or hot humid peaks.',
  bluejays:
    'Rogers Centre opens regularly across dry, warm summer games in Toronto and stays closed during cool spring series, rain, or chilly evening stretches.',
  mariners:
    'T-Mobile Park uses a non-climate-controlled umbrella roof that opens for dry Pacific Northwest days and closes strictly for rain rather than air conditioning.',
  rays:
    'Permanent fixed dome in St. Petersburg: every seating section stays out of direct outdoor sunlight and rain for every game on the schedule regardless of start time.',
};

interface RoofedParkRow {
  venue: UnifiedVenue;
  stadium: Stadium;
  summary: MlbSsrShadeSummary;
  coveredTiers: string;
  climateNote: string;
  orientationNote: string;
}

interface TwilightSample {
  azimuthDeg: number;
  altitudeDeg: number;
  compass: string;
  sunsetLabel: string;
  belowHorizon: boolean;
}

type GlareRiskGroup = 'direct-1b-rf' | 'direct-3b-lf' | 'backlit-or-fixed';

interface TwilightParkRow {
  venue: UnifiedVenue;
  stadium: Stadium;
  glareGroup: GlareRiskGroup;
  glareBadge: string;
  exposedSeats: string;
  shadedEarlySeats: string;
  solstice: TwilightSample;
  midsummer: TwilightSample;
  lateSeason: TwilightSample;
}

function capitalize(str: string): string {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
}

function coveredTiersFromStructure(stadium: Stadium): string {
  if (stadium.roof === 'fixed') return 'Entire seating bowl (permanent fixed dome)';
  const structure = STADIUM_STRUCTURES[stadium.id];
  if (!structure) return 'Covered back rows when open; full bowl when closed';
  const labels = Object.entries(structure.tiers)
    .filter(([key, tier]) => key !== 'suite' && key !== 'wheelchair' && tier.stand.overhang?.coveredFromRow != null)
    .map(([, tier]) => tier.label);
  if (labels.length === 0) return 'Upper concourse & partial overhangs when open; full bowl when closed';
  return `${labels.slice(0, 3).join(', ')}`;
}

function orientationLabelFor(stadium: Stadium): string {
  if (stadium.roof === 'fixed') return 'Fixed dome (N/A)';
  const prov = getOrientationProvenance(stadium.id);
  const base = `${compassPoint(stadium.orientation)} (${stadium.orientation}°)`;
  if (prov && prov.confidence !== 'verified') {
    return `${base} · est. ±${prov.precisionDeg ?? 15}°`;
  }
  return base;
}

function sampleTwilightAt705(calculator: SunCalculator, stadium: Stadium, isoDate: string): TwilightSample {
  const utc = stadiumLocalToUTC(isoDate, '19:05', stadium.timezone);
  const pos = calculator.calculateSunPosition(utc);
  return {
    azimuthDeg: Math.round(pos.azimuth * 10) / 10,
    altitudeDeg: Math.round(pos.altitude * 10) / 10,
    compass: compassPoint(pos.azimuth),
    sunsetLabel: formatStadiumLocal(pos.sunset, stadium.timezone, 'h:mm a'),
    belowHorizon: pos.altitude <= 0,
  };
}

function classifyTwilightGlare(
  stadium: Stadium,
  midsummerAzimuth: number,
): {
  glareGroup: GlareRiskGroup;
  glareBadge: string;
  exposedSeats: string;
  shadedEarlySeats: string;
} {
  if (stadium.roof === 'fixed') {
    return {
      glareGroup: 'backlit-or-fixed',
      glareBadge: 'Fixed Dome (No Glare)',
      exposedSeats: 'None — permanent fixed roof blocks setting sun',
      shadedEarlySeats: 'Entire seating bowl',
    };
  }

  // Sun bearing relative to home-plate-to-center-field axis; seats opposite
  // this angle (glareAngle = rel + 180°) face directly into the setting sun.
  const rel = (((midsummerAzimuth - stadium.orientation) % 360) + 360) % 360;
  const glareAngle = (rel + 180) % 360;
  const roofCaveat = stadium.roof === 'retractable' ? ' (when roof open)' : '';

  if (glareAngle >= 65 && glareAngle < 135) {
    return {
      glareGroup: 'direct-1b-rf',
      glareBadge: 'Direct Glare · 1B & RF',
      exposedSeats: `First-base line & right-field stands${roofCaveat}`,
      shadedEarlySeats: 'Third-base side (sun at back)',
    };
  }
  if (glareAngle >= 25 && glareAngle < 65) {
    return {
      glareGroup: 'direct-1b-rf',
      glareBadge: 'Direct Glare · RF Corner',
      exposedSeats: `Right-field stands & right-center bleachers${roofCaveat}`,
      shadedEarlySeats: 'Behind home plate & third-base side',
    };
  }
  if (glareAngle >= 225 && glareAngle < 330) {
    return {
      glareGroup: 'direct-3b-lf',
      glareBadge: 'Direct Glare · 3B & LF',
      exposedSeats: `Third-base line & left-field stands${roofCaveat}`,
      shadedEarlySeats: 'First-base side (sun at back)',
    };
  }
  return {
    glareGroup: 'backlit-or-fixed',
    glareBadge: 'Back-Lit Infield',
    exposedSeats: `Center/outfield bleachers facing home${roofCaveat}`,
    shadedEarlySeats: 'Main infield behind home plate (shaded early)',
  };
}

function RoofPill({ roof }: { roof: UnifiedVenue['roof'] }) {
  if (roof === 'fixed') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 whitespace-nowrap">
        <VenueSpriteIcon name="roof-fixed" size={12} />
        <span>Fixed Dome</span>
      </span>
    );
  }
  if (roof === 'retractable') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-100 text-brand-900 whitespace-nowrap">
        <VenueSpriteIcon name="roof-retractable" size={12} />
        <span>Retractable</span>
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

function GlareRiskPill({ group, label }: { group: GlareRiskGroup; label: string }) {
  if (group === 'backlit-or-fixed') {
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 whitespace-nowrap">
        {label}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-950 whitespace-nowrap">
      {label}
    </span>
  );
}

function formatAltitudeCell(sample: TwilightSample): string {
  if (sample.belowHorizon) {
    return `Below horizon (sunset ${sample.sunsetLabel})`;
  }
  return `${sample.altitudeDeg.toFixed(1)}° alt · ${Math.round(sample.azimuthDeg)}° ${sample.compass} (sunset ${sample.sunsetLabel})`;
}

const TWILIGHT_GUIDE_FAQS = [
  {
    question: 'Which MLB stadiums have a retractable roof or fixed dome?',
    answer:
      'Seven MLB ballparks have retractable roofs — Chase Field (Phoenix), Daikin Park (Houston), Globe Life Field (Arlington), loanDepot park (Miami), American Family Field (Milwaukee), Rogers Centre (Toronto), and T-Mobile Park (Seattle) — while Tropicana Field (St. Petersburg) is MLB’s sole permanent fixed-roof dome.',
  },
  {
    question: 'Which seats get direct 7:05 PM sun glare at MLB night games?',
    answer:
      'At the 20 MLB ballparks oriented north to east-northeast (including Coors Field, Citi Field, Citizens Bank Park, Dodger Stadium, Fenway Park, Petco Park, Progressive Field, Wrigley Field, and Yankee Stadium), the WNW setting sun drops behind third base or home plate and shines directly into first-base line and right-field seats. At SSE-facing parks — Truist Park and Comerica Park — twilight glare hits the third-base line and left field instead.',
  },
  {
    question: 'How does 7:05 PM twilight glare change from June 21 to August 1 to September 15?',
    answer:
      'On June 21 (the summer solstice), the sun is still 6° to 21° above the horizon at 7:05 PM at every MLB park, with sunsets running as late as 9:12 PM in Detroit and 9:10 PM in Seattle. On August 1, the sun sits lower (4° to 19°), driving direct eye-level glare under upper-deck rims. By September 15, the sun has already set before 7:05 PM first pitch at eastern-edge parks such as Fenway Park, Yankee Stadium, Citi Field, Wrigley Field, Rate Field, Dodger Stadium, Angel Stadium, Petco Park, and Chase Field, while western-edge cities like Cincinnati, Atlanta, and Detroit still see 6° to 7.4° twilight sun.',
  },
  {
    question: 'How does The Shadium model retractable-roof MLB ballparks?',
    answer:
      'When a retractable roof is closed, every seat is shaded from direct sunlight. The Shadium’s interactive section maps and 1:05 PM, 4:05 PM, and 7:05 PM shade summaries model all seven retractable-roof ballparks with the roof open using NREL solar angles and measured deck overhang geometry so fans know which rows stay shaded on open-roof dates.',
  },
  {
    question: 'Which MLB ballparks shade the main infield earliest for 7:05 PM night games?',
    answer:
      'Ballparks whose home-plate-to-center-field bearing runs east to southeast — Target Field, Oracle Park, PNC Park, Great American Ball Park, Rate Field, plus open-roof American Family Field and loanDepot park — put the WNW setting sun almost directly behind home plate, shading the main infield grandstand early while outfield bleachers face the setting sun. Fixed-dome Tropicana Field shades every seat at all times.',
  },
] as const;

const pageGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Article',
      '@id': `${PAGE_URL}#article`,
      headline: 'MLB Retractable-Roof Open/Close Guide & 7 PM Twilight Sun-Glare Matrix',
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
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faq`,
      mainEntity: TWILIGHT_GUIDE_FAQS.map((item) => ({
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
        {
          '@type': 'ListItem',
          position: 3,
          name: 'MLB Retractable-Roof & Twilight Glare Guide',
          item: PAGE_URL,
        },
      ],
    },
  ],
};

function TwilightTable({
  rows,
  caption,
}: {
  rows: TwilightParkRow[];
  caption: string;
}) {
  return (
    <div className="overflow-x-auto rounded-[12px] border border-slate-200 bg-white shadow-xs my-4">
      <table className="w-full border-collapse text-sm min-w-[980px] tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-paper-soft border-b border-slate-300 text-left">
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              Ballpark &amp; Team
            </th>
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              Orientation &amp; Glare Risk
            </th>
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              7:05 PM Glare vs. Shaded Side
            </th>
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              {TWILIGHT_DATES.solstice.label}
            </th>
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              {TWILIGHT_DATES.midsummer.label}
            </th>
            <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
              {TWILIGHT_DATES.lateSeason.label}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row) => (
            <tr key={row.venue.id} className="hover:bg-brand-50/60 transition-colors">
              <th scope="row" className="px-3.5 py-3 text-left font-semibold align-top">
                <Link
                  href={`/stadium/${row.venue.id}`}
                  className="font-display font-bold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  {row.venue.name}
                </Link>
                <div className="text-xs font-medium text-ink-700 mt-0.5">{row.venue.team}</div>
                <div className="mt-1">
                  <RoofPill roof={row.venue.roof} />
                </div>
              </th>
              <td className="px-3.5 py-3 align-top">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-800 mb-1.5 whitespace-nowrap">
                  <VenueSpriteIcon name="compass" size={13} className="text-ink-500 shrink-0" />
                  <span>{orientationLabelFor(row.stadium)}</span>
                </div>
                <div>
                  <GlareRiskPill group={row.glareGroup} label={row.glareBadge} />
                </div>
              </td>
              <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                <div>
                  <strong className="text-ink-900">Glare:</strong> {row.exposedSeats}
                </div>
                <div className="mt-1">
                  <strong className="text-ink-900">Shades early:</strong> {row.shadedEarlySeats}
                </div>
              </td>
              <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                {formatAltitudeCell(row.solstice)}
              </td>
              <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                {formatAltitudeCell(row.midsummer)}
              </td>
              <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                {formatAltitudeCell(row.lateSeason)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function MlbRetractableRoofTwilightGlarePage() {
  const mlbVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MLB').sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const stadiumById = new Map(MLB_STADIUMS.map((s) => [s.id, s]));

  // Part 1: All 7 MLB retractable-roof parks + fixed-dome Tropicana Field
  const roofedOrder = [
    'diamondbacks',
    'astros',
    'rangers',
    'marlins',
    'brewers',
    'bluejays',
    'mariners',
    'rays',
  ];
  const roofedVenues = roofedOrder
    .map((id) => mlbVenues.find((v) => v.id === id))
    .filter((v): v is UnifiedVenue => Boolean(v));

  const roofedRows: RoofedParkRow[] = await Promise.all(
    roofedVenues.map(async (venue) => {
      const stadium = stadiumById.get(venue.id)!;
      const sections = await getStadiumSections(stadium.id, 'MLB');
      const summary = computeMlbSsrShadeSummary(stadium, sections);
      return {
        venue,
        stadium,
        summary,
        coveredTiers: coveredTiersFromStructure(stadium),
        climateNote: ROOF_CLIMATE_CONTEXT[venue.id] ?? '',
        orientationNote: orientationLabelFor(stadium),
      };
    }),
  );

  // Part 2: NREL-computed 7:05 PM twilight sun-glare matrix for all 30 MLB parks
  const twilightRows: TwilightParkRow[] = mlbVenues.map((venue) => {
    const stadium = stadiumById.get(venue.id)!;
    const calculator = new SunCalculator(stadium);
    const solstice = sampleTwilightAt705(calculator, stadium, TWILIGHT_DATES.solstice.iso);
    const midsummer = sampleTwilightAt705(calculator, stadium, TWILIGHT_DATES.midsummer.iso);
    const lateSeason = sampleTwilightAt705(calculator, stadium, TWILIGHT_DATES.lateSeason.iso);
    const classification = classifyTwilightGlare(stadium, midsummer.azimuthDeg);

    return {
      venue,
      stadium,
      ...classification,
      solstice,
      midsummer,
      lateSeason,
    };
  });

  const directGlareRows = twilightRows.filter(
    (r) => r.glareGroup === 'direct-1b-rf' || r.glareGroup === 'direct-3b-lf',
  );
  const backlitOrFixedRows = twilightRows.filter((r) => r.glareGroup === 'backlit-or-fixed');

  const sepAfterSunsetCount = twilightRows.filter(
    (r) => r.venue.roof !== 'fixed' && r.lateSeason.belowHorizon,
  ).length;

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
          <span className="font-semibold text-ink-900">MLB Retractable-Roof &amp; Twilight Glare Guide</span>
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
              <SunIcon size={14} />
              <span>8 Roofed Parks &amp; 30-Park 7 PM Twilight Matrix</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] mb-3">
              MLB Retractable-Roof Shade &amp; 7 PM Twilight Sun-Glare Guide
            </h1>
            <p className="shade-answer-speakable text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Seven MLB ballparks have retractable roofs (Chase Field, Daikin Park, Globe Life Field, loanDepot park,
              American Family Field, Rogers Centre, and T-Mobile Park) and Tropicana Field is a permanent fixed dome —
              shading every seat when closed, while open-roof day games follow each stadium&apos;s measured deck
              overhangs and compass orientation. For 7:05 PM night games across all 30 MLB parks, NREL solar angles
              show low WNW setting-sun glare blasting first-base and right-field stands at 20 parks, third-base and
              left-field stands at Truist Park and Comerica Park, and back-lit early infield shade at 7 parks.
            </p>
            <p className="mt-4 mb-0 text-xs text-slate-200 tabular-nums">
              Shade dataset last verified:{' '}
              <time dateTime={SHADE_DATA_VERIFIED_ISO} className="font-semibold text-white">
                {SHADE_DATA_VERIFIED_LABEL}
              </time>{' '}
              ·{' '}
              <Link href="/how-it-works" className="underline text-amber-100 hover:text-white font-semibold">
                NREL SPA &amp; lidar methodology
              </Link>
            </p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card mb-8">
          <section>
            <h2>Part 1: All 7 MLB Retractable-Roof Parks + Fixed-Dome Tropicana Field</h2>
            <p>
              When a retractable roof closes, every seat in the bowl is out of direct sunlight. When the roof opens on
              mild spring, early-summer, or evening dates, shade depends on each park&apos;s compass bearing and
              overhang structure. The table below reports live engine-computed <strong>1:05 PM</strong>,{' '}
              <strong>4:05 PM</strong>, and <strong>7:05 PM</strong> open-roof shade summaries (mid-July reference
              window) alongside each venue&apos;s climate context.
            </p>

            <div className="overflow-x-auto rounded-[12px] border border-slate-200 bg-white shadow-xs my-5">
              <table className="w-full border-collapse text-sm min-w-[980px] tabular-nums">
                <thead>
                  <tr className="bg-paper-soft border-b border-slate-300 text-left">
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Ballpark &amp; Roof
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Open-Roof Orientation &amp; Day Side
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      1:05 PM / 4:05 PM / 7:05 PM Shade (Roof Open)
                    </th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">
                      Overhang Tiers &amp; Climate Context
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {roofedRows.map(({ venue, summary, coveredTiers, climateNote, orientationNote }) => (
                    <tr key={venue.id} className="hover:bg-brand-50/60 transition-colors">
                      <th scope="row" className="px-3.5 py-3 text-left font-semibold align-top">
                        <Link
                          href={`/stadium/${venue.id}`}
                          className="font-display font-bold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                        >
                          {venue.name}
                        </Link>
                        <div className="text-xs font-medium text-ink-700 mt-0.5">{venue.team}</div>
                        <div className="text-xs font-normal text-ink-500 mb-1.5">
                          {venue.city}, {venue.state}
                        </div>
                        <RoofPill roof={venue.roof} />
                      </th>
                      <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                        <div className="inline-flex items-center gap-1.5 font-semibold text-ink-900 mb-1">
                          <VenueSpriteIcon name="compass" size={13} className="text-ink-500 shrink-0" />
                          <span>{orientationNote}</span>
                        </div>
                        <div>
                          {venue.roof === 'fixed'
                            ? 'All seats shaded at every start time'
                            : summary.dayShadeSides.length
                              ? `Day shade first: ${capitalize(summary.dayShadeSides.join(' & '))}`
                              : 'Covered back rows shade first'}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed space-y-1.5">
                        {summary.windows.map((win) => (
                          <div key={win.firstPitchLocal}>
                            <strong className="text-ink-900">{win.firstPitchLocal}:</strong> {win.shadedSummary}
                          </div>
                        ))}
                      </td>
                      <td className="px-3.5 py-3 text-ink-700 align-top text-xs leading-relaxed">
                        <div className="mb-1.5">
                          <strong className="text-ink-900">Covered tiers:</strong> {coveredTiers}
                        </div>
                        <div>{climateNote}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2>Part 2: NREL-Computed 7:05 PM Twilight Sun-Glare Matrix (All {mlbVenues.length} MLB Parks)</h2>
            <p>
              Evening baseball does not guarantee instant shade. Between June and August, a 7:05 PM local first pitch
              begins while the sun sits low in the west-northwest — right beneath deck overhangs where horizontal rays
              cut directly across the field. Every azimuth, altitude, and sunset time below is computed directly via
              NREL&apos;s Solar Position Algorithm (<code>SunCalculator.calculateSunPosition</code>) against each
              ballpark&apos;s home-plate-to-center-field bearing for <strong>June 21</strong> (solstice),{' '}
              <strong>August 1</strong> (mid-summer), and <strong>September 15</strong> (early sunset).
            </p>

            <div className="rounded-[12px] border border-brand-200 border-l-4 border-l-brand-700 bg-brand-50 p-5 my-5">
              <h3 className="mt-0 text-brand-900">Why Time-Zone Position Amplifies 7 PM Glare</h3>
              <p className="mb-0">
                Parks near the western edge of their time zone — including Great American Ball Park, Comerica Park,
                Truist Park, Progressive Field, PNC Park, Rogers Centre, T-Mobile Park, and Target Field — still face{' '}
                <strong>18° to 21°</strong> solar elevation at 7:05 PM on June 21 and sunsets past 8:50 PM. By
                September 15, the sun has already set before 7:05 PM at <strong>{sepAfterSunsetCount}</strong>{' '}
                open/retractable parks near eastern edges of their zones, while western-edge parks still see direct
                low-angle rays in the opening innings.
              </p>
            </div>

            <h3>Direct Setting-Sun Glare Parks ({directGlareRows.length} Ballparks)</h3>
            <p>
              At these ballparks, the setting sun shines across the diamond straight into open sideline or outfield
              corner seats during early evening innings. Twenty parks direct glare into the{' '}
              <strong>first-base line and right field</strong> (leaving the third-base side shaded first), while{' '}
              <strong>Truist Park</strong> and <strong>Comerica Park</strong> face south-southeast and direct twilight
              glare into the <strong>third-base line and left field</strong> instead.
            </p>
            <TwilightTable
              rows={directGlareRows}
              caption="MLB ballparks with direct setting-sun glare at 7:05 PM first pitch"
            />

            <h3>Back-Lit Infield &amp; Fixed-Dome Parks ({backlitOrFixedRows.length} Ballparks)</h3>
            <p>
              At these seven east-to-southeast-facing parks, the WNW setting sun drops nearly straight behind home
              plate, putting the main infield grandstand in early shadow while outfield bleachers look toward the
              horizon — plus permanent fixed-dome Tropicana Field with zero outdoor glare.
            </p>
            <TwilightTable
              rows={backlitOrFixedRows}
              caption="MLB ballparks with back-lit infield shade or fixed dome at 7:05 PM first pitch"
            />
          </section>

          <section>
            <h2>Frequently Asked Questions</h2>
            {TWILIGHT_GUIDE_FAQS.map((item) => (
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
                <Link href="/guide/best-shaded-seats-mlb" className="text-brand-700 font-medium hover:underline">
                  Best Shaded Seats at All 30 MLB Ballparks (Day &amp; 4 PM Table)
                </Link>
              </li>
              <li>
                <Link href="/guide/best-shaded-seats-nfl" className="text-brand-700 font-medium hover:underline">
                  Best Shaded Seats at All 30 NFL Stadiums (32 Teams)
                </Link>
              </li>
              <li>
                <Link href="/guide/how-to-find-shaded-seats" className="text-brand-700 font-medium hover:underline">
                  How to Find Shaded Seats at Baseball Games
                </Link>
              </li>
              <li>
                <Link href="/guide/avoid-sun-baseball-games" className="text-brand-700 font-medium hover:underline">
                  How to Avoid Sun at Baseball Games
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">
                  How It Works: Our NREL Shade Methodology
                </Link>
              </li>
              <li>
                <Link href="/league/mlb" className="text-brand-700 font-medium hover:underline">
                  Browse All 30 MLB Ballpark Shade Maps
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
            Check Exact Section Glare for Your Game Date
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Open any MLB ballpark&apos;s interactive map to slide inning by inning through sunset and see covered rows.
          </p>
          <Link
            href="/league/mlb"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-brand-900 font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm"
          >
            <span>Browse All 30 MLB Parks</span>
            <ArrowRightIcon size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
