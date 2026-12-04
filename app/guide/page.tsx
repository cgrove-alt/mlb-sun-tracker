import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../components/SafeSchema';
import { buildPageMetadata, SITE_URL, SITE_WEBSITE_ID } from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  BookOpenIcon,
  ChevronRightIcon,
  CompassIcon,
  FootballIcon,
  RoofRetractableIcon,
  StadiumIcon,
  SunIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'MLB & NFL Stadium Shade Guides | The Shadium',
  description:
    'Complete guides for finding shaded seats at MLB and NFL stadiums: 30-park MLB and NFL comparison tables, retractable-roof twilight glare, and sun-safety tips.',
  path: '/guide',
  keywords: [
    'baseball shade guide',
    'NFL stadium shade guide',
    'MLB shade tips',
    'stadium sun protection',
    'shaded seats guide',
  ],
});

const guides = [
  {
    title: 'How to Find Shaded Seats at Baseball Games',
    description: 'Complete guide to finding seats in the shade at MLB stadiums. Learn strategies for any ballpark.',
    href: '/guide/how-to-find-shaded-seats',
    tag: 'Strategy',
    icon: 'compass' as const,
  },
  {
    title: 'Best Shaded Seats at MLB Ballparks',
    description: 'Compare all 30 MLB ballparks side by side: roof types, orientations, afternoon shade sides, and covered seating tiers.',
    href: '/guide/best-shaded-seats-mlb',
    tag: '30-Park Table',
    icon: 'stadium' as const,
  },
  {
    title: 'Best Shaded Seats at NFL Stadiums',
    description: 'Compare all 30 NFL stadiums (32 teams) side by side: early and late shaded sidelines, canopy coverage, and translucent ETFE glare notes.',
    href: '/guide/best-shaded-seats-nfl',
    tag: '30-Stadium Table',
    icon: 'football' as const,
  },
  {
    title: 'MLB Retractable-Roof & 7 PM Twilight Glare Guide',
    description: 'Open-roof shade for all 7 MLB retractable-roof parks plus Tropicana Field, and an NREL 7:05 PM twilight sun-glare matrix across all 30 parks.',
    href: '/guide/mlb-retractable-roof-twilight-glare',
    tag: 'Roof & Twilight',
    icon: 'roof' as const,
  },
  {
    title: 'How to Avoid Sun at Baseball Games',
    description: 'Essential sun protection tips and strategies for staying cool during hot baseball games.',
    href: '/guide/avoid-sun-baseball-games',
    tag: 'Game Day Prep',
    icon: 'sun' as const,
  },
];

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'MLB & NFL Stadium Shade Guides',
  description:
    'Guides for finding shaded seats across MLB and NFL stadiums: 30-park MLB and NFL comparison tables, retractable-roof and 7 PM twilight glare matrices, seat-picking strategy, and sun-safety tips.',
  url: `${SITE_URL}/guide`,
  isPartOf: { '@id': SITE_WEBSITE_ID },
  mainEntity: {
    '@type': 'ItemList',
    name: 'MLB & NFL Stadium Shade Guides',
    numberOfItems: guides.length,
    itemListElement: guides.map((guide, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: guide.title,
      url: `${SITE_URL}${guide.href}`,
    })),
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guide` },
  ],
};

function GuideCardIcon({ icon }: { icon: 'compass' | 'stadium' | 'football' | 'roof' | 'sun' }) {
  if (icon === 'stadium') return <StadiumIcon size={20} />;
  if (icon === 'football') return <FootballIcon size={20} />;
  if (icon === 'roof') return <RoofRetractableIcon size={20} />;
  if (icon === 'sun') return <SunIcon size={20} />;
  return <CompassIcon size={20} />;
}

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={collectionJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="max-w-[1040px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">Guides</span>
        </nav>

        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-9 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <BookOpenIcon size={14} />
              <span>Shade Playbooks</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] mb-3">
              MLB &amp; NFL Stadium Shade Guides
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Data-backed shade comparison tables, retractable-roof twilight glare charts, and seating strategy for MLB and NFL stadiums.
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12" aria-label="Featured guides">
          {guides.map((guide) => (
            <article
              key={guide.href}
              className="group flex flex-col bg-white rounded-[14px] border border-slate-200 p-6 shadow-card hover:border-brand-600 hover:-translate-y-0.5 hover:shadow-elevated transition-all"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-[10px] ${
                    guide.icon === 'sun'
                      ? 'bg-sun-50 text-sun-700'
                      : 'bg-brand-50 text-brand-700'
                  }`}
                >
                  <GuideCardIcon icon={guide.icon} />
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-paper-soft text-ink-700 text-xs font-semibold">
                  {guide.tag}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold tracking-tight text-brand-900 mt-0 mb-2.5 leading-snug">
                <Link href={guide.href} className="hover:text-brand-700 transition-colors">
                  {guide.title}
                </Link>
              </h2>
              <p className="text-sm text-ink-600 leading-relaxed mb-5 flex-1">
                {guide.description}
              </p>
              <Link
                href={guide.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 group-hover:text-brand-900"
              >
                <span>Read Guide</span>
                <ArrowRightIcon size={15} />
              </Link>
            </article>
          ))}
        </section>

        <section
          className="rounded-[20px] p-8 md:p-10 text-center text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <h2 className="font-display text-2xl font-extrabold text-white mt-0 mb-2.5">
            Find the Shade at Your Stadium
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Pick your park and game to see every section in sun or shade, inning by inning.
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
