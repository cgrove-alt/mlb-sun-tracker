import { getStadiumSectionProvenance } from './stadiumSectionProvenance';
import { SITE_URL } from '../utils/pageMetadata';

// Curated, verified English Wikipedia article URLs for MLB, NFL, and shared
// venues, used for schema.org `sameAs` links on stadium pages.
//
// Only exact verified en.wikipedia.org URLs are listed here — never unverified
// slugs or guessed Wikidata Q-IDs.
export const STADIUM_WIKIPEDIA: Record<string, string> = {
  // MLB (30 ballparks)
  angels: 'https://en.wikipedia.org/wiki/Angel_Stadium',
  astros: 'https://en.wikipedia.org/wiki/Daikin_Park',
  athletics: 'https://en.wikipedia.org/wiki/Sutter_Health_Park',
  bluejays: 'https://en.wikipedia.org/wiki/Rogers_Centre',
  braves: 'https://en.wikipedia.org/wiki/Truist_Park',
  brewers: 'https://en.wikipedia.org/wiki/American_Family_Field',
  cardinals: 'https://en.wikipedia.org/wiki/Busch_Stadium',
  cubs: 'https://en.wikipedia.org/wiki/Wrigley_Field',
  diamondbacks: 'https://en.wikipedia.org/wiki/Chase_Field',
  dodgers: 'https://en.wikipedia.org/wiki/Dodger_Stadium',
  giants: 'https://en.wikipedia.org/wiki/Oracle_Park',
  guardians: 'https://en.wikipedia.org/wiki/Progressive_Field',
  mariners: 'https://en.wikipedia.org/wiki/T-Mobile_Park',
  marlins: 'https://en.wikipedia.org/wiki/LoanDepot_Park',
  mets: 'https://en.wikipedia.org/wiki/Citi_Field',
  nationals: 'https://en.wikipedia.org/wiki/Nationals_Park',
  orioles: 'https://en.wikipedia.org/wiki/Oriole_Park_at_Camden_Yards',
  padres: 'https://en.wikipedia.org/wiki/Petco_Park',
  phillies: 'https://en.wikipedia.org/wiki/Citizens_Bank_Park',
  pirates: 'https://en.wikipedia.org/wiki/PNC_Park',
  rangers: 'https://en.wikipedia.org/wiki/Globe_Life_Field',
  rays: 'https://en.wikipedia.org/wiki/Tropicana_Field',
  redsox: 'https://en.wikipedia.org/wiki/Fenway_Park',
  reds: 'https://en.wikipedia.org/wiki/Great_American_Ball_Park',
  rockies: 'https://en.wikipedia.org/wiki/Coors_Field',
  royals: 'https://en.wikipedia.org/wiki/Kauffman_Stadium',
  tigers: 'https://en.wikipedia.org/wiki/Comerica_Park',
  twins: 'https://en.wikipedia.org/wiki/Target_Field',
  whitesox: 'https://en.wikipedia.org/wiki/Rate_Field',
  yankees: 'https://en.wikipedia.org/wiki/Yankee_Stadium',

  // NFL (32 team entries across 30 physical stadiums)
  'acrisure-stadium': 'https://en.wikipedia.org/wiki/Acrisure_Stadium',
  'allegiant-stadium': 'https://en.wikipedia.org/wiki/Allegiant_Stadium',
  'at-t-stadium': 'https://en.wikipedia.org/wiki/AT%26T_Stadium',
  'bank-of-america-stadium': 'https://en.wikipedia.org/wiki/Bank_of_America_Stadium',
  'caesars-superdome': 'https://en.wikipedia.org/wiki/Caesars_Superdome',
  'empower-field': 'https://en.wikipedia.org/wiki/Empower_Field_at_Mile_High',
  'everbank-stadium': 'https://en.wikipedia.org/wiki/EverBank_Stadium',
  'ford-field': 'https://en.wikipedia.org/wiki/Ford_Field',
  'geha-field-arrowhead': 'https://en.wikipedia.org/wiki/Arrowhead_Stadium',
  'gillette-stadium': 'https://en.wikipedia.org/wiki/Gillette_Stadium',
  'hard-rock-stadium': 'https://en.wikipedia.org/wiki/Hard_Rock_Stadium',
  'highmark-stadium': 'https://en.wikipedia.org/wiki/Highmark_Stadium',
  'huntington-bank-field': 'https://en.wikipedia.org/wiki/Huntington_Bank_Field',
  'lambeau-field': 'https://en.wikipedia.org/wiki/Lambeau_Field',
  'levis-stadium': 'https://en.wikipedia.org/wiki/Levi%27s_Stadium',
  'lincoln-financial-field': 'https://en.wikipedia.org/wiki/Lincoln_Financial_Field',
  'lucas-oil-stadium': 'https://en.wikipedia.org/wiki/Lucas_Oil_Stadium',
  'lumen-field': 'https://en.wikipedia.org/wiki/Lumen_Field',
  'm-t-bank-stadium': 'https://en.wikipedia.org/wiki/M%26T_Bank_Stadium',
  'mercedes-benz-stadium': 'https://en.wikipedia.org/wiki/Mercedes-Benz_Stadium',
  'metlife-stadium-giants': 'https://en.wikipedia.org/wiki/MetLife_Stadium',
  'metlife-stadium-jets': 'https://en.wikipedia.org/wiki/MetLife_Stadium',
  'nissan-stadium': 'https://en.wikipedia.org/wiki/Nissan_Stadium',
  'northwest-stadium': 'https://en.wikipedia.org/wiki/Northwest_Stadium',
  'nrg-stadium': 'https://en.wikipedia.org/wiki/NRG_Stadium',
  'paycor-stadium': 'https://en.wikipedia.org/wiki/Paycor_Stadium',
  'raymond-james-stadium': 'https://en.wikipedia.org/wiki/Raymond_James_Stadium',
  'sofi-stadium-chargers': 'https://en.wikipedia.org/wiki/SoFi_Stadium',
  'sofi-stadium-rams': 'https://en.wikipedia.org/wiki/SoFi_Stadium',
  'soldier-field': 'https://en.wikipedia.org/wiki/Soldier_Field',
  'state-farm-stadium': 'https://en.wikipedia.org/wiki/State_Farm_Stadium',
  'us-bank-stadium': 'https://en.wikipedia.org/wiki/U.S._Bank_Stadium',

  // Shared MiLB/MLB physical venue
  'sacramento-river-cats': 'https://en.wikipedia.org/wiki/Sutter_Health_Park',
};

/**
 * Maps co-tenant venue route IDs that share a single physical building to one
 * canonical physical ID so their `StadiumOrArena` JSON-LD nodes emit a unified
 * physical `@id` while keeping each page's `Article` and `SportsTeam` distinct.
 */
export const SHARED_PHYSICAL_VENUE_CANONICAL_ID: Readonly<Record<string, string>> = {
  'metlife-stadium-giants': 'metlife-stadium-giants',
  'metlife-stadium-jets': 'metlife-stadium-giants',
  'sofi-stadium-rams': 'sofi-stadium-rams',
  'sofi-stadium-chargers': 'sofi-stadium-rams',
  'jupiter-hammerheads': 'jupiter-hammerheads',
  'palm-beach-cardinals': 'jupiter-hammerheads',
  athletics: 'athletics',
  'sacramento-river-cats': 'athletics',
};

export function getPhysicalStadiumCanonicalId(venueId: string): string {
  return SHARED_PHYSICAL_VENUE_CANONICAL_ID[venueId] ?? venueId;
}

/**
 * Canonical Schema.org `@id` for a venue's physical `StadiumOrArena` node.
 * Shared across `/stadium/[stadiumId]` and `/blog/[slug]` (`BlogPosting.about`)
 * so entities join cleanly in the sitewide knowledge graph.
 */
export function getPhysicalStadiumNodeId(venueId: string): string {
  return `${SITE_URL}/stadium/${getPhysicalStadiumCanonicalId(venueId)}#stadium`;
}

/**
 * Verified `sameAs` URLs for a physical `StadiumOrArena` node:
 * English Wikipedia article + verified official club ballpark/seating URL
 * from `stadiumSectionProvenance.ts` when available.
 */
export function getStadiumSameAs(venueId: string): string[] {
  const urls: string[] = [];
  const canonicalPhysicalId = getPhysicalStadiumCanonicalId(venueId);

  const wiki = STADIUM_WIKIPEDIA[venueId] ?? STADIUM_WIKIPEDIA[canonicalPhysicalId];
  if (wiki) urls.push(wiki);

  // Include official venue seating/ballpark page for MLB venues (and Sutter Health Park via athletics)
  const provenance =
    getStadiumSectionProvenance(venueId) ??
    (canonicalPhysicalId !== venueId ? getStadiumSectionProvenance(canonicalPhysicalId) : null);
  if (provenance?.officialUrl) {
    urls.push(provenance.officialUrl);
  }

  return Array.from(new Set(urls));
}

/**
 * Verified official club homepage URL (`https://www.mlb.com/<club>`) derived
 * directly from `stadiumSectionProvenance.ts` for MLB `SportsTeam.sameAs`.
 */
export function getTeamSameAs(venueId: string): string[] {
  const provenance = getStadiumSectionProvenance(venueId);
  if (!provenance?.officialUrl) return [];

  const match = provenance.officialUrl.match(/^https:\/\/www\.mlb\.com\/([a-z0-9-]+)(?:\/|$)/i);
  if (!match) return [];

  return [`https://www.mlb.com/${match[1].toLowerCase()}`];
}
