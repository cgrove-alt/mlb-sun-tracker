'use client';

import dynamic from 'next/dynamic';
import type { UnifiedVenue } from '../data/unifiedVenues';

/**
 * Dynamically loaded NFL/MiLB VenueGameLookup chunk wrapper.
 * Keeps `VenueGameLookup`, `SunCompassField`, schedule APIs, and
 * `VenueGameLookup.module.css` out of the 30 MLB `/stadium/*` bundles while
 * preserving deterministic SSR on all 152 NFL/MiLB pages.
 */
const VenueGameLookup = dynamic(() => import('./VenueGameLookup'));

export interface VenueGameLookupDynamicProps {
  venue: UnifiedVenue;
  fieldAxisMeasured?: boolean;
}

export default function VenueGameLookupDynamic({
  venue,
  fieldAxisMeasured,
}: VenueGameLookupDynamicProps) {
  return <VenueGameLookup venue={venue} fieldAxisMeasured={fieldAxisMeasured} />;
}
