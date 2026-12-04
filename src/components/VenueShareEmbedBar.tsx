'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AlertTriangleIcon, CheckIcon, LinkCopyIcon, ListIcon, ShareIcon } from './Icons';
import styles from './VenueShareEmbedBar.module.css';

const ReportInaccuracyModal = dynamic(() => import('./ReportInaccuracyModal'), {
  ssr: false,
  loading: () => (
    <div className={styles.modalLoading} role="status" aria-live="polite">
      Opening report form…
    </div>
  ),
});

export interface VenueShareEmbedBarProps {
  venueId: string;
  venueName: string;
  teamName: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  markdownSummary: string;
}

export function buildVenueEmbedCode(venueId: string, venueName: string): string {
  const safeTitle = `${venueName} Shade Card — The Shadium`.replace(/"/g, '&quot;');
  return `<iframe src="https://theshadium.com/embed/${encodeURIComponent(venueId)}" title="${safeTitle}" width="100%" height="360" style="border:0;border-radius:12px;max-width:640px;" loading="lazy"></iframe>`;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea selection copy.
    }
  }
  if (typeof document !== 'undefined') {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch {
      document.body.removeChild(area);
      return false;
    }
  }
  return false;
}

/**
 * Lightweight client island for every venue page (MLB, NFL, MiLB):
 * - 1-click Copy Markdown Shade Table (pre-computed server-side)
 * - Embeddable Shade Card iframe toggle & copy (`https://theshadium.com/embed/<id>`)
 * - Lazy-loaded "Report a shade or seating update" modal wired to POST /api/report-inaccuracy
 *
 * Imports ZERO stadium/venue data modules to preserve P1 client bundle budgets.
 */
export default function VenueShareEmbedBar({
  venueId,
  venueName,
  teamName,
  league,
  markdownSummary,
}: VenueShareEmbedBarProps) {
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [liveStatus, setLiveStatus] = useState('');

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const embedCode = buildVenueEmbedCode(venueId, venueName);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const flashCopied = useCallback((kind: 'markdown' | 'embed', label: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (kind === 'markdown') {
      setCopiedMarkdown(true);
      setCopiedEmbed(false);
    } else {
      setCopiedEmbed(true);
      setCopiedMarkdown(false);
    }
    setLiveStatus(label);
    timerRef.current = setTimeout(() => {
      setCopiedMarkdown(false);
      setCopiedEmbed(false);
    }, 2500);
  }, []);

  const handleCopyMarkdown = async () => {
    const ok = await copyTextToClipboard(markdownSummary);
    if (ok) {
      flashCopied('markdown', `Copied Markdown shade table for ${venueName}.`);
    } else {
      setLiveStatus('Could not copy automatically. Please check browser clipboard permissions.');
    }
  };

  const handleCopyEmbed = async () => {
    const ok = await copyTextToClipboard(embedCode);
    if (ok) {
      flashCopied('embed', `Copied embed code for ${venueName}.`);
    } else {
      setLiveStatus('Could not copy automatically. Select the embed snippet below to copy.');
    }
  };

  return (
    <aside
      className={styles.bar}
      aria-label={`Share, embed, or update ${venueName} shade guide`}
      data-testid="venue-share-embed-bar"
    >
      <div className={styles.row}>
        <div className={styles.intro}>
          <span className={styles.introTitle}>Share, embed, or improve this guide</span>
          <span className={styles.introSub}>
            Copy a Markdown table for Reddit or blogs, embed the shade card, or flag a stadium change.
          </span>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.actionBtn}
            onClick={handleCopyMarkdown}
          >
            {copiedMarkdown ? <CheckIcon size={15} /> : <ListIcon size={15} />}
            <span>{copiedMarkdown ? 'Copied Markdown' : 'Copy Markdown Shade Table'}</span>
          </button>

          <button
            type="button"
            className={`${styles.actionBtn} ${showEmbed ? styles.actionBtnActive : ''}`}
            aria-expanded={showEmbed}
            aria-controls={`embed-panel-${venueId}`}
            onClick={() => setShowEmbed((prev) => !prev)}
          >
            <ShareIcon size={15} />
            <span>Embed Shade Card</span>
          </button>

          <button
            type="button"
            className={styles.reportBtn}
            onClick={() => setIsReportOpen(true)}
          >
            <AlertTriangleIcon size={15} />
            <span>Report a shade or seating update</span>
          </button>
        </div>
      </div>

      {showEmbed && (
        <div id={`embed-panel-${venueId}`} className={styles.embedPanel}>
          <div className={styles.embedHeader}>
            <label htmlFor={`embed-snippet-${venueId}`} className={styles.embedLabel}>
              Embeddable Shade Card HTML snippet
            </label>
            <button
              type="button"
              className={styles.copySnippetBtn}
              onClick={handleCopyEmbed}
            >
              {copiedEmbed ? <CheckIcon size={14} /> : <LinkCopyIcon size={14} />}
              <span>{copiedEmbed ? 'Copied' : 'Copy snippet'}</span>
            </button>
          </div>
          <textarea
            id={`embed-snippet-${venueId}`}
            readOnly
            rows={3}
            value={embedCode}
            onFocus={(e) => e.currentTarget.select()}
            className={styles.embedCode}
            aria-label={`Embed code for ${venueName}`}
          />
        </div>
      )}

      <span className={styles.srOnly} role="status" aria-live="polite">
        {liveStatus}
      </span>

      {isReportOpen && (
        <ReportInaccuracyModal
          venueId={venueId}
          venueName={venueName}
          teamName={teamName}
          league={league}
          onClose={() => setIsReportOpen(false)}
        />
      )}
    </aside>
  );
}
