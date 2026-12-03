import type { Metadata } from 'next';
import HomePage, { type FeaturedStadiumCard } from './HomePage';
import HomepageSchema from './HomepageSchema';
import { finderParks } from '../src/components/ShadeFinder/finderParks';
import { ALL_UNIFIED_VENUES } from '../src/data/unifiedVenues';
import { MLB_COUNT } from '../src/data/venueCount';
import { buildPageMetadata } from '../src/utils/pageMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
  description: `See which seats are in the shade for your game: every section at all ${MLB_COUNT} MLB ballparks, inning by inning, plus sun and shade guides for MiLB and NFL venues.`,
  path: '/',
  canonical: 'https://theshadium.com/',
  hasSegmentOgImage: true,
});

const FEATURED_SPECS: Array<{ id: string; takeaway: string; teamOverride?: string }> = [
  {
    id: 'yankees',
    takeaway: 'First-base stands and back rows beneath the upper deck shade earliest during afternoon games.',
  },
  {
    id: 'dodgers',
    takeaway: 'Third-base loge sections and Top Deck overhangs escape afternoon sun well before right field.',
  },
  {
    id: 'cubs',
    takeaway: 'Terrace rows tucked beneath the upper deck stay covered while left-field bleachers see late sun.',
  },
  {
    id: 'astros',
    takeaway: 'Retractable roof closes on hot Houston afternoons; when open, third-base decks shade first.',
  },
  {
    id: 'metlife-stadium-giants',
    teamOverride: 'New York Giants / Jets',
    takeaway: 'West sideline receives earlier shade for 1:00 PM and 4:25 PM kickoffs as the sun swings southwest.',
  },
  {
    id: 'lambeau-field',
    takeaway: 'North-south field axis puts the west sideline in shade first as afternoon sun angles across the bowl.',
  },
];

function buildFeaturedVenues(): FeaturedStadiumCard[] {
  const byId = new Map(ALL_UNIFIED_VENUES.map((v) => [v.id, v]));
  const cards: FeaturedStadiumCard[] = [];

  for (const spec of FEATURED_SPECS) {
    const venue = byId.get(spec.id);
    if (!venue) continue;
    cards.push({
      id: venue.id,
      name: venue.name,
      team: spec.teamOverride ?? venue.team,
      city: venue.city,
      state: venue.state,
      league: venue.league,
      roof: venue.roof ?? 'open',
      orientation: venue.orientation,
      takeaway: spec.takeaway,
    });
  }

  return cards;
}

export default function Page() {
  return (
    <>
      <HomepageSchema />
      <HomePage parks={finderParks()} featuredVenues={buildFeaturedVenues()} />
    </>
  );
}
