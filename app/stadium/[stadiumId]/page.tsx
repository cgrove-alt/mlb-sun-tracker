import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { MLB_STADIUMS } from '../../../src/data/stadiums';
import { getStadiumSections } from '../../../src/data/stadium-data-aggregator';
import { getStadiumAmenities } from '../../../src/data/stadiumAmenities';
import { getStadiumGuide } from '../../../src/data/guides';
// R1: computed server-side so the venue page ships only the current venue's
// guide/section/fidelity data — these full datasets never reach the client.
import { getStadiumDataFidelity, fidelityNote } from '../../../src/data/stadiumDataFidelity';
import { getCanonicalStadiumId, needsRedirect } from '../../../src/utils/stadiumSlugMapping';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById } from '../../../src/data/unifiedVenues';
import {
  getPhysicalStadiumCanonicalId,
  getPhysicalStadiumNodeId,
  getStadiumSameAs,
  getTeamSameAs,
} from '../../../src/data/stadiumWikipedia';
import { SHADE_DATA_VERIFIED_ISO } from '../../../src/data/shadeDataVerified';
import { ShadeDataVerified } from '../../../src/components/ShadeDataVerified';
import { getStadiumSectionProvenance } from '../../../src/data/stadiumSectionProvenance';
import { getStadiumStructure } from '../../../src/data/stadiumStructures';
import { getOrientationProvenance } from '../../../src/data/stadiumOrientationProvenance';
import { RelatedStadiums } from '../../../src/components/RelatedStadiums';
import { VenueProvenanceCard } from '../../../src/components/VenueProvenanceCard';
import VenueShareEmbedBar from '../../../src/components/VenueShareEmbedBar';
import { SafeSchema } from '../../../components/SafeSchema';
import { kickoffSunSides } from '../../../src/utils/nflSunSide';
import { dayGameShadeSides } from '../../../src/utils/shadeSide';
import { compassPoint } from '../../../src/utils/compass';
import { isFieldAxisMeasured, NFL_FIELD_AXES } from '../../../src/data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../../../src/data/milbOrientationMeasurements';
import {
  addressCountryForState,
  buildPageMetadata,
  formatStadiumOgTitle,
  formatStadiumTitle,
  isSharedVenueName,
  shortTeamName,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import {
  buildMlbMarkdownSummary,
  buildMlbStadiumFaqs,
  buildNonMlbMarkdownSummary,
  buildNonMlbStadiumFaqs,
  computeMlbSsrShadeSummary,
  computeMlbVenueProvenance,
  computeNonMlbVenueProvenance,
  type StadiumFaqItem,
} from './mlbShadeSummary';
import styles from './StadiumPage.module.css';
import killOverhang from './KillOverhang.module.css';

interface StadiumPageProps {
  params: Promise<{
    stadiumId: string;
  }>;
}

// /stadium/[stadiumId] is the single canonical URL for every venue.
// MLB parks (30) render the rich SSR + client experience; all other
// venues (MiLB + NFL) render the comprehensive guide + live game lookup.
export async function generateStaticParams() {
  const ids = new Set<string>([
    ...MLB_STADIUMS.map((stadium) => stadium.id),
    ...ALL_UNIFIED_VENUES.map((venue) => venue.id),
  ]);
  return Array.from(ids).map((stadiumId) => ({ stadiumId }));
}

function pickMetaDescription(candidates: readonly string[], maxLen = 155): string {
  for (const candidate of candidates) {
    if (candidate.length <= maxLen) return candidate;
  }
  return candidates[candidates.length - 1];
}

function buildNonMlbArticleDescription(venue: NonNullable<ReturnType<typeof getUnifiedVenueById>>): string {
  if (venue.roof === 'fixed') {
    if (venue.roofTranslucency === 'translucent-open-sides') {
      return `${venue.name} (${venue.team}) has a translucent ETFE canopy with open sides. Check sun glare notes, seating layout, and game-day tips on The Shadium.`;
    }
    if (venue.roofTranslucency === 'translucent') {
      return `${venue.name} (${venue.team}) has a translucent ETFE roof. Check diffused daylight and glare notes, layout, and game-day guide on The Shadium.`;
    }
    return `${venue.name} (${venue.team}) has a fixed roof covering the seating bowl. Check sun notes, seating layout, and game-day guide on The Shadium.`;
  }
  if (venue.league === 'NFL') {
    if (isFieldAxisMeasured(venue.id)) {
      const { early, late, hostsEarlySlot, earlyLabel, lateLabel } = kickoffSunSides(venue);
      const primary = hostsEarlySlot === false ? late : early;
      const slotLabel = hostsEarlySlot === false
        ? (lateLabel ?? earlyLabel ?? 'afternoon')
        : (earlyLabel ?? '1:00 PM');
      const sideText = primary.clear
        ? `the ${primary.shadedSideline} sideline shades first for ${slotLabel} kickoffs`
        : 'sun runs along the field — overhang seats shade best';
      const prefix = venue.roof === 'retractable'
        ? (venue.sunGlareNote ? 'Roof closed blocks overhead sun; when open, ' : 'Roof closed shades all seats; when open, ')
        : '';
      return `Shaded seats at ${venue.name} (${venue.team}): ${prefix}${sideText}. Check any kickoff date and time on The Shadium.`;
    }
    return `Sun and shade guide for ${venue.team} games at ${venue.name}. Check kickoff sun angles, roof notes, and seating tips on The Shadium.`;
  }
  const sides = dayGameShadeSides(venue);
  const tendVerb = sides.length === 1 ? 'tends' : 'tend';
  const sideText = sides.length
    ? `the ${sides.join(' and ')} ${tendVerb} to shade first for day games`
    : 'seats under overhangs or canopies offer the surest day-game shade';
  return `Shaded seats at ${venue.name} (${venue.team}): ${sideText}. Check any game date and start time on The Shadium.`;
}

function buildNonMlbMetaDescription(venue: NonNullable<ReturnType<typeof getUnifiedVenueById>>): string {
  const shortTeam = shortTeamName(venue.team);

  if (venue.roof === 'fixed') {
    if (venue.roofTranslucency === 'translucent-open-sides') {
      return pickMetaDescription([
        `${venue.name} (${venue.team}) has an open-sided translucent ETFE roof. Check sun glare notes, seating layout, and game-day tips.`,
        `${venue.name} (${shortTeam}) has an open-sided translucent ETFE roof. Check sun glare notes, seating layout, and game-day tips.`,
        `${venue.name} (${shortTeam}) has an open-sided translucent ETFE roof. Check glare notes and seating tips.`,
      ]);
    }
    if (venue.roofTranslucency === 'translucent') {
      return pickMetaDescription([
        `${venue.name} (${venue.team}) has a translucent ETFE roof. Check diffused daylight, glare notes, and game-day seating tips.`,
        `${venue.name} (${shortTeam}) has a translucent ETFE roof. Check diffused daylight, glare notes, and game-day seating tips.`,
        `${venue.name} (${shortTeam}) has a translucent ETFE roof. Check daylight and glare notes.`,
      ]);
    }
    return pickMetaDescription([
      `${venue.name} (${venue.team}) has a fixed roof covering the seating bowl. Check sun notes, seating layout, and game-day tips.`,
      `${venue.name} (${shortTeam}) has a fixed roof covering the seating bowl. Check sun notes, seating layout, and game-day tips.`,
      `${venue.name} (${shortTeam}) has a fixed roof covering the seating bowl.`,
    ]);
  }

  if (venue.league === 'NFL') {
    if (isFieldAxisMeasured(venue.id)) {
      const { early, late, hostsEarlySlot, earlyLabel, lateLabel } = kickoffSunSides(venue);
      const primary = hostsEarlySlot === false ? late : early;
      const slotLabel = hostsEarlySlot === false
        ? (lateLabel ?? earlyLabel ?? 'afternoon')
        : (earlyLabel ?? '1:00 PM');
      const sideClause = primary.clear
        ? `${primary.shadedSideline} sideline shades first at ${slotLabel}`
        : `overhang seats shade best at ${slotLabel}`;

      if (venue.roof === 'retractable') {
        const roofLead = venue.sunGlareNote
          ? 'Roof closed blocks overhead sun; open, '
          : 'Roof closed shades all; open, ';
        return pickMetaDescription([
          `${venue.name} (${venue.team}): ${roofLead}${sideClause}. Check any kickoff time.`,
          `${venue.name} (${shortTeam}): ${roofLead}${sideClause}. Check any kickoff time.`,
          `${venue.name} (${shortTeam}): ${roofLead}${sideClause}.`,
        ]);
      }

      return pickMetaDescription([
        `Shaded seats at ${venue.name} (${venue.team}): ${sideClause}. Check any kickoff date and time.`,
        `${venue.name} (${venue.team}): ${sideClause}. Check any kickoff date and time.`,
        `${venue.name} (${shortTeam}): ${sideClause}. Check any kickoff date and time.`,
        `${venue.name} (${shortTeam}): ${sideClause}.`,
      ]);
    }

    return pickMetaDescription([
      `Sun and shade guide for ${venue.team} games at ${venue.name}. Check kickoff sun angles, roof notes, and seating tips on The Shadium.`,
      `Sun and shade guide for ${venue.team} at ${venue.name}. Check kickoff sun angles, roof notes, and seating tips.`,
      `Sun and shade guide for ${shortTeam} at ${venue.name}. Check kickoff sun angles and seating tips.`,
    ]);
  }

  const sides = dayGameShadeSides(venue);
  const fullSideText = sides.length === 1
    ? `the ${sides[0]} shades first for day games`
    : sides.length > 1
    ? `the ${sides.join(' and ')} shade first for day games`
    : 'overhang and canopy rows offer the surest day-game shade';
  const shortSideText = sides.length > 0
    ? `the ${sides[0]} shades first for day games`
    : 'overhang rows offer the surest day-game shade';

  return pickMetaDescription([
    `Shaded seats at ${venue.name} (${venue.team}): ${fullSideText}. Check any game date and start time.`,
    `${venue.name} (${venue.team}): ${fullSideText}. Check any game date and time.`,
    `${venue.name} (${shortTeam}): ${fullSideText}. Check any game date and time.`,
    `${venue.name} (${shortTeam}): ${shortSideText}. Check any game date and time.`,
    `${venue.name} (${shortTeam}): ${shortSideText}.`,
  ]);
}

function latestIsoDate(...dates: Array<string | undefined>): string | undefined {
  const valid = dates.filter((d): d is string => Boolean(d && /^\d{4}-\d{2}-\d{2}$/.test(d)));
  if (!valid.length) return undefined;
  return valid.sort()[valid.length - 1];
}

function formatRoofPropertyValue(
  roof: 'open' | 'retractable' | 'fixed',
  roofTranslucency?: 'opaque' | 'translucent' | 'translucent-open-sides',
): string {
  if (roof === 'fixed') {
    if (roofTranslucency === 'translucent-open-sides') return 'Fixed translucent ETFE canopy (open sides)';
    if (roofTranslucency === 'translucent') return 'Fixed translucent ETFE roof';
    return 'Fixed roof';
  }
  if (roof === 'retractable') return 'Retractable roof';
  return 'Open air';
}

function resolveMlbGeometryProvenance(stadiumId: string, roof: 'open' | 'retractable' | 'fixed'): string {
  if (roof === 'fixed') {
    return 'Permanent fixed-roof seating bowl + official club seating chart';
  }
  const structure = getStadiumStructure(stadiumId);
  const tiers = structure ? Object.values(structure.tiers) : [];
  const hasLidar = tiers.some((t) => t.heightsSourced && t.sources.some((src) => /lidar/i.test(src)));
  const orientationProv = getOrientationProvenance(stadiumId);
  const hasGisOrientation = orientationProv?.method === 'gis-measured';

  if (hasLidar && hasGisOrientation) {
    return 'NREL SPA solar math + USGS 3DEP airborne lidar stand geometry + GIS aerial orientation + official club seating chart';
  }
  if (hasGisOrientation) {
    return 'NREL SPA solar math + modeled stand geometry + GIS aerial orientation + official club seating chart';
  }
  return 'NREL SPA solar math + modeled stand geometry + official club seating chart';
}

function resolveNonMlbGeometryProvenance(
  venueId: string,
  league: 'MLB' | 'NFL' | 'MiLB',
  roof: 'open' | 'retractable' | 'fixed',
  roofTranslucency?: 'opaque' | 'translucent' | 'translucent-open-sides',
): string {
  if (roof === 'fixed' && (!roofTranslucency || roofTranslucency === 'opaque')) {
    return 'Fixed opaque roof seating bowl';
  }
  if (league === 'NFL') {
    const axis = NFL_FIELD_AXES[venueId];
    switch (axis?.method) {
      case 'osm-pitch':
        return 'NREL SPA solar math + OpenStreetMap and USGS NAIP field axis measurement';
      case 'osm-grass-tray':
        return 'NREL SPA solar math + OpenStreetMap grass-tray field axis measurement';
      case 'satellite':
        return 'NREL SPA solar math + Sentinel-2 satellite and OpenStreetMap field axis measurement';
      case 'imagery':
        return 'NREL SPA solar math + aerial imagery field axis measurement';
      default:
        return 'NREL SPA solar math (field axis pending open-roof aerial survey)';
    }
  }
  const dir = MILB_FIELD_DIRECTIONS[venueId];
  switch (dir?.method) {
    case 'gis-measured':
      return 'NREL SPA solar math + USGS NAIP GIS orthoimage orientation measurement';
    case 'photo':
      return 'NREL SPA solar math + USGS NAIP aerial photo orientation measurement';
    case 'satellite':
      return 'NREL SPA solar math + Sentinel-2 satellite orientation measurement';
    case 'unverified':
      return 'NREL SPA solar math (ballpark orientation pending aerial survey)';
    default:
      return 'NREL SPA solar math + aerial orientation measurement';
  }
}

export async function generateMetadata({ params }: StadiumPageProps): Promise<Metadata> {
  const { stadiumId } = await params;
  const resolvedId = getCanonicalStadiumId(stadiumId) ?? stadiumId;
  const stadium = MLB_STADIUMS.find((s) => s.id === resolvedId);

  if (stadium) {
    const detailedSections = await getStadiumSections(stadium.id, 'MLB');
    const summary = computeMlbSsrShadeSummary(stadium, detailedSections);
    const title = formatStadiumTitle(stadium.name, stadium.team);

    return buildPageMetadata({
      title,
      ogTitle: formatStadiumOgTitle(stadium.name, stadium.team),
      description: summary.metaDescription,
      path: `/stadium/${stadium.id}`,
      ogType: 'article',
      hasSegmentOgImage: true,
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    });
  }

  const venue = getUnifiedVenueById(resolvedId) ?? getUnifiedVenueById(resolvedId.toLowerCase());

  if (!venue) {
    return {
      title: 'Stadium Not Found | The Shadium',
      robots: { index: false, follow: false },
    };
  }

  const title = formatStadiumTitle(venue.name, venue.team);
  const description = buildNonMlbMetaDescription(venue);

  return buildPageMetadata({
    title,
    ogTitle: formatStadiumOgTitle(venue.name, venue.team),
    description,
    path: `/stadium/${venue.id}`,
    ogType: 'article',
    hasSegmentOgImage: true,
    other: {
      'venue:league': venue.league,
      'venue:sport': venue.venueType,
      'venue:city': venue.city,
      'venue:state': venue.state,
    },
  });
}

const CONTENT_PUBLISHED = '2025-04-01';

interface VenueSchemaInput {
  id: string;
  name: string;
  team: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  sport: string;
  city: string;
  state: string;
  latitude?: number;
  longitude?: number;
  capacity?: number;
  roof: 'open' | 'retractable' | 'fixed';
  roofTranslucency?: 'opaque' | 'translucent' | 'translucent-open-sides';
  canopyCoveragePct?: number;
  orientation?: number;
  orientationMeasured: boolean;
  geometryProvenance: string;
  description: string;
  dateModified: string;
  faqs: StadiumFaqItem[];
}

// Single consolidated `@graph` JSON-LD document for every venue page (MLB, MiLB, NFL).
// Shared physical venues emit a unified `StadiumOrArena` `@id` while keeping each
// tenant page's `Article`, `SportsTeam`, `FAQPage`, and `BreadcrumbList` distinct.
function buildVenueGraphSchema(v: VenueSchemaInput): Record<string, unknown> {
  const url = `${SITE_URL}/stadium/${v.id}`;
  const physicalCanonicalId = getPhysicalStadiumCanonicalId(v.id);
  const physicalUrl = `${SITE_URL}/stadium/${physicalCanonicalId}`;
  const stadiumNodeId = getPhysicalStadiumNodeId(v.id);
  const teamNodeId = `${url}#team`;
  const articleNodeId = `${url}#article`;
  const faqNodeId = `${url}#faq`;
  const breadcrumbNodeId = `${url}#breadcrumb`;
  const ogImageUrl = `${url}/opengraph-image`;
  const country = addressCountryForState(v.state);
  const isSharedPhysicalVenue = isSharedVenueName(v.name);
  const stadiumSameAs = getStadiumSameAs(v.id);
  const teamSameAs = getTeamSameAs(v.id);

  const additionalProperty: Array<Record<string, unknown>> = [
    {
      '@type': 'PropertyValue',
      name: 'Roof Type',
      value: formatRoofPropertyValue(v.roof, v.roofTranslucency),
    },
  ];

  if (v.canopyCoveragePct != null) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Canopy Coverage',
      value: `${v.canopyCoveragePct}%`,
      unitText: 'percent',
    });
  }

  if (v.orientationMeasured && v.orientation != null) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: v.league === 'NFL' ? 'Field Axis Orientation' : 'Home Plate to Center Field Orientation',
      value: `${v.orientation}° ${compassPoint(v.orientation)}`,
      unitText: 'degrees true north',
    });
  }

  additionalProperty.push({
    '@type': 'PropertyValue',
    name: 'Shade Geometry Provenance',
    value: v.geometryProvenance,
  });

  const article: Record<string, unknown> = {
    '@type': 'Article',
    '@id': articleNodeId,
    headline: `Shaded Seats at ${v.name} — ${v.team} Shade Guide`,
    description: v.description,
    image: [ogImageUrl],
    author: { '@type': 'Organization', '@id': SITE_ORG_ID, name: SITE_NAME, url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      '@id': SITE_ORG_ID,
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo512.png`,
        width: 512,
        height: 512,
      },
    },
    datePublished: CONTENT_PUBLISHED,
    dateModified: v.dateModified,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    about: [
      { '@id': stadiumNodeId },
      { '@id': teamNodeId },
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.shade-answer-speakable'],
    },
  };

  const stadium: Record<string, unknown> = {
    '@type': 'StadiumOrArena',
    '@id': stadiumNodeId,
    name: v.name,
    ...(isSharedPhysicalVenue ? {} : { alternateName: `${v.team} Home Venue` }),
    description: isSharedPhysicalVenue
      ? `${v.name} is a multi-tenant sports stadium located in ${v.city}, ${v.state}.`
      : `${v.name} is the home venue of the ${v.team}, located in ${v.city}, ${v.state}.`,
    url: physicalUrl,
    image: `${physicalUrl}/opengraph-image`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: v.city,
      addressRegion: v.state,
      addressCountry: country,
    },
    ...(v.latitude != null && v.longitude != null
      ? { geo: { '@type': 'GeoCoordinates', latitude: v.latitude, longitude: v.longitude } }
      : {}),
    ...(v.capacity ? { maximumAttendeeCapacity: v.capacity } : {}),
    ...(stadiumSameAs.length > 0 ? { sameAs: stadiumSameAs } : {}),
    additionalProperty,
  };

  const leagueFullName =
    v.league === 'MLB'
      ? 'Major League Baseball'
      : v.league === 'NFL'
        ? 'National Football League'
        : 'Minor League Baseball';

  const team: Record<string, unknown> = {
    '@type': 'SportsTeam',
    '@id': teamNodeId,
    name: v.team,
    sport: v.sport,
    homeLocation: {
      '@type': 'StadiumOrArena',
      '@id': stadiumNodeId,
      name: v.name,
    },
    memberOf: {
      '@type': 'SportsOrganization',
      name: leagueFullName,
    },
    ...(teamSameAs.length > 0 ? { sameAs: teamSameAs } : {}),
  };

  const faq: Record<string, unknown> = {
    '@type': 'FAQPage',
    '@id': faqNodeId,
    mainEntity: v.faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  // Matches the 4-level visible breadcrumb in StadiumTitleBlock.tsx
  const breadcrumb: Record<string, unknown> = {
    '@type': 'BreadcrumbList',
    '@id': breadcrumbNodeId,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Stadiums', item: `${SITE_URL}/stadiums` },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${v.league} Stadiums`,
        item: `${SITE_URL}/league/${v.league.toLowerCase()}`,
      },
      { '@type': 'ListItem', position: 4, name: v.name, item: url },
    ],
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [article, stadium, team, faq, breadcrumb],
  };
}

export default async function StadiumPage({ params }: StadiumPageProps) {
  const { stadiumId } = await params;

  // Permanent redirect (308) from legacy/alias/mixed-case MLB slugs to canonical stadium ID
  if (needsRedirect(stadiumId)) {
    const canonicalId = getCanonicalStadiumId(stadiumId);
    if (canonicalId) {
      permanentRedirect(`/stadium/${canonicalId}`);
      return null;
    }
  }

  let stadium = MLB_STADIUMS.find((s) => s.id === stadiumId);
  if (!stadium) {
    const canonicalId = getCanonicalStadiumId(stadiumId);
    if (canonicalId) {
      stadium = MLB_STADIUMS.find((s) => s.id === canonicalId);
    }
  }

  // Non-MLB venues (MiLB / NFL) render the comprehensive guide + live game lookup.
  if (!stadium) {
    const exactVenue = getUnifiedVenueById(stadiumId);
    if (!exactVenue) {
      // Lowercase-redirect mixed-case non-MLB slugs (e.g. /stadium/Lambeau-Field -> /stadium/lambeau-field)
      const lowerId = stadiumId.toLowerCase();
      if (lowerId !== stadiumId) {
        const normalizedVenue = getUnifiedVenueById(lowerId);
        if (normalizedVenue) {
          permanentRedirect(`/stadium/${normalizedVenue.id}`);
          return null;
        }
      }
      notFound();
      return null;
    }

    const venue = exactVenue;
    const roof = venue.roof ?? 'open';
    const fieldMeasured = venue.league === 'NFL' ? isFieldAxisMeasured(venue.id) : true;
    const orientationMeasured =
      venue.league === 'NFL'
        ? fieldMeasured
        : venue.league === 'MiLB'
          ? (MILB_FIELD_DIRECTIONS[venue.id]?.method ?? 'photo') !== 'unverified'
          : true;

    const nflSunSides = venue.league === 'NFL' && roof !== 'fixed' && fieldMeasured
      ? kickoffSunSides(venue)
      : undefined;
    const milbShadeSides = venue.league === 'MiLB' ? dayGameShadeSides(venue) : undefined;
    const faqs = buildNonMlbStadiumFaqs(venue, { nflSunSides, milbShadeSides });

    const venueGraph = buildVenueGraphSchema({
      id: venue.id,
      name: venue.name,
      team: venue.team,
      league: venue.league,
      sport: venue.venueType === 'football' ? 'American Football' : 'Baseball',
      city: venue.city,
      state: venue.state,
      latitude: venue.latitude,
      longitude: venue.longitude,
      capacity: venue.capacity,
      roof,
      roofTranslucency: venue.roofTranslucency,
      canopyCoveragePct: venue.canopyCoveragePct,
      orientation: venue.orientation,
      orientationMeasured,
      geometryProvenance: resolveNonMlbGeometryProvenance(venue.id, venue.league, roof, venue.roofTranslucency),
      description: buildNonMlbArticleDescription(venue),
      dateModified: SHADE_DATA_VERIFIED_ISO,
      faqs,
    });

    // Gate MLB-specific fidelity notice off for fixed-roof domes (every seat is covered)
    const note = roof === 'fixed' ? null : fidelityNote(getStadiumDataFidelity(venue.id));
    const provenance = computeNonMlbVenueProvenance(venue);
    const markdownSummary = buildNonMlbMarkdownSummary(venue, {
      nflSunSides,
      milbShadeSides,
      orientationMeasured,
    });
    const { default: ComprehensiveStadiumGuide } = await import(
      '../../../src/components/ComprehensiveStadiumGuide'
    );

    return (
      <div className={styles.pageContainer}>
        <SafeSchema schema={venueGraph} />
        <ComprehensiveStadiumGuide
          stadiumId={venue.id}
          venue={venue}
          orientationMeasured={orientationMeasured}
          guide={getStadiumGuide(venue.id)}
          fidelityNote={note}
          nflSunSides={nflSunSides}
          milbShadeSides={milbShadeSides}
          fieldAxisMeasured={fieldMeasured}
          faqs={faqs}
        />
        <VenueProvenanceCard provenance={provenance} />
        <VenueShareEmbedBar
          venueId={venue.id}
          venueName={venue.name}
          teamName={venue.team}
          league={venue.league}
          markdownSummary={markdownSummary}
        />
        <RelatedStadiums venueId={venue.id} />
        <ShadeDataVerified />
      </div>
    );
  }

  // Load only the DetailedSection[] needed for server-side MLB shade summary
  const detailedSections = await getStadiumSections(stadium.id, 'MLB');
  const amenities = getStadiumAmenities(stadium.id);
  const shadeSummary = computeMlbSsrShadeSummary(stadium, detailedSections);
  const faqs = buildMlbStadiumFaqs(stadium, shadeSummary);
  const orientationProv = getOrientationProvenance(stadium.id);
  const reviewedOn = latestIsoDate(
    getStadiumSectionProvenance(stadium.id)?.reviewedOn,
    getStadiumStructure(stadium.id)?.reviewedOn,
    orientationProv?.lastReviewed,
  );
  const mlbOrientationMeasured = stadium.roof !== 'fixed' && orientationProv?.method === 'gis-measured';

  const venueGraph = buildVenueGraphSchema({
    id: stadium.id,
    name: stadium.name,
    team: stadium.team,
    league: 'MLB',
    sport: 'Baseball',
    city: stadium.city,
    state: stadium.state,
    latitude: stadium.latitude,
    longitude: stadium.longitude,
    capacity: stadium.capacity,
    roof: stadium.roof,
    orientation: stadium.orientation,
    orientationMeasured: mlbOrientationMeasured,
    geometryProvenance: resolveMlbGeometryProvenance(stadium.id, stadium.roof),
    description: shadeSummary.articleDescription,
    dateModified: reviewedOn ?? SHADE_DATA_VERIFIED_ISO,
    faqs,
  });

  const provenance = computeMlbVenueProvenance(stadium);
  const markdownSummary = buildMlbMarkdownSummary(stadium, shadeSummary);
  const { default: StadiumPageSSR } = await import('./StadiumPageSSR');

  return (
    <div className={`${styles.pageContainer} ${killOverhang.killOverhang}`}>
      <SafeSchema schema={venueGraph} />

      <div className={styles.contentSection}>
        <StadiumPageSSR
          stadium={stadium}
          amenities={amenities}
          shadeSummary={shadeSummary}
          faqs={faqs}
          provenance={provenance}
          markdownSummary={markdownSummary}
        />
      </div>

      <RelatedStadiums venueId={stadium.id} />
      <ShadeDataVerified verifiedOn={reviewedOn} />
    </div>
  );
}
