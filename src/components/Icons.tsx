import React from 'react';

export interface IconProps {
  size?: number;
  color?: string;
  className?: string;
  strokeWidth?: number;
}

export interface BrandMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
  className?: string;
}

export interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showWordmark?: boolean;
}

const S = 1.75; // Unified architectural stroke weight across the 24x24 icon set

// ============================================================================
// BRAND MARK & WORDMARK LOCKUP
// ============================================================================

/**
 * Geometric stadium-bowl + solar-arc brand mark.
 * Light variant uses #0B1F3A bowl + #D97706 sun (verified >= 3.19:1 UI contrast on white).
 * Dark variant uses #FFFFFF bowl + #F59E0B sun (verified 7.69:1 on #0B1F3A).
 */
export const BrandMarkIcon: React.FC<BrandMarkProps> = ({
  size = 28,
  variant = 'light',
  className,
}) => {
  const bowlStroke = variant === 'dark' ? '#FFFFFF' : '#0B1F3A';
  const shadeFill = variant === 'dark' ? '#6BA3D6' : '#15437D';
  const sunFill = variant === 'dark' ? '#F59E0B' : '#D97706';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Solar disc rising behind upper-right rim */}
      <circle cx="19.5" cy="8.5" r="3.25" fill={sunFill} />
      <path
        d="M19.5 2.5V4M24.2 4.3L23.1 5.4M25.5 8.5H24"
        stroke={sunFill}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Shaded interior half of stadium bowl */}
      <path
        d="M4.5 13.5C4.5 19.3 8.75 23.5 14 23.5V13.5H4.5Z"
        fill={shadeFill}
        fillOpacity={variant === 'dark' ? 0.35 : 0.16}
      />
      {/* Outer stadium amphitheater rim */}
      <path
        d="M3.5 12.5C3.5 19.127 8.201 24 14 24C19.799 24 24.5 19.127 24.5 12.5"
        stroke={bowlStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Inner seating tier arc */}
      <path
        d="M7.25 13.5C7.25 17.6 10.272 20.5 14 20.5C17.728 20.5 20.75 17.6 20.75 13.5"
        stroke={bowlStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
      {/* Field horizon / rim chord */}
      <path
        d="M3.5 12.5H24.5"
        stroke={bowlStroke}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
};

const LOGO_SIZES = {
  sm: { mark: 22, fontSize: '1.0625rem', gap: '8px' },
  md: { mark: 28, fontSize: '1.25rem', gap: '10px' },
  lg: { mark: 34, fontSize: '1.5rem', gap: '12px' },
} as const;

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  className,
  showWordmark = true,
}) => {
  const dims = LOGO_SIZES[size];
  const wordmarkColor = variant === 'dark' ? '#FFFFFF' : '#0B1F3A';

  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: dims.gap,
        lineHeight: 1,
      }}
    >
      <BrandMarkIcon size={dims.mark} variant={variant} />
      {showWordmark && (
        <span
          style={{
            fontFamily: 'var(--font-family-display)',
            fontSize: dims.fontSize,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: wordmarkColor,
          }}
        >
          The Shadium
        </span>
      )}
    </span>
  );
};

// ============================================================================
// SUN, SHADE & WEATHER ICONS
// ============================================================================

export const SunIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="4" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M12 2.5v2.5M12 19v2.5M21.5 12H19M5 12H2.5M18.72 5.28l-1.77 1.77M7.05 16.95l-1.77 1.77M18.72 18.72l-1.77-1.77M7.05 7.05L5.28 5.28"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const CloudIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18 11a4 4 0 0 1-.5 8Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CloudSunIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3v2M17.66 6.34l-1.41 1.41M20 12h2M6.34 6.34l1.41 1.41" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M15.65 11.4A4 4 0 0 0 8.5 9.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path
      d="M16 20H7a4 4 0 0 1-.35-7.98A5 5 0 0 1 16.4 13a3.5 3.5 0 0 1-.4 7Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PartlySunIcon: React.FC<IconProps> = CloudSunIcon;
export const PartlyCloudyIcon: React.FC<IconProps> = CloudSunIcon;

export const MoonIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ShadeHalfIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M12 3a9 9 0 0 0 0 18V3Z" fill={color} fillOpacity="0.22" />
    <path d="M12 3v18" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const ShadeIcon: React.FC<IconProps> = ShadeHalfIcon;

export const RainIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M17.5 15H7a4 4 0 0 1-.35-7.98A5.5 5.5 0 0 1 17.5 8a3.5 3.5 0 0 1 0 7Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M8 18.5l-1 2.5M12 18.5l-1 2.5M16 18.5l-1 2.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const FireIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 2.5c0 4-4.5 6-4.5 11a4.5 4.5 0 0 0 9 0c0-2.5-1.5-4.5-2.5-6-.5 1.5-1.5 2-2 2 1-2.5 0-5 0-7Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WindIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3 8h11a2.5 2.5 0 1 0-2.5-2.5M3 12h15a2.5 2.5 0 1 1-2.5 2.5M3 16h8a2 2 0 1 1-2 2"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const DropletIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3l5.5 6.2a7.5 7.5 0 1 1-11 0L12 3Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ThermometerIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 14.76V4.5a2 2 0 0 0-4 0v10.26a4 4 0 1 0 4 0Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 10v5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const UmbrellaIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M21 12a9 9 0 0 0-18 0h18Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 12v7a2 2 0 0 1-4 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const CapIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 15v-1a7 7 0 0 1 14 0v1"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M3 15h14.5c2 0 3.5.9 3.5 2s-1.5 1.5-3.5 1.5H5a2 2 0 0 1-2-2V15Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M11 7v8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

// ============================================================================
// SPORTS, STADIUM & ROOF ARCHITECTURE ICONS
// ============================================================================

export const BaseballIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M7.5 4.8c1.5 2 2.2 4.5 2.2 7.2s-.7 5.2-2.2 7.2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M16.5 4.8c-1.5 2-2.2 4.5-2.2 7.2s.7 5.2 2.2 7.2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const FootballIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M19.5 4.5c-4.5-1.2-9.5.5-12.7 3.7S1.9 16.4 3.1 20.9c4.5 1.2 9.5-.5 12.7-3.7s4.9-8.2 3.7-12.7Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9.5 14.5l5-5M10.5 10.5l3 3M8.5 12.5l3 3M12.5 8.5l3 3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const StadiumIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <ellipse cx="12" cy="9.5" rx="9" ry="4.5" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M3 9.5v5.5c0 2.49 4.03 4.5 9 4.5s9-2.01 9-4.5V9.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M8 14v5M16 14v5M12 14v5.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const RoofOpenIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M3 13c0 4.4 4.03 8 9 8s9-3.6 9-8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M3 13h4.5M16.5 13H21" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="12" cy="7.5" r="2.5" stroke={color} strokeWidth={strokeWidth} />
    <path d="M12 2.5v1M16.5 4.5l-.8.8M7.5 4.5l.8.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const RoofRetractableIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M3 13c0 4.4 4.03 8 9 8s9-3.6 9-8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M3 13c0-3.3 2.5-6.1 6-7v7H3Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
    <path d="M21 13c0-3.3-2.5-6.1-6-7v7h6Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
    <path d="M9.5 9.5h5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray="1.5 2" />
  </svg>
);

export const RoofFixedIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M3 13a9 9 0 0 1 18 0" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M3 13c0 4.2 4.03 7.5 9 7.5s9-3.3 9-7.5H3Z" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
    <path d="M12 4v9M7.5 6.2L9 13M16.5 6.2L15 13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const CompassIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <polygon
      points="15.5,8.5 13.4,13.4 8.5,15.5 10.6,10.6"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  </svg>
);

export const MapPinIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M20 10c0 6-8 11.5-8 11.5S4 16 4 10a8 8 0 0 1 16 0Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="2.75" stroke={color} strokeWidth={strokeWidth} />
  </svg>
);

// ============================================================================
// NAVIGATION, ACTIONS & UI CHROME ICONS
// ============================================================================

export const CalendarIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="4.5" width="17" height="16" rx="2.5" stroke={color} strokeWidth={strokeWidth} />
    <path d="M8 2.5v4M16 2.5v4M3.5 9.5h17" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const ClockIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M12 7v5l3.5 2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SearchIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="11" cy="11" r="7.5" stroke={color} strokeWidth={strokeWidth} />
    <path d="M20.5 20.5L16.35 16.35" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const ShareIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3.5v11M8 7.5l4-4 4 4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path
      d="M5 13.5v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LinkCopyIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.2 4.72"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 11a5 5 0 0 0-7.07 0L4.1 13.83a5 5 0 0 0 7.07 7.07l1.63-1.62"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M9 6l6 6-6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M6 9l6 6 6-6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronUpIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M18 15l-6-6-6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRightIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ExternalLinkIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M14 4h6v6M10 14L20 4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PlusIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const MinusIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12h14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M18 6L6 18M6 6l12 12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = XIcon;

export const MenuIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M4 6.5h16M4 12h16M4 17.5h16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const SlidersIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="8" cy="6" r="2" fill="currentColor" />
    <circle cx="16" cy="12" r="2" fill="currentColor" />
    <circle cx="10" cy="18" r="2" fill="currentColor" />
  </svg>
);

export const FilterIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M3.5 4.5h17l-6.5 7.7V19l-4-2v-4.8L3.5 4.5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LayersIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3L3 8l9 5 9-5-9-5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 12.5l9 5 9-5M3 17l9 5 9-5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const GridIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={strokeWidth} />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={strokeWidth} />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={strokeWidth} />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={strokeWidth} />
  </svg>
);

export const ShieldCheckIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9 12l2 2 4-4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const BookOpenIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 6.5C10.3 5 7.5 4.5 3.5 4.5v13c4 0 6.8.5 8.5 2 1.7-1.5 4.5-2 8.5-2v-13c-4 0-6.8.5-8.5 2Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 6.5v13" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const NewspaperIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 5.5A1.5 1.5 0 0 1 5.5 4h11A1.5 1.5 0 0 1 18 5.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path d="M18 9h2a1 1 0 0 1 1 1v8a3 3 0 0 1-3 3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <path d="M8 8.5h6M8 12.5h6M8 16.5h4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 10.5L12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-5v6H5A1.5 1.5 0 0 1 3.5 19v-8.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TargetIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="12" cy="12" r="5" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="12" cy="12" r="1.5" fill={color} />
  </svg>
);

export const SparklesIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3l1.6 4.8L18.5 9.5l-4.9 1.7L12 16l-1.6-4.8-4.9-1.7 4.9-1.7L12 3Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M18.5 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export const ListIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="4.5" cy="6.5" r="1.1" fill={color} />
    <circle cx="4.5" cy="12" r="1.1" fill={color} />
    <circle cx="4.5" cy="17.5" r="1.1" fill={color} />
  </svg>
);

export const InfoIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <circle cx="12" cy="8.25" r="1" fill={color} />
    <path d="M12 11.25v5.25" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const AlertTriangleIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M10.4 4.1L2.2 18.2a1.8 1.8 0 0 0 1.6 2.7h16.4a1.8 1.8 0 0 0 1.6-2.7L13.6 4.1a1.8 1.8 0 0 0-3.2 0Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12 9.5v4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="12" cy="16.8" r="1" fill={color} />
  </svg>
);

export const WarningIcon: React.FC<IconProps> = AlertTriangleIcon;

export const ErrorIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M15 9l-6 6M9 9l6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

export const HelpCircleIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path d="M9.2 9.2a2.8 2.8 0 0 1 5.4 1c0 1.8-2.6 2.3-2.6 3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    <circle cx="12" cy="16.8" r="1" fill={color} />
  </svg>
);

export const QuestionIcon: React.FC<IconProps> = HelpCircleIcon;

export const SettingsIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="3" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M12 2.5v3M12 18.5v3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M2.5 12h3M18.5 12h3M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const ChartIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="3.5" y="13" width="4" height="7.5" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <rect x="10" y="8.5" width="4" height="12" rx="1" stroke={color} strokeWidth={strokeWidth} />
    <rect x="16.5" y="4" width="4" height="16.5" rx="1" stroke={color} strokeWidth={strokeWidth} />
  </svg>
);

export const MoneyIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke={color} strokeWidth={strokeWidth} />
    <path
      d="M12 6.5v11M14.5 9.5c0-1-1.1-1.75-2.5-1.75S9.5 8.5 9.5 9.5s1 1.75 2.5 2 2.5 1 2.5 2-1.1 1.75-2.5 1.75-2.5-.75-2.5-1.75"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
    />
  </svg>
);

export const TicketIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 7.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.2a2.3 2.3 0 0 0 0 4.6v2.2a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-2.2a2.3 2.3 0 0 0 0-4.6V7.5Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
    <path d="M12 6v12" stroke={color} strokeWidth={strokeWidth} strokeDasharray="2 2.5" strokeLinecap="round" />
  </svg>
);

export const CrownIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className, strokeWidth = S }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 17L2.5 7.5 7.5 11 12 5l4.5 6 5-3.5L20 17H4Z"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M4 20h16" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
  </svg>
);

// ============================================================================
// LEGACY LEVEL & PRICE TIER ICONS (preserved for full backward compatibility)
// ============================================================================

export const FieldLevelIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="16" width="16" height="4" rx="1" fill={color} opacity="0.85" />
    <path d="M12 16v-4" stroke={color} strokeWidth={S} strokeLinecap="round" />
    <circle cx="12" cy="10" r="2" fill={color} />
  </svg>
);

export const LowerLevelIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="12" width="16" height="3.5" rx="1" fill={color} opacity="0.7" />
    <rect x="4" y="16.5" width="16" height="3.5" rx="1" fill={color} opacity="0.35" />
  </svg>
);

export const ClubLevelIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="8" width="16" height="3.5" rx="1" fill={color} opacity="0.85" />
    <rect x="4" y="12.5" width="16" height="3.5" rx="1" fill={color} opacity="0.45" />
    <rect x="4" y="17" width="16" height="3" rx="1" fill={color} opacity="0.22" />
    <path d="M8 8V6h8v2" stroke={color} strokeWidth={S} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UpperLevelIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="16" height="3.5" rx="1" fill={color} opacity="0.85" />
    <rect x="4" y="8.5" width="16" height="3.5" rx="1" fill={color} opacity="0.55" />
    <rect x="4" y="13" width="16" height="3" rx="1" fill={color} opacity="0.32" />
    <rect x="4" y="17" width="16" height="3" rx="1" fill={color} opacity="0.16" />
  </svg>
);

export const ValuePriceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <text x="12" y="16" fontSize="14" fontWeight="bold" textAnchor="middle" fill={color}>$</text>
  </svg>
);

export const ModeratePriceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <text x="12" y="16" fontSize="14" fontWeight="bold" textAnchor="middle" fill={color}>$$</text>
  </svg>
);

export const PremiumPriceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <text x="12" y="16" fontSize="14" fontWeight="bold" textAnchor="middle" fill={color}>$$$</text>
  </svg>
);

export const LuxuryPriceIcon: React.FC<IconProps> = ({ size = 24, color = 'currentColor', className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <text x="12" y="16" fontSize="14" fontWeight="bold" textAnchor="middle" fill={color}>$$$$</text>
  </svg>
);
