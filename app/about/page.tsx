import { Metadata } from 'next';
import Link from 'next/link';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../src/data/shadeDataVerified';
import { getMethodologyProvenanceStats } from '../../src/data/methodologyProvenanceStats';
import { SafeSchema } from '../../components/SafeSchema';
import {
  buildPageMetadata,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
  SITE_WEBSITE_ID,
} from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronRightIcon,
  CompassIcon,
  InfoIcon,
  LayersIcon,
  ShieldCheckIcon,
  SunIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'About The Shadium: Editorial & Data Standards | The Shadium',
  description:
    'Who builds The Shadium, why we model stadium shade from NREL solar physics and USGS lidar, our primary data sources, update cadence, and correction policy.',
  path: '/about',
});

const PAGE_URL = `${SITE_URL}/about`;

const aboutGraphSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${PAGE_URL}#webpage`,
      name: 'About The Shadium',
      description:
        'Editorial standards, primary scientific data sources, verification cadence, and correction policy behind The Shadium stadium shade engine across MLB, NFL, and MiLB.',
      url: PAGE_URL,
      datePublished: '2026-04-01',
      dateModified: SHADE_DATA_VERIFIED_ISO,
      isPartOf: { '@id': SITE_WEBSITE_ID },
      mainEntity: { '@id': SITE_ORG_ID },
    },
    {
      '@type': 'Organization',
      '@id': SITE_ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo512.png`,
        width: 512,
        height: 512,
      },
      email: 'support@theshadium.com',
      description:
        'Independent sports-venue solar geometry and shade engineering publication covering MLB, NFL, and MiLB stadiums.',
      publishingPrinciples: `${SITE_URL}/how-it-works`,
      correctionsPolicy: `${PAGE_URL}#corrections-policy`,
      knowsAbout: [
        'NREL Solar Position Algorithm (SPA)',
        'USGS 3DEP airborne lidar stadium geometry',
        'USDA NAIP orthoimagery ballpark orientation',
        'MLB ballpark section shade modeling',
        'NFL stadium sideline shade and translucent roof glare',
        'MiLB ballpark directional sun and shade analysis',
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          contactType: 'editorial corrections and technical support',
          email: 'support@theshadium.com',
          url: `${SITE_URL}/contact`,
          availableLanguage: 'English',
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'About', item: PAGE_URL },
      ],
    },
  ],
};

export default function AboutPage() {
  const stats = getMethodologyProvenanceStats();

  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={aboutGraphSchema} />
      <div className="max-w-[920px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">About</span>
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
              <ShieldCheckIcon size={14} />
              <span>Editorial &amp; Engineering Authority</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              About The Shadium
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              The Shadium is an independent stadium solar-geometry and seating reference built for
              baseball and football fans. We model sun and shade across{' '}
              <strong>{stats.totalVenues} MLB, NFL, and MiLB venues</strong> from solar physics,
              airborne lidar, and orthophoto measurements — not crowdsourced guesses.
            </p>
          </div>
        </section>

        <div className="space-y-5">
          {/* Who builds & maintains The Shadium */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <InfoIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Who Builds &amp; Maintains The Shadium
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-3">
              The Shadium is engineered and maintained by an independent team of software engineers,
              GIS/geospatial researchers, and lifelong ballpark travelers who got tired of buying
              &ldquo;shaded&rdquo; tickets based on generic forum advice only to bake in direct sun
              for nine innings.
            </p>
            <p className="text-ink-700 leading-relaxed m-0">
              We are <strong className="text-ink-900">100% independent</strong> — not affiliated
              with, endorsed by, or sponsored by Major League Baseball, Minor League Baseball, the
              National Football League, any franchise, or any ticketing marketplace. Every shade
              summary, stadium guide, and open dataset is generated directly from our reproducible
              solar and geometry code.
            </p>
          </section>

          {/* Why physics & lidar instead of crowdsourced guesses */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                <SunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Why Physics &amp; Lidar Beat Crowdsourced Rules of Thumb
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-3">
              Conventional wisdom like &ldquo;always sit on the third-base side&rdquo; breaks down
              quickly in real stadiums. A ballpark rotated 30° farther south or east shifts shade
              hours earlier or later; a 4:05 PM start in August has a completely different solar
              altitude than a 1:05 PM game in April; and an upper-deck overhang or translucent ETFE
              canopy changes everything for specific rows.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed m-0">
              <li>
                <strong className="text-ink-900">Exact game-time solar geometry:</strong> Every
                venue calculation runs the NREL Solar Position Algorithm for the exact stadium
                coordinates, date, and local first-pitch or kickoff time.
              </li>
              <li>
                <strong className="text-ink-900">Explicit confidence &amp; honesty:</strong> Where
                stands are measured from USGS lidar we test perturbation sensitivity and label every
                section High, Medium, or Low confidence. Where an aerial roof is closed (such as
                Lucas Oil Stadium) or a 2026 MiLB park awaits aerial photography, we mark it
                unmeasured rather than fabricating a bearing.
              </li>
              <li>
                <strong className="text-ink-900">Engine-verified editorial publishing:</strong> Our
                deep-dive ballpark playbooks are checked by automated regression tests against the
                live shade engine so written seat recommendations never contradict the math.
              </li>
            </ul>
          </section>

          {/* Primary Data Sources */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <LayersIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Primary Scientific &amp; Venue Data Sources
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-4">
              Every number published on The Shadium traces back to primary public-domain,
              scientific, or official schedule datasets (full citations on our{' '}
              <Link href="/attributions" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                Attributions page
              </Link>{' '}
              and technical pipeline on{' '}
              <Link href="/how-it-works" className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2">
                How It Works
              </Link>
              ):
            </p>
            <div className="grid sm:grid-cols-2 gap-3.5 text-sm">
              <div className="rounded-[10px] border border-slate-200 bg-canvas p-4">
                <h3 className="font-display text-sm font-bold text-brand-900 mt-0 mb-1">
                  NREL Solar Position Algorithm (SPA)
                </h3>
                <p className="text-ink-700 leading-relaxed m-0">
                  Reda &amp; Andreas (NREL/TP-560-34302) solar azimuth and elevation to ±0.0003°
                  with atmospheric refraction, verified against NOAA&apos;s Solar Calculator.
                </p>
              </div>
              <div className="rounded-[10px] border border-slate-200 bg-canvas p-4">
                <h3 className="font-display text-sm font-bold text-brand-900 mt-0 mb-1">
                  USGS 3DEP Airborne Lidar
                </h3>
                <p className="text-ink-700 leading-relaxed m-0">
                  Public-domain airborne laser scans measuring stand heights, rake, and deck/roof
                  overhangs at {stats.mlb.lidarMeasuredParks} of {stats.mlb.totalParks} MLB parks,
                  plus {stats.mlb.geometryEvidenceAuditedParks} checksum-locked geometry audit
                  dossiers.
                </p>
              </div>
              <div className="rounded-[10px] border border-slate-200 bg-canvas p-4">
                <h3 className="font-display text-sm font-bold text-brand-900 mt-0 mb-1">
                  NAIP Orthoimagery, OSM &amp; Sentinel-2
                </h3>
                <p className="text-ink-700 leading-relaxed m-0">
                  {stats.mlb.gisMeasuredOrientations} GIS-measured MLB compass bearings,{' '}
                  {stats.nfl.measuredPhysicalStadiums}/{stats.nfl.physicalStadiums} NFL stadium
                  field axes, and {stats.milb.measuredParks}/{stats.milb.totalParks} MiLB ballpark
                  orientations.
                </p>
              </div>
              <div className="rounded-[10px] border border-slate-200 bg-canvas p-4">
                <h3 className="font-display text-sm font-bold text-brand-900 mt-0 mb-1">
                  Club Charts, Schedules &amp; Real-Game Checks
                </h3>
                <p className="text-ink-700 leading-relaxed m-0">
                  {stats.mlb.sourceBackedSectionCharts}/{stats.mlb.totalParks} official MLB club
                  seating charts, {stats.mlb.realGameReferenceValidatedParks}-park real-game shade
                  reference validation suites, MLB StatsAPI, ESPN NFL schedules, and Open-Meteo
                  weather forecasts.
                </p>
              </div>
            </div>
          </section>

          {/* Update Cadence & Corrections Policy */}
          <section
            id="corrections-policy"
            className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card"
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-emerald-50 text-emerald-800 shrink-0">
                <CalendarIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Update Cadence &amp; Correction Policy
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-3">
              Our multi-league venue dataset was last verified on{' '}
              <strong className="text-ink-900">{SHADE_DATA_VERIFIED_LABEL}</strong> (
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">{SHADE_DATA_VERIFIED_ISO}</code>
              ). We run a full pre-season audit ahead of each MLB, MiLB, and NFL season to
              reconcile ballpark renovations, relocated franchises, naming-rights updates, club
              seating-chart renumbering, and newly published USDA NAIP or USGS 3DEP lidar flights.
            </p>
            <p className="text-ink-700 leading-relaxed mb-4">
              Ballparks evolve — teams add new decks, canopies, video boards, and standing-room
              sections. If you spot a shade discrepancy, newly built roof structure, or seating
              update at any venue, we review every report against current aerial imagery, official
              club seating charts, and solar-geometry checks:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-ink-700 leading-relaxed m-0">
              <li>
                <strong className="text-ink-900">On any stadium page:</strong> Use the{' '}
                <em>Report a shade or seating update</em> control to submit the venue, section, and
                what you observed at a real game.
              </li>
              <li>
                <strong className="text-ink-900">Direct email:</strong> Write to{' '}
                <a
                  href="mailto:support@theshadium.com"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  support@theshadium.com
                </a>{' '}
                with the stadium name, date, game time, and section or photo details.
              </li>
              <li>
                <strong className="text-ink-900">Contact hub:</strong> Reach editorial, press, or
                partnership contacts on our{' '}
                <Link
                  href="/contact"
                  className="font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                >
                  Contact page
                </Link>
                .
              </li>
            </ul>
          </section>

          {/* Open Datasets & Links */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <CompassIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Methodology, Comparison Guides &amp; Open Datasets
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <Link
                href="/how-it-works"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>How It Works (MLB, NFL &amp; MiLB Math)</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/attributions"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>Technology &amp; Data Attributions</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/guide/best-shaded-seats-mlb"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>30-Ballpark MLB Shade Comparison</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/guide/best-shaded-seats-nfl"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>30-Stadium NFL Shade &amp; Sideline Comparison</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
