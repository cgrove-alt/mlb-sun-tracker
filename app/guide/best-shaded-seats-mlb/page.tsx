import { Metadata } from 'next';
import Link from 'next/link';
import { MLB_STADIUMS, type Stadium } from '../../../src/data/stadiums';
import { getStadiumStructure } from '../../../src/data/stadiumStructures';
import { dayGameShadeSides, shadeSides } from '../../../src/utils/shadeSide';
import { stadiumLocalToUTC } from '../../../src/utils/stadiumTime';
import { compassPoint } from '../../../src/utils/compass';
import { SafeSchema } from '../../../components/SafeSchema';
import { buildPageMetadata, SITE_URL } from '../../../src/utils/pageMetadata';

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

const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to Find the Best Shaded Seats at an MLB Ballpark',
  description: 'Find the seats that stay in the shade for your game at any MLB ballpark.',
  totalTime: 'PT5M',
  step: [
    {
      '@type': 'HowToStep',
      position: 1,
      name: 'Pick Your Park and Game',
      text: 'Open your ballpark\'s page on The Shadium and pick your game. The map shows every section in sun or shade, every half hour, labelled by inning.',
    },
    {
      '@type': 'HowToStep',
      position: 2,
      name: 'Look for Covered Rows',
      text: 'Rows under a deck or roof stay shaded all game. They show as shaded on the map even when the sun is high.',
    },
    {
      '@type': 'HowToStep',
      position: 3,
      name: 'Pick the Side With the Sun Behind It',
      text: 'In the afternoon the sun moves to the west, so the stands with the sun behind them shade first, from the back rows forward.',
    },
    {
      '@type': 'HowToStep',
      position: 4,
      name: 'Check the Most-Shade List',
      text: 'The map lists the sections with the most shade over your game, one from each seating area, leaving out Low-confidence answers.',
    },
    {
      '@type': 'HowToStep',
      position: 5,
      name: 'Read the Confidence Label',
      text: 'Each section\'s answer is labelled High, Medium or Low confidence. If shade matters, prefer a section labelled High.',
    },
    {
      '@type': 'HowToStep',
      position: 6,
      name: 'Plan for the Roof',
      text: 'At retractable-roof parks the map shows the roof open. With it closed, every seat is shaded; teams decide on the day.',
    },
  ],
};

function formatRoof(roof: Stadium['roof']): string {
  if (roof === 'fixed') return 'Fixed Roof';
  if (roof === 'retractable') return 'Retractable';
  return 'Open Air';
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
        roofLabel: formatRoof(stadium.roof),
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
    <div className="guide-page">
      <SafeSchema schema={howToJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="guide-container" style={{ maxWidth: 1120 }}>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-ink-700 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/guide" className="hover:underline">Guides</Link>
          <span aria-hidden="true">/</span>
          <span>Best Shaded Seats at MLB Ballparks</span>
        </nav>

        <div className="flex min-w-0 items-center justify-between py-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-balance font-semibold text-ink-800 text-[clamp(1.75rem,2vw+1rem,2.5rem)] break-words">
              Best Shaded Seats at MLB Ballparks
            </h1>
            <p className="text-base text-ink-700 mt-2 max-w-prose">
              Where the shade falls depends on each ballpark&apos;s compass orientation, roof, overhangs,
              and game start time. Compare all {MLB_STADIUMS.length} MLB ballparks below, then open your
              park&apos;s page to see every section in sun or shade for your exact game.
            </p>
          </div>
        </div>

        <article className="prose prose-slate stack" style={{ maxWidth: 'none' }}>
          <section>
            <h2>All {MLB_STADIUMS.length} MLB Ballparks: Shade Quick-Reference Table</h2>
            <p>
              Day-game and 4:05 PM shade sides are computed from each park&apos;s surveyed compass
              orientation using NREL&apos;s Solar Position Algorithm. Retractable-roof parks are shown
              with the roof open — when closed, every seat is out of direct sun.
            </p>
            <div style={{ overflowX: 'auto', margin: '1rem 0 1.5rem' }}>
              <table
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: '0.9rem',
                  minWidth: 760,
                  background: '#ffffff',
                }}
              >
                <thead>
                  <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>Ballpark</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>Team</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>Roof</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>Orientation</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>1:05 PM Earliest Shade</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>4:05 PM Earliest Shade</th>
                    <th scope="col" style={{ padding: '0.65rem 0.75rem', borderBottom: '2px solid #cbd5e1' }}>Covered / Overhang Tiers</th>
                  </tr>
                </thead>
                <tbody>
                  {parkRows.map(({ stadium, roofLabel, orientationLabel, dayText, lateText, coveredTiers }) => (
                    <tr key={stadium.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                      <th scope="row" style={{ padding: '0.65rem 0.75rem', textAlign: 'left', fontWeight: 600 }}>
                        <Link href={`/stadium/${stadium.id}`} style={{ textDecoration: 'underline' }}>
                          {stadium.name}
                        </Link>
                        <div style={{ fontSize: '0.78rem', fontWeight: 400, color: '#475569' }}>
                          {stadium.city}, {stadium.state}
                        </div>
                      </th>
                      <td style={{ padding: '0.65rem 0.75rem' }}>{stadium.team}</td>
                      <td style={{ padding: '0.65rem 0.75rem', whiteSpace: 'nowrap' }}>{roofLabel}</td>
                      <td style={{ padding: '0.65rem 0.75rem', whiteSpace: 'nowrap' }}>{orientationLabel}</td>
                      <td style={{ padding: '0.65rem 0.75rem' }}>{dayText}</td>
                      <td style={{ padding: '0.65rem 0.75rem' }}>{lateText}</td>
                      <td style={{ padding: '0.65rem 0.75rem' }}>{coveredTiers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
            <div className="stadium-shade-card" style={{ padding: '1rem 1.25rem' }}>
              <h3>Every section, every game</h3>
              <p>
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

          <section className="cta-section">
            <h2>Find the Shade for Your Game</h2>
            <p>
              Pick your park and game to see every section in sun or shade.
            </p>
            <Link href="/" className="cta-btn">
              Find Shaded Seats →
            </Link>
          </section>

          <section>
            <h2>Additional Resources</h2>
            <ul>
              <li><Link href="/guide/how-to-find-shaded-seats">How to Find Shaded Seats Guide</Link></li>
              <li><Link href="/guide/avoid-sun-baseball-games">How to Avoid Sun at Baseball Games</Link></li>
              <li><Link href="/stadiums">Browse All Stadium Guides (MLB, NFL &amp; MiLB)</Link></li>
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}
