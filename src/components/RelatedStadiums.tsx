import Link from 'next/link';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById, UnifiedVenue } from '../data/unifiedVenues';
import { getDivisionMates } from '../data/mlbDivisions';
import { ChevronRightIcon, StadiumIcon } from './Icons';

// Great-circle distance in miles.
function haversineMiles(a: UnifiedVenue, b: UnifiedVenue): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 3958.8;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// "Nearby / same-division stadiums" internal-linking block.
// MLB venues show their division-mates; other venues show the nearest distinct
// venues in the same league, and shared physical venues (MetLife, SoFi, Roger
// Dean, Sutter Health Park) cross-link co-tenants across leagues cleanly
// instead of listing themselves at "0 mi".
export function RelatedStadiums({ venueId }: { venueId: string }) {
  const venue = getUnifiedVenueById(venueId);
  if (!venue) return null;

  const coTenants = ALL_UNIFIED_VENUES.filter(
    (v) =>
      v.id !== venueId &&
      (v.name.toLowerCase() === venue.name.toLowerCase() || haversineMiles(venue, v) < 0.08),
  );
  const coTenantIds = new Set(coTenants.map((v) => v.id));

  let heading = 'Nearby stadiums';
  let related: Array<{ id: string; name: string; sub: string }> = [];

  const mates = getDivisionMates(venueId);
  if (mates.length) {
    heading = 'Same-division stadiums';
    related = mates
      .map((id) => getUnifiedVenueById(id))
      .filter((v): v is UnifiedVenue => v != null)
      .map((v) => ({ id: v.id, name: v.name, sub: v.team }));
  } else {
    related = ALL_UNIFIED_VENUES
      .filter((v) => v.id !== venueId && v.league === venue.league && !coTenantIds.has(v.id))
      .map((v) => ({ v, d: haversineMiles(venue, v) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 4)
      .map(({ v, d }) => ({ id: v.id, name: v.name, sub: `${v.city}, ${v.state} · ${Math.round(d)} mi` }));
  }

  if (!related.length && !coTenants.length) return null;

  return (
    <section
      className="related-stadiums"
      aria-label={heading}
      style={{
        margin: '0.5rem auto 0',
        width: '100%',
        maxWidth: '1200px',
        padding: '1.25rem 1.5rem',
        borderRadius: 'var(--radius-lg, 14px)',
        border: '1px solid var(--ui-border, #E2E8F0)',
        background: 'var(--paper, #FFFFFF)',
        boxShadow: 'var(--shadow-xs, 0 1px 2px rgba(11, 31, 58, 0.05))',
        boxSizing: 'border-box',
      }}
    >
      {coTenants.length > 0 && (
        <p
          style={{
            margin: related.length > 0 ? '0 0 1rem' : 0,
            padding: '0.65rem 0.9rem',
            borderRadius: 'var(--radius-md, 10px)',
            background: 'var(--brand-50, #F3F8FE)',
            border: '1px solid var(--brand-100, #E8F1FC)',
            fontSize: '0.9rem',
            color: 'var(--ink-800, #1B2432)',
          }}
        >
          <strong style={{ color: 'var(--brand-900, #0B1F3A)' }}>Also home to:</strong>{' '}
          {coTenants.map((partner, idx) => (
            <span key={partner.id}>
              {idx > 0 && ', '}
              <Link
                href={`/stadium/${partner.id}`}
                style={{ color: 'var(--brand-700, #15437D)', fontWeight: 600, textDecoration: 'underline' }}
              >
                {partner.team} at {partner.name}
              </Link>
            </span>
          ))}
        </p>
      )}
      {related.length > 0 && (
        <>
          <h2
            style={{
              fontFamily: 'var(--font-family-display, inherit)',
              fontSize: '1.15rem',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginTop: 0,
              marginBottom: '0.875rem',
              color: 'var(--brand-900, #0B1F3A)',
            }}
          >
            {heading}
          </h2>
          <ul
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '0.625rem',
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}
          >
            {related.map((r) => (
              <li key={r.id} style={{ margin: 0, minWidth: 0 }}>
                <Link
                  href={`/stadium/${r.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    padding: '0.7rem 0.875rem',
                    borderRadius: 'var(--radius-md, 10px)',
                    border: '1px solid var(--ui-border, #E2E8F0)',
                    background: 'var(--paper-soft, #F1F5F9)',
                    textDecoration: 'none',
                    color: 'var(--brand-900, #0B1F3A)',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', minWidth: 0 }}>
                    <span style={{ color: 'var(--brand-700, #15437D)', display: 'inline-flex', flexShrink: 0 }} aria-hidden="true">
                      <StadiumIcon size={15} />
                    </span>
                    <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          color: 'var(--brand-700, #15437D)',
                          lineHeight: 1.25,
                        }}
                      >
                        {r.name}
                      </span>
                      <span
                        style={{
                          color: 'var(--ink-600, #475569)',
                          fontSize: '0.8rem',
                          fontVariantNumeric: 'tabular-nums',
                          lineHeight: 1.3,
                        }}
                      >
                        {r.sub}
                      </span>
                    </span>
                  </span>
                  <span style={{ color: 'var(--ink-500, #64748B)', display: 'inline-flex', flexShrink: 0 }} aria-hidden="true">
                    <ChevronRightIcon size={14} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
