import Link from 'next/link';
import type { VenueProvenanceSummary } from '../../app/stadium/[stadiumId]/mlbShadeSummary';
import { ExternalLinkIcon, ShieldCheckIcon } from './Icons';
import styles from './VenueProvenanceCard.module.css';

export interface VenueProvenanceCardProps {
  provenance: VenueProvenanceSummary;
}

function badgeClassForTone(tone: VenueProvenanceSummary['badgeTone']): string {
  switch (tone) {
    case 'verified':
      return styles.badgeVerified;
    case 'estimated':
      return styles.badgeEstimated;
    case 'pending':
      return styles.badgePending;
    case 'dome':
      return styles.badgeDome;
  }
}

/**
 * Pure Server Component displaying verified per-park measurement and
 * methodology provenance (aerial orthoimagery, lidar, seating chart,
 * OSM/real-game verification) with zero client JS overhead.
 */
export function VenueProvenanceCard({ provenance }: VenueProvenanceCardProps) {
  const headingId = `venue-provenance-title-${provenance.venueId}`;

  return (
    <section
      className={styles.card}
      aria-labelledby={headingId}
      data-testid="venue-provenance-card"
    >
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.iconBadge} aria-hidden="true">
            <ShieldCheckIcon size={17} />
          </span>
          <div>
            <p className={styles.eyebrow}>Measurement Provenance</p>
            <h2 id={headingId} className={styles.title}>
              How {provenance.venueName} shade is modeled
            </h2>
          </div>
        </div>
        <span className={`${styles.badge} ${badgeClassForTone(provenance.badgeTone)}`}>
          {provenance.badgeLabel}
        </span>
      </div>

      <p className={styles.summary}>{provenance.summaryLine}</p>

      <dl className={styles.factsGrid}>
        {provenance.facts.map((fact) => (
          <div key={fact.label} className={styles.factItem}>
            <dt className={styles.factLabel}>{fact.label}</dt>
            <dd className={styles.factValue}>
              <span className={styles.factMain}>{fact.value}</span>
              {fact.detail && <span className={styles.factDetail}>{fact.detail}</span>}
              {fact.href && (
                <a
                  href={fact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.externalLink}
                >
                  <span>Official club seating chart</span>
                  <ExternalLinkIcon size={12} />
                </a>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <div className={styles.footer}>
        <span className={styles.reviewed}>
          Provenance reviewed{' '}
          <time dateTime={provenance.lastReviewedIso}>{provenance.lastReviewedLabel}</time>
        </span>
        <nav className={styles.links} aria-label="Methodology and editorial standards">
          <Link href="/how-it-works" className={styles.footerLink}>
            How we calculate shade
          </Link>
          <span className={styles.dot} aria-hidden="true">·</span>
          <Link href="/about" className={styles.footerLink}>
            About our methodology
          </Link>
        </nav>
      </div>
    </section>
  );
}
