import React from 'react';
import { InfoIcon } from './Icons';

interface FidelityNoticeProps {
  /**
   * Precomputed fidelity note text. Pass null/undefined to render nothing.
   * Compute it with `fidelityNote(getStadiumDataFidelity(id))` from
   * src/data/stadiumDataFidelity.ts — do that on the server (or in an
   * already-deferred client tree) so the fidelity classifier never lands in a
   * page's first-load bundle.
   */
  note: string | null | undefined;
}

/**
 * Honest disclosure of the boundary between source-backed section identities
 * and modeled physical geometry. Purely presentational —
 * the fidelity classification lives in src/data/stadiumDataFidelity.ts and is
 * passed in as `note` by the caller.
 *
 * NOTE: the fidelity classifier is MLB-specific, so callers should only supply
 * a note in MLB contexts (gate non-MLB callers, e.g. by venue.league === 'MLB').
 */
export const FidelityNotice: React.FC<FidelityNoticeProps> = ({ note }) => {
  if (!note) return null;
  return (
    <div
      className="fidelity-notice"
      role="note"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        margin: '0.75rem 0 1rem',
        padding: '0.75rem 1rem',
        background: 'var(--paper-soft, #F1F5F9)',
        border: '1px solid var(--ui-border, #E2E8F0)',
        borderRadius: 'var(--radius-md, 10px)',
        color: 'var(--ink-700, #334155)',
        fontSize: '0.85rem',
        lineHeight: 1.5,
      }}
    >
      <span style={{ flexShrink: 0, marginTop: '2px', color: 'var(--accent-700, #15437D)', display: 'inline-flex' }} aria-hidden="true">
        <InfoIcon size={16} />
      </span>
      <span>{note}</span>
    </div>
  );
};

export default FidelityNotice;
