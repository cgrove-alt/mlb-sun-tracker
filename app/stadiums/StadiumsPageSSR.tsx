import React, { Suspense } from 'react';
import Link from 'next/link';
import { MLB_STADIUMS } from '../../src/data/stadiums';
import { ALL_UNIFIED_VENUES } from '../../src/data/unifiedVenues';
import { MLB_DIVISIONS, DIVISION_ORDER } from '../../src/data/mlbDivisions';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../../src/data/venueCount';
import { SafeSchema } from '../../components/SafeSchema';
import { SITE_URL, SITE_WEBSITE_ID, addressCountryForState } from '../../src/utils/pageMetadata';
import StadiumsSearch, { type SearchableVenue } from './StadiumsSearch';
import styles from './StadiumsPageSSR.module.css';

const LEAGUES = [
  { id: 'mlb', name: 'MLB', label: 'Major League Baseball', count: MLB_COUNT, unit: 'ballparks' },
  { id: 'nfl', name: 'NFL', label: 'National Football League', count: NFL_COUNT, unit: 'team guides' },
  { id: 'milb', name: 'MiLB', label: 'Minor League Baseball', count: MILB_COUNT, unit: 'parks' },
];

function formatRoofLabel(roof: string): string {
  if (roof === 'fixed') return 'Fixed Roof';
  if (roof === 'retractable') return 'Retractable';
  return 'Open Air';
}

const searchableVenues: SearchableVenue[] = ALL_UNIFIED_VENUES.map((v) => ({
  id: v.id,
  name: v.name,
  team: v.team,
  league: v.league,
  city: v.city,
  state: v.state,
  roof: v.roof || 'open',
}));

const collectionJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'All Stadium Sun Guides',
  description: `Shaded-seat guides and game-by-game sun maps across ${VENUE_COUNT} MLB, NFL, and MiLB sports venues.`,
  url: `${SITE_URL}/stadiums`,
  isPartOf: { '@id': SITE_WEBSITE_ID },
  mainEntity: {
    '@type': 'ItemList',
    name: 'MLB, NFL & MiLB Stadium Shade Guides',
    numberOfItems: MLB_STADIUMS.length,
    itemListElement: MLB_STADIUMS.map((stadium, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/stadium/${stadium.id}`,
      name: stadium.name,
      item: {
        '@type': 'StadiumOrArena',
        '@id': `${SITE_URL}/stadium/${stadium.id}#stadium`,
        name: stadium.name,
        url: `${SITE_URL}/stadium/${stadium.id}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: stadium.city,
          addressRegion: stadium.state,
          addressCountry: addressCountryForState(stadium.state),
        },
      },
    })),
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'All Stadiums', item: `${SITE_URL}/stadiums` },
  ],
};

export default function StadiumsPageSSR() {
  const divisions: Record<string, typeof MLB_STADIUMS> = {};
  for (const d of DIVISION_ORDER) divisions[d] = [];
  MLB_STADIUMS.forEach((stadium) => {
    const division = MLB_DIVISIONS[stadium.id];
    if (division && divisions[division]) {
      divisions[division].push(stadium);
    }
  });

  return (
    <div className={styles.stadiumsPage}>
      <SafeSchema schema={collectionJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className={styles.container}>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-ink-700 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span>All Stadiums</span>
        </nav>

        {/* Hero Section */}
        <section className={styles.hero}>
          <h1>All Stadium Sun Guides</h1>
          <p className={styles.lead}>
            Find the shade at {VENUE_COUNT} venues: every section, inning by inning, at the MLB
            ballparks, and which side shades first at Minor League Baseball parks and NFL stadiums.
          </p>

          <Suspense fallback={null}>
            <StadiumsSearch venues={searchableVenues} />
          </Suspense>

          <div className={styles.statsGrid}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>{VENUE_COUNT}</span>
              <span className={styles.statLabel}>Venues Covered</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>3</span>
              <span className={styles.statLabel}>Leagues (MLB, NFL, MiLB)</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>Inning-by-Inning</span>
              <span className={styles.statLabel}>MLB Section Shade Maps</span>
            </div>
          </div>
        </section>

        {/* Browse by League */}
        <section className={styles.quickLinks}>
          <h2>Browse by League</h2>
          <div className={styles.popularGrid}>
            {LEAGUES.map((league) => (
              <Link key={league.id} href={`/league/${league.id}`} className={styles.popularCard}>
                <h3>{league.name}</h3>
                <p className={styles.team}>{league.label}</p>
                <div className={styles.cardStats}>
                  <span>{league.count} {league.unit} →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Stadiums */}
        <section className={styles.quickLinks}>
          <h2>Popular Stadiums</h2>
          <div className={styles.popularGrid}>
            {['yankees', 'dodgers', 'cubs', 'redsox', 'giants'].map((id) => {
              const stadium = MLB_STADIUMS.find((s) => s.id === id);
              if (!stadium) return null;

              return (
                <Link key={id} href={`/stadium/${id}`} className={styles.popularCard}>
                  <h3>{stadium.name}</h3>
                  <p className={styles.team}>{stadium.team}</p>
                  <div className={styles.cardStats}>
                    <span>{stadium.roof === 'open' ? '☀️ Open Air' : `🏟️ ${formatRoofLabel(stadium.roof)}`}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* All MLB Stadiums by Division */}
        <section>
          <h2>All MLB Stadiums by Division</h2>

          {Object.entries(divisions).map(([division, stadiums]) => (
            <div key={division} className={styles.divisionSection}>
              <h3 className={styles.divisionTitle}>{division}</h3>
              <div className={styles.stadiumsGrid}>
                {stadiums.map((stadium) => (
                  <Link key={stadium.id} href={`/stadium/${stadium.id}`} className={styles.stadiumCard}>
                    <div className={styles.stadiumHeader}>
                      <h4>{stadium.name}</h4>
                      <span className={styles.teamBadge}>{stadium.team}</span>
                    </div>

                    <div className={styles.stadiumDetails}>
                      <div className={styles.detail}>
                        <span className={styles.label}>Location:</span>
                        <span>{stadium.city}, {stadium.state}</span>
                      </div>
                      <div className={styles.detail}>
                        <span className={styles.label}>Roof:</span>
                        <span>{formatRoofLabel(stadium.roof)}</span>
                      </div>
                      <div className={styles.detail}>
                        <span className={styles.label}>Orientation:</span>
                        <span>{stadium.orientation}°</span>
                      </div>
                    </div>

                    <div className={styles.shadeStats}>
                      <div className={styles.shadeStat}>
                        <strong>{stadium.capacity?.toLocaleString() || 'N/A'}</strong>
                        <span>Capacity</span>
                      </div>
                      <div className={styles.shadeStat}>
                        <strong>{formatRoofLabel(stadium.roof)}</strong>
                        <span>Roof Type</span>
                      </div>
                    </div>

                    <span className={styles.viewGuide}>See Shade by Game →</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* How Stadium Shade Works */}
        <section className={styles.infoSection}>
          <h2>Understanding Stadium Shade</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3>🧭 Stadium Orientation</h3>
              <p>
                Every ballpark and football field faces its own compass direction. In the afternoon,
                stands with the western sun behind them throw shade across their seats first.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>☀️ Start Time &amp; Sun Angle</h3>
              <p>
                A 1:05 PM game puts the sun high overhead so only rows beneath decks or roofs stay shaded
                early; by 4:05 PM and 7:05 PM, lower sun angles extend shade across entire baselines.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>📅 Seasonal Arc</h3>
              <p>
                Mid-June brings the highest sun and shortest shadows. Early-season spring games and
                late-season fall games receive earlier natural shade from the stands.
              </p>
            </div>
            <div className={styles.infoCard}>
              <h3>🏟️ Lidar-Backed Modeling</h3>
              <p>
                Sun positions use NREL&apos;s Solar Position Algorithm and USGS lidar stand geometry at 24
                MLB parks, with High, Medium, or Low confidence labels on every MLB section.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
