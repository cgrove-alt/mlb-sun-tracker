import React from 'react';

export type VenueIconName =
  | 'arrow-right'
  | 'baseball'
  | 'calendar'
  | 'chevron-right'
  | 'clock'
  | 'compass'
  | 'download'
  | 'football'
  | 'map-pin'
  | 'roof-fixed'
  | 'roof-open'
  | 'roof-retractable'
  | 'search'
  | 'stadium'
  | 'sun'
  | 'x';

export const VENUE_ICON_ID_PREFIX = 'venue-icon-';

const S = 1.75;

export function venueIconHref(name: VenueIconName): string {
  return `#${VENUE_ICON_ID_PREFIX}${name}`;
}

export function roofIconName(roof: string): 'roof-fixed' | 'roof-retractable' | 'roof-open' {
  if (roof === 'fixed') return 'roof-fixed';
  if (roof === 'retractable') return 'roof-retractable';
  return 'roof-open';
}

export interface VenueSpriteIconProps {
  name: VenueIconName;
  size?: number;
  className?: string;
}

/**
 * Lightweight icon reference backed by `<VenueIconSprite />`.
 * Eliminates repeated inline SVG paths across multi-card hub pages while
 * preserving exact geometry, `currentColor` inheritance, and `aria-hidden`.
 */
export function VenueSpriteIcon({ name, size = 16, className }: VenueSpriteIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <use href={venueIconHref(name)} />
    </svg>
  );
}

/**
 * Server-rendered hidden SVG `<symbol>` sprite shared across hub routes
 * (`/league/*`, `/stadiums`, `/seats-shade-finder`, `/guide/best-shaded-seats-mlb`).
 * Render once near the top of a hub page so card icons can reference `#venue-icon-*`.
 */
export function VenueIconSprite() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-venue-icon-sprite="true"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <defs>
        <symbol id={`${VENUE_ICON_ID_PREFIX}arrow-right`} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}baseball`} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={S} />
          <path
            d="M7.5 4.8c1.5 2 2.2 4.5 2.2 7.2s-.7 5.2-2.2 7.2"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
          <path
            d="M16.5 4.8c-1.5 2-2.2 4.5-2.2 7.2s.7 5.2 2.2 7.2"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}calendar`} viewBox="0 0 24 24" fill="none">
          <rect x="3.5" y="4.5" width="17" height="16" rx="2.5" stroke="currentColor" strokeWidth={S} />
          <path
            d="M8 2.5v4M16 2.5v4M3.5 9.5h17"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}chevron-right`} viewBox="0 0 24 24" fill="none">
          <path
            d="M9 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}clock`} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={S} />
          <path
            d="M12 7v5l3.5 2"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}compass`} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={S} />
          <polygon
            points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}download`} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 4v11m0 0l-4-4m4 4l4-4"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 16.5v2a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}football`} viewBox="0 0 24 24" fill="none">
          <path
            d="M19.5 4.5c-4.5-1.2-9.5.5-12.7 3.7S1.9 16.4 3.1 20.9c4.5 1.2 9.5-.5 12.7-3.7s4.9-8.2 3.7-12.7Z"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5l5-5M10.5 10.5l3 3M8.5 12.5l3 3M12.5 8.5l3 3"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}map-pin`} viewBox="0 0 24 24" fill="none">
          <path
            d="M20 10c0 6-8 11.5-8 11.5S4 16 4 10a8 8 0 0 1 16 0Z"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="10" r="2.75" stroke="currentColor" strokeWidth={S} />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}roof-fixed`} viewBox="0 0 24 24" fill="none">
          <path d="M3 13a9 9 0 0 1 18 0" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
          <path
            d="M3 13c0 4.2 4.03 7.5 9 7.5s9-3.3 9-7.5H3Z"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <path
            d="M12 4v9M7.5 6.2L9 13M16.5 6.2L15 13"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}roof-open`} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 13c0 4.4 4.03 8 9 8s9-3.6 9-8"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
          <path d="M3 13h4.5M16.5 13H21" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
          <circle cx="12" cy="7.5" r="2.5" stroke="currentColor" strokeWidth={S} />
          <path
            d="M12 2.5v1M16.5 4.5l-.8.8M7.5 4.5l.8.8"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}roof-retractable`} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 13c0 4.4 4.03 8 9 8s9-3.6 9-8"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
          <path
            d="M3 13c0-3.3 2.5-6.1 6-7v7H3Z"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <path
            d="M21 13c0-3.3-2.5-6.1-6-7v7h6Z"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinejoin="round"
          />
          <path
            d="M9.5 9.5h5"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeDasharray="1.5 2"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}search`} viewBox="0 0 24 24" fill="none">
          <circle cx="11" cy="11" r="7.5" stroke="currentColor" strokeWidth={S} />
          <path d="M20.5 20.5L16.35 16.35" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}stadium`} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="9.5" rx="9" ry="4.5" stroke="currentColor" strokeWidth={S} />
          <path
            d="M3 9.5v5.5c0 2.49 4.03 4.5 9 4.5s9-2.01 9-4.5V9.5"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8 14v5M16 14v5M12 14v5.5" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}sun`} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={S} />
          <path
            d="M12 2.5v2.5M12 19v2.5M21.5 12H19M5 12H2.5M18.72 5.28l-1.77 1.77M7.05 16.95l-1.77 1.77M18.72 18.72l-1.77-1.77M7.05 7.05L5.28 5.28"
            stroke="currentColor"
            strokeWidth={S}
            strokeLinecap="round"
          />
        </symbol>

        <symbol id={`${VENUE_ICON_ID_PREFIX}x`} viewBox="0 0 24 24" fill="none">
          <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth={S} strokeLinecap="round" />
        </symbol>
      </defs>
    </svg>
  );
}
