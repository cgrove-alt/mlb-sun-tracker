import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MLB_STADIUMS, type Stadium } from '../../../src/data/stadiums';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById, type UnifiedVenue } from '../../../src/data/unifiedVenues';
import { getStadiumSections } from '../../../src/data/stadium-data-aggregator';
import { getCanonicalStadiumId } from '../../../src/utils/stadiumSlugMapping';
import { computeMlbSsrShadeSummary } from '../../stadium/[stadiumId]/mlbShadeSummary';
import { kickoffSunSides, type FieldSunSide } from '../../../src/utils/nflSunSide';
import { dayGameShadeSides } from '../../../src/utils/shadeSide';
import { isFieldAxisMeasured, NFL_FIELD_AXES } from '../../../src/data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../../../src/data/milbOrientationMeasurements';
import { compassPoint } from '../../../src/utils/compass';
import { buildPageMetadata, canonicalUrl, SITE_NAME } from '../../../src/utils/pageMetadata';
import {
  BrandMarkIcon,
  CompassIcon,
  RoofFixedIcon,
  RoofOpenIcon,
  RoofRetractableIcon,
} from '../../../src/components/Icons';
import styles from './embed.module.css';

interface EmbedPageProps {
  params: Promise<{
    stadiumId: string;
  }>;
}

interface ResolvedVenue {
  canonicalId: string;
  mlbStadium: Stadium | null;
  venue: UnifiedVenue;
}

function resolveVenueForEmbed(rawSlug: string): ResolvedVenue | null {
  const canonicalMlbId = getCanonicalStadiumId(rawSlug);
  const candidateId = canonicalMlbId ?? rawSlug;
  const mlbStadium = MLB_STADIUMS.find((s) => s.id === candidateId) ?? null;

  if (mlbStadium) {
    const unified = getUnifiedVenueById(mlbStadium.id);
    if (unified) {
      return { canonicalId: mlbStadium.id, mlbStadium, venue: unified };
    }
  }

  const venue = getUnifiedVenueById(candidateId) ?? getUnifiedVenueById(candidateId.toLowerCase());
  if (!venue) return null;

  const matchedMlb = venue.league === 'MLB' ? MLB_STADIUMS.find((s) => s.id === venue.id) ?? null : null;
  return { canonicalId: venue.id, mlbStadium: matchedMlb, venue };
}

export async function generateStaticParams() {
  const ids = new Set<string>([
    ...MLB_STADIUMS.map((s) => s.id),
    ...ALL_UNIFIED_VENUES.map((v) => v.id),
  ]);
  return Array.from(ids).map((stadiumId) => ({ stadiumId }));
}

export async function generateMetadata({ params }: EmbedPageProps): Promise<Metadata> {
  const { stadiumId } = await params;
  const resolved = resolveVenueForEmbed(stadiumId);

  if (!resolved) {
    return {
      title: `Stadium Not Found | ${SITE_NAME}`,
      robots: { index: false, follow: false },
    };
  }

  const { canonicalId, venue } = resolved;
  const canonicalStadiumUrl = canonicalUrl(`/stadium/${canonicalId}`);

  return buildPageMetadata({
    title: `${venue.name} Shade Card (${venue.team}) | ${SITE_NAME}`,
    description: `Embeddable sun and shade summary card for ${venue.name} (${venue.team}, ${venue.city}, ${venue.state}) powered by The Shadium.`,
    path: `/embed/${canonicalId}`,
    canonical: canonicalStadiumUrl,
    robots: {
      index: false,
      follow: true,
    },
  });
}

function isOpaqueFixedRoof(venue: UnifiedVenue): boolean {
  return (
    venue.roof === 'fixed' &&
    venue.roofTranslucency !== 'translucent' &&
    venue.roofTranslucency !== 'translucent-open-sides'
  );
}

function roofBadgeLabel(venue: UnifiedVenue): string {
  if (venue.roof === 'fixed') {
    if (venue.roofTranslucency === 'translucent-open-sides') return 'Translucent ETFE • Open Sides';
    if (venue.roofTranslucency === 'translucent') return 'Translucent ETFE Roof';
    return 'Fixed Roof (All Shaded)';
  }
  if (venue.roof === 'retractable') return 'Retractable Roof';
  if (venue.canopyCoveragePct) return `Open Air (~${venue.canopyCoveragePct}% Canopy)`;
  return 'Open Air';
}

function orientationBadgeLabel(venue: UnifiedVenue): string | null {
  if (isOpaqueFixedRoof(venue)) return null;
  if (venue.league === 'NFL' && NFL_FIELD_AXES[venue.id]?.method === 'not-measured') {
    return 'Field axis pending survey';
  }
  if (venue.league === 'MiLB' && MILB_FIELD_DIRECTIONS[venue.id]?.method === 'unverified') {
    return 'Orientation pending survey';
  }
  const deg = Math.round(venue.orientation);
  return venue.league === 'NFL'
    ? `Axis ${compassPoint(deg)} (${deg}°)`
    : `Faces ${compassPoint(deg)} (${deg}°)`;
}

function formatNflSideLine(side: FieldSunSide): { main: string; sub: string } {
  if (side.clear) {
    return {
      main: `${capitalize(side.shadedSideline)} sideline shades first`,
      sub: `${capitalize(side.sunnySideline)} sideline & ${side.sunFacingEndZone} end zone face sun`,
    };
  }
  if (side.shadedEndZone) {
    return {
      main: `${capitalize(side.shadedEndZone)} end zone shaded`,
      sub: `Sun runs along field; overhangs shade best (${side.sunFacingEndZone} end zone faces sun)`,
    };
  }
  return {
    main: 'Sun runs along field',
    sub: `Overhang seats offer best shade (${side.sunFacingEndZone} end zone faces sun)`,
  };
}

function capitalize(value: string): string {
  return value ? `${value.charAt(0).toUpperCase()}${value.slice(1)}` : value;
}

function conciseMlbWindowText(summaryText: string): string {
  // Trim trailing parenthetical percentage sentence when the % column already displays it cleanly.
  return summaryText.replace(/\s*\(\d+% of rated sections[^)]*\)/i, '').trim();
}

export default async function EmbedStadiumCardPage({ params }: EmbedPageProps) {
  const { stadiumId } = await params;
  const resolved = resolveVenueForEmbed(stadiumId);

  if (!resolved) {
    notFound();
    return null;
  }

  const { canonicalId, mlbStadium, venue } = resolved;
  const stadiumUrl = canonicalUrl(`/stadium/${canonicalId}`);
  const roofLabel = roofBadgeLabel(venue);
  const orientLabel = orientationBadgeLabel(venue);
  const isGlareOrPending =
    venue.roofTranslucency === 'translucent' ||
    venue.roofTranslucency === 'translucent-open-sides' ||
    Boolean(venue.sunGlareNote) ||
    orientLabel?.includes('pending');

  const RoofBadgeIcon =
    venue.roof === 'fixed'
      ? RoofFixedIcon
      : venue.roof === 'retractable'
        ? RoofRetractableIcon
        : RoofOpenIcon;

  // Render league-specific engine-computed body
  let bodyContent: React.ReactNode;

  if (mlbStadium) {
    const sections = await getStadiumSections(mlbStadium.id, 'MLB');
    const summary = computeMlbSsrShadeSummary(mlbStadium, sections);
    const isDome = mlbStadium.roof === 'fixed';

    if (isDome) {
      bodyContent = (
        <p className={styles.leadAnswer}>
          <strong>All seats shaded (100%).</strong> {mlbStadium.name} has a permanent fixed roof
          covering the entire seating bowl for every {mlbStadium.team} start time.
        </p>
      );
    } else {
      const sideText =
        summary.dayShadeSides.length > 0
          ? `the ${summary.dayShadeSides.join(' & ')}`
          : 'covered back rows under decks and roofs';
      const shadeVerb = summary.dayShadeSides.length === 1 ? 'shades' : 'shade';

      bodyContent = (
        <>
          <p className={styles.leadAnswer}>
            {mlbStadium.roof === 'retractable' ? (
              <>
                <strong>Roof closed:</strong> every seat is shaded. <strong>When open:</strong>{' '}
                {sideText} {shadeVerb} earliest on summer day games (mid-July NREL model).
              </>
            ) : (
              <>
                For summer day games, <strong>{sideText}</strong> {shadeVerb} earliest as the sun
                moves west (mid-July NREL SPA + stand-geometry model).
              </>
            )}
          </p>
          <div className={styles.miniTableWrap}>
            <table className={styles.miniTable} aria-label={`${mlbStadium.name} representative start-time shade`}>
              <thead>
                <tr>
                  <th scope="col">Start</th>
                  <th scope="col">Shaded</th>
                  <th scope="col">Shadiest areas</th>
                  <th scope="col">Conf.</th>
                </tr>
              </thead>
              <tbody>
                {summary.windows.map((w) => {
                  const pct = w.totalRated > 0 ? Math.round((w.shadedCount / w.totalRated) * 100) : 0;
                  return (
                    <tr key={w.firstPitchLocal}>
                      <td className={styles.timeCell}>{w.firstPitchLocal}</td>
                      <td className={styles.pctCell}>{pct}%</td>
                      <td>{conciseMlbWindowText(w.shadedSummary)}</td>
                      <td>
                        <span className={styles.confPill}>{w.confidenceLabel}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      );
    }
  } else if (venue.league === 'NFL') {
    if (isOpaqueFixedRoof(venue)) {
      bodyContent = (
        <p className={styles.leadAnswer}>
          <strong>All seats shaded at every kickoff.</strong> {venue.name} has a permanent opaque
          fixed roof blocking direct sunlight across the entire bowl.
        </p>
      );
    } else if (venue.roof === 'fixed' && venue.roofTranslucency === 'translucent-open-sides') {
      bodyContent = (
        <div className={styles.caveatBox}>
          <strong>Translucent ETFE canopy with open sides (not an opaque dome):</strong>{' '}
          {venue.sunGlareNote ??
            'Overhead sunlight is diffused while low afternoon sun enters directly through the open sides.'}
        </div>
      );
    } else if (venue.roof === 'fixed' && venue.roofTranslucency === 'translucent') {
      bodyContent = (
        <div className={styles.caveatBox}>
          <strong>Translucent ETFE roof (not an opaque dome):</strong>{' '}
          {venue.sunGlareNote ??
            'Overhead sunburn is reduced, but diffused daylight and glass glare still enter the bowl.'}
        </div>
      );
    } else if (!isFieldAxisMeasured(venue.id)) {
      bodyContent = (
        <div className={styles.caveatBox}>
          <strong>Roof closed shades all seats; open-roof axis unmeasured:</strong> The retractable
          roof is closed in available aerial imagery, so open-roof sideline shade is withheld
          pending aerial verification rather than guessed.
        </div>
      );
    } else {
      const sides = kickoffSunSides(venue);
      const slots: Array<{ label: string; main: string; sub: string }> = [];
      if (sides.hostsEarlySlot === false) {
        const lateInfo = formatNflSideLine(sides.late);
        slots.push({ label: `${sides.lateLabel ?? 'Afternoon'} Kickoff`, ...lateInfo });
      } else {
        const earlyInfo = formatNflSideLine(sides.early);
        const lateInfo = formatNflSideLine(sides.late);
        slots.push({ label: `${sides.earlyLabel ?? '1:00 PM'} Kickoff`, ...earlyInfo });
        slots.push({ label: `${sides.lateLabel ?? '4:25 PM'} Kickoff`, ...lateInfo });
      }
      if (!sides.nightAfterSunset && sides.nightSide && sides.nightLabel) {
        const nightInfo = formatNflSideLine(sides.nightSide);
        slots.push({ label: `${sides.nightLabel} Early Prime-Time`, ...nightInfo });
      }

      bodyContent = (
        <>
          {venue.sunGlareNote && (
            <div className={styles.caveatBox}>
              <strong>Glare note:</strong> {venue.sunGlareNote}
            </div>
          )}
          {venue.roof === 'retractable' && !venue.sunGlareNote && (
            <p className={styles.leadAnswer}>
              <strong>Roof closed:</strong> every seat is shaded. <strong>When open</strong>{' '}
              (early-season NREL kickoff windows):
            </p>
          )}
          {venue.canopyCoveragePct && (
            <p className={styles.leadAnswer}>
              A permanent canopy covers roughly <strong>{venue.canopyCoveragePct}% of seats</strong>{' '}
              in addition to the sideline sun angles below.
            </p>
          )}
          <div className={styles.slotGrid}>
            {slots.map((slot) => (
              <div key={slot.label} className={styles.slotCard}>
                <p className={styles.slotLabel}>{slot.label}</p>
                <p className={styles.slotValue}>{slot.main}</p>
                <p className={styles.slotSub}>{slot.sub}</p>
              </div>
            ))}
          </div>
        </>
      );
    }
  } else {
    // MiLB
    const milbDir = MILB_FIELD_DIRECTIONS[venue.id];
    if (milbDir?.method === 'unverified') {
      bodyContent = (
        <div className={styles.caveatBox}>
          <strong>Orientation pending aerial verification:</strong> {venue.name} is a recently
          opened or relocated ballpark awaiting post-opening aerial survey. Seats under the roof or
          press-box overhang offer the most reliable daytime shade.
        </div>
      );
    } else {
      const sides = dayGameShadeSides(venue);
      bodyContent =
        sides.length > 0 ? (
          <p className={styles.leadAnswer}>
            For 1:05 PM day games at <strong>{venue.name}</strong>,{' '}
            <strong>the {sides.join(' & ')}</strong> {sides.length === 1 ? 'shades' : 'shade'}{' '}
            earliest based on its {compassPoint(venue.orientation)} ({Math.round(venue.orientation)}
            °) field orientation. Pick a specific game on The Shadium for evening sun angles and
            live cloud cover.
          </p>
        ) : (
          <p className={styles.leadAnswer}>
            For 1:05 PM day games at <strong>{venue.name}</strong>, the sun sits behind the
            outfield for much of the afternoon, so covered rows under the roof or press-box
            overhang offer the surest shade.
          </p>
        );
    }
  }

  return (
    <article className={styles.card} aria-label={`${venue.name} shade summary card`}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <h1 className={styles.venueName}>{venue.name}</h1>
          <span className={styles.leaguePill}>
            {venue.league}
            {venue.level ? ` • ${venue.level}` : ''}
          </span>
        </div>
        <p className={styles.metaRow}>
          {venue.team} · {venue.city}, {venue.state}
        </p>
        <div className={styles.badges}>
          <span className={`${styles.badge} ${isGlareOrPending ? styles.badgeAmber : ''}`}>
            <RoofBadgeIcon size={13} />
            <span>{roofLabel}</span>
          </span>
          {orientLabel && (
            <span className={styles.badge}>
              <CompassIcon size={13} />
              <span>{orientLabel}</span>
            </span>
          )}
        </div>
      </header>

      <div className={styles.body}>{bodyContent}</div>

      <footer className={styles.footer}>
        <span className={styles.brandAttribution}>
          <BrandMarkIcon size={16} variant="light" />
          <span>The Shadium</span>
        </span>
        <a
          href={stadiumUrl}
          target="_blank"
          rel="noopener"
          className={styles.ctaLink}
        >
          <span>Full interactive shade map on The Shadium →</span>
        </a>
      </footer>
    </article>
  );
}
