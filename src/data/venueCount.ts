// Static venue counts kept decoupled from unifiedVenues.ts so shared chrome
// (StickyTopNav, FooterModern, layout) never bundles the 104 KB venue catalog
// into every route's initial client JS.
// Guarded against drift by src/data/__tests__/venueCount.test.ts.
export const MLB_COUNT = 30;
export const MILB_COUNT = 120;
export const NFL_COUNT = 32;
export const VENUE_COUNT = MLB_COUNT + MILB_COUNT + NFL_COUNT;

// e.g. "182 venues (30 MLB, 120 MiLB, 32 NFL)"
export const VENUE_COUNT_LABEL = `${VENUE_COUNT} venues`;
export const VENUE_BREAKDOWN = `${MLB_COUNT} MLB, ${MILB_COUNT} MiLB, ${NFL_COUNT} NFL`;
