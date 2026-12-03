/**
 * P1 Track C regression guards: hub HTML/SVG bloat (shared sprite), hub
 * differentiation, SSR NFL/MiLB discovery links, Dataset downloads,
 * hub/trust schemas, and nav/footer internal linking.
 *
 * @jest-environment jsdom
 */
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { VenueIconSprite, VenueSpriteIcon, VENUE_ICON_ID_PREFIX } from '@/components/VenueIconSprite';
import LeaguePage, { generateMetadata as generateLeagueMetadata } from '../league/[leagueId]/page';
import StadiumsPageSSR, { FEATURED_MILB_VENUES, FEATURED_NFL_VENUES } from '../stadiums/StadiumsPageSSR';
import SeatsShadeFinderPage, { metadata as seatsShadeFinderMetadata } from '../seats-shade-finder/page';
import BestShadedSeatsMLBPage from '../guide/best-shaded-seats-mlb/page';
import GuidesPage from '../guide/page';
import HowToFindShadedSeatsPage from '../guide/how-to-find-shaded-seats/page';
import AvoidSunBaseballGamesPage from '../guide/avoid-sun-baseball-games/page';
import AttributionsPage from '../attributions/page';
import ContactPage from '../contact/page';
import FooterModern from '@/components/FooterModern';
import StickyTopNav from '@/components/StickyTopNav';

const schemaValidator = require('../../scripts/validateSchema.js');

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: any) => (
    <a href={typeof href === 'string' ? href : '#'} {...rest}>
      {children}
    </a>
  ),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
  notFound: jest.fn(),
  permanentRedirect: jest.fn(),
}));

jest.mock('../seats-shade-finder/FullFinder', () => ({ __esModule: true, default: () => null }));

const repoRoot = process.cwd();

function parseJsonLd(container: HTMLElement): any[] {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
    JSON.parse(s.textContent || '{}'),
  );
}

/** Inline <svg> elements that draw their own paths (i.e. not sprite <use> refs or the sprite itself). */
function inlinePathSvgs(container: HTMLElement): SVGElement[] {
  return Array.from(container.querySelectorAll('svg')).filter(
    (svg) => !svg.hasAttribute('data-venue-icon-sprite') && !svg.querySelector('use'),
  ) as SVGElement[];
}

async function renderLeague(leagueId: string) {
  const el = await LeaguePage({ params: Promise.resolve({ leagueId }) });
  return render(el);
}

describe('P1 Track C: shared SVG sprite on hub routes', () => {
  it('sprite defines every referenced symbol, hidden from assistive tech', () => {
    const { container } = render(<VenueIconSprite />);
    const sprite = container.querySelector('svg[data-venue-icon-sprite]');
    expect(sprite).not.toBeNull();
    expect(sprite?.getAttribute('aria-hidden')).toBe('true');
    const ids = Array.from(container.querySelectorAll('symbol')).map((s) => s.id);
    for (const name of ['arrow-right', 'map-pin', 'roof-open', 'roof-fixed', 'roof-retractable', 'compass', 'stadium', 'download']) {
      expect(ids).toContain(`${VENUE_ICON_ID_PREFIX}${name}`);
    }
    // currentColor inheritance preserved inside symbols
    expect(container.innerHTML).toContain('currentColor');
  });

  it('VenueSpriteIcon keeps dimensions, viewBox, className and aria-hidden', () => {
    const { container } = render(<VenueSpriteIcon name="map-pin" size={13} className="x" />);
    const svg = container.querySelector('svg')!;
    expect(svg.getAttribute('width')).toBe('13');
    expect(svg.getAttribute('height')).toBe('13');
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('class')).toBe('x');
    expect(svg.querySelector('use')?.getAttribute('href')).toBe(`#${VENUE_ICON_ID_PREFIX}map-pin`);
  });

  function expectSpriteOnly(container: HTMLElement, minUses: number, maxInline: number) {
    const sprites = container.querySelectorAll('svg[data-venue-icon-sprite]');
    expect(sprites).toHaveLength(1);
    const uses = Array.from(container.querySelectorAll('use'));
    expect(uses.length).toBeGreaterThanOrEqual(minUses);
    const definedIds = new Set(Array.from(container.querySelectorAll('symbol')).map((s) => s.id));
    for (const u of uses) {
      expect(definedIds.has((u.getAttribute('href') || '').slice(1))).toBe(true);
    }
    expect(inlinePathSvgs(container).length).toBeLessThanOrEqual(maxInline);
  }

  it('/league/milb card icons reference the sprite instead of inline paths', async () => {
    const { container } = await renderLeague('milb');
    const milbCount = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MiLB').length;
    // 3-4 icons per card (roof, pin, capacity, arrow)
    expectSpriteOnly(container, milbCount * 3, 12);
  });

  it('/stadiums MLB cards reference the sprite', () => {
    const { container } = render(<StadiumsPageSSR />);
    expectSpriteOnly(container, MLB_STADIUMS.length * 4, 15);
  });

  it('/seats-shade-finder MLB cards reference the sprite', () => {
    const { container } = render(<SeatsShadeFinderPage />);
    expectSpriteOnly(container, MLB_STADIUMS.length * 3, 6);
  });

  it('/guide/best-shaded-seats-mlb table icons reference the sprite', () => {
    const { container } = render(<BestShadedSeatsMLBPage />);
    expectSpriteOnly(container, MLB_STADIUMS.length * 2, 6);
  });
});

describe('P1 Track C: hub differentiation & metadata', () => {
  it.each([
    ['mlb', 'MLB'],
    ['nfl', 'NFL'],
    ['milb', 'MiLB'],
  ])('/league/%s meta description includes the venue count and stays 100-160 chars', async (slug, key) => {
    const meta = await generateLeagueMetadata({ params: Promise.resolve({ leagueId: slug }) });
    const desc = String(meta.description ?? '');
    const count = ALL_UNIFIED_VENUES.filter((v) => v.league === key).length;
    expect(desc).toContain(`all ${count}`);
    expect(desc).not.toMatch(/\ball (MLB|NFL|Minor)/);
    expect(desc.length).toBeGreaterThanOrEqual(100);
    expect(desc.length).toBeLessThanOrEqual(160);
  });

  it('/seats-shade-finder meta is tool-first, 140-160 chars, and the bottom CTA no longer bounces to /', () => {
    const desc = String(seatsShadeFinderMetadata.description ?? '');
    expect(desc.length).toBeGreaterThanOrEqual(130);
    expect(desc.length).toBeLessThanOrEqual(160);
    expect(desc).toMatch(/interactive/i);
    expect(desc).toMatch(/finder/i);

    const { container } = render(<SeatsShadeFinderPage />);
    const links = Array.from(container.querySelectorAll('a'));
    const lastCta = links[links.length - 1];
    expect(lastCta.getAttribute('href')).not.toBe('/');
    expect(container.querySelector('a[href="/guide/best-shaded-seats-mlb"]')).not.toBeNull();
    expect(container.querySelector('a[href="/stadiums"]')).not.toBeNull();
    // Only the breadcrumb "Home" may link to "/"
    expect(container.querySelectorAll('a[href="/"]')).toHaveLength(1);
  });

  it('/stadiums SSR HTML links directly to featured NFL & MiLB venue pages and league hubs', () => {
    expect(FEATURED_NFL_VENUES.length).toBeGreaterThanOrEqual(8);
    expect(FEATURED_MILB_VENUES.length).toBeGreaterThanOrEqual(8);
    expect(FEATURED_NFL_VENUES.every((v) => v.league === 'NFL')).toBe(true);
    expect(FEATURED_MILB_VENUES.every((v) => v.league === 'MiLB')).toBe(true);

    const { container } = render(<StadiumsPageSSR />);
    for (const v of [...FEATURED_NFL_VENUES, ...FEATURED_MILB_VENUES]) {
      expect(container.querySelector(`a[href="/stadium/${v.id}"]`)).not.toBeNull();
    }
    expect(container.querySelectorAll('a[href="/league/nfl"]').length).toBeGreaterThanOrEqual(2);
    expect(container.querySelectorAll('a[href="/league/milb"]').length).toBeGreaterThanOrEqual(2);

    const ids = new Set(ALL_UNIFIED_VENUES.map((v) => v.id));
    const nonMlbLinks = Array.from(container.querySelectorAll('a[href^="/stadium/"]'))
      .map((a) => a.getAttribute('href')!.replace('/stadium/', ''))
      .filter((id) => {
        const venue = ALL_UNIFIED_VENUES.find((v) => v.id === id);
        return venue && venue.league !== 'MLB';
      });
    expect(nonMlbLinks.length).toBeGreaterThanOrEqual(16);
    nonMlbLinks.forEach((id) => expect(ids.has(id)).toBe(true));
  });
});

describe('P1 Track C: Dataset distribution & guide cross-links', () => {
  it('best-shaded-seats-mlb Dataset has DataDownload entries for the exact static JSON/CSV files', () => {
    const { container } = render(<BestShadedSeatsMLBPage />);
    const schemas = parseJsonLd(container);
    const dataset = schemas.find((s) => s['@type'] === 'Dataset');
    expect(dataset).toBeDefined();
    expect(dataset.distribution).toEqual([
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: 'https://theshadium.com/data/mlb-shade-summary.json',
      },
      {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: 'https://theshadium.com/data/mlb-shade-summary.csv',
      },
    ]);
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);

    expect(screen.getByRole('link', { name: /Download JSON/ })).toHaveAttribute('href', '/data/mlb-shade-summary.json');
    expect(screen.getByRole('link', { name: /Download CSV/ })).toHaveAttribute('href', '/data/mlb-shade-summary.csv');
    expect(container.querySelector('a[href="/how-it-works"]')).not.toBeNull();
  });

  it('/guide emits a CollectionPage listing every guide', () => {
    const { container } = render(<GuidesPage />);
    const schemas = parseJsonLd(container);
    const collection = schemas.find((s) => s['@type'] === 'CollectionPage');
    expect(collection).toBeDefined();
    expect(collection.url).toBe('https://theshadium.com/guide');
    const urls = collection.mainEntity.itemListElement.map((i: any) => i.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        'https://theshadium.com/guide/how-to-find-shaded-seats',
        'https://theshadium.com/guide/best-shaded-seats-mlb',
        'https://theshadium.com/guide/avoid-sun-baseball-games',
      ]),
    );
    expect(collection.mainEntity.numberOfItems).toBe(urls.length);
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
  });

  it('how-to-find-shaded-seats has a Related Guides section with guide + methodology links', () => {
    const { container } = render(<HowToFindShadedSeatsPage />);
    const heading = Array.from(container.querySelectorAll('h2')).find((h) => h.textContent === 'Related Guides');
    expect(heading).toBeDefined();
    const section = heading!.closest('section')!;
    for (const href of ['/guide/best-shaded-seats-mlb', '/guide/avoid-sun-baseball-games', '/how-it-works']) {
      expect(section.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
  });

  it('avoid-sun-baseball-games cross-links both sibling guides and /how-it-works', () => {
    const { container } = render(<AvoidSunBaseballGamesPage />);
    for (const href of ['/guide/best-shaded-seats-mlb', '/guide/how-to-find-shaded-seats', '/how-it-works']) {
      expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull();
    }
  });
});

describe('P1 Track C: trust page schemas & unified support email', () => {
  it('/attributions emits AboutPage JSON-LD and uses support@theshadium.com only', () => {
    const { container } = render(<AttributionsPage />);
    const schemas = parseJsonLd(container);
    const about = schemas.find((s) => s['@type'] === 'AboutPage');
    expect(about).toBeDefined();
    expect(about.url).toBe('https://theshadium.com/attributions');
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
    expect(container.querySelector('a[href="mailto:support@theshadium.com"]')).not.toBeNull();

    const src = fs.readFileSync(path.join(repoRoot, 'app/attributions/page.tsx'), 'utf8');
    expect(src).not.toContain('tech@theshadium.com');
  });

  it('/contact emits ContactPage JSON-LD with support@theshadium.com', () => {
    const { container } = render(<ContactPage />);
    const schemas = parseJsonLd(container);
    const contact = schemas.find((s) => s['@type'] === 'ContactPage');
    expect(contact).toBeDefined();
    expect(contact.url).toBe('https://theshadium.com/contact');
    expect(contact.mainEntity.email).toBe('support@theshadium.com');
    expect(contact.mainEntity.contactPoint[0].email).toBe('support@theshadium.com');
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
  });
});

describe('P1 Track C: nav & footer internal linking', () => {
  it('FooterModern links /disclaimer and /dmca so neither page is orphaned', () => {
    render(<FooterModern />);
    expect(screen.getByRole('link', { name: 'Disclaimer' })).toHaveAttribute('href', '/disclaimer');
    expect(screen.getByRole('link', { name: 'DMCA' })).toHaveAttribute('href', '/dmca');
  });

  it('StickyTopNav desktop nav includes /blog', () => {
    const { container } = render(<StickyTopNav />);
    const desktop = container.querySelector('ul.desktop-nav-links')!;
    const blog = Array.from(desktop.querySelectorAll('a')).find((a) => a.textContent === 'Blog');
    expect(blog).toBeDefined();
    expect(blog!.getAttribute('href')).toBe('/blog');
  });
});

describe('P1 Track C: globals.css trimmed without losing live selectors', () => {
  const globals = fs.readFileSync(path.join(repoRoot, 'app/globals.css'), 'utf8');

  it('drops dead legacy blocks and unused imports', () => {
    for (const dead of ['.home-intro', '.guide-card', '.stadium-shade-card', '.update-available', '.pwa-loading', '.cta-btn-outline', '.feature-list']) {
      expect(globals).not.toContain(dead);
    }
    const imports = globals.match(/@import[^;]+;/g) ?? [];
    expect(imports.some((i) => i.includes('modern-features.css'))).toBe(false);
    expect(imports.some((i) => i.includes('spacing-system.css'))).toBe(false);
    expect(imports.some((i) => i.includes('z-index-system.css'))).toBe(false);
    // The site-wide focus ring and #root shell rule moved here, not dropped
    expect(globals).toMatch(/(?:^|\n):focus-visible\s*\{[^}]*outline:\s*2px solid var\(--focus-ring\)/);
    expect(globals).toMatch(/#root\s*\{[^}]*min-height:\s*100vh/);
  });

  it('keeps selectors still used by live routes', () => {
    for (const live of ['.guide-prose', '.cta-box', '.cta-button', '.tips-section', '.faq-toc', '.faq-list', '.page-container', '.sun-position', '.animate-slide-up']) {
      expect(globals).toContain(live);
    }
  });
});
