import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../../components/SafeSchema';
import { SHADE_DATA_VERIFIED_ISO } from '../../../src/data/shadeDataVerified';
import {
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import { ArrowRightIcon, ChevronRightIcon, CompassIcon } from '../../../src/components/Icons';

const PAGE_URL = `${SITE_URL}/guide/how-to-find-shaded-seats`;

const GUIDE_FAQS = [
  {
    question: 'Do shaded seats cost more?',
    answer:
      'Not necessarily. Shade depends on time of day and stadium orientation, not ticket pricing. An expensive field-level seat can be in the sun all game while a cheaper one under a deck is shaded.',
  },
  {
    question: 'How accurate are shade predictions?',
    answer:
      "The sun's position is calculated with NREL's Solar Position Algorithm. At 24 MLB parks the stands, decks and roofs are measured from USGS lidar scans, and each section's answer carries a High, Medium or Low confidence label.",
    linkHref: '/how-it-works',
    linkPrefix: ' See ',
    linkLabel: 'how it works',
  },
  {
    question: 'What if my section gets partial shade?',
    answer:
      'The map marks a section Partial shade when only some of its rows are shaded at that point in the game. Tap the section to see how its shade changes through the game.',
  },
] as const;

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Find Shaded Seats at Baseball Games',
  description:
    'Complete guide to finding seats in the shade at MLB stadiums. Learn how to avoid sun exposure, pick the best shaded sections, and stay cool during baseball games.',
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

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: GUIDE_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guide` },
    { '@type': 'ListItem', position: 3, name: 'How to Find Shaded Seats', item: PAGE_URL },
  ],
};

export const metadata: Metadata = buildPageMetadata({
  title: 'How to Find Shaded Seats at Baseball Games | The Shadium',
  description: 'Complete guide to finding seats in the shade at MLB stadiums. Learn how to avoid sun exposure, pick the best shaded sections, and stay cool during baseball games.',
  path: '/guide/how-to-find-shaded-seats',
  ogType: 'article',
  keywords: ['seats in the shade', 'shaded seats baseball', 'how to find shade at stadium', 'MLB shade guide', 'avoid sun at baseball game'],
});

export default function HowToFindShadedSeatsPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={articleJsonLd} />
      <SafeSchema schema={faqJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="max-w-[860px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <Link href="/guide" className="font-medium hover:text-brand-700 hover:underline">Guides</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">How to Find Shaded Seats</span>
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
              <span>Seating Strategy</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              How to Find Shaded Seats at Baseball Games
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Sitting in direct sunlight during a baseball game can turn an enjoyable experience into an uncomfortable one.
              Here&apos;s your comprehensive guide to finding seats in the shade at MLB stadiums.
            </p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card mb-8">
          <section>
            <h2>Why Finding Shaded Seats Matters</h2>
            <ul>
              <li><strong>Health Protection:</strong> Avoid harmful UV exposure during 2.5–3 hour games</li>
              <li><strong>Comfort:</strong> Stay cool and enjoy the game without overheating</li>
              <li><strong>Better Views:</strong> No sun glare affecting your view of the action</li>
              <li><strong>Family-Friendly:</strong> Essential for bringing children or older fans</li>
            </ul>
          </section>

          <section>
            <h2>Quick Tips for Finding Shade</h2>
            <ol>
              <li><strong>Check Game Time:</strong> Day games have more sun exposure than evening games</li>
              <li><strong>Know Your Stadium:</strong> Each ballpark has unique shade patterns based on orientation</li>
              <li><strong>Consider the Season:</strong> Sun angle changes throughout the baseball season</li>
              <li><strong>Look for Covered Rows:</strong> A level&apos;s name doesn&apos;t tell you which rows sit under a deck; the map does</li>
              <li><strong>Skip the Rules of Thumb:</strong> &quot;Sit on the first-base side&quot; is right at some parks and wrong at others</li>
            </ol>
          </section>

          <section>
            <h2>What Game Time Tells You</h2>
            <h3>Day Games (1:00 PM starts)</h3>
            <ul>
              <li>The sun is high, so the shade at first pitch is mostly under decks and roofs</li>
              <li>As the afternoon goes on, shade spreads across the stands with the sun behind them</li>
              <li>Check your section on the map to see when the shade reaches it</li>
            </ul>

            <h3>Evening Games (7:00 PM starts)</h3>
            <ul>
              <li>Low western sun may still create glare before sunset</li>
              <li>Check the actual sunset time for the game date</li>
              <li>Once the sun sets, every seat is out of it</li>
            </ul>
          </section>

          <section>
            <h2>Stadium-Specific Shade Patterns</h2>
            <p>
              Every MLB stadium faces a different way, and its decks and roofs decide how far the shade
              reaches. The Shadium&apos;s map for each park shows every section in sun or shade for your game.
            </p>

            <div className="cta-box">
              <h3 className="mt-0">Find Your Stadium&apos;s Shade</h3>
              <p>Pick your park and game to see which sections are in the shade, inning by inning.</p>
              <Link href="/" className="cta-button">
                <span>Find Shaded Seats</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </section>

          <section>
            <h2>Additional Sun Protection Tips</h2>
            <ul>
              <li>Bring sunscreen even if you expect shade</li>
              <li>Wear a hat and sunglasses</li>
              <li>Stay hydrated throughout the game</li>
              <li>Consider bringing a small umbrella (check stadium policies)</li>
              <li>Arrive early to claim shaded spots in general admission areas</li>
            </ul>
          </section>

          <section>
            <h2>Frequently Asked Questions</h2>

            {GUIDE_FAQS.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>
                  {item.answer}
                  {'linkHref' in item && (
                    <>
                      {item.linkPrefix}
                      <Link href={item.linkHref} className="text-brand-700 font-medium hover:underline">
                        {item.linkLabel}
                      </Link>
                      .
                    </>
                  )}
                </p>
              </div>
            ))}
          </section>

          <section>
            <h2>Related Guides</h2>
            <ul>
              <li><Link href="/guide/best-shaded-seats-mlb" className="text-brand-700 font-medium hover:underline">Best Shaded Seats at All 30 MLB Ballparks (Comparison Table)</Link></li>
              <li><Link href="/guide/mlb-retractable-roof-twilight-glare" className="text-brand-700 font-medium hover:underline">MLB Retractable-Roof &amp; 7 PM Twilight Sun-Glare Guide</Link></li>
              <li><Link href="/guide/best-shaded-seats-nfl" className="text-brand-700 font-medium hover:underline">Best Shaded Seats at All 30 NFL Stadiums (32 Teams)</Link></li>
              <li><Link href="/guide/avoid-sun-baseball-games" className="text-brand-700 font-medium hover:underline">How to Avoid Sun at Baseball Games</Link></li>
              <li><Link href="/how-it-works" className="text-brand-700 font-medium hover:underline">How It Works: Our Shade Methodology</Link></li>
              <li><Link href="/guide" className="text-brand-700 font-medium hover:underline">View All Guides</Link></li>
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
            Ready to Find Your Seats?
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Pick your game to see the shade, and bring sun protection for the innings before it arrives.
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
