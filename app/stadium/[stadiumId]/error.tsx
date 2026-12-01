'use client';

import Link from 'next/link';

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
        minHeight: '70vh',
        padding: '2rem',
        textAlign: 'center',
        background: '#f8f9fa',
      }}
    >
      <h1 style={{ fontSize: '1.75rem', color: '#b91c1c', marginBottom: '1rem' }}>
        Something went wrong
      </h1>
      <p style={{ color: '#374151', marginBottom: '2rem', maxWidth: '480px' }}>
        {error.message || 'The stadium guide failed to load.'}
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            fontWeight: 600,
            color: '#ffffff',
            background: '#1d4ed8',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
          }}
        >
          Try again
        </button>
        <Link
          href="/stadiums"
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            fontWeight: 600,
            color: '#1e3a8a',
            background: '#ffffff',
            border: '2px solid #1e3a8a',
            borderRadius: '0.5rem',
            textDecoration: 'none',
          }}
        >
          Browse all stadiums
        </Link>
      </div>
    </div>
  );
}
