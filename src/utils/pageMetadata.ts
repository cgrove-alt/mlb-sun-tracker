import type { Metadata } from 'next';

export const SITE_URL = 'https://theshadium.com';
export const SITE_NAME = 'The Shadium';
export const SITE_ORG_ID = `${SITE_URL}/#organization`;
export const SITE_WEBSITE_ID = `${SITE_URL}/#website`;
export const SITE_WEBAPP_ID = `${SITE_URL}/#webapp`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

const CANADIAN_PROVINCES = new Set([
  'ON',
  'BC',
  'QC',
  'AB',
  'MB',
  'SK',
  'NS',
  'NB',
  'NL',
  'PE',
  'Ontario',
  'British Columbia',
  'Quebec',
  'Alberta',
  'Manitoba',
  'Saskatchewan',
]);

export function addressCountryForState(state?: string): 'CA' | 'US' {
  if (!state) return 'US';
  return CANADIAN_PROVINCES.has(state.trim()) ? 'CA' : 'US';
}

export function canonicalUrl(pathname: string): string {
  if (!pathname || pathname === '/') return SITE_URL;
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}`;
}

/**
 * Physical venues shared by multiple teams across MLB, NFL, and MiLB.
 * Kept static (not derived from unifiedVenues) so client components such as
 * StadiumTitleBlock never pull the full 182-venue dataset into initial JS.
 */
export const SHARED_VENUE_NAMES: ReadonlySet<string> = new Set([
  'metlife stadium',
  'sofi stadium',
  'roger dean chevrolet stadium',
  'sutter health park',
]);

const MULTI_WORD_NICKNAMES = [
  'Red Sox',
  'White Sox',
  'Blue Jays',
  'River Cats',
  'Sea Dogs',
  'Flying Squirrels',
  'Flying Tigers',
  'Timber Rattlers',
  'Cannon Ballers',
  'Mud Hens',
  'Storm Chasers',
  'Space Cowboys',
  'Sod Poodles',
  'Yard Goats',
  'Trash Pandas',
  'Blue Wahoos',
  'Wind Surge',
  'Sky Carp',
  'Hot Rods',
  'Red Wings',
  'Jumbo Shrimp',
  'Fightin Phils',
  'Blue Rocks',
  'Dust Devils',
  'Tower Buzzers',
];

export function isSharedVenueName(stadiumName: string): boolean {
  return SHARED_VENUE_NAMES.has(stadiumName.trim().toLowerCase());
}

export function shortTeamName(teamName: string): string {
  const trimmed = teamName.trim();
  for (const nickname of MULTI_WORD_NICKNAMES) {
    if (trimmed === nickname || trimmed.endsWith(` ${nickname}`)) {
      return nickname;
    }
  }
  const parts = trimmed.split(/\s+/);
  return parts[parts.length - 1] || trimmed;
}

/**
 * Keep stadium <title> concise (<= ~60-65 chars where practical) while targeting
 * "Shaded Seats at [Stadium]" + team name when it fits cleanly. Shared venues
 * always retain a team differentiator so co-tenant pairs never emit identical
 * <title> tags.
 */
export function formatStadiumTitle(
  stadiumName: string,
  teamName?: string,
  options?: { sharedVenue?: boolean },
): string {
  const isShared = options?.sharedVenue ?? isSharedVenueName(stadiumName);

  if (teamName && isShared) {
    const shortTeam = shortTeamName(teamName);
    const withShortTeam = `Shaded Seats at ${stadiumName} (${shortTeam}) | ${SITE_NAME}`;
    if (withShortTeam.length <= 65) return withShortTeam;

    const compactWithShortTeam = `${stadiumName} (${shortTeam}) Shade | ${SITE_NAME}`;
    if (compactWithShortTeam.length <= 65) return compactWithShortTeam;

    return `${stadiumName} (${shortTeam}) | ${SITE_NAME}`;
  }

  const withTeam = teamName
    ? `Shaded Seats at ${stadiumName} - ${teamName} | ${SITE_NAME}`
    : `Shaded Seats at ${stadiumName} | ${SITE_NAME}`;
  if (withTeam.length <= 60) return withTeam;

  const base = `Shaded Seats at ${stadiumName} | ${SITE_NAME}`;
  if (base.length <= 65) return base;

  return `${stadiumName} Shade Guide | ${SITE_NAME}`;
}

/**
 * Concise OpenGraph/Twitter title for a venue page. Shared venues include a
 * short team differentiator so co-tenant pairs never share an identical og:title.
 */
export function formatStadiumOgTitle(
  stadiumName: string,
  teamName?: string,
  options?: { sharedVenue?: boolean },
): string {
  const isShared = options?.sharedVenue ?? isSharedVenueName(stadiumName);
  if (teamName && isShared) {
    return `Shaded Seats at ${stadiumName} (${shortTeamName(teamName)}) | ${SITE_NAME}`;
  }
  return `Shaded Seats at ${stadiumName} | ${SITE_NAME}`;
}

/**
 * Visible <h1> heading for a venue page. Shared venues append the short team
 * nickname so co-tenant pages never emit identical <h1> tags.
 */
export function formatStadiumHeading(
  stadiumName: string,
  teamName?: string,
  options?: { sharedVenue?: boolean },
): string {
  const isShared = options?.sharedVenue ?? isSharedVenueName(stadiumName);
  if (teamName && isShared) {
    return `${stadiumName} (${shortTeamName(teamName)})`;
  }
  return stadiumName;
}

export interface PageMetadataOptions {
  title: string;
  description: string;
  /** Route path such as '/' or '/stadiums' or '/stadium/yankees'. */
  path: string;
  /** Optional explicit canonical URL (defaults to canonicalUrl(path)). */
  canonical?: string;
  /** OpenGraph type; defaults to 'website'. */
  ogType?: 'website' | 'article';
  /** Optional shorter OG title; defaults to title. */
  ogTitle?: string;
  /** Optional shorter OG description; defaults to description. */
  ogDescription?: string;
  /**
   * Set to true on routes that have their own segment `opengraph-image.tsx`
   * (e.g. `/`, `/stadium/[stadiumId]`, `/league/[leagueId]`, `/blog/[slug]`)
   * so Next.js injects the segment image instead of overriding it with the root fallback.
   */
  hasSegmentOgImage?: boolean;
  /** Optional explicit OG image URL when `hasSegmentOgImage` is false. */
  ogImage?: string;
  keywords?: string[];
  authors?: Metadata['authors'];
  publishedTime?: string;
  modifiedTime?: string;
  robots?: Metadata['robots'];
  other?: Metadata['other'];
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const {
    title,
    description,
    path,
    canonical,
    ogType = 'website',
    ogTitle = title,
    ogDescription = description,
    hasSegmentOgImage = false,
    ogImage = DEFAULT_OG_IMAGE,
    keywords,
    authors,
    publishedTime,
    modifiedTime,
    robots,
    other,
  } = options;

  const url = canonical ?? canonicalUrl(path);
  const images = hasSegmentOgImage ? undefined : [{ url: ogImage, width: 1200, height: 630, alt: ogTitle }];

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(authors ? { authors } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: ogType,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(images ? { images } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      site: '@theshadium',
      creator: '@theshadium',
      ...(hasSegmentOgImage ? {} : { images: [ogImage] }),
    },
    ...(robots ? { robots } : {}),
    ...(other ? { other } : {}),
  };
}
