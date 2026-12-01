import type { Metadata } from 'next';
import HomePage from './HomePage';
import { finderParks } from '../src/components/ShadeFinder/finderParks';
import { MLB_COUNT } from '../src/data/venueCount';
import { buildPageMetadata } from '../src/utils/pageMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
  description: `See which seats are in the shade for your game: every section at all ${MLB_COUNT} MLB ballparks, inning by inning, plus sun and shade guides for MiLB and NFL venues.`,
  path: '/',
  canonical: 'https://theshadium.com/',
  hasSegmentOgImage: true,
});

export default function Page() {
  return <HomePage parks={finderParks()} />;
}
