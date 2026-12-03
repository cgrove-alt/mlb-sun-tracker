import React, { Suspense } from 'react';
import Link from 'next/link';
import { MLB_STADIUMS } from '../../src/data/stadiums';
import { ALL_UNIFIED_VENUES, type UnifiedVenue } from '../../src/data/unifiedVenues';
import { MLB_DIVISIONS, DIVISION_ORDER } from '../../src/data/mlbDivisions';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../../src/data/venueCount';
import { SafeSchema } from '../../components/SafeSchema';
import { VenueIconSprite, VenueSpriteIcon, roofIconName } from '../../components/VenueIconSprite';
import { SITE_URL, SITE_WEBSITE_ID, addressCountryForState } from '../../src/utils/pageMetadata';
import {
  BaseballIcon,
  CalendarIcon,
  ChevronRightIcon,
  CompassIcon,
  FootballIcon,
  StadiumIcon,
  SunIcon,
} from '../../src/components/Icons';
import StadiumsSearch, { type SearchableVenue } from './StadiumsSearch';
import styles from './StadiumsPageSSR.module.css';

const LEAGUES = [
  { id: 'mlb', name: 'MLB', label: 'Major League Baseball', count: MLB_COUNT, unit: 'ballparks' },
  { id: 'nfl', name: 'NFL', label: 'National Football League', count: NFL_COUNT, unit: 'team guides' },
  { id: 'milb', name: 'MiLB', label: 'Minor League Baseball', count: MILB_COUNT, unit: 'parks' },
] as const;

/**
 * Featured NFL & MiLB venues rendered as plain SSR links so crawlers discover
 * non-MLB venue pages directly from /stadiums (the full 182-venue search is a
 * client-only component inside <Suspense fallback={null}>).
 */
const FEATURED_NFL_IDS = [
  'lambeau-field',
  'geha-field-arrowhead',
  'at-t-stadium',
  'sofi-stadium-rams',
  'metlife-stadium-giants',
  'lincoln-financial-field',
  'highmark-stadium',
  'soldier-field',
  'hard-rock-stadium',
  'empower-field',
  'levis-stadium',
  'lumen-field',
] as const;

const FEATURED_MILB_IDS = [
  'durham-bulls',
  'las-vegas-aviators',
  'sacramento-river-cats',
  'round-rock-express',
  'nashville-sounds',
  'worcester-red-sox',
  'charlotte-knights',
  'columbus-clippers',
  'indianapolis-indians',
  'salt-lake-bees',
  'st-paul-saints',
  'buffalo-bisons',
] as const;

function pickVenues(ids: readonly string[]): UnifiedVenue[] {
  return ids
    .map((id) => ALL_UNIFIED_VENUES.find((v) => v.id === id))
    .filter((v): v is UnifiedVenue => Boolean(v));
}

export const FEATURED_NFL_VENUES = pickVenues(FEATURED_NFL_IDS);
export const FEATURED_MILB_VENUES = pickVenues(FEATURED_MILB_IDS);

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
  description: `Directory of ${VENUE_COUNT} MLB, NFL, and MiLB stadium sun and shade guides, featuring all ${MLB_COUNT} Major League Baseball ballparks plus league hubs for ${NFL_COUNT} NFL team guides and ${MILB_COUNT} Minor League Baseball parks.`,
  url: `${SITE_URL}/stadiums`,
  isPartOf: { '@id': SITE_WEBSITE_ID },
  hasPart: LEAGUES.map((league) => ({
    '@type': 'CollectionPage',
    name: `${league.label} (${league.name}) Stadium Shade Guides`,
    url: `${SITE_URL}/league/${league.id}`,
  })),
  mainEntity: {
    '@type': 'ItemList',
    name: `Featured MLB Ballpark Shade Guides (All ${MLB_STADIUMS.length} Parks)`,
    description: `All ${MLB_STADIUMS.length} Major League Baseball ballparks listed on this directory page by division.`,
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
      <VenueIconSprite />

      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/" className={styles.breadcrumbLink}>Home</Link>
          <ChevronRightIcon size={14} className={styles.breadcrumbSep} />
          <span className={styles.breadcrumbCurrent}>All Stadiums</span>
        </nav>

        {/* Unified Stadium Shade Navy Hero Band */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.heroEyebrow}>Complete Venue Directory</span>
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
                <span className={styles.statLabel}>Venues</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>3</span>
                <span className={styles.statLabel}>Leagues</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>{MLB_COUNT}</span>
                <span className={styles.statLabel}>MLB Shade Maps</span>
              </div>
            </div>
          </div>
        </section>

        {/* Browse by League */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <h2>Browse by League</h2>
            <p className={styles.sectionLead}>
              Jump straight to league-wide shade directories and game-time lookup tools.
            </p>
          </div>
          <div className={styles.leagueGrid}>
            {LEAGUES.map((league) => {
              const badgeClass =
                league.id === 'nfl'
                  ? styles.leagueIconNfl
                  : league.id === 'milb'
                    ? styles.leagueIconMilb
                    : styles.leagueIconMlb;
              return (
                <Link key={league.id} href={`/league/${league.id}`} className={styles.leagueCard}>
                  <div className={styles.leagueCardTop}>
                    <span className={`${styles.leagueIconWell} ${badgeClass}`}>
                      {league.id === 'nfl' ? (
                        <FootballIcon size={20} />
                      ) : league.id === 'mlb' ? (
                        <BaseballIcon size={20} />
                      ) : (
                        <StadiumIcon size={20} />
                      )}
                    </span>
                    <span className={styles.leagueCountChip}>
                      {league.count} {league.unit}
                    </span>
                  </div>
                  <h3>{league.name}</h3>
                  <p className={styles.team}>{league.label}</p>
                  <span className={styles.cardAction}>
                    <span>Explore {league.name} venues</span>
                    <VenueSpriteIcon name="arrow-right" size={15} />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Featured NFL & MiLB venues (SSR links for crawl discovery) */}
        <section className={styles.sectionBlock} aria-labelledby="featured-nfl-milb-heading">
          <div className={styles.sectionHeader}>
            <h2 id="featured-nfl-milb-heading">Featured NFL Stadiums &amp; MiLB Ballparks</h2>
            <p className={styles.sectionLead}>
              Which sideline or side of the park shades first, by kickoff or first pitch. Browse every
              venue on the <Link href="/league/nfl">NFL hub</Link> and <Link href="/league/milb">MiLB hub</Link>.
            </p>
          </div>
          <div className={styles.featuredGrid}>
            <div className={styles.featuredGroup}>
              <h3 className={styles.featuredTitle}>NFL Stadiums</h3>
              <ul className={styles.featuredList}>
                {FEATURED_NFL_VENUES.map((venue) => (
                  <li key={venue.id}>
                    <Link href={`/stadium/${venue.id}`} className={styles.featuredLink}>
                      <span className={styles.featuredName}>{venue.name}</span>
                      <span className={styles.featuredMeta}>{venue.team}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/league/nfl" className={styles.featuredAll}>
                All {NFL_COUNT} NFL team guides →
              </Link>
            </div>
            <div className={styles.featuredGroup}>
              <h3 className={styles.featuredTitle}>Minor League Ballparks</h3>
              <ul className={styles.featuredList}>
                {FEATURED_MILB_VENUES.map((venue) => (
                  <li key={venue.id}>
                    <Link href={`/stadium/${venue.id}`} className={styles.featuredLink}>
                      <span className={styles.featuredName}>{venue.name}</span>
                      <span className={styles.featuredMeta}>{venue.team}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/league/milb" className={styles.featuredAll}>
                All {MILB_COUNT} MiLB parks →
              </Link>
            </div>
          </div>
        </section>

        {/* Popular Stadiums */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <h2>Popular Stadiums</h2>
            <p className={styles.sectionLead}>
              Most-checked MLB ballparks with interactive section-by-section sun maps.
            </p>
          </div>
          <div className={styles.popularGrid}>
            {['yankees', 'dodgers', 'cubs', 'redsox', 'giants'].map((id) => {
              const stadium = MLB_STADIUMS.find((s) => s.id === id);
              if (!stadium) return null;

              return (
                <Link key={id} href={`/stadium/${id}`} className={styles.popularCard}>
                  <h3>{stadium.name}</h3>
                  <p className={styles.team}>{stadium.team}</p>
                  <div className={styles.chipRow}>
                    <span className={styles.metaChip}>
                      <VenueSpriteIcon name="map-pin" size={13} />
                      <span>{stadium.city}, {stadium.state}</span>
                    </span>
                    <span className={styles.metaChip}>
                      <VenueSpriteIcon name={roofIconName(stadium.roof)} size={13} />
                      <span>{formatRoofLabel(stadium.roof)}</span>
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* All MLB Stadiums by Division */}
        <section className={styles.sectionBlock}>
          <div className={styles.sectionHeader}>
            <h2>All MLB Stadiums by Division</h2>
            <p className={styles.sectionLead}>
              Every Major League ballpark with aerial-verified orientation and inning-by-inning shade projections.
            </p>
          </div>

          {Object.entries(divisions).map(([division, stadiums]) => (
            <div key={division} className={styles.divisionSection}>
              <div className={styles.divisionHeader}>
                <h3 className={styles.divisionTitle}>{division}</h3>
                <span className={styles.divisionCount}>{stadiums.length} parks</span>
              </div>
              <div className={styles.stadiumsGrid}>
                {stadiums.map((stadium) => (
                  <Link key={stadium.id} href={`/stadium/${stadium.id}`} className={styles.stadiumCard}>
                    <div className={styles.stadiumHeader}>
                      <h4>{stadium.name}</h4>
                      <span className={styles.teamBadge}>{stadium.team}</span>
                    </div>

                    <div className={styles.chipRow}>
                      <span className={styles.metaChip}>
                        <VenueSpriteIcon name="map-pin" size={13} />
                        <span>{stadium.city}, {stadium.state}</span>
                      </span>
                      <span className={styles.metaChip}>
                        <VenueSpriteIcon name={roofIconName(stadium.roof)} size={13} />
                        <span>{formatRoofLabel(stadium.roof)}</span>
                      </span>
                    </div>

                    <div className={styles.shadeStats}>
                      <div className={styles.shadeStat}>
                        <strong>{stadium.capacity?.toLocaleString() || 'N/A'}</strong>
                        <span>Capacity</span>
                      </div>
                      <div className={styles.shadeStat}>
                        <strong className={styles.orientationStat}>
                          <VenueSpriteIcon name="compass" size={14} />
                          <span>{stadium.orientation}°</span>
                        </strong>
                        <span>Field Bearing</span>
                      </div>
                    </div>

                    <span className={styles.viewGuide}>
                      <span>See Shade by Game</span>
                      <VenueSpriteIcon name="arrow-right" size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* How Stadium Shade Works */}
        <section className={styles.infoSection}>
          <div className={styles.sectionHeaderCentered}>
            <h2>Understanding Stadium Shade</h2>
            <p className={styles.sectionLead}>
              How solar geometry, park orientation, and architectural overhangs shape comfort from first pitch to final out.
            </p>
          </div>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <span className={styles.infoIconWell}>
                <CompassIcon size={20} />
              </span>
              <h3>Stadium Orientation</h3>
              <p>
                Every ballpark and football field faces its own compass direction. In the afternoon,
                stands with the western sun behind them throw shade across their seats first.
              </p>
            </div>
            <div className={styles.infoCard}>
              <span className={`${styles.infoIconWell} ${styles.infoIconSun}`}>
                <SunIcon size={20} />
              </span>
              <h3>Start Time &amp; Sun Angle</h3>
              <p>
                A 1:05 PM game puts the sun high overhead so only rows beneath decks or roofs stay shaded
                early; by 4:05 PM and 7:05 PM, lower sun angles extend shade across entire baselines.
              </p>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIconWell}>
                <CalendarIcon size={20} />
              </span>
              <h3>Seasonal Arc</h3>
              <p>
                Mid-June brings the highest sun and shortest shadows. Early-season spring games and
                late-season fall games receive earlier natural shade from the stands.
              </p>
            </div>
            <div className={styles.infoCard}>
              <span className={styles.infoIconWell}>
                <StadiumIcon size={20} />
              </span>
              <h3>Lidar-Backed Modeling</h3>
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
