'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangleIcon, CheckIcon, XIcon } from './Icons';
import styles from './ReportInaccuracyModal.module.css';

export type ReportIssueType =
  | 'shade-data'
  | 'section-info'
  | 'obstruction'
  | 'pricing'
  | 'other';

export interface ReportInaccuracyModalProps {
  venueId: string;
  venueName: string;
  teamName: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  onClose: () => void;
}

const ISSUE_OPTIONS: ReadonlyArray<{ value: ReportIssueType; label: string }> = [
  { value: 'shade-data', label: 'Shade or sun timing inaccuracy' },
  { value: 'section-info', label: 'Section numbers, rows, or overhang info' },
  { value: 'obstruction', label: 'Roof, canopy, or ballpark renovation' },
  { value: 'pricing', label: 'Seating tier or ticket area label' },
  { value: 'other', label: 'Other venue update' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ReportInaccuracyModal({
  venueId,
  venueName,
  teamName,
  league,
  onClose,
}: ReportInaccuracyModalProps) {
  const [issueType, setIssueType] = useState<ReportIssueType>('shade-data');
  const [section, setSection] = useState('');
  const [gameTime, setGameTime] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLSelectElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    firstFieldRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !submitting) {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocusedRef.current?.focus?.();
    };
  }, [onClose, submitting]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && !submitting) {
      onClose();
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg(null);

    const trimmedDesc = description.trim();
    const trimmedSection = section.trim();
    const trimmedGameTime = gameTime.trim();
    const trimmedEmail = email.trim();

    if (trimmedDesc.length < 10) {
      setErrorMsg('Please include at least 10 characters describing what you observed.');
      return;
    }

    const fullDescription = trimmedGameTime
      ? `[Game time: ${trimmedGameTime}] ${trimmedDesc}`
      : trimmedDesc;

    if (fullDescription.length > 1000) {
      setErrorMsg('Description must be under 1,000 characters total.');
      return;
    }

    if (trimmedSection.length > 50) {
      setErrorMsg('Section field must be 50 characters or fewer.');
      return;
    }

    if (trimmedEmail && !EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }

    const payload: {
      stadium: string;
      stadiumName: string;
      section?: string;
      issueType: ReportIssueType;
      description: string;
      email?: string;
      timestamp: string;
    } = {
      stadium: venueId,
      stadiumName: venueName,
      issueType,
      description: fullDescription,
      timestamp: new Date().toISOString(),
    };

    if (trimmedSection) payload.section = trimmedSection;
    if (trimmedEmail) payload.email = trimmedEmail;

    setSubmitting(true);
    try {
      const response = await fetch('/api/report-inaccuracy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      let data: { success?: boolean; message?: string; error?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || data.success === false) {
        setErrorMsg(
          data.error ||
            (response.status === 429
              ? 'Too many submissions. Please try again later.'
              : 'Could not submit your update. Please try again.'),
        );
        return;
      }

      setSuccessMsg(
        data.message || 'Report submitted successfully. Thank you for helping keep our stadium data accurate!',
      );
    } catch {
      setErrorMsg('Network error while submitting your report. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      data-testid="report-inaccuracy-backdrop"
    >
      <div
        ref={dialogRef}
        className={styles.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-inaccuracy-title"
        aria-describedby="report-inaccuracy-desc"
      >
        <div className={styles.header}>
          <div>
            <h2 id="report-inaccuracy-title" className={styles.title}>
              Report a shade or seating update
            </h2>
            <p id="report-inaccuracy-desc" className={styles.subtitle}>
              Spotted a sun-line mismatch, new overhang, or renumbered section at{' '}
              <strong>{venueName}</strong>? Let us know.
            </p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            disabled={submitting}
            aria-label="Close report dialog"
          >
            <XIcon size={18} />
          </button>
        </div>

        <div className={styles.venueChip}>
          <span className={styles.venueLeague}>{league}</span>
          <span className={styles.venueName}>
            {venueName} · {teamName}
          </span>
        </div>

        {successMsg ? (
          <div className={styles.successBox} role="status" aria-live="polite">
            <span className={styles.successIcon} aria-hidden="true">
              <CheckIcon size={18} />
            </span>
            <div className={styles.successBody}>
              <p className={styles.successTitle}>Update received</p>
              <p className={styles.successText}>{successMsg}</p>
            </div>
            <div className={styles.actions}>
              <button type="button" className={styles.primaryBtn} onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.field}>
              <label htmlFor="report-issue-type" className={styles.label}>
                Issue category
              </label>
              <select
                ref={firstFieldRef}
                id="report-issue-type"
                name="issueType"
                value={issueType}
                onChange={(e) => setIssueType(e.target.value as ReportIssueType)}
                className={styles.select}
                disabled={submitting}
              >
                {ISSUE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.rowTwo}>
              <div className={styles.field}>
                <label htmlFor="report-section" className={styles.label}>
                  Section / Row <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  id="report-section"
                  name="section"
                  type="text"
                  maxLength={50}
                  value={section}
                  onChange={(e) => setSection(e.target.value)}
                  placeholder="e.g. Sec 115, Row 14"
                  className={styles.input}
                  disabled={submitting}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="report-game-time" className={styles.label}>
                  Game date / time <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  id="report-game-time"
                  name="gameTime"
                  type="text"
                  maxLength={80}
                  value={gameTime}
                  onChange={(e) => setGameTime(e.target.value)}
                  placeholder="e.g. Jul 15, 1:05 PM"
                  className={styles.input}
                  disabled={submitting}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="report-description" className={styles.label}>
                What did you see? <span className={styles.required}>*</span>
              </label>
              <textarea
                id="report-description"
                name="description"
                rows={4}
                required
                minLength={10}
                maxLength={900}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe where the shadow line fell, which row was covered, or what changed in the seating chart..."
                className={styles.textarea}
                disabled={submitting}
              />
              <span className={styles.hint}>
                Minimum 10 characters ({description.trim().length}/900)
              </span>
            </div>

            <div className={styles.field}>
              <label htmlFor="report-email" className={styles.label}>
                Email <span className={styles.optional}>(optional, only if you want follow-up)</span>
              </label>
              <input
                id="report-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={styles.input}
                disabled={submitting}
              />
            </div>

            {errorMsg && (
              <div className={styles.errorBox} role="alert">
                <AlertTriangleIcon size={16} className={styles.errorIcon} />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.secondaryBtn}
                onClick={onClose}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={styles.primaryBtn}
                disabled={submitting}
              >
                {submitting ? 'Submitting…' : 'Submit report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
