/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        canvas: '#F6F8FB',
        paper: {
          DEFAULT: '#FFFFFF',
          soft: '#F1F5F9',
        },
        // Ink color palette - synced with src/styles/tokens.css and main.css (verified by inkTokens.test.ts)
        ink: {
          50: '#F6F8FB',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155', // --ink-700 in src/styles/tokens.css (kept equal by inkTokens.test.ts)
          800: '#1B2432', // --ink-800
          900: '#0B1220', // --ink-900
        },
        // Brand Shade Navy palette (primary & brand aliases)
        brand: {
          50: '#F3F8FE',
          100: '#E8F1FC',
          200: '#C5DCF8',
          300: '#93BEEC',
          400: '#5A95D8',
          500: '#2E6EC0',
          600: '#1D569E',
          700: '#15437D',
          800: '#102F57',
          900: '#0B1F3A',
        },
        primary: {
          50: '#F3F8FE',
          100: '#E8F1FC',
          200: '#C5DCF8',
          300: '#93BEEC',
          400: '#5A95D8',
          500: '#2E6EC0',
          600: '#1D569E',
          700: '#15437D',
          800: '#102F57',
          900: '#0B1F3A',
        },
        // Luminous Solar Amber palette
        sun: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
          700: '#B45309',
          800: '#92400E',
        },
      },
      borderRadius: {
        card: '14px',
        command: '20px',
      },
      boxShadow: {
        xs: '0 1px 2px rgba(11, 31, 58, 0.05)',
        card: '0 1px 3px rgba(11, 31, 58, 0.06), 0 4px 12px rgba(11, 31, 58, 0.04)',
        elevated: '0 8px 24px -4px rgba(11, 31, 58, 0.10), 0 2px 6px rgba(11, 31, 58, 0.04)',
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
