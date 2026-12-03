import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../components/SafeSchema';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../src/data/shadeDataVerified';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../../src/data/venueCount';
import { buildPageMetadata, SITE_URL } from '../../src/utils/pageMetadata';
import { ArrowRightIcon, ChevronRightIcon, HelpCircleIcon } from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'FAQ — Stadium Shade & Seating Questions | The Shadium',
  description: 'Answers to common questions about finding shaded seats at MLB, MiLB, and NFL venues, using The Shadium, and understanding sun exposure at games.',
  path: '/faq',
});

const faqs = [
  {
    category: 'Finding Shaded Seats',
    questions: [
      {
        q: 'How do I find seats in the shade at a stadium?',
        a: 'Pick your venue and game. At every MLB ballpark the map shows each section in sun or shade through the game, inning by inning, and lists the sections with the most shade. At MiLB and NFL venues the guide and game lookup show which side or sideline shades first.',
      },
      {
        q: 'Which stadiums have the most shaded seats?',
        a: "A fixed roof shades every seat, and so does a retractable roof when it is closed. At open-air parks the surest shade is under upper decks, canopies, and roofs; each MLB park's map shows which rows they cover.",
      },
      {
        q: 'Do shaded seats cost more?',
        a: 'Not necessarily. Shade depends on time of day and stadium orientation, not ticket pricing. Some affordable seats beneath a roof or deck offer full-game shade, while expensive field-level seats can sit in direct sun.',
      },
      {
        q: "What's the best time to avoid sun at baseball games?",
        a: 'Evening games starting at 7 PM or later have minimal sun exposure because the sun sets early in the game. For afternoon starts, 4 PM games shade faster than 1 PM starts, when the sun is highest overhead.',
      },
      {
        q: 'How do I know which side of the stadium gets shade first?',
        a: "There is no single rule: it depends on which way the park faces and when the game starts. In the afternoon the sun moves to the west, so the stands with the sun behind them shade first. Each MLB park's map shows it for your game.",
      },
    ],
  },
  {
    category: 'Using The Shadium',
    questions: [
      {
        q: "How accurate are The Shadium's shade predictions?",
        a: "The sun's position comes from NREL's Solar Position Algorithm. At 24 MLB parks the stands, decks and roofs are measured from USGS lidar scans; at the rest they are estimated. Each section's answer is labelled High, Medium or Low confidence, by whether it still holds if those measurements are off.",
      },
      {
        q: 'Which venues does The Shadium cover?',
        a: `The Shadium covers ${VENUE_COUNT} venues across three leagues — all ${MLB_COUNT} MLB ballparks, ${MILB_COUNT} Minor League Baseball parks, and ${NFL_COUNT} NFL team guides across 30 stadiums. Every MLB ballpark has a section-by-section shade map; MiLB and NFL pages include game-time shade lookups by sideline or side of the park.`,
      },
      {
        q: 'Can I share a link to a specific game and section?',
        a: 'Yes. On any MLB ballpark page, pick your game and tap a section, then click "Share this section" to copy a direct link to that exact game and section to send to friends or save for ticket shopping.',
      },
      {
        q: 'Does The Shadium account for weather and clouds?',
        a: 'The MLB section map models a clear sky so you can see the structural sun and shade pattern of the stands regardless of forecast changes. The full stadium finder (used for NFL and MiLB venues) also displays live Open-Meteo cloud cover, temperature, and UV forecasts for games within 7 days.',
      },
      {
        q: 'Is The Shadium free to use?',
        a: 'Yes, The Shadium is completely free with no sign-up or payment required. We built it to help baseball, football, and minor league fans stay comfortable at games.',
      },
    ],
  },
  {
    category: 'Stadium-Specific Information',
    questions: [
      {
        q: 'What about stadiums with retractable roofs?',
        a: 'At retractable-roof parks (such as T-Mobile Park, Daikin Park, Chase Field, Globe Life Field, loanDepot park, American Family Field, and Rogers Centre), our map models the roof open. When closed, the seating bowl is shaded; teams decide roof status on game day.',
      },
      {
        q: 'Do covered or domed stadiums still have sun glare?',
        a: 'Some domed and retractable-roof venues have translucent roofs or large windows. For example, Daikin Park has large left-field windows, AT&T Stadium has a massive west end-zone glass wall, and SoFi Stadium and U.S. Bank Stadium use translucent ETFE roofs that let filtered sunlight or low-angle rays through.',
      },
      {
        q: 'Which sections typically have overhead coverage?',
        a: 'Back rows of lower, field, and club levels often sit beneath the overhang of the deck above them. Upper-deck sections (300–400 level) have no deck above them and are only covered where a stadium roof or canopy extends over the back rows.',
      },
      {
        q: 'How does stadium orientation affect shade?',
        a: "Stadium orientation significantly impacts shade patterns. Most MLB ballparks face roughly northeast to keep setting sun out of batters' eyes, but individual parks vary widely — from nearly due north (Coors Field, Petco Park) to southeast (Truist Park, Comerica Park) — which shifts which baseline shades first.",
      },
    ],
  },
  {
    category: 'Planning Your Visit',
    questions: [
      {
        q: 'How far in advance can I check shade patterns?',
        a: "As far ahead as you like: the sun's path is known years in advance, so you can check any game as soon as it is on the schedule or enter any custom date and start time.",
      },
      {
        q: 'Should I still bring sun protection to shaded seats?',
        a: 'Yes. Shade shifts as the sun moves across the sky, and reflected UV rays off concrete and open walkways can still cause sunburn. Bring sunscreen, sunglasses, and a hat for day games.',
      },
      {
        q: "What if I can't get shaded seats?",
        a: 'Apply broad-spectrum SPF 30+ sunscreen 30 minutes before first pitch and reapply every 2 hours, wear a hat and breathable light clothing, hydrate regularly, and take breaks on covered concourses between innings.',
      },
      {
        q: 'Do night games ever have sun issues?',
        a: 'Games starting at 7 PM rarely have prolonged sun issues, though 6 PM–7 PM summer starts can still have low western glare in the first inning or two before sunset, especially in right field and east-facing stands.',
      },
    ],
  },
  {
    category: 'Technical Questions',
    questions: [
      {
        q: 'How does The Shadium calculate shade?',
        a: "We compute the sun's azimuth and elevation for the game's date, time, and coordinates using NREL's Solar Position Algorithm, then trace shadows cast by stands, decks, and roofs over each section's rows. At 24 MLB parks those structures are measured from USGS lidar scans.",
      },
      {
        q: 'Why do shade patterns change throughout the season?',
        a: "The sun's arc changes with the seasons. Mid-June games have the highest sun angle and shortest shadows, while April, September, and fall NFL games have much lower sun angles and longer shadows.",
      },
      {
        q: 'Does The Shadium account for daylight saving time?',
        a: "Yes, all game times are automatically converted using each stadium's IANA timezone, including spring and fall daylight saving transitions and non-DST venues like Chase Field and State Farm Stadium in Arizona.",
      },
      {
        q: 'Can I use The Shadium offline?',
        a: 'Once loaded, previously visited pages and cached venue calculations remain accessible even with spotty stadium cell reception.',
      },
    ],
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  dateModified: SHADE_DATA_VERIFIED_ISO,
  mainEntity: faqs.flatMap((category) =>
    category.questions.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  ),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${SITE_URL}/faq` },
  ],
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={faqSchema} />
      <SafeSchema schema={breadcrumbSchema} />
      <div className="max-w-[920px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">FAQ</span>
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
              <HelpCircleIcon size={14} />
              <span>Help Center</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              Frequently Asked Questions
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Everything you need to know about finding seats in the shade across
              MLB, MiLB, and NFL venues and using The Shadium to plan a cooler visit.
            </p>
            <p className="mt-4 mb-0 text-xs text-slate-200 tabular-nums">
              Last updated:{' '}
              <time dateTime={SHADE_DATA_VERIFIED_ISO} className="font-semibold text-white">
                {SHADE_DATA_VERIFIED_LABEL}
              </time>
            </p>
          </div>
        </section>

        <article className="guide-prose bg-white rounded-[14px] border border-slate-200 p-6 md:p-8 shadow-card mb-8">
          <div className="faq-toc">
            <h2>Quick Navigation</h2>
            <ul>
              {faqs.map((category, index) => (
                <li key={index}>
                  <a href={`#${category.category.toLowerCase().replace(/\s+/g, '-')}`}>
                    {category.category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {faqs.map((category, categoryIndex) => (
            <section key={categoryIndex} id={category.category.toLowerCase().replace(/\s+/g, '-')}>
              <h2>{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((item, questionIndex) => (
                  <div
                    key={questionIndex}
                    className="rounded-[12px] border border-slate-200 bg-canvas p-5"
                  >
                    <h3 className="mt-0 mb-2 text-brand-900">{item.q}</h3>
                    <p className="mb-0 text-ink-700">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section>
            <h2>Related Resources</h2>
            <ul>
              <li>
                <Link href="/guide/how-to-find-shaded-seats" className="text-brand-700 font-medium hover:underline">
                  Complete Guide to Finding Shaded Seats
                </Link>
              </li>
              <li>
                <Link href="/guide/best-shaded-seats-mlb" className="text-brand-700 font-medium hover:underline">
                  Best Shaded Seats at MLB Ballparks
                </Link>
              </li>
              <li>
                <Link href="/guide/avoid-sun-baseball-games" className="text-brand-700 font-medium hover:underline">
                  How to Avoid Sun at Baseball Games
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
            Still Have Questions?
          </h2>
          <p className="text-slate-200 max-w-lg mx-auto mb-6">
            Can&apos;t find what you&apos;re looking for? Check out our guides or
            use The Shadium to explore shade options for your specific game.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/guide"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[10px] border border-white/35 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              <span>Read Our Guides</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[10px] bg-white text-brand-900 font-semibold text-sm hover:bg-brand-50 transition-colors shadow-sm"
            >
              <span>Find Shaded Seats</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
