import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../components/SafeSchema';
import {
  buildPageMetadata,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
  SITE_WEBSITE_ID,
} from '../../src/utils/pageMetadata';
import {
  AlertTriangleIcon,
  BaseballIcon,
  ChartIcon,
  ChevronRightIcon,
  CloudSunIcon,
  FootballIcon,
  InfoIcon,
  SettingsIcon,
  StadiumIcon,
  SunIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'Technology & Attributions | The Shadium',
  description:
    'Learn about the NREL solar algorithm, USGS lidar, aerial imagery, and schedule APIs that power The Shadium across MLB, NFL, and MiLB venues.',
  path: '/attributions',
  robots: {
    index: true,
    follow: true,
  },
});

const PAGE_URL = `${SITE_URL}/attributions`;

const aboutPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'Technology & Attributions',
  description:
    'The data sources, solar algorithm, lidar and aerial imagery, and schedule APIs behind The Shadium shade calculations for MLB, NFL, and MiLB venues.',
  url: PAGE_URL,
  isPartOf: { '@id': SITE_WEBSITE_ID },
  mainEntity: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    url: SITE_URL,
    email: 'support@theshadium.com',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Technology & Attributions', item: PAGE_URL },
  ],
};

export default function AttributionsPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={aboutPageJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="max-w-[920px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Technology &amp; Attributions</span>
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
              <InfoIcon size={14} />
              <span>Data Provenance</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              Technology &amp; Attributions
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              The Shadium combines the sun&apos;s position with the shape of the stands (measured at 24
              MLB parks), the real game schedule and the weather. These are the sources behind each.
            </p>
          </div>
        </section>

        <div className="space-y-5">
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                <SunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Solar Position Calculations
              </h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">
              NREL Solar Position Algorithm
            </h3>
            <p className="text-ink-700 leading-relaxed mb-4">
              Sun position is computed with the Solar Position Algorithm (SPA) of the U.S. National
              Renewable Energy Laboratory, including atmospheric refraction, so evening shade uses
              the sun as it appears in the sky. We check it against the worked example in
              NREL&apos;s paper and against NOAA&apos;s Solar Calculator at every park.
            </p>

            <div className="p-4 rounded-[10px] border border-slate-200 bg-canvas">
              <p className="font-semibold text-ink-900 text-sm mb-1">Academic Citation:</p>
              <p className="text-sm italic text-ink-700 mb-2">
                Reda, I. and Andreas, A. Solar Position Algorithm for Solar Radiation Applications.
                NREL/TP-560-34302, revised January 2008.
              </p>
              <p className="text-sm m-0">
                <a
                  href="https://www.nrel.gov/docs/fy08osti/34302.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  The SPA paper (PDF)
                </a>
                {' | '}
                <a
                  href="https://gml.noaa.gov/grad/solcalc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  NOAA Solar Calculator (our cross-check)
                </a>
              </p>
            </div>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <BaseballIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">MLB Game Data</h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">MLB Stats API</h3>
            <p className="text-ink-700 leading-relaxed mb-4">
              Game schedules, team information, and venue data are provided by MLB Advanced Media, L.P.
              through the official MLB Stats API.
            </p>

            <div className="p-4 rounded-[10px] border border-slate-200 bg-canvas">
              <p className="font-semibold text-ink-900 text-sm mb-1">Copyright Notice:</p>
              <p className="text-sm text-ink-700 mb-2">
                Use of any MLB content is subject to the notice posted at{' '}
                <a
                  href="http://gdx.mlb.com/components/copyright.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  http://gdx.mlb.com/components/copyright.txt
                </a>
              </p>
              <p className="text-sm text-ink-600 m-0">
                The Shadium is not affiliated with, endorsed by, or sponsored by Major League Baseball
                or any MLB team. All team and venue names are trademarks of their respective owners.
              </p>
            </div>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-emerald-50 text-emerald-800 shrink-0">
                <FootballIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">NFL Game Data</h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">ESPN</h3>
            <p className="text-ink-700 leading-relaxed mb-2">
              NFL game schedules in the finder come from ESPN.
            </p>
            <p className="text-sm text-ink-600 m-0">
              The Shadium is not affiliated with, endorsed by, or sponsored by ESPN, the National
              Football League or any NFL team.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <CloudSunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">Weather Data</h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">
              Open-Meteo Weather API
            </h3>
            <p className="text-ink-700 leading-relaxed mb-4">
              Real-time weather conditions and forecasts are provided by Open-Meteo,
              an open-source weather API with global coverage.
            </p>

            <div className="p-4 rounded-[10px] border border-slate-200 bg-canvas">
              <p className="font-semibold text-ink-900 text-sm mb-1">Attribution:</p>
              <p className="text-sm text-ink-700 mb-2">
                Weather data by{' '}
                <a
                  href="https://open-meteo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  Open-Meteo.com
                </a>
              </p>
              <p className="text-sm text-ink-700 mb-1">
                <strong className="text-ink-900">License:</strong> CC BY 4.0 (Attribution 4.0 International)
              </p>
              <p className="text-sm text-ink-600 m-0">
                Open-Meteo provides free weather data for non-commercial use. Commercial usage
                requires contacting Open-Meteo for appropriate licensing.
              </p>
            </div>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <StadiumIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">Stadium Data</h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">
              Stadium Information
            </h3>
            <p className="text-ink-700 leading-relaxed mb-4">
              Where each MLB park&apos;s sections are, the shape of the stands around them, the way MLB
              and MiLB parks face and the way NFL fields run come from public sources:
            </p>

            <ul className="list-disc pl-5 text-sm text-ink-700 space-y-2 m-0 leading-relaxed">
              <li>Stadium coordinates and dimensions from official venue specifications</li>
              <li>Section positions from each club&apos;s published seating chart</li>
              <li>
                Stand heights, decks and roofs at 24 MLB parks measured from USGS 3D Elevation
                Program lidar (public domain)
              </li>
              <li>
                The direction 28 of the 30 MLB parks face, measured from USDA NAIP aerial photos (City
                of Toronto photos for Rogers Centre)
              </li>
              <li>
                The direction 114 of 120 MiLB parks face, measured from USDA NAIP and USGS aerial
                photos (108 parks) and satellite images at six parks (contains modified Copernicus
                Sentinel data 2025), with six newer parks pending aerial verification
              </li>
              <li>
                The direction NFL fields run, where we&apos;ve measured it, from OpenStreetMap (
                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  © OpenStreetMap contributors
                </a>
                ), USDA NAIP aerial photos and, at Highmark Stadium, satellite images (contains modified
                Copernicus Sentinel data 2026)
              </li>
            </ul>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-paper-soft text-ink-700 shrink-0">
                <SettingsIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Open Source Technologies
              </h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">Core Technologies</h3>
            <p className="text-ink-700 mb-3">The Shadium is built with modern web technologies:</p>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-ink-700 m-0">
              <li>
                <strong className="text-ink-900">Next.js</strong> — React framework for production
                <span className="text-ink-500"> (MIT License)</span>
              </li>
              <li>
                <strong className="text-ink-900">React</strong> — User interface library
                <span className="text-ink-500"> (MIT License)</span>
              </li>
              <li>
                <strong className="text-ink-900">TypeScript</strong> — Type-safe JavaScript
                <span className="text-ink-500"> (Apache-2.0 License)</span>
              </li>
              <li>
                <strong className="text-ink-900">Tailwind CSS</strong> — Utility-first CSS framework
                <span className="text-ink-500"> (MIT License)</span>
              </li>
              <li>
                <strong className="text-ink-900">date-fns</strong> — Date utility library
                <span className="text-ink-500"> (MIT License)</span>
              </li>
            </ul>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <ChartIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Calculation Methodology
              </h2>
            </div>

            <h3 className="font-display text-base font-bold text-ink-900 mt-0 mb-2">How We Calculate Shade</h3>
            <p className="text-ink-700 mb-3">
              At MLB parks (more on{' '}
              <Link href="/how-it-works" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                How It Works
              </Link>
              ):
            </p>

            <ol className="list-decimal pl-5 space-y-2 text-sm text-ink-700 leading-relaxed m-0">
              <li>
                <strong className="text-ink-900">Sun position:</strong> NREL&apos;s Solar Position Algorithm, for the date,
                time and park.
              </li>
              <li>
                <strong className="text-ink-900">Shadows:</strong> the shadows the stands, the deck above and the roof throw
                over each section&apos;s rows.
              </li>
              <li>
                <strong className="text-ink-900">Through the game:</strong> every half hour from first pitch.
              </li>
              <li>
                <strong className="text-ink-900">Confidence:</strong> each section&apos;s answer is High, Medium or Low, by
                whether it holds if the park&apos;s direction or the stands&apos; heights are a
                little off.
              </li>
              <li>
                <strong className="text-ink-900">Weather:</strong> the MLB map shows a clear sky; the full finder for MiLB and
                NFL venues shows Open-Meteo&apos;s forecast.
              </li>
            </ol>
          </section>

          <section className="rounded-[14px] border border-amber-200 border-l-4 border-l-sun-600 bg-sun-50 p-6 md:p-7 shadow-xs">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-white text-sun-700 border border-amber-200 shrink-0">
                <AlertTriangleIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-amber-950 m-0">
                Important Disclaimers
              </h2>
            </div>

            <ul className="list-disc pl-5 space-y-1.5 text-sm text-amber-950/90 leading-relaxed mb-4">
              <li>All shade calculations are <strong>estimates only</strong> and actual conditions may vary</li>
              <li>Weather conditions can significantly impact actual sun exposure</li>
              <li>Stadium modifications or renovations may not be reflected in our data</li>
              <li>Always bring sun protection regardless of our predictions</li>
            </ul>

            <p className="text-sm text-amber-950 m-0">
              For complete disclaimers, please see our{' '}
              <Link href="/disclaimer" className="font-semibold text-brand-800 underline underline-offset-2">
                Legal Disclaimers page
              </Link>.
            </p>
          </section>

          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <InfoIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Contact &amp; Corrections
              </h2>
            </div>
            <p className="text-sm text-ink-700 mb-3">
              If you notice any inaccuracies in our data or have questions about our technology, please contact us:
            </p>
            <p className="text-sm font-semibold text-ink-900 mb-1">Technical Support</p>
            <p className="text-sm text-ink-700 mb-2">
              Email:{' '}
              <a href="mailto:support@theshadium.com" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                support@theshadium.com
              </a>
            </p>
            <p className="text-sm text-ink-700 m-0">
              Visit our{' '}
              <Link href="/contact" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                Contact page
              </Link>{' '}
              for more ways to reach us.
            </p>
          </section>

          <div className="rounded-[14px] border border-brand-200 bg-brand-50 p-5 text-center">
            <p className="text-sm font-semibold text-brand-900 m-0">
              By using The Shadium, you acknowledge and agree to respect the intellectual property
              rights and terms of service of all third-party data providers listed above.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
