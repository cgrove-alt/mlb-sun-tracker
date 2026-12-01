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
 * Keep stadium <title> concise (<= ~60 chars where practical) while targeting
 * "Shaded Seats at [Stadium]" + team name when it fits cleanly.
 */
export function formatStadiumTitle(stadiumName: string, teamName?: string): string {
  const withTeam = teamName
    ? `Shaded Seats at ${stadiumName} - ${teamName} | ${SITE_NAME}`
    : `Shaded Seats at ${stadiumName} | ${SITE_NAME}`;
  if (withTeam.length <= 60) return withTeam;

  const base = `Shaded Seats at ${stadiumName} | ${SITE_NAME}`;
  if (base.length <= 65) return base;

  return `${stadiumName} Shade Guide | ${SITE_NAME}`;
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
