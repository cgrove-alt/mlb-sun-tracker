/** @jest-environment jsdom */
import React from 'react';
import fs from 'fs';
import path from 'path';
import { render } from '@testing-library/react';
import * as Icons from '../../components/Icons';
import { ogCard } from '../../lib/ogCard';

const root = path.join(__dirname, '..', '..', '..');

describe('Phase 1 Foundation: Typography & CSS Detox Guardrails', () => {
  it('app/layout.tsx wires Inter, Plus_Jakarta_Sans, and JetBrains_Mono CSS variables onto <html>', () => {
    const layout = fs.readFileSync(path.join(root, 'app', 'layout.tsx'), 'utf8');
    expect(layout).toContain("from 'next/font/google'");
    expect(layout).toContain('Plus_Jakarta_Sans');
    expect(layout).toContain('JetBrains_Mono');
    expect(layout).toContain("variable: '--font-sans'");
    expect(layout).toContain("variable: '--font-display'");
    expect(layout).toContain("variable: '--font-mono'");
    expect(layout).toMatch(/<html[\s\S]*inter\.variable[\s\S]*plusJakartaSans\.variable[\s\S]*jetbrainsMono\.variable/);
  });

  it('app/globals.css has no Material Indigo #1a237e or unscoped global section heading/strong leaks', () => {
    const globals = fs.readFileSync(path.join(root, 'app', 'globals.css'), 'utf8');
    expect(globals.toLowerCase()).not.toContain('#1a237e');
    expect(globals).not.toMatch(/(?:^|\n)section\s+h2\s*\{/);
    expect(globals).not.toMatch(/(?:^|\n)section\s+strong\s*\{/);
    expect(globals).not.toMatch(/(?:^|\n)section\s*\{[^}]*border-top:/);
  });

  it('src/styles/mobile.css has no global button width:100% or global anchor touch-target hijacks', () => {
    const mobile = fs.readFileSync(path.join(root, 'src', 'styles', 'mobile.css'), 'utf8');
    expect(mobile).not.toMatch(/button,\s*\.btn,\s*\[role="button"\]\s*\{[^}]*width:\s*100%/);
    expect(mobile).not.toMatch(/(?:^|\n)\s*a,\s*\.clickable,\s*\[role="link"\]\s*\{[^}]*min-height:/);
    expect(mobile).not.toMatch(/button::after/);
  });

  it('src/styles/app-utilities.css uses a clean focus-visible ring without !important outline overrides', () => {
    const utils = fs.readFileSync(path.join(root, 'src', 'styles', 'app-utilities.css'), 'utf8');
    expect(utils).not.toMatch(/outline:\s*var\(--focus-outline-width\)[^;]*!important/);
  });

  it('no CSS file in src/styles/ or app/ redeclares next/font CSS variables (--font-sans, --font-display, --font-mono)', () => {
    const collectCss = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return collectCss(full);
        return entry.name.endsWith('.css') ? [full] : [];
      });

    const files = [
      ...collectCss(path.join(root, 'src', 'styles')),
      ...collectCss(path.join(root, 'app')),
    ];
    const collisions: string[] = [];
    for (const file of files) {
      const css = fs.readFileSync(file, 'utf8');
      if (/(?<![\w-])--font-(sans|display|mono)\s*:/.test(css)) {
        collisions.push(path.relative(root, file));
      }
    }
    expect(collisions).toEqual([]);
  });
});

describe('Phase 1 Foundation: BrandLogo & Complete SVG Icon Set', () => {
  const ICON_EXPORTS = [
    'SunIcon',
    'CloudIcon',
    'CloudSunIcon',
    'PartlySunIcon',
    'PartlyCloudyIcon',
    'MoonIcon',
    'ShadeHalfIcon',
    'ShadeIcon',
    'RainIcon',
    'FireIcon',
    'WindIcon',
    'DropletIcon',
    'ThermometerIcon',
    'UmbrellaIcon',
    'CapIcon',
    'BaseballIcon',
    'FootballIcon',
    'StadiumIcon',
    'RoofOpenIcon',
    'RoofRetractableIcon',
    'RoofFixedIcon',
    'CompassIcon',
    'MapPinIcon',
    'CalendarIcon',
    'ClockIcon',
    'SearchIcon',
    'ShareIcon',
    'LinkCopyIcon',
    'CheckIcon',
    'ChevronRightIcon',
    'ChevronDownIcon',
    'ChevronUpIcon',
    'ArrowRightIcon',
    'ExternalLinkIcon',
    'PlusIcon',
    'MinusIcon',
    'XIcon',
    'CloseIcon',
    'MenuIcon',
    'SlidersIcon',
    'FilterIcon',
    'LayersIcon',
    'GridIcon',
    'ShieldCheckIcon',
    'BookOpenIcon',
    'NewspaperIcon',
    'HomeIcon',
    'TargetIcon',
    'SparklesIcon',
    'ListIcon',
    'InfoIcon',
    'AlertTriangleIcon',
    'WarningIcon',
    'ErrorIcon',
    'HelpCircleIcon',
    'QuestionIcon',
    'SettingsIcon',
    'ChartIcon',
    'MoneyIcon',
    'TicketIcon',
    'CrownIcon',
    'FieldLevelIcon',
    'LowerLevelIcon',
    'ClubLevelIcon',
    'UpperLevelIcon',
    'ValuePriceIcon',
    'ModeratePriceIcon',
    'PremiumPriceIcon',
    'LuxuryPriceIcon',
  ] as const;

  it.each(ICON_EXPORTS)('%s renders an accessible aria-hidden SVG and honors custom color', (name) => {
    const Icon = Icons[name] as React.FC<Icons.IconProps>;
    expect(typeof Icon).toBe('function');
    const { container } = render(<Icon size={20} color="#15437D" className="test-icon" />);
    const svg = container.querySelector('svg');
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('width')).toBe('20');
    expect(container.innerHTML).not.toContain('currentColor');
  });

  it('BrandMarkIcon and BrandLogo render light and dark variants', () => {
    const { container: c1 } = render(<Icons.BrandLogo variant="light" size="md" />);
    expect(c1.querySelector('svg')).not.toBeNull();
    expect(c1.textContent).toContain('The Shadium');

    const { container: c2 } = render(<Icons.BrandLogo variant="dark" size="sm" showWordmark={false} />);
    expect(c2.querySelector('svg')).not.toBeNull();
    expect(c2.textContent).toBe('');
  });

  it('ogCard renders a geometric SVG emblem and zero sun emoji', () => {
    const { container } = render(
      ogCard({ eyebrow: 'THE SHADIUM', title: 'Plan for stadium sun', subtitle: '182 venues' }),
    );
    expect(container.querySelector('svg')).not.toBeNull();
    expect(container.innerHTML).not.toContain('☀️');
  });
});
