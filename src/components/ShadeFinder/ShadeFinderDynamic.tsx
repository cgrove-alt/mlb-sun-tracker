'use client';

import dynamic from 'next/dynamic';
import type { FinderPark } from './ShadeFinder';

/**
 * Dynamically loaded MLB ShadeFinder chunk wrapper.
 * Keeping ShadeFinder behind `next/dynamic(..., { ssr: false })` ensures:
 * - The 152 NFL/MiLB `/stadium/*` routes never ship MLB lidar/section JS or CSS.
 * - MLB pages paint the SSR shade answer and 3-window table immediately without
 *   blocking on the interactive bowl-map chunk, while reserving fixed skeleton
 *   height to prevent CLS.
 */
const ShadeFinder = dynamic(() => import('./ShadeFinder'), {
  ssr: false,
  loading: () => (
    <section
      className="shade-finder-loading-shell"
      aria-label="Shade finder"
      aria-busy="true"
      style={{
        width: '100%',
        maxWidth: '780px',
        minHeight: '880px',
        margin: '0 auto',
        padding: '20px',
        background: 'var(--paper, #FFFFFF)',
        border: '1px solid var(--ui-border, #E2E8F0)',
        borderRadius: 'var(--radius-lg, 14px)',
        boxSizing: 'border-box',
      }}
    >
      <div
        role="status"
        aria-live="polite"
        aria-label="Loading stadium shade map"
        style={{ display: 'grid', gap: '12px' }}
      >
        <div
          aria-hidden="true"
          style={{
            height: '44px',
            borderRadius: '10px',
            background: 'var(--paper-soft, #F1F5F9)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            height: '56px',
            borderRadius: '10px',
            background: 'var(--paper-soft, #F1F5F9)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            height: '420px',
            borderRadius: '12px',
            background: 'var(--paper-soft, #F1F5F9)',
          }}
        />
      </div>
    </section>
  ),
});

export interface ShadeFinderDynamicProps {
  parks: FinderPark[];
  lockedStadiumId?: string;
}

export default function ShadeFinderDynamic({ parks, lockedStadiumId }: ShadeFinderDynamicProps) {
  return <ShadeFinder parks={parks} lockedStadiumId={lockedStadiumId} />;
}
