import { Metadata } from 'next';
import Link from 'next/link';
import { SafeSchema } from '../../../components/SafeSchema';
import { buildPageMetadata, SITE_URL } from '../../../src/utils/pageMetadata';

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Avoid Sun at Baseball Games',
  description: 'A complete guide to sun protection and staying comfortable during MLB baseball games, including how to choose shaded seats and what gear to bring.',
  totalTime: 'PT10M',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Choose Your Game Time Wisely',
      text: 'Evening games (7 PM) have minimal sun exposure. Late afternoon starts (4 PM) see shade spread across the stands as the sun drops. Day games (1 PM) have the highest sun angle and require the most planning.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Pick a Shaded Section for Your Park and Game',
      text: 'Use The Shadium\'s map for your exact stadium, date, and start time. Rows under a deck or roof stay shaded all game, and each park\'s orientation determines which stands shade first as the afternoon sun moves west.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Check the UV Index and Weather Forecast',
      text: 'A UV index above 3 requires sun protection. Cloud cover can provide natural relief, while high heat and humidity raise heat-illness risk even in partial shade.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Pack Essential Sun Protection Gear',
      text: 'Bring SPF 30+ broad-spectrum sunscreen, a wide-brimmed hat, UV-blocking sunglasses, breathable light clothing, and a stadium-approved water bottle. Apply sunscreen 30 minutes before first pitch.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Reapply Sunscreen Every 2 Hours',
      text: 'Sunscreen wears off with sweat and time. Reapply every 2 hours — roughly once around the middle innings of a 2.5-to-3-hour baseball game — and drink water consistently.',
    },
    {
      '@type': 'HowToStep',
      position: 6,
      name: 'Take Shade Breaks on the Concourse',
      text: 'Between innings, covered concourses and indoor team stores offer full shade and airflow. Use these breaks to cool down, reapply sunscreen, and rehydrate.',
    },
  ],
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/guide` },
    { '@type': 'ListItem', position: 3, name: 'Avoid Sun at Baseball Games', item: `${SITE_URL}/guide/avoid-sun-baseball-games` },
  ],
};

export const metadata: Metadata = buildPageMetadata({
  title: 'How to Avoid Sun at Baseball Games | The Shadium',
  description: 'Essential tips for avoiding sun exposure at baseball stadiums. Learn how to stay cool, pick shaded seats for your game, and protect yourself at MLB ballparks.',
  path: '/guide/avoid-sun-baseball-games',
  ogType: 'article',
  keywords: ['avoid sun baseball', 'sun protection stadium', 'baseball game shade tips', 'stay cool baseball game', 'MLB sun exposure'],
});

export default function AvoidSunBaseballGamesPage() {
  return (
    <div className="guide-page">
      <SafeSchema schema={howToJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="guide-container">
        <nav className="flex flex-wrap items-center gap-3 text-sm text-ink-700 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/guide" className="hover:underline">Guides</Link>
          <span aria-hidden="true">/</span>
          <span>Avoid Sun at Baseball Games</span>
        </nav>

        <div className="flex min-w-0 items-center justify-between py-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-balance font-semibold text-ink-800 text-[clamp(1.75rem,2vw+1rem,2.5rem)] break-words">
              How to Avoid Sun at Baseball Games
            </h1>
            <p className="text-base text-ink-700 mt-2 max-w-prose">
              Spending 2.5 to 3 hours in direct sunlight at a summer day game can lead to sunburn, dehydration,
              and heat exhaustion. Here&apos;s your complete guide to staying safe and comfortable.
            </p>
          </div>
        </div>

        <article className="prose prose-slate max-w-prose stack">
          <section>
            <h2>The Sun Exposure Challenge</h2>
            <p>
              Baseball games are uniquely challenging for sun protection:
            </p>
            <ul>
              <li>MLB games average about 2 hours 38 minutes, plus pregame arrival and batting practice</li>
              <li>Most open-air stadiums have limited overhead roof coverage</li>
              <li>Peak UV hours (10 AM – 4 PM) overlap directly with afternoon games</li>
              <li>Concrete concourses and seats reflect heat and UV rays</li>
              <li>Limited shade movement once seated in open rows</li>
            </ul>
          </section>

          <section>
            <h2>Pre-Game Planning</h2>

            <h3>1. Choose Your Game Time Wisely</h3>
            <ul>
              <li><strong>Evening games (7 PM):</strong> Minimal sun exposure as sunset arrives early</li>
              <li><strong>Late afternoon (4 PM):</strong> Shade spreads across the stands as the sun drops west</li>
              <li><strong>Day games (1 PM):</strong> Highest sun angle — check your section before buying tickets</li>
            </ul>

            <h3>2. Pick a Shaded Section</h3>
            <p>Use The Shadium&apos;s map for your park and game to see which sections are in the shade, inning by inning.</p>
            <ul>
              <li>Rows under a deck or roof stay shaded all game; a level&apos;s name doesn&apos;t tell you which rows those are</li>
              <li>At retractable-roof parks the map shows the roof open, so check the team&apos;s roof plans close to game time</li>
              <li>If avoiding the sun matters, prefer a section whose answer is labelled High confidence</li>
            </ul>

            <h3>3. Check the Weather</h3>
            <ul>
              <li>Cloud cover can provide natural relief from direct rays</li>
              <li>High temperatures and humidity increase heat stress even in partial shade</li>
              <li>UV index above 3 requires sunscreen and eye protection</li>
            </ul>
          </section>

          <section>
            <h2>Essential Sun Protection Gear</h2>

            <h3>Must-Have Items</h3>
            <ul>
              <li><strong>Sunscreen:</strong> SPF 30+ broad spectrum, reapplied every 2 hours</li>
              <li><strong>Hat:</strong> Wide-brimmed hat or cap with neck protection</li>
              <li><strong>Sunglasses:</strong> UV-blocking lenses</li>
              <li><strong>Light clothing:</strong> Breathable, light-colored UPF or cotton fabric</li>
              <li><strong>Water:</strong> Stay hydrated (check stadium policy on factory-sealed or refillable bottles)</li>
            </ul>

            <h3>Extra Cooling Gear</h3>
            <ul>
              <li><strong>Cooling towel:</strong> Wet and drape around your neck on hot summer days</li>
              <li><strong>Portable handheld fan:</strong> Battery-operated airflow in still seats</li>
              <li><strong>Lip balm with SPF:</strong> Easy to forget during long day games</li>
              <li><strong>Zinc oxide:</strong> Extra protection for nose, ears, and cheekbones</li>
            </ul>
          </section>

          <section>
            <h2>Stadium Strategies</h2>

            <h3>Finding Shade at Any Stadium</h3>
            <ol>
              <li><strong>Arrive early:</strong> Scout covered concourse viewing spots near your section</li>
              <li><strong>Concourse breaks:</strong> Take brief cooling breaks between innings</li>
              <li><strong>Covered concessions:</strong> Eat and cool down in shaded concourse or indoor club areas</li>
              <li><strong>Cooling stations:</strong> Many parks offer misting fans or air-conditioned first-aid lounges</li>
            </ol>

            <h3>Seat Selection Tips</h3>
            <ul>
              <li>Aisle seats allow easier movement to covered concourses</li>
              <li>Back rows of lower and club decks sit under the deck above and shade earliest</li>
              <li>Outfield bleachers usually have zero overhead cover during day games</li>
              <li>Compare all 30 MLB parks in our <Link href="/guide/best-shaded-seats-mlb">MLB Shaded Seats Comparison Table</Link></li>
            </ul>
          </section>

          <section>
            <h2>During the Game</h2>

            <h3>Sun Safety Timeline</h3>
            <ul>
              <li><strong>30 minutes before first pitch:</strong> Apply SPF 30+ broad-spectrum sunscreen thoroughly</li>
              <li><strong>3rd inning:</strong> Hydration check and hat/sunglasses check</li>
              <li><strong>5th–6th inning (~2 hours in):</strong> Reapply sunscreen and take a brief concourse shade break</li>
              <li><strong>7th inning stretch:</strong> Refill water and check kids or older fans for heat fatigue</li>
            </ul>

            <h3>Warning Signs</h3>
            <p>Move to air-conditioned shade or first aid immediately if experiencing:</p>
            <ul>
              <li>Dizziness or lightheadedness</li>
              <li>Excessive sweating or suddenly stopped sweating</li>
              <li>Nausea or headache</li>
              <li>Rapid heartbeat</li>
              <li>Skin feeling hot, red, and dry</li>
            </ul>
          </section>

          <section>
            <h2>Family Considerations</h2>

            <h3>Children</h3>
            <ul>
              <li>Overheat faster than adults — prioritize covered rows for summer day games</li>
              <li>Reapply sunscreen every 2 hours or after heavy sweating</li>
              <li>Bring a wet cooling towel and plenty of water</li>
              <li>Take shaded concourse walks around the middle innings</li>
            </ul>

            <h3>Older Fans</h3>
            <ul>
              <li>Higher risk of heat-related illness in humid afternoon heat</li>
              <li>Prioritize covered seating or evening start times</li>
              <li>Locate the nearest elevator, water fountain, and indoor club/first-aid room on arrival</li>
            </ul>
          </section>

          <section className="tips-section">
            <h2>Practical Tips from Regular Ballpark Fans</h2>
            <ul>
              <li>Check whether your ballpark permits factory-sealed or frozen water bottles — they stay cold into the late innings</li>
              <li>Bring a light towel to sit on if plastic or metal seats have been baking in direct sun</li>
              <li>Use The Shadium&apos;s inning slider before buying resale tickets so you know when shade reaches your exact section</li>
              <li>Pick aisle seats near covered walkways if you&apos;re attending with young kids</li>
            </ul>
          </section>

          <div className="cta-section">
            <h2>Plan Your Shaded Experience</h2>
            <p>
              Don&apos;t let sun exposure ruin your baseball experience. Use The Shadium to find shaded
              seats for any MLB game.
            </p>
            <Link href="/" className="cta-btn">
              Find Shaded Seats Now →
            </Link>
          </div>

          <section>
            <h2>Related Guides</h2>
            <ul>
              <li><Link href="/guide/best-shaded-seats-mlb">Best Shaded Seats at MLB Ballparks</Link></li>
              <li><Link href="/guide/how-to-find-shaded-seats">How to Find Shaded Seats</Link></li>
              <li><Link href="/guide">View All Guides</Link></li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
