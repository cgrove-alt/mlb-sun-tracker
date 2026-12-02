import { Metadata } from 'next';
import Link from 'next/link';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../src/data/shadeDataVerified';
import { SafeSchema } from '../../components/SafeSchema';
import {
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  CloudSunIcon,
  CompassIcon,
  InfoIcon,
  LayersIcon,
  SunIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'How The Shadium Calculates Shade | The Shadium',
  description:
    'How The Shadium works out sun and shade for every MLB section: NREL solar position, USGS lidar stand measurements, official schedules, and confidence limits.',
  path: '/how-it-works',
  ogType: 'article',
});

const techArticleSchema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'How The Shadium Calculates Stadium Shade',
  description:
    'Methodology behind The Shadium: NREL Solar Position Algorithm, USGS airborne lidar stand geometry, MLB StatsAPI and ESPN game schedules, and Open-Meteo weather forecasts.',
  image: [DEFAULT_OG_IMAGE],
  url: `${SITE_URL}/how-it-works`,
  datePublished: '2025-04-01',
  dateModified: SHADE_DATA_VERIFIED_ISO,
  author: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
  publisher: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png`, width: 512, height: 512 },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/how-it-works` },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'How It Works', item: `${SITE_URL}/how-it-works` },
  ],
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={techArticleSchema} />
      <SafeSchema schema={breadcrumbSchema} />
      <div className="max-w-[900px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">How It Works</span>
        </nav>

        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-8 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <CompassIcon size={14} />
              <span>Methodology</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              How The Shadium calculates shade
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              For any MLB game, The Shadium works out which sections are in the sun or the shade as
              the game goes on. It needs four things: where the sun is, the shape of the stands, the
              real start time and, in the full finder, the weather.
            </p>
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                <SunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                1. Sun position — NREL&apos;s Solar Position Algorithm
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed m-0">
              For any date, time, and place we compute the sun&apos;s <strong className="text-ink-900">azimuth</strong>{' '}
              (compass direction) and <strong className="text-ink-900">elevation</strong> (height above the horizon) with the{' '}
              <a
                href="https://www.nrel.gov/docs/fy08osti/34302.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-700 font-medium underline underline-offset-2 hover:text-brand-900"
              >
                Solar Position Algorithm
              </a>{' '}
              of the U.S. National Renewable Energy Laboratory, including atmospheric refraction. We
              check it against the worked example in NREL&apos;s paper and against NOAA&apos;s solar
              calculator at every park.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <LayersIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                2. The stands, decks and roofs
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-4">
              Each section&apos;s place in the park comes from the club&apos;s seating chart. At 24
              parks, the height and steepness of the stands, and the decks and roofs over them, are
              measured from USGS lidar scans: laser measurements of the ground and buildings, flown
              from aircraft. A few decks the scans can&apos;t see are estimated. At Chase Field,
              American Family Field and loanDepot park no scan shows the roof open, so their stands
              are estimated, with the layout and roof edges taken from aerial photos. Globe Life Field
              and Rogers Centre use modeled stand geometry. Tropicana Field has a fixed roof, so every
              seat is shaded.
            </p>
            <p className="text-ink-700 leading-relaxed m-0">
              From these we trace the shadows the stands, the deck above and the roof throw over each
              section&apos;s rows, every half hour of the game. Each section&apos;s answer is labelled
              High, Medium or Low confidence. It&apos;s High when the answer at every half hour stays
              the same if the park&apos;s direction is off by its measured error, or the stands are
              10% taller or shorter (50% where they&apos;re estimated). It&apos;s Medium when one or
              two half hours change, and Low when more do. At 27 parks we check the map against
              published reports of where the shade fell at real games.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <CalendarIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                3. Game schedule — MLB StatsAPI and ESPN
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed m-0">
              Shade depends entirely on the real start time, so we use official MLB schedule data (MLB
              Advanced Media) for MLB and the minor leagues, and the NFL schedule from ESPN, to tie every
              calculation to the actual game you pick, in the stadium&apos;s local time zone.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <CloudSunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                4. Weather — Open-Meteo
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed m-0">
              The MLB shade map shows a clear day: clouds aren&apos;t counted. The full stadium finder,
              used for MiLB and NFL venues, shows the forecast cloud cover and conditions from{' '}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-700 font-medium underline underline-offset-2 hover:text-brand-900"
              >
                Open-Meteo
              </a>
              .
            </p>
          </section>

          <section className="rounded-[14px] border border-amber-200 border-l-4 border-l-sun-600 bg-sun-50 p-6 md:p-7 shadow-xs">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-white text-sun-700 border border-amber-200 shrink-0">
                <InfoIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-amber-950 m-0">
                Accuracy &amp; limitations (the honest part)
              </h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-amber-950/90 leading-relaxed m-0">
              <li>
                At retractable-roof parks the map shows the roof <strong>open</strong>. With it closed,
                every seat is shaded, and whether it&apos;s open is up to the team on the day.
              </li>
              <li>
                Where the stands are estimated, more sections are labelled Medium or Low confidence.
              </li>
              <li>
                The map gives one answer for each row of a section. Where a roof&apos;s edge crosses a
                section at an angle, one end of a row can shade a little before the other.
              </li>
              <li>
                Weather changes fast. A forecast is not a measurement, and passing clouds or an
                open/closed retractable roof can change conditions at game time.
              </li>
              <li>
                The general venue dataset was last reviewed on <strong>{SHADE_DATA_VERIFIED_LABEL}</strong>. Teams
                rename parks, tarp sections, and occasionally change home venues — we update as we learn
                of changes.
              </li>
              <li>
                The Shadium is an independent tool and is <strong>not affiliated with</strong> MLB, MiLB,
                the NFL, or any team.
              </li>
            </ul>
          </section>

          <div className="rounded-[14px] border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4 shadow-card">
            <p className="text-base font-semibold text-ink-900 m-0">
              Ready to pick your seats?
            </p>
            <Link
              href="/stadiums"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 transition-colors"
            >
              <span>Browse all stadium sun guides</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
