import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { MLB_STADIUMS } from '../../../src/data/stadiums';
import { getStadiumSectionsAsync } from '../../../src/data/getStadiumSections';
import { getStadiumSections } from '../../../src/data/stadium-data-aggregator';
import { getStadiumAmenities } from '../../../src/data/stadiumAmenities';
import { getStadiumGuide } from '../../../src/data/guides';
// R1: computed server-side so the venue page ships only the current venue's
// guide/section/fidelity data — these full datasets never reach the client.
import { getStadiumDataFidelity, fidelityNote } from '../../../src/data/stadiumDataFidelity';
import { getCanonicalStadiumId, needsRedirect } from '../../../src/utils/stadiumSlugMapping';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById } from '../../../src/data/unifiedVenues';
import { STADIUM_WIKIPEDIA } from '../../../src/data/stadiumWikipedia';
import { SHADE_DATA_VERIFIED_ISO } from '../../../src/data/shadeDataVerified';
import ComprehensiveStadiumGuide from '../../../src/components/ComprehensiveStadiumGuide';
import { ShadeDataVerified } from '../../../src/components/ShadeDataVerified';
import { getStadiumSectionProvenance } from '../../../src/data/stadiumSectionProvenance';
import { getStadiumStructure } from '../../../src/data/stadiumStructures';
import { getOrientationProvenance } from '../../../src/data/stadiumOrientationProvenance';
import { RelatedStadiums } from '../../../src/components/RelatedStadiums';
import { SafeSchema } from '../../../components/SafeSchema';
import StadiumPageSSR from './StadiumPageSSR';
import { kickoffSunSides } from '../../../src/utils/nflSunSide';
import { dayGameShadeSides } from '../../../src/utils/shadeSide';
import { isFieldAxisMeasured } from '../../../src/data/nflOrientationMeasurements';
import {
  addressCountryForState,
  buildPageMetadata,
  formatStadiumOgTitle,
  formatStadiumTitle,
  shortTeamName,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../../src/utils/pageMetadata';
import {
  buildMlbStadiumFaqs,
  buildNonMlbStadiumFaqs,
  computeMlbSsrShadeSummary,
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

  const venue = getUnifiedVenueById(resolvedId);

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
  league: string;
  sport: string;
  city: string;
  state: string;
  latitude?: number;
  longitude?: number;
  capacity?: number;
  description: string;
  dateModified: string;
  faqs: StadiumFaqItem[];
}

// Single source of JSON-LD for every venue page (MLB, MiLB, NFL).
// FAQPage is always generated verbatim from the same `faqs` array rendered visibly.
function buildVenueSchemas(v: VenueSchemaInput): Record<string, unknown>[] {
  const url = `${SITE_URL}/stadium/${v.id}`;
  const stadiumNodeId = `${url}#stadium`;
  const ogImageUrl = `${url}/opengraph-image`;
  const wikipedia = STADIUM_WIKIPEDIA[v.id];
  const country = addressCountryForState(v.state);

  const article: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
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
    about: {
      '@type': 'StadiumOrArena',
      '@id': stadiumNodeId,
      name: v.name,
      address: {
        '@type': 'PostalAddress',
        addressLocality: v.city,
        addressRegion: v.state,
        addressCountry: country,
      },
    },
  };

  const stadium: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'StadiumOrArena',
    '@id': stadiumNodeId,
    name: v.name,
    alternateName: `${v.team} Home Venue`,
    description: `${v.name} is the home venue of the ${v.team}, located in ${v.city}, ${v.state}.`,
    url,
    image: ogImageUrl,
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
    ...(wikipedia ? { sameAs: [wikipedia] } : {}),
  };

  const leagueFullName =
    v.league === 'MLB'
      ? 'Major League Baseball'
      : v.league === 'NFL'
        ? 'National Football League'
        : v.league === 'MiLB'
          ? 'Minor League Baseball'
          : undefined;

  const team: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SportsTeam',
    '@id': `${url}#team`,
    name: v.team,
    sport: v.sport,
    homeLocation: {
      '@type': 'StadiumOrArena',
      '@id': stadiumNodeId,
      name: v.name,
    },
    ...(leagueFullName
      ? {
          memberOf: {
            '@type': 'SportsOrganization',
            name: leagueFullName,
          },
        }
      : {}),
  };

  const faq: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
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
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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

  return [article, stadium, team, faq, breadcrumb];
}

export default async function StadiumPage({ params }: StadiumPageProps) {
  const { stadiumId } = await params;

  // Permanent redirect (308) from legacy/alias slugs to canonical stadium ID
  if (needsRedirect(stadiumId)) {
    const canonicalId = getCanonicalStadiumId(stadiumId);
    if (canonicalId) {
      permanentRedirect(`/stadium/${canonicalId}`);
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
    const venue = getUnifiedVenueById(stadiumId);
    if (!venue) {
      notFound();
    }

    const fieldMeasured = venue.league === 'NFL' ? isFieldAxisMeasured(venue.id) : true;
    const nflSunSides = venue.league === 'NFL' && venue.roof !== 'fixed' && fieldMeasured
      ? kickoffSunSides(venue)
      : undefined;
    const milbShadeSides = venue.league === 'MiLB' ? dayGameShadeSides(venue) : undefined;
    const faqs = buildNonMlbStadiumFaqs(venue, { nflSunSides, milbShadeSides });

    const venueSchemas = buildVenueSchemas({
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
      description: buildNonMlbArticleDescription(venue),
      dateModified: SHADE_DATA_VERIFIED_ISO,
      faqs,
    });

    // Gate MLB-specific fidelity notice off for fixed-roof domes (every seat is covered)
    const note = venue.roof === 'fixed' ? null : fidelityNote(getStadiumDataFidelity(venue.id));

    return (
      <div className={styles.pageContainer}>
        {venueSchemas.map((schema, i) => (
          <SafeSchema key={i} schema={schema} />
        ))}
        <ComprehensiveStadiumGuide
          stadiumId={venue.id}
          guide={getStadiumGuide(venue.id)}
          fidelityNote={note}
          nflSunSides={nflSunSides}
          milbShadeSides={milbShadeSides}
          fieldAxisMeasured={fieldMeasured}
          faqs={faqs}
        />
        <RelatedStadiums venueId={venue.id} />
        <ShadeDataVerified />
      </div>
    );
  }

  // Load both compact page sections and full DetailedSection[] for server-side shade summary
  const [sections, detailedSections] = await Promise.all([
    getStadiumSectionsAsync(stadium.id),
    getStadiumSections(stadium.id, 'MLB'),
  ]);
  const amenities = getStadiumAmenities(stadium.id);
  const guide = getStadiumGuide(stadium.id) || getStadiumGuide(stadiumId);
  const shadeSummary = computeMlbSsrShadeSummary(stadium, detailedSections);
  const faqs = buildMlbStadiumFaqs(stadium, shadeSummary);
  const reviewedOn = latestIsoDate(
    getStadiumSectionProvenance(stadium.id)?.reviewedOn,
    getStadiumStructure(stadium.id)?.reviewedOn,
    getOrientationProvenance(stadium.id)?.lastReviewed,
  );

  const venueSchemas = buildVenueSchemas({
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
    description: shadeSummary.articleDescription,
    dateModified: reviewedOn ?? SHADE_DATA_VERIFIED_ISO,
    faqs,
  });

  return (
    <div className={`${styles.pageContainer} ${killOverhang.killOverhang}`}>
      {venueSchemas.map((schema, i) => (
        <SafeSchema key={i} schema={schema} />
      ))}

      <div className={styles.contentSection}>
        <StadiumPageSSR
          stadium={stadium}
          sections={sections}
          amenities={amenities}
          guide={guide}
          shadeSummary={shadeSummary}
          faqs={faqs}
        />
      </div>

      <RelatedStadiums venueId={stadium.id} />
      <ShadeDataVerified verifiedOn={reviewedOn} />
    </div>
  );
}
