'use client';

import React, { useState, useCallback, useEffect, useId, useRef } from 'react';
import Breadcrumb from '../Breadcrumb/Breadcrumb';
import { StadiumTitleBlockProps } from './StadiumTitleBlock.types';
import { compassPoint } from '../../utils/compass';
import { formatStadiumHeading } from '../../utils/pageMetadata';
import {
  BaseballIcon,
  CalendarIcon,
  CheckIcon,
  CompassIcon,
  ExternalLinkIcon,
  FootballIcon,
  InfoIcon,
  LinkCopyIcon,
  MapPinIcon,
  MinusIcon,
  RoofFixedIcon,
  RoofOpenIcon,
  RoofRetractableIcon,
  ShadeHalfIcon,
  ShareIcon,
  StadiumIcon,
  SunIcon,
} from '../Icons';
import styles from './StadiumTitleBlock.module.css';

const IANA_TIMEZONE_LABELS: Record<string, string> = {
  'America/New_York': 'Eastern (America/New_York)',
  'America/Detroit': 'Eastern (America/Detroit)',
  'America/Toronto': 'Eastern (America/Toronto)',
  'America/Indiana/Indianapolis': 'Eastern (America/Indiana/Indianapolis)',
  'America/Chicago': 'Central (America/Chicago)',
  'America/Denver': 'Mountain (America/Denver)',
  'America/Phoenix': 'Mountain — No DST (America/Phoenix)',
  'America/Los_Angeles': 'Pacific (America/Los_Angeles)',
  'America/Vancouver': 'Pacific (America/Vancouver)',
};

const STATE_TIMEZONE_FALLBACK: Record<string, string> = {
  CA: 'Pacific',
  WA: 'Pacific',
  OR: 'Pacific',
  NV: 'Pacific',
  BC: 'Pacific',
  AZ: 'Mountain (No DST)',
  CO: 'Mountain',
  UT: 'Mountain',
  NM: 'Mountain',
  MT: 'Mountain',
  ID: 'Mountain',
  WY: 'Mountain',
  TX: 'Central',
  IL: 'Central',
  WI: 'Central',
  MO: 'Central',
  MN: 'Central',
  LA: 'Central',
  TN: 'Central',
  KS: 'Central',
  IA: 'Central',
  NE: 'Central',
  OK: 'Central',
  AR: 'Central',
  AL: 'Central',
  MS: 'Central',
  SD: 'Central',
  ND: 'Central',
};

function formatTimeZone(timezone: string | undefined, state: string): string {
  if (timezone) {
    if (IANA_TIMEZONE_LABELS[timezone]) return IANA_TIMEZONE_LABELS[timezone];
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        timeZoneName: 'longGeneric',
      }).formatToParts(new Date('2026-07-01T12:00:00Z'));
      const name = parts.find((p) => p.type === 'timeZoneName')?.value;
      return name ? `${name} (${timezone})` : timezone;
    } catch {
      return timezone;
    }
  }
  return STATE_TIMEZONE_FALLBACK[state] || 'Eastern';
}

function renderRoofIcon(type: string) {
  switch (type) {
    case 'retractable':
      return <RoofRetractableIcon size={15} />;
    case 'fixed':
      return <RoofFixedIcon size={15} />;
    case 'open':
    default:
      return <RoofOpenIcon size={15} />;
  }
}

const StadiumTitleBlock: React.FC<StadiumTitleBlockProps> = ({
  data,
  showBreadcrumb = true,
  className = '',
  compact = false,
  gameInfo,
  weatherInfo,
  shadeInfo,
  onCalculateShade,
  onViewSections,
}) => {
  const { purpose, stadium, team, quickFacts } = data;
  const { location, capacity, orientation, roofType, yearBuilt, timezone } = quickFacts;
  const domed = roofType === 'fixed';
  const football = team.league === 'NFL';
  const direction = orientation === undefined
    ? undefined
    : football
      ? `Field runs ${compassPoint(orientation)}–${compassPoint((orientation + 180) % 360)} · ${orientation}°`
      : `Faces ${compassPoint(orientation)} · ${orientation}°`;

  const [isExpanded, setIsExpanded] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState('');
  const shareRef = useRef<HTMLDivElement>(null);
  const shareBtnRef = useRef<HTMLButtonElement>(null);
  const detailsId = useId();

  useEffect(() => {
    if (!showShareMenu) return;
    const onPointerDown = (event: MouseEvent) => {
      if (shareRef.current && !shareRef.current.contains(event.target as Node)) {
        setShowShareMenu(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowShareMenu(false);
        shareBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [showShareMenu]);

  useEffect(() => {
    if (!copyFeedback) return;
    const timer = window.setTimeout(() => setCopyFeedback(''), 2500);
    return () => window.clearTimeout(timer);
  }, [copyFeedback]);

  const getRoofTypeDisplay = (type: string) => {
    switch (type) {
      case 'open': return 'Open Air';
      case 'retractable': return 'Retractable Roof';
      case 'fixed': return 'Fixed Roof';
      default: return type;
    }
  };

  const getPurposeText = (value: string) => {
    switch (value) {
      case 'shade-guide': return 'SHADE GUIDE';
      case 'game-day': return 'GAME DAY';
      case 'visitor-guide': return 'VISITOR GUIDE';
      default: return value.toUpperCase();
    }
  };

  const getCapacityLabel = (league: string) => (league === 'NFL' ? 'capacity' : 'seats');

  const getClimateZone = (state: string) => {
    const zones: Record<string, string> = {
      CA: 'Mediterranean',
      AZ: 'Desert',
      NV: 'Desert',
      TX: 'Subtropical',
      FL: 'Tropical',
      LA: 'Humid Subtropical',
      GA: 'Humid Subtropical',
      NC: 'Humid Subtropical',
      SC: 'Humid Subtropical',
      TN: 'Humid Subtropical',
      NY: 'Continental',
      MA: 'Continental',
      IL: 'Continental',
      WI: 'Continental',
      MN: 'Continental',
      MI: 'Continental',
      OH: 'Continental',
      PA: 'Continental',
      MO: 'Continental',
      ON: 'Continental',
      CO: 'Semi-arid',
      WA: 'Marine',
      OR: 'Marine',
      BC: 'Marine',
    };
    return zones[state] || 'Temperate';
  };

  const toggleExpanded = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const handleShare = useCallback(async (platform: string) => {
    const url = window.location.href;
    const text = `Check out shaded seats at ${stadium.name} (${team.name})`;

    switch (platform) {
      case 'twitter':
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
          '_blank',
          'noopener,noreferrer',
        );
        break;
      case 'facebook':
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
          '_blank',
          'noopener,noreferrer',
        );
        break;
      case 'copy':
        try {
          await navigator.clipboard.writeText(url);
          setCopyFeedback('Link copied');
        } catch {
          setCopyFeedback('Copy failed — use address bar');
        }
        break;
    }
    setShowShareMenu(false);
  }, [stadium.name, team.name]);

  // Matches the 4-level BreadcrumbList JSON-LD emitted by app/stadium/[stadiumId]/page.tsx
  const leagueSlug = team.league.toLowerCase();
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Stadiums', href: '/stadiums' },
    { label: `${team.league} Stadiums`, href: `/league/${leagueSlug}` },
    { label: stadium.name },
  ];

  const displayTimeZone = formatTimeZone(timezone, location.state);
  const leagueChipClass =
    team.league === 'NFL'
      ? styles.leagueNfl
      : team.league === 'MiLB'
        ? styles.leagueMilb
        : styles.leagueMlb;

  return (
    <div className={`${styles.titleBlock} ${className} ${compact ? styles.compact : ''}`}>
      {showBreadcrumb && (
        <div className={styles.breadcrumbWrapper}>
          <Breadcrumb items={breadcrumbItems} className={styles.breadcrumb} />
        </div>
      )}

      <div className={styles.badgeRow}>
        <div className={styles.purposeBadge} aria-label={`${getPurposeText(purpose)} for ${stadium.name}`}>
          <span className={styles.purposeText}>{getPurposeText(purpose)}</span>
        </div>

        <span className={`${styles.league} ${leagueChipClass}`}>
          <span className={styles.leagueIcon} aria-hidden="true">
            {football ? <FootballIcon size={13} /> : <BaseballIcon size={13} />}
          </span>
          {team.league}
        </span>

        {gameInfo?.isToday && (
          <div className={styles.gameIndicator}>
            <span className={styles.liveDot} aria-hidden="true" />
            <span className={styles.gameText}>
              Game Today {gameInfo.time && `at ${gameInfo.time}`}
            </span>
          </div>
        )}
      </div>

      <div className={styles.titleRow}>
        <div className={styles.headingGroup}>
          <h1 className={styles.stadiumName}>{formatStadiumHeading(stadium.name, team.name)}</h1>
          <div className={styles.teamInfo}>
            <span className={styles.teamName}>{team.name}</span>
            {team.division && (
              <>
                <span className={styles.separator} aria-hidden="true">·</span>
                <span className={styles.division}>{team.division}</span>
              </>
            )}
          </div>
        </div>

        <div className={styles.controls}>
          <div className={styles.shareWrapper} ref={shareRef}>
            <button
              ref={shareBtnRef}
              type="button"
              className={styles.controlButton}
              onClick={() => setShowShareMenu((prev) => !prev)}
              aria-label="Share stadium"
              aria-expanded={showShareMenu}
              aria-haspopup="menu"
              title="Share"
            >
              <ShareIcon size={16} />
            </button>
            {showShareMenu && (
              <div className={styles.shareMenu} role="menu" aria-label="Share options">
                <button type="button" role="menuitem" onClick={() => handleShare('copy')}>
                  <LinkCopyIcon size={14} />
                  <span>Copy Link</span>
                </button>
                <button type="button" role="menuitem" onClick={() => handleShare('twitter')}>
                  <ExternalLinkIcon size={14} />
                  <span>Share on X / Twitter</span>
                </button>
                <button type="button" role="menuitem" onClick={() => handleShare('facebook')}>
                  <ExternalLinkIcon size={14} />
                  <span>Share on Facebook</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            className={`${styles.controlButton} ${isExpanded ? styles.controlButtonActive : ''}`}
            onClick={toggleExpanded}
            aria-label={isExpanded ? 'Show fewer venue details' : 'Show more venue details'}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
            title={isExpanded ? 'Show less' : 'Venue specifications'}
          >
            {isExpanded ? <MinusIcon size={16} /> : <InfoIcon size={16} />}
          </button>

          {copyFeedback && (
            <span className={styles.copyToast} role="status" aria-live="polite">
              <CheckIcon size={13} />
              <span>{copyFeedback}</span>
            </span>
          )}
        </div>
      </div>

      <div className={styles.quickFacts}>
        <div className={styles.factPill}>
          <span className={styles.factIcon} aria-hidden="true">
            <MapPinIcon size={15} />
          </span>
          <span className={styles.factText}>{location.city}, {location.state}</span>
        </div>

        <div className={styles.factPill}>
          <span className={styles.factIcon} aria-hidden="true">
            <StadiumIcon size={15} />
          </span>
          <span className={`${styles.factText} ${styles.tabular}`}>
            {capacity.toLocaleString()} {getCapacityLabel(team.league)}
          </span>
        </div>

        {!domed && direction && (
          <div className={styles.factPill}>
            <span className={styles.factIcon} aria-hidden="true">
              <CompassIcon size={15} />
            </span>
            <span className={`${styles.factText} ${styles.tabular}`}>{direction}</span>
          </div>
        )}

        <div className={styles.factPill}>
          <span className={styles.factIcon} aria-hidden="true">
            {renderRoofIcon(roofType)}
          </span>
          <span className={styles.factText}>{getRoofTypeDisplay(roofType)}</span>
        </div>

        {yearBuilt && (
          <div className={styles.factPill}>
            <span className={styles.factIcon} aria-hidden="true">
              <CalendarIcon size={15} />
            </span>
            <span className={`${styles.factText} ${styles.tabular}`}>Built {yearBuilt}</span>
          </div>
        )}
      </div>

      {isExpanded && (
        <div id={detailsId} className={styles.expandedSection}>
          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <p className={styles.detailCardTitle}>Stadium Details</p>
              <dl className={styles.detailsList}>
                <dt>Full Name</dt>
                <dd>{stadium.name}</dd>
                <dt>Home Team</dt>
                <dd>{team.name}</dd>
                <dt>League</dt>
                <dd>{team.league} {team.division && `· ${team.division}`}</dd>
                <dt>Year Built</dt>
                <dd className={styles.tabular}>{yearBuilt || 'N/A'}</dd>
                <dt>Seating Capacity</dt>
                <dd className={styles.tabular}>{capacity.toLocaleString()}</dd>
                <dt>Field Orientation</dt>
                <dd className={styles.tabular}>
                  {domed
                    ? 'N/A — fixed roof'
                    : orientation === undefined
                      ? 'Not measured yet'
                      : football
                        ? `${compassPoint(orientation)}–${compassPoint((orientation + 180) % 360)} (${orientation}°)`
                        : `${compassPoint(orientation)}, home plate to center field (${orientation}°)`}
                </dd>
              </dl>
            </div>

            <div className={styles.detailCard}>
              <p className={styles.detailCardTitle}>Location &amp; Climate</p>
              <dl className={styles.detailsList}>
                <dt>City</dt>
                <dd>{location.city}</dd>
                <dt>State / Province</dt>
                <dd>{location.state}</dd>
                <dt>Roof Type</dt>
                <dd>{getRoofTypeDisplay(roofType)}</dd>
                <dt>Climate Zone</dt>
                <dd>{getClimateZone(location.state)}</dd>
                <dt>Time Zone</dt>
                <dd>{displayTimeZone}</dd>
              </dl>
            </div>
          </div>
        </div>
      )}

      {(weatherInfo || shadeInfo) && (
        <div className={styles.enhancedInfo}>
          {weatherInfo && (
            <div className={styles.weatherCard}>
              <span className={styles.weatherIcon} aria-hidden="true">
                <SunIcon size={20} />
              </span>
              <div className={styles.weatherDetails}>
                <span className={`${styles.temperature} ${styles.tabular}`}>{weatherInfo.temperature}°F</span>
                <span className={styles.condition}>{weatherInfo.condition}</span>
              </div>
            </div>
          )}

          {shadeInfo?.percentage !== undefined && (
            <div className={styles.shadeCard}>
              <div className={styles.shadeIndicator}>
                <span className={`${styles.shadePercentage} ${styles.tabular}`}>{shadeInfo.percentage}%</span>
                <span className={styles.shadeLabel}>Shaded</span>
              </div>
              {shadeInfo.bestSections && shadeInfo.bestSections.length > 0 && (
                <span className={styles.shadeSections}>
                  Best: {shadeInfo.bestSections.slice(0, 3).join(', ')}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {(onCalculateShade || onViewSections) && (
        <div className={styles.actionButtons}>
          {onCalculateShade && (
            <button
              type="button"
              className={styles.actionButton}
              onClick={onCalculateShade}
              aria-label="Calculate shade for this stadium"
            >
              <ShadeHalfIcon size={16} />
              <span className={styles.buttonText}>Calculate Shade</span>
            </button>
          )}
          {onViewSections && (
            <button
              type="button"
              className={`${styles.actionButton} ${styles.secondaryButton}`}
              onClick={onViewSections}
              aria-label="View all sections"
            >
              <StadiumIcon size={16} />
              <span className={styles.buttonText}>View Sections</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default StadiumTitleBlock;
