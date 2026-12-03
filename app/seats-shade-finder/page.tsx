import { Metadata } from 'next';
import { VENUE_COUNT } from '../../src/data/venueCount';
import Link from 'next/link';
import { MLB_STADIUMS } from '../../src/data/stadiums';
import { SafeSchema } from '../../components/SafeSchema';
import { buildPageMetadata, SITE_URL } from '../../src/utils/pageMetadata';
import { ArrowRightIcon, ChevronRightIcon, CompassIcon } from '../../src/components/Icons';
import { VenueIconSprite, VenueSpriteIcon, roofIconName } from '../../components/VenueIconSprite';
import FullFinder from './FullFinder';

const SEATS_SHADE_FINDER_DESCRIPTION = `Interactive sun and shade finder: pick a stadium, date and start time to see which seats or sideline get shade at ${VENUE_COUNT} MLB, MiLB and NFL venues.`;

export const metadata: Metadata = buildPageMetadata({
  title: 'Are My Seats in the Shade? | The Shadium Shade Finder',
  description: SEATS_SHADE_FINDER_DESCRIPTION,
  path: '/seats-shade-finder',
  keywords: [
    'are my seats in the shade',
    'are my seats shaded',
    'check if seats are shaded',
    'stadium shade finder',
    'shaded seats checker',
    'MLB seat shade lookup',
    'NFL stadium shade',
    'MiLB shaded seats',
    'find shaded seats',
    'shade seat finder',
  ],
});

const FINDER_FAQS = [
  {
    question: 'Are field level seats ever shaded?',
    answer:
      'Yes, later in the day: as the sun drops, the stands behind the field level throw shade forward. The map shows when it reaches each section for your game.',
  },
  {
    question: 'Which side of the stadium has more shade?',
    answer:
      'The side whose stands have the afternoon sun behind them. Every ballpark faces a different way, so that can be first base, third base or behind home plate; the map shows it for your game.',
  },
  {
    question: 'Are upper deck seats always shaded?',
    answer:
      'Only the rows under a roof or canopy. The front rows of most upper decks are in the sun on summer afternoons.',
  },
];

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Shade Finder', item: `${SITE_URL}/seats-shade-finder` },
  ],
};

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Find Out If Your Seats Are Shaded',
  description: `Check whether your stadium seats will be in sun or shade for any MLB, NFL, or MiLB game across ${VENUE_COUNT} venues.`,
  totalTime: 'PT2M',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Pick your stadium',
      text: `Choose any of ${VENUE_COUNT} MLB, minor league and NFL venues.`,
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Pick your game',
      text: 'Choose your game from the schedule of home games, or enter its date and start time if it is not listed or its time is TBD.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Find your section or shaded side',
      text: 'Tap your section on the MLB map or search for it. For NFL and minor league games, the finder names the sideline or side of the park that shades first.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Check confidence',
      text: 'Each MLB answer is labelled High, Medium or Low confidence so you know how strongly the result holds.',
    },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FINDER_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

function formatRoof(roof: string): string {
  if (roof === 'fixed') return 'Fixed Roof';
  if (roof === 'retractable') return 'Retractable';
  return 'Open Air';
}

export default function SeatsShadeFinderPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={breadcrumbJsonLd} />
      <SafeSchema schema={howToJsonLd} />
      <SafeSchema schema={faqJsonLd} />
      <VenueIconSprite />

      <div className="max-w-[1200px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Shade Finder</span>
        </nav>

        {/* Stadium Shade Navy Hero Band */}
        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-9 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <CompassIcon size={14} />
              <span>Multi-League Sun &amp; Shade Lookup</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] mb-3.5">
              Are My Seats in the Shade?
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed max-w-2xl">
              For MLB games, pick your ballpark below to see every section in sun or shade, inning by
              inning. For NFL and minor league games, use the finder: pick yours from the schedule, or
              set its date and time if it isn&apos;t listed or its time is TBD. We don&apos;t have seating
              maps for NFL stadiums or minor league parks, so there it says which sideline, or side of
              the park, shades first.
            </p>
          </div>
        </section>

        <section className="mb-14" aria-labelledby="full-finder-title">
          <div className="mb-4">
            <h2
              id="full-finder-title"
              className="font-display text-2xl font-extrabold tracking-tight text-ink-900"
            >
              NFL and Minor League Stadiums
            </h2>
            <p className="text-sm text-ink-600 mt-1">
              Select a league, venue, and game time to see directional shade calls, sun-compass geometry, and game-time weather.
            </p>
          </div>
          <FullFinder />
        </section>

        <section className="mb-14 pt-8 border-t border-slate-200">
          <div className="mb-6">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
              MLB Ballparks: Shade by Game
            </h2>
            <p className="text-sm text-ink-600 mt-1">
              Open any Major League ballpark for an interactive architectural bowl map and section-by-section timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {MLB_STADIUMS.map((stadium) => (
              <Link
                key={stadium.id}
                href={`/stadium/${stadium.id}`}
                className="group flex flex-col rounded-[14px] border border-slate-200 bg-white p-5 shadow-card hover:border-brand-600 hover:-translate-y-0.5 hover:shadow-elevated transition-all"
              >
                <h3 className="font-display text-[1.0625rem] font-bold text-brand-900 tracking-tight mb-1">
                  {stadium.name}
                </h3>
                <p className="text-sm font-medium text-ink-600 mb-3">
                  {stadium.team}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-paper-soft text-ink-700 text-xs font-medium">
                    <VenueSpriteIcon name="map-pin" size={12} />
                    <span>{stadium.city}, {stadium.state}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[6px] bg-paper-soft text-ink-700 text-xs font-medium">
                    <VenueSpriteIcon name={roofIconName(stadium.roof)} size={13} />
                    <span>{formatRoof(stadium.roof)}</span>
                  </span>
                </div>
                <span className="mt-auto inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-brand-700 group-hover:bg-brand-800 px-3.5 py-2 rounded-[10px] transition-colors">
                  <span>See shade by game</span>
                  <VenueSpriteIcon name="arrow-right" size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-8 shadow-card mb-12">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900 mb-5">
            How to Find Out If Your Seats Are Shaded
          </h2>

          <ol className="space-y-4 list-none p-0 m-0">
            <li className="flex items-start gap-3.5 text-ink-700 leading-relaxed">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-100 text-brand-900 font-display text-sm font-bold tabular-nums shrink-0 mt-0.5">
                1
              </span>
              <div>
                <strong className="text-ink-900">Pick your stadium:</strong> any of {VENUE_COUNT} MLB, minor league and NFL venues.
              </div>
            </li>
            <li className="flex items-start gap-3.5 text-ink-700 leading-relaxed">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-100 text-brand-900 font-display text-sm font-bold tabular-nums shrink-0 mt-0.5">
                2
              </span>
              <div>
                <strong className="text-ink-900">Pick your game:</strong> choose it from the schedule of home games. The minor
                league schedules cover the next 30 days, and the NFL ones the next eight regular-season
                games. If yours isn&apos;t listed or its time is TBD, enter its date and start time.
              </div>
            </li>
            <li className="flex items-start gap-3.5 text-ink-700 leading-relaxed">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-100 text-brand-900 font-display text-sm font-bold tabular-nums shrink-0 mt-0.5">
                3
              </span>
              <div>
                <strong className="text-ink-900">Find your section:</strong> tap it on the map or search for it. For NFL and
                minor league games, the finder names a side of the field or park instead.
              </div>
            </li>
            <li className="flex items-start gap-3.5 text-ink-700 leading-relaxed">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-100 text-brand-900 font-display text-sm font-bold tabular-nums shrink-0 mt-0.5">
                4
              </span>
              <div>
                <strong className="text-ink-900">Check how sure we are:</strong> each MLB answer is labelled High, Medium or Low confidence.
              </div>
            </li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900 mb-5">
            Common &ldquo;Are My Seats Shaded?&rdquo; Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FINDER_FAQS.map((item) => (
              <div
                key={item.question}
                className="rounded-[14px] border border-slate-200 bg-white p-6 shadow-card"
              >
                <h3 className="font-display font-bold text-brand-900 text-base mb-2">
                  {item.question}
                </h3>
                <p className="text-sm text-ink-700 leading-relaxed m-0">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div
          className="rounded-[20px] p-8 text-center text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <h2 className="font-display text-2xl font-extrabold text-white mb-2.5">
            Compare Shade Across Every Ballpark
          </h2>
          <p className="text-slate-200 mb-5 max-w-lg mx-auto">
            See which side shades first at all {MLB_STADIUMS.length} MLB ballparks side by side, or browse every
            MLB, NFL and MiLB venue guide.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/guide/best-shaded-seats-mlb"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-white text-brand-900 font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm"
            >
              <span>Compare MLB shaded seats</span>
              <ArrowRightIcon size={16} />
            </Link>
            <Link
              href="/stadiums"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] border border-white/40 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <span>Browse all stadiums</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
