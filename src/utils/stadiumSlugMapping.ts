/**
 * Stadium slug mapping utility
 * Maps various URL formats, current stadium names, and historical aliases
 * to canonical stadium IDs. All keys MUST be lowercase because normalizeSlug()
 * lowercases incoming slugs before lookup.
 */

// Map of alternative slugs/names to canonical stadium IDs
export const stadiumSlugMap: Record<string, string> = {
  // Current & historical MLB stadium name slugs -> canonical team IDs
  'angel-stadium': 'angels',
  'minute-maid-park': 'astros',
  'daikin-park': 'astros',
  'oakland-coliseum': 'athletics',
  'sutter-health-park': 'athletics',
  'rogers-centre': 'bluejays',
  'truist-park': 'braves',
  'suntrust-park': 'braves',
  'american-family-field': 'brewers',
  'miller-park': 'brewers',
  'busch-stadium': 'cardinals',
  'wrigley-field': 'cubs',
  'chase-field': 'diamondbacks',
  'dodger-stadium': 'dodgers',
  'marlins-park': 'marlins',
  'loandepot-park': 'marlins',
  'loan-depot-park': 'marlins',
  'citi-field': 'mets',
  'yankee-stadium': 'yankees',
  'citizens-bank-park': 'phillies',
  'pnc-park': 'pirates',
  'petco-park': 'padres',
  'oracle-park': 'giants',
  'at-t-park': 'giants',
  'tropicana-field': 'rays',
  'steinbrenner-field': 'rays',
  'george-m-steinbrenner-field': 'rays',
  'globe-life-field': 'rangers',
  'globelife-field': 'rangers',
  'fenway-park': 'redsox',
  'rate-field': 'whitesox',
  'guaranteed-rate-field': 'whitesox',
  'us-cellular-field': 'whitesox',
  'comiskey-park': 'whitesox',
  'kauffman-stadium': 'royals',
  'target-field': 'twins',
  'coors-field': 'rockies',
  'comerica-park': 'tigers',
  'progressive-field': 'guardians',
  'great-american-ball-park': 'reds',
  't-mobile-park': 'mariners',
  'nationals-park': 'nationals',
  'camden-yards': 'orioles',
  'oriole-park': 'orioles',
  'oriole-park-at-camden-yards': 'orioles',

  // Alternative nicknames / legacy names
  'skydome': 'bluejays',
  'the-jake': 'guardians',
  'jacobs-field': 'guardians',
  'the-trop': 'rays',
  'safeco-field': 'mariners',

  // Team name variations
  'blue-jays': 'bluejays',
  'red-sox': 'redsox',
  'white-sox': 'whitesox',

  // Direct team mappings (identity)
  'angels': 'angels',
  'astros': 'astros',
  'athletics': 'athletics',
  'bluejays': 'bluejays',
  'braves': 'braves',
  'brewers': 'brewers',
  'cardinals': 'cardinals',
  'cubs': 'cubs',
  'diamondbacks': 'diamondbacks',
  'dodgers': 'dodgers',
  'marlins': 'marlins',
  'mets': 'mets',
  'yankees': 'yankees',
  'phillies': 'phillies',
  'pirates': 'pirates',
  'padres': 'padres',
  'giants': 'giants',
  'rays': 'rays',
  'rangers': 'rangers',
  'redsox': 'redsox',
  'whitesox': 'whitesox',
  'royals': 'royals',
  'twins': 'twins',
  'rockies': 'rockies',
  'tigers': 'tigers',
  'guardians': 'guardians',
  'reds': 'reds',
  'mariners': 'mariners',
  'nationals': 'nationals',
  'orioles': 'orioles',
};

/**
 * Normalize a slug by converting to lowercase and removing special characters
 */
export function normalizeSlug(slug: string): string {
  return slug.toLowerCase().replace(/[^a-z0-9-]/g, '-');
}

/**
 * Get the canonical stadium ID from any slug format
 */
export function getCanonicalStadiumId(slug: string): string | undefined {
  const normalized = normalizeSlug(slug);
  return stadiumSlugMap[normalized];
}

/**
 * Check if a slug needs redirect (not a canonical ID, or differs in case)
 */
export function needsRedirect(slug: string): boolean {
  const normalized = normalizeSlug(slug);
  const canonical = stadiumSlugMap[normalized];
  return canonical !== undefined && canonical !== slug;
}

/**
 * Get all valid slugs for a stadium ID
 */
export function getAllSlugsForStadium(stadiumId: string): string[] {
  const slugs: string[] = [];
  for (const [slug, id] of Object.entries(stadiumSlugMap)) {
    if (id === stadiumId) {
      slugs.push(slug);
    }
  }
  return slugs;
}
