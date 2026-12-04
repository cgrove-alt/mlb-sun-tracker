import { Metadata } from 'next';
import Link from 'next/link';
import { MLB_STADIUMS, type Stadium } from '../../../src/data/stadiums';
import { getStadiumStructure } from '../../../src/data/stadiumStructures';
import { dayGameShadeSides, shadeSides } from '../../../src/utils/shadeSide';
import { stadiumLocalToUTC } from '../../../src/utils/stadiumTime';
import { compassPoint } from '../../../src/utils/compass';
import { SafeSchema } from '../../../components/SafeSchema';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../../src/data/shadeDataVerified';
import {
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import { ArrowRightIcon, ChevronRightIcon, StadiumIcon } from '../../../src/components/Icons';
import { VenueIconSprite, VenueSpriteIcon } from '../../../components/VenueIconSprite';

export const metadata: Metadata = buildPageMetadata({
  title: 'Best Shaded Seats at All 30 MLB Ballparks | The Shadium',
  description:
    'Side-by-side shade comparison for every MLB ballpark: roof type, field orientation, which side shades first at 1 PM and 4 PM starts, and covered seating tiers.',
  path: '/guide/best-shaded-seats-mlb',
  ogType: 'article',
  keywords: [
    'best shaded seats MLB',
    'MLB stadium shade chart',
    'shade seating guide',
    'MLB stadium shade map',
    'coolest seats baseball',
    'shaded sections every stadium',
  ],
});

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guide` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Best Shaded Seats at MLB Ballparks',
      item: `${SITE_URL}/guide/best-shaded-seats-mlb`,
    },
  ],
};

const PAGE_URL = `${SITE_URL}/guide/best-shaded-seats-mlb`;
// Static datasets generated at build time (public/data/mlb-shade-summary.{json,csv,md}).
const DATASET_JSON_PATH = '/data/mlb-shade-summary.json';
const DATASET_CSV_PATH = '/data/mlb-shade-summary.csv';
const DATASET_MD_PATH = '/data/mlb-shade-summary.md';
const DATASET_JSON_URL = `${SITE_URL}${DATASET_JSON_PATH}`;
const DATASET_CSV_URL = `${SITE_URL}${DATASET_CSV_PATH}`;

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Best Shaded Seats at All 30 MLB Ballparks',
  description:
    'Side-by-side shade comparison for every MLB ballpark: roof type, field orientation, which side shades first at 1 PM and 4 PM starts, and covered seating tiers.',
  image: [DEFAULT_OG_IMAGE],
  url: PAGE_URL,
  datePublished: '2025-04-01',
  dateModified: SHADE_DATA_VERIFIED_ISO,
  author: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
  publisher: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png`, width: 512, height: 512 },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
};

const datasetJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dataset',
  name: `All ${MLB_STADIUMS.length} MLB Ballparks Shade & Orientation Comparison Dataset`,
  description:
    'NREL Solar Position Algorithm and surveyed compass orientation comparison for all 30 Major League Baseball ballparks, including roof type, field bearing, 1:05 PM and 4:05 PM earliest-shading sides, and covered seating tiers.',
  url: PAGE_URL,
  creator: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
  dateModified: SHADE_DATA_VERIFIED_ISO,
  isAccessibleForFree: true,
  variableMeasured: [
    'Ballpark roof type',
    'Home-plate-to-center-field compass orientation (degrees)',
    '1:05 PM earliest-shading side',
    '4:05 PM earliest-shading side',
    'Covered and overhang seating tiers',
  ],
  spatialCoverage: {
    '@type': 'Place',
    name: 'United States and Canada (all 30 MLB ballparks)',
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
};

function RoofPill({ roof }: { roof: Stadium['roof'] }) {
  if (roof === 'fixed') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 whitespace-nowrap">
        <VenueSpriteIcon name="roof-fixed" size={12} />
        <span>Fixed Roof</span>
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
      <span>Open Air</span>
    </span>
  );
}

function capitalize(str: string): string {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : str;
}

function coveredTiersFor(stadium: Stadium): string {
  if (stadium.roof === 'fixed') return 'Entire seating bowl (fixed roof)';
  const profile = getStadiumStructure(stadium.id);
  if (!profile) {
    return stadium.roof === 'retractable'
      ? 'All seats when roof closed; upper overhangs when open'
      : 'Back rows beneath decks and roofs';
  }
  const labels = Object.entries(profile.tiers)
    .filter(([key, tier]) => key !== 'suite' && key !== 'wheelchair' && tier.stand.overhang?.coveredFromRow != null)
    .map(([, tier]) => tier.label)
    .slice(0, 3);
  if (labels.length === 0) {
    return stadium.roof === 'retractable'
      ? 'Full bowl when closed; check map when open'
      : 'Back rows of covered stands';
  }
  const suffix = stadium.roof === 'retractable' ? ' (roof open; all seats when closed)' : '';
  return `${labels.join(', ')}${suffix}`;
}

function buildParkRows() {
  return [...MLB_STADIUMS]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((stadium) => {
      const isDome = stadium.roof === 'fixed';
      const daySides = isDome ? [] : dayGameShadeSides(stadium);
      const lateStart = stadiumLocalToUTC('2026-07-15', '16:05', stadium.timezone);
      const lateSides = isDome ? [] : (shadeSides(stadium, [lateStart]) ?? []);

      const dayText = isDome
        ? 'All seats shaded'
        : daySides.length
          ? capitalize(daySides.join(' & '))
          : 'Covered back rows (sun behind outfield)';

      const lateText = isDome
        ? 'All seats shaded'
        : lateSides.length
          ? capitalize(lateSides.join(' & '))
          : 'Covered back rows';

      return {
        stadium,
        orientationLabel: isDome ? 'Fixed dome' : `${compassPoint(stadium.orientation)} (${stadium.orientation}°)`,
        dayText,
        lateText,
        coveredTiers: coveredTiersFor(stadium),
      };
    });
}

export default function BestShadedSeatsMLBPage() {
  const parkRows = buildParkRows();

  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={articleJsonLd} />
      <SafeSchema schema={datasetJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <VenueIconSprite />
      <div className="max-w-[1160px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <Link href="/guide" className="font-medium hover:text-brand-700 hover:underline">Guides</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Best Shaded Seats at MLB Ballparks</span>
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
              <StadiumIcon size={14} />
              <span>30-Park Architectural Comparison</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] mb-3">
              Best Shaded Seats at MLB Ballparks
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Where the shade falls depends on each ballpark&apos;s compass orientation, roof, overhangs,
              and game start time. Compare all {MLB_STADIUMS.length} MLB ballparks below, then open your
              park&apos;s page to see every section in sun or shade for your exact game.
            </p>
            <p className="mt-4 mb-0 text-xs text-slate-200 tabular-nums">
              Shade dataset last verified:{' '}
              <time dateTime={SHADE_DATA_VERIFIED_ISO} className="font-semibold text-white">
                {SHADE_DATA_VERIFIED_LABEL}
              </time>
            </p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card mb-8">
          <section>
            <h2>All {MLB_STADIUMS.length} MLB Ballparks: Shade Quick-Reference Table</h2>
            <p>
              Day-game and 4:05 PM shade sides are computed from each park&apos;s surveyed compass
              orientation using NREL&apos;s Solar Position Algorithm. Retractable-roof parks are shown
              with the roof open — when closed, every seat is out of direct sun.
            </p>
            <div className="overflow-x-auto rounded-[12px] border border-slate-200 bg-white shadow-xs my-5">
              <table className="w-full border-collapse text-sm min-w-[820px] tabular-nums">
                <thead>
                  <tr className="bg-paper-soft border-b border-slate-300 text-left">
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">Ballpark</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">Team</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">Roof</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">Orientation</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">1:05 PM Earliest Shade</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">4:05 PM Earliest Shade</th>
                    <th scope="col" className="px-3.5 py-3 text-xs font-bold uppercase tracking-wider text-ink-600">Covered / Overhang Tiers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {parkRows.map(({ stadium, orientationLabel, dayText, lateText, coveredTiers }) => (
                    <tr key={stadium.id} className="hover:bg-brand-50/60 transition-colors">
                      <th scope="row" className="px-3.5 py-3 text-left font-semibold align-top">
                        <Link
                          href={`/stadium/${stadium.id}`}
                          className="font-display font-bold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                        >
                          {stadium.name}
                        </Link>
                        <div className="text-xs font-normal text-ink-500 mt-0.5">
                          {stadium.city}, {stadium.state}
                        </div>
                      </th>
                      <td className="px-3.5 py-3 text-ink-700 align-top">{stadium.team}</td>
                      <td className="px-3.5 py-3 align-top">
                        <RoofPill roof={stadium.roof} />
                      </td>
                      <td className="px-3.5 py-3 text-ink-800 font-medium whitespace-nowrap align-top">
                        <span className="inline-flex items-center gap-1.5">
                          <VenueSpriteIcon name="compass" size={13} className="text-ink-500 shrink-0" />
                          <span>{orientationLabel}</span>
                        </span>
                      </td>
                      <td className="px-3.5 py-3 text-ink-700 align-top">{dayText}</td>
                      <td className="px-3.5 py-3 text-ink-700 align-top">{lateText}</td>
                      <td className="px-3.5 py-3 text-ink-700 align-top">{coveredTiers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-sm text-ink-600 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-semibold text-ink-800">Get the data:</span>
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
            <h2>Where the Shade Is</h2>
            <ul>
              <li><strong>Under a deck or roof:</strong> the surest shade, all game.</li>
              <li><strong>The stands with the sun behind them:</strong> in the afternoon the sun moves to the west, so these shade first, from the back rows forward.</li>
              <li><strong>Not by price or level:</strong> an expensive field-level seat can be in the sun all game while a cheaper one under a deck is shaded.</li>
              <li><strong>Retractable roofs:</strong> closed, every seat is shaded. Each park&apos;s map shows the roof open.</li>
            </ul>
          </section>

          <section>
            <h2>Using a Park&apos;s Shade Map</h2>
            <div className="rounded-[12px] border border-brand-200 border-l-4 border-l-brand-700 bg-brand-50 p-5">
              <h3 className="mt-0 text-brand-900">Every section, every game</h3>
              <p className="mb-0">
                Pick your game and move the slider: it steps through the game every half hour, labelled by
                inning. Tap a section to see how its shade changes, or choose from the sections with the most
                shade. Each answer is labelled High, Medium or Low confidence; at 24 parks the stands are
                measured from USGS lidar scans, and where they&apos;re estimated more sections are Medium or Low.
              </p>
            </div>
          </section>

          <section>
            <h2>By Start Time</h2>

            <h3>1:00 PM Games</h3>
            <p>The sun is high, so the shade is mostly under decks and roofs at first:</p>
            <ul>
              <li>Pick a covered row if you want shade from the first pitch</li>
              <li>Bring sun protection for open seats</li>
            </ul>

            <h3>4:00 PM Games</h3>
            <p>The sun is lower in the west, and shade spreads across the stands with the sun behind them:</p>
            <ul>
              <li>Check your section on the map: shade can arrive inning by inning</li>
              <li>Front rows near the field are the last to shade</li>
            </ul>

            <h3>7:00 PM Games</h3>
            <p>Less shade needed, but first innings can be sunny:</p>
            <ul>
              <li>Check the actual sunset time for your date</li>
              <li>Expect possible low western glare before sunset in east-facing stands</li>
            </ul>
          </section>

          <section>
            <h2>Additional Resources</h2>
            <ul>
              <li><Link href="/guide/mlb-retractable-roof-twilight-glare" className="text-brand-700 font-medium hover:underline">MLB Retractable-Roof Shade &amp; 7 PM Twilight Sun-Glare Guide</Link></li>
              <li><Link href="/guide/best-shaded-seats-nfl" className="text-brand-700 font-medium hover:underline">Best Shaded Seats at All 30 NFL Stadiums (32 Teams)</Link></li>
              <li><Link href="/guide/how-to-find-shaded-seats" className="text-brand-700 font-medium hover:underline">How to Find Shaded Seats Guide</Link></li>
              <li><Link href="/guide/avoid-sun-baseball-games" className="text-brand-700 font-medium hover:underline">How to Avoid Sun at Baseball Games</Link></li>
              <li><Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">How It Works: Our Shade Methodology</Link></li>
              <li><Link href="/seats-shade-finder" className="text-brand-700 font-medium hover:underline">Interactive Shade Finder (MLB, NFL &amp; MiLB)</Link></li>
              <li><Link href="/stadiums" className="text-brand-700 font-medium hover:underline">Browse All Stadium Guides (MLB, NFL &amp; MiLB)</Link></li>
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
            Find the Shade for Your Game
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Pick your park and game to see every section in sun or shade.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-brand-900 font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm"
          >
            <span>Find Shaded Seats</span>
            <ArrowRightIcon size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
