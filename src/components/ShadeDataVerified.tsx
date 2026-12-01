import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../data/shadeDataVerified';
import { ShieldCheckIcon } from './Icons';

// Source-review date. This deliberately does not call the shade geometry
// "verified": reviewing a seating chart validates inventory provenance, not
// row/overhang/obstruction measurements.
export function ShadeDataVerified({ verifiedOn }: { verifiedOn?: string }) {
  const verifiedIso = verifiedOn ?? SHADE_DATA_VERIFIED_ISO;
  const verifiedLabel = verifiedOn
    ? new Intl.DateTimeFormat('en-US', {
        dateStyle: 'long',
        timeZone: 'UTC',
      }).format(new Date(`${verifiedOn}T00:00:00Z`))
    : SHADE_DATA_VERIFIED_LABEL;

  return (
    <p
      className="shade-data-verified"
      style={{
        margin: '0.5rem auto 0',
        maxWidth: '1200px',
        padding: '0.625rem 1rem',
        fontSize: '0.8125rem',
        color: 'var(--ink-600, #475569)',
        fontVariantNumeric: 'tabular-nums',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        flexWrap: 'wrap',
        textAlign: 'center',
      }}
    >
      <span style={{ display: 'inline-flex', color: 'var(--brand-600, #1D569E)' }} aria-hidden="true">
        <ShieldCheckIcon size={14} />
      </span>
      <span>
        {verifiedOn ? 'Section source last reviewed:' : 'Venue dataset last reviewed:'}{' '}
        <time dateTime={verifiedIso} style={{ fontWeight: 600, color: 'var(--ink-700, #334155)' }}>
          {verifiedLabel}
        </time>
      </span>
    </p>
  );
}
