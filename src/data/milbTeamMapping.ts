// MiLB Team & Venue ID Mapping
// Canonical stringId -> { venueId, teamId } mapping for fetching schedules
// from the MLB Stats API. Keying by stringId supports shared venues cleanly
// (e.g. Roger Dean Chevrolet Stadium hosts both Jupiter Hammerheads and
// Palm Beach Cardinals at venueId 2520).

export interface MiLBTeamVenueMapping {
  venueId: number;
  teamId: number;
}

export const MILB_TEAM_MAPPING: Record<string, MiLBTeamVenueMapping> = {
  // AAA Teams
  'buffalo-bisons': { venueId: 2756, teamId: 422 },
  'charlotte-knights': { venueId: 4670, teamId: 494 },
  'columbus-clippers': { venueId: 3970, teamId: 445 },
  'durham-bulls': { venueId: 2541, teamId: 234 },
  'gwinnett-stripers': { venueId: 3810, teamId: 431 },
  'indianapolis-indians': { venueId: 2858, teamId: 484 },
  'iowa-cubs': { venueId: 2844, teamId: 451 },
  'jacksonville-jumbo-shrimp': { venueId: 2852, teamId: 564 },
  'lehigh-valley-ironpigs': { venueId: 3230, teamId: 1410 },
  'louisville-bats': { venueId: 2724, teamId: 416 },
  'memphis-redbirds': { venueId: 2542, teamId: 235 },
  'nashville-sounds': { venueId: 4715, teamId: 556 },
  'norfolk-tides': { venueId: 2781, teamId: 568 },
  'omaha-storm-chasers': { venueId: 4271, teamId: 541 },
  'rochester-red-wings': { venueId: 2773, teamId: 534 },
  'scranton-railriders': { venueId: 2797, teamId: 531 },
  'st-paul-saints': { venueId: 5472, teamId: 1960 },
  'sugar-land-space-cowboys': { venueId: 5421, teamId: 5434 },
  'syracuse-mets': { venueId: 2823, teamId: 552 },
  'tacoma-rainiers': { venueId: 2745, teamId: 529 },
  'toledo-mud-hens': { venueId: 2767, teamId: 512 },
  'worcester-red-sox': { venueId: 5410, teamId: 533 },
  'albuquerque-isotopes': { venueId: 2683, teamId: 342 },
  'el-paso-chihuahuas': { venueId: 4669, teamId: 4904 },
  'las-vegas-aviators': { venueId: 5355, teamId: 400 },
  'oklahoma-city-dodgers': { venueId: 2843, teamId: 238 }, // Oklahoma City Comets
  'reno-aces': { venueId: 3789, teamId: 2310 },
  'round-rock-express': { venueId: 2528, teamId: 102 },
  'sacramento-river-cats': { venueId: 2529, teamId: 105 },
  'salt-lake-bees': { venueId: 6135, teamId: 561 },

  // AA Teams
  'akron-rubberducks': { venueId: 2740, teamId: 402 },
  'altoona-curve': { venueId: 2733, teamId: 452 },
  'amarillo-sod-poodles': { venueId: 5415, teamId: 5368 },
  'arkansas-travelers': { venueId: 3389, teamId: 574 },
  'biloxi-shuckers': { venueId: 4960, teamId: 5015 },
  'binghamton-rumble-ponies': { venueId: 2820, teamId: 505 },
  'birmingham-barons': { venueId: 4529, teamId: 247 },
  'bowie-baysox': { venueId: 2832, teamId: 418 }, // Chesapeake Baysox
  'chattanooga-lookouts': { venueId: 2682, teamId: 498 },
  'columbus-clingstones': { venueId: 2776, teamId: 6325 },
  'corpus-christi-hooks': { venueId: 2861, teamId: 482 },
  'erie-seawolves': { venueId: 2512, teamId: 106 },
  'frisco-roughriders': { venueId: 2755, teamId: 540 },
  'harrisburg-senators': { venueId: 2749, teamId: 547 },
  'hartford-yard-goats': { venueId: 4985, teamId: 538 },
  'knoxville-smokies': { venueId: 6136, teamId: 553 },
  'midland-rockhounds': { venueId: 2768, teamId: 237 },
  'montgomery-biscuits': { venueId: 2814, teamId: 421 },
  'new-hampshire-fisher-cats': { venueId: 2868, teamId: 463 },
  'northwest-arkansas-naturals': { venueId: 3329, teamId: 1350 },
  'pensacola-blue-wahoos': { venueId: 4329, teamId: 4124 },
  'portland-sea-dogs': { venueId: 2779, teamId: 546 },
  'reading-fightin-phils': { venueId: 2769, teamId: 522 },
  'richmond-flying-squirrels': { venueId: 2853, teamId: 3410 },
  'rocket-city-trash-pandas': { venueId: 5455, teamId: 559 },
  'san-antonio-missions': { venueId: 2818, teamId: 510 },
  'somerset-patriots': { venueId: 5418, teamId: 1956 },
  'springfield-cardinals': { venueId: 2722, teamId: 440 },
  'tulsa-drillers': { venueId: 4149, teamId: 260 },
  'wichita-wind-surge': { venueId: 5450, teamId: 3898 },

  // A+ Teams
  'aberdeen-ironbirds': { venueId: 2837, teamId: 488 },
  'asheville-tourists': { venueId: 2807, teamId: 573 },
  'beloit-sky-carp': { venueId: 5525, teamId: 554 },
  'bowling-green-hot-rods': { venueId: 3569, teamId: 2498 },
  'brooklyn-cyclones': { venueId: 2795, teamId: 453 },
  'cedar-rapids-kernels': { venueId: 2857, teamId: 492 },
  'dayton-dragons': { venueId: 2766, teamId: 459 },
  'eugene-emeralds': { venueId: 4109, teamId: 461 },
  'everett-aquasox': { venueId: 2762, teamId: 403 },
  'fort-wayne-tincaps': { venueId: 3790, teamId: 584 },
  'great-lakes-loons': { venueId: 3189, teamId: 456 },
  'greensboro-grasshoppers': { venueId: 2723, teamId: 477 },
  'greenville-drive': { venueId: 3429, teamId: 428 },
  'hillsboro-hops': { venueId: 4429, teamId: 419 },
  'hub-city-spartanburgers': { venueId: 6134, teamId: 6324 },
  'hudson-valley-renegades': { venueId: 2757, teamId: 537 },
  'jersey-shore-blueclaws': { venueId: 2866, teamId: 427 },
  'lake-county-captains': { venueId: 2759, teamId: 437 },
  'lansing-lugnuts': { venueId: 2822, teamId: 499 },
  'peoria-chiefs': { venueId: 2821, teamId: 443 },
  'quad-cities-river-bandits': { venueId: 2790, teamId: 565 },
  'rome-braves': { venueId: 2851, teamId: 432 }, // Rome Emperors
  'south-bend-cubs': { venueId: 2850, teamId: 550 },
  'spokane-indians': { venueId: 2730, teamId: 486 },
  'tri-city-dust-devils': { venueId: 2826, teamId: 460 },
  'vancouver-canadians': { venueId: 2817, teamId: 435 },
  'west-michigan-whitecaps': { venueId: 2765, teamId: 582 },
  'wilmington-blue-rocks': { venueId: 2793, teamId: 426 },
  'winston-salem-dash': { venueId: 4089, teamId: 580 },
  'wisconsin-timber-rattlers': { venueId: 2771, teamId: 572 },

  // A Teams
  'augusta-greenjackets': { venueId: 5345, teamId: 478 },
  'bradenton-marauders': { venueId: 2526, teamId: 3390 },
  'carolina-mudcats': { venueId: 2625, teamId: 249 }, // Wilson Warbirds (2026)
  'charleston-riverdogs': { venueId: 2540, teamId: 233 },
  'clearwater-threshers': { venueId: 2700, teamId: 566 },
  'columbia-fireflies': { venueId: 4980, teamId: 3705 },
  'daytona-tortugas': { venueId: 2787, teamId: 450 },
  'delmarva-shorebirds': { venueId: 2729, teamId: 548 },
  'dunedin-blue-jays': { venueId: 2536, teamId: 424 },
  'fayetteville-woodpeckers': { venueId: 5400, teamId: 3712 },
  'fort-myers-mighty-mussels': { venueId: 2862, teamId: 509 },
  'fredericksburg-nationals': { venueId: 5520, teamId: 436 },
  'fresno-grizzlies': { venueId: 2640, teamId: 259 },
  'hickory-crawdads': { venueId: 2796, teamId: 448 },
  'inland-empire-66ers': { venueId: 2728, teamId: 401 },
  'jupiter-hammerheads': { venueId: 2520, teamId: 479 },
  'kannapolis-cannon-ballers': { venueId: 2764, teamId: 487 },
  'lake-elsinore-storm': { venueId: 2516, teamId: 103 },
  'lakeland-flying-tigers': { venueId: 2511, teamId: 570 },
  'lynchburg-hillcats': { venueId: 2803, teamId: 481 },
  'modesto-nuts': { venueId: 2791, teamId: 515 }, // Ontario Tower Buzzers (2026)
  'myrtle-beach-pelicans': { venueId: 2747, teamId: 521 },
  'palm-beach-cardinals': { venueId: 2520, teamId: 279 }, // Shares Roger Dean Chevrolet Stadium
  'rancho-cucamonga-quakes': { venueId: 2854, teamId: 526 },
  'salem-red-sox': { venueId: 2840, teamId: 414 }, // Salem RidgeYaks
  'san-jose-giants': { venueId: 2815, teamId: 476 },
  'st-lucie-mets': { venueId: 2856, teamId: 507 },
  'stockton-ports': { venueId: 2731, teamId: 524 },
  'tampa-tarpons': { venueId: 2523, teamId: 587 }, // Back at George M. Steinbrenner Field in 2026
  'visalia-rawhide': { venueId: 2835, teamId: 516 },
};

/** Preferred lookup: resolves both venueId and teamId directly by slug (supports shared venues). */
export function getMiLBTeamMapping(stringId: string): MiLBTeamVenueMapping | null {
  return MILB_TEAM_MAPPING[stringId] ?? null;
}

/** Resolve MLB Stats API teamId directly from venue slug (disambiguates shared venues like Roger Dean). */
export function getTeamIdFromStringId(stringId: string): number | null {
  return MILB_TEAM_MAPPING[stringId]?.teamId ?? null;
}

/** Resolve MLB Stats API venueId from venue slug. */
export function getVenueIdFromStringId(stringId: string): number | null {
  return MILB_TEAM_MAPPING[stringId]?.venueId ?? null;
}

// Derived backward-compatible maps
export const MILB_STRING_ID_TO_VENUE_ID_MAP: Record<string, number> = Object.fromEntries(
  Object.entries(MILB_TEAM_MAPPING).map(([id, m]) => [id, m.venueId]),
);

export const MILB_VENUE_TO_TEAM_MAP: Record<number, number> = {};
export const MILB_TEAM_TO_VENUE_MAP: Record<number, number> = {};
for (const { venueId, teamId } of Object.values(MILB_TEAM_MAPPING)) {
  if (!(venueId in MILB_VENUE_TO_TEAM_MAP)) {
    MILB_VENUE_TO_TEAM_MAP[venueId] = teamId;
  }
  MILB_TEAM_TO_VENUE_MAP[teamId] = venueId;
}

/**
 * Legacy helper: get teamId from venueId.
 * Prefer `getTeamIdFromStringId(stringId)` so shared venues (e.g. Roger Dean
 * 2520: Jupiter Hammerheads vs Palm Beach Cardinals) resolve the exact team.
 */
export function getTeamIdFromVenueId(venueId: number): number | null {
  return MILB_VENUE_TO_TEAM_MAP[venueId] ?? null;
}
