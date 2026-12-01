import { Metadata } from 'next';
import StadiumsPageSSR from './StadiumsPageSSR';
import { VENUE_COUNT } from '../../src/data/venueCount';
import { buildPageMetadata } from '../../src/utils/pageMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'All Stadiums — MLB, NFL & MiLB Shade Guides | The Shadium',
  description: `Browse shaded-seat guides for ${VENUE_COUNT} venues across MLB, MiLB, and the NFL. Search by ballpark, team, or city and check shade for any game.`,
  path: '/stadiums',
});

export default function StadiumsPage() {
  return <StadiumsPageSSR />;
}
