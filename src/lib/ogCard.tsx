import React from 'react';

// Shared branded Open Graph card, used by homepage/league/blog opengraph-image
// routes so social cards match The Shadium's Deep Shade Navy + Solar Amber
// visual identity. Satori-safe inline styles only (no CSS vars, explicit flex).
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function ogCard({
  eyebrow,
  title,
  subtitle,
  titleFontSize = 72,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  titleFontSize?: number;
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: 'linear-gradient(155deg, #0B1F3A 0%, #132E52 55%, #1B3B63 100%)',
        color: '#FFFFFF',
        padding: '64px 72px',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          fontSize: 28,
          letterSpacing: 2.5,
          color: '#CBD5E1',
          fontWeight: 700,
        }}
      >
        {/* Crisp geometric stadium-bowl + solar-arc SVG emblem matching <BrandMarkIcon /> */}
        <svg
          width="42"
          height="42"
          viewBox="0 0 28 28"
          fill="none"
          style={{ marginRight: 16 }}
        >
          <circle cx="19.5" cy="8.5" r="3.25" fill="#F59E0B" />
          <path
            d="M19.5 2.5V4M24.2 4.3L23.1 5.4M25.5 8.5H24"
            stroke="#F59E0B"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M4.5 13.5C4.5 19.3 8.75 23.5 14 23.5V13.5H4.5Z" fill="#6BA3D6" fillOpacity="0.35" />
          <path
            d="M3.5 12.5C3.5 19.127 8.201 24 14 24C19.799 24 24.5 19.127 24.5 12.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M7.25 13.5C7.25 17.6 10.272 20.5 14 20.5C17.728 20.5 20.75 17.6 20.75 13.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.72"
          />
          <path d="M3.5 12.5H24.5" stroke="#FFFFFF" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        {eyebrow}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: titleFontSize, fontWeight: 800, lineHeight: 1.08, letterSpacing: -1.5 }}>
          {title}
        </div>
        {subtitle ? (
          <div style={{ display: 'flex', fontSize: 34, color: '#CBD5E1', marginTop: 18, lineHeight: 1.3 }}>
            {subtitle}
          </div>
        ) : null}
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', width: 240, height: 22, borderRadius: 11, overflow: 'hidden' }}>
          <div style={{ display: 'flex', width: 80, height: 22, background: '#164E8A' }} />
          <div style={{ display: 'flex', width: 80, height: 22, background: '#6BA3D6' }} />
          <div style={{ display: 'flex', width: 80, height: 22, background: '#E89624' }} />
        </div>
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 600, marginLeft: 24, color: '#E2E8F0' }}>
          theshadium.com
        </div>
      </div>
    </div>
  );
}
