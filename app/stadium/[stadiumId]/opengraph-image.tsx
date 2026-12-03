import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { MLB_STADIUMS } from '../../../src/data/stadiums';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById } from '../../../src/data/unifiedVenues';
import { kickoffSunSides } from '../../../src/utils/nflSunSide';
import { isFieldAxisMeasured } from '../../../src/data/nflOrientationMeasurements';
import { getCanonicalStadiumId } from '../../../src/utils/stadiumSlugMapping';

// Per-venue Open Graph image (audit Phase 8): a branded 1200x630 card with the
// venue name, team, and a one-line shade takeaway — replaces the
// generic logo512.png og:image on every venue page.
export const alt = 'The Shadium — venue shade guide';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Generate one image per venue (mirrors the page's params).
export function generateStaticParams() {
  const ids = new Set<string>([
    ...MLB_STADIUMS.map((s) => s.id),
    ...ALL_UNIFIED_VENUES.map((v) => v.id),
  ]);
  return Array.from(ids).map((stadiumId) => ({ stadiumId }));
}

/** Same sun-path answer as the NFL page's ShadeAnswer. */
function nflTakeaway(venue: NonNullable<ReturnType<typeof getUnifiedVenueById>>): string {
  if (!isFieldAxisMeasured(venue.id)) {
    return venue.sunGlareNote ? 'Retractable roof + west end-zone glare' : 'Roof closed: every seat is shaded';
  }
  const { early, earlyLabel } = kickoffSunSides(venue);
  const slot = earlyLabel ?? '1 PM';
  const base = early.clear
    ? `${slot}: ${early.shadedSideline} sideline shades first`
    : `${slot}: sun runs along the field`;
  if (venue.roof === 'retractable') {
    return venue.sunGlareNote
      ? `Roof open (${base}) · west glass glare when closed`
      : `Roof open · ${base}`;
  }
  if (venue.canopyCoveragePct) {
    return `${base} · ~${venue.canopyCoveragePct}% canopy`;
  }
  return base;
}

function fixedRoofTakeaway(venue?: ReturnType<typeof getUnifiedVenueById>): string {
  if (venue?.roofTranslucency === 'translucent-open-sides') {
    return 'Translucent ETFE canopy & open sides: filtered sun + side glare';
  }
  if (venue?.roofTranslucency === 'translucent') {
    if (venue.id === 'us-bank-stadium') {
      return '60% transparent ETFE roof: afternoon sun hits field & north bowl';
    }
    return 'Translucent ETFE roof: diffused daylight, no direct sunburn';
  }
  return 'Fixed roof: every seat is shaded';
}

export default async function Image({ params }: { params: Promise<{ stadiumId: string }> }) {
  const { stadiumId } = await params;
  const resolvedId = getCanonicalStadiumId(stadiumId) ?? stadiumId;
  const stadium = MLB_STADIUMS.find((s) => s.id === resolvedId);
  const venue =
    getUnifiedVenueById(resolvedId) ??
    getUnifiedVenueById(resolvedId.toLowerCase());

  if (!stadium && !venue) {
    notFound();
  }

  const name = stadium?.name ?? venue!.name;
  const team = stadium?.team ?? venue!.team;
  const league = venue?.league ?? 'MLB';
  const roof = stadium?.roof ?? venue?.roof;
  const takeaway = roof === 'fixed'
    ? fixedRoofTakeaway(venue)
    : stadium
      ? 'Shade for every section, every game'
      : venue?.league === 'NFL'
        ? nflTakeaway(venue)
        : 'Sun and shade guide';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #0b2545 0%, #13315c 60%, #1b4a7a 100%)',
          color: '#ffffff',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, letterSpacing: 2, color: '#bcd4f0', fontWeight: 700 }}>
          <span style={{ fontSize: 40, marginRight: 14 }}>☀️</span>
          THE SHADIUM
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05 }}>{name}</div>
          {team ? <div style={{ fontSize: 38, color: '#9fc0e8', marginTop: 12 }}>{`${team} · ${league}`}</div> : null}
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          {/* two-tone shade/sun bar */}
          <div style={{ display: 'flex', width: 220, height: 26, borderRadius: 13, overflow: 'hidden', marginRight: 24 }}>
            <div style={{ display: 'flex', width: 110, height: 26, background: '#1e3a5f' }} />
            <div style={{ display: 'flex', width: 110, height: 26, background: '#f6c453' }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 600 }}>{takeaway}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
