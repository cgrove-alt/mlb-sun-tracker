'use client';

import Link from 'next/link';
import { AlertTriangleIcon } from '../../../src/components/Icons';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '65vh',
        padding: '2rem 1rem',
        background: 'var(--bg-canvas, #F6F8FB)',
      }}
    >
      <div
        style={{
          maxWidth: '480px',
          width: '100%',
          padding: '2rem',
          textAlign: 'center',
          background: 'var(--paper, #FFFFFF)',
          border: '1px solid var(--ui-border, #E2E8F0)',
          borderRadius: 'var(--radius-lg, 14px)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            margin: '0 auto 1rem',
            borderRadius: '12px',
            background: 'var(--conf-low-bg, #FEE2E2)',
            color: 'var(--error, #DC2626)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-hidden="true"
        >
          <AlertTriangleIcon size={24} />
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-family-display, inherit)',
            fontSize: '1.5rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: 'var(--ink-900, #0B1220)',
            margin: '0 0 0.75rem',
          }}
        >
          Something went wrong
        </h1>
        <p
          style={{
            color: 'var(--ink-600, #475569)',
            margin: '0 0 1.5rem',
            fontSize: '0.95rem',
            lineHeight: 1.55,
          }}
        >
          {error.message || 'The stadium guide failed to load.'}
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              minHeight: '44px',
              padding: '0.65rem 1.35rem',
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: '#ffffff',
              background: 'var(--brand-700, #15437D)',
              border: '1px solid var(--brand-700, #15437D)',
              borderRadius: 'var(--radius-md, 10px)',
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
          <Link
            href="/stadiums"
            style={{
              minHeight: '44px',
              padding: '0.65rem 1.35rem',
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: 'var(--brand-900, #0B1F3A)',
              background: 'var(--paper, #FFFFFF)',
              border: '1px solid var(--border-control, #CBD5E1)',
              borderRadius: 'var(--radius-md, 10px)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            Browse all stadiums
          </Link>
        </div>
      </div>
    </div>
  );
}
