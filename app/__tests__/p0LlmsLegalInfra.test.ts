/** @jest-environment node */
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { ALL_UNIFIED_VENUES, getUnifiedVenueById } from '@/src/data/unifiedVenues';
import { ALL_MILB_STADIUMS } from '@/src/data/milbStadiums';
import { MILB_FIELD_DIRECTIONS } from '@/src/data/milbOrientationMeasurements';
import { NFL_FIELD_AXES } from '@/src/data/nflOrientationMeasurements';

const mockNotFound = jest.fn(() => {
  throw new Error('NEXT_NOT_FOUND');
});

const mockImageResponse = jest.fn((element: unknown, options: unknown) => ({
  element,
  options,
}));

jest.mock('next/navigation', () => ({
  notFound: () => mockNotFound(),
}));

jest.mock('next/og', () => ({
  ImageResponse: function MockImageResponse(element: unknown, options: unknown) {
    return mockImageResponse(element, options);
  },
}));

const repoRoot = path.join(__dirname, '..', '..');

function extractText(node: unknown): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(' ');
  if (typeof node === 'object' && 'props' in (node as Record<string, unknown>)) {
    const props = (node as { props?: { children?: unknown } }).props;
    return extractText(props?.children);
  }
  return '';
}

function getLlmsLineForVenue(llmsFull: string, venueId: string): string {
  const url = `https://theshadium.com/stadium/${venueId}`;
  const line = llmsFull.split('\n').find((l) => l.endsWith(`| ${url}`));
  expect(line).toBeDefined();
  return line!;
}

describe('P0 Track 3: llms-full.txt accuracy, Sutter Health Park alignment, legal/404 metadata & infra hygiene', () => {
  describe('P0.3: Sutter Health Park orientation alignment & llms-full.txt factual accuracy', () => {
    const llmsFull = fs.readFileSync(path.join(repoRoot, 'public/llms-full.txt'), 'utf8');

    it('aligns Sutter Health Park orientation to authoritative 47° across athletics and sacramento-river-cats', () => {
      const athletics = getUnifiedVenueById('athletics')!;
      const riverCats = getUnifiedVenueById('sacramento-river-cats')!;
      const riverCatsMilb = ALL_MILB_STADIUMS.find((s) => s.id === 'sacramento-river-cats')!;
      const riverCatsMeasurement = MILB_FIELD_DIRECTIONS['sacramento-river-cats'];

      expect(athletics.orientation).toBe(47);
      expect(riverCats.orientation).toBe(47);
      expect(riverCats.seatingGeometry?.primarySeatingAngle).toBe(47);
      expect(riverCatsMilb.orientation).toBe(47);
      expect(riverCatsMeasurement.orientation).toBe(47);

      expect(getLlmsLineForVenue(llmsFull, 'athletics')).toContain('Orientation: NE (47°)');
      expect(getLlmsLineForVenue(llmsFull, 'sacramento-river-cats')).toContain('Orientation: NE (47°)');
      expect(getLlmsLineForVenue(llmsFull, 'sacramento-river-cats')).not.toContain('NE (45°)');
    });

    it('labels translucent/open-sided fixed roofs honestly instead of "Fixed roof (covered bowl)"', () => {
      for (const id of ['allegiant-stadium', 'sofi-stadium-chargers', 'sofi-stadium-rams', 'us-bank-stadium']) {
        const line = getLlmsLineForVenue(llmsFull, id);
        expect(line).not.toContain('Fixed roof (covered bowl)');
        expect(line).not.toContain('Opaque covered bowl');
        expect(line).toMatch(/translucent ETFE/i);
        expect(line).toContain('Sun/Glare:');
      }

      expect(getLlmsLineForVenue(llmsFull, 'sofi-stadium-chargers')).toContain('open sides');
      expect(getLlmsLineForVenue(llmsFull, 'sofi-stadium-rams')).toContain('open sides');
      expect(getLlmsLineForVenue(llmsFull, 'sofi-stadium-chargers')).toContain('Orientation: NNW (335°)');
      expect(getLlmsLineForVenue(llmsFull, 'allegiant-stadium')).toContain('Orientation: NNE (25°)');
      expect(getLlmsLineForVenue(llmsFull, 'us-bank-stadium')).toContain('Orientation: ESE (116°)');
    });

    it('labels opaque fixed domes clearly and surfaces AT&T glare + NFL canopy coverage percentages', () => {
      for (const id of ['rays', 'ford-field', 'caesars-superdome']) {
        const line = getLlmsLineForVenue(llmsFull, id);
        expect(line).toContain('Opaque covered bowl (all seats shaded)');
      }

      const attLine = getLlmsLineForVenue(llmsFull, 'at-t-stadium');
      expect(attLine).toContain('Retractable roof');
      expect(attLine).toContain('Orientation: ENE (65°)');
      expect(attLine).toContain('Sun/Glare:');
      expect(attLine).toMatch(/west-facing.*glass/i);

      expect(getLlmsLineForVenue(llmsFull, 'hard-rock-stadium')).toContain('~92% permanent canopy');
      expect(getLlmsLineForVenue(llmsFull, 'lumen-field')).toContain('~70% permanent canopy');
      expect(getLlmsLineForVenue(llmsFull, 'highmark-stadium')).toContain('~65% permanent canopy');
    });

    it('never emits placeholder compass bearings for unmeasured Lucas Oil or the 6 unverified MiLB parks', () => {
      expect(NFL_FIELD_AXES['lucas-oil-stadium'].method).toBe('not-measured');
      const lucasOilLine = getLlmsLineForVenue(llmsFull, 'lucas-oil-stadium');
      expect(lucasOilLine).not.toContain('N (0°)');
      expect(lucasOilLine).toMatch(/Orientation:\s*Unmeasured/i);

      const unverifiedMilbIds = Object.entries(MILB_FIELD_DIRECTIONS)
        .filter(([, dir]) => dir.method === 'unverified')
        .map(([id]) => id);
      expect(unverifiedMilbIds).toHaveLength(6);

      for (const id of unverifiedMilbIds) {
        const line = getLlmsLineForVenue(llmsFull, id);
        expect(line).not.toContain('ENE (65°)');
        expect(line).toContain('Orientation: Unmeasured (pending aerial verification)');
      }
    });

    it('covers all 182 venues in llms-full.txt', () => {
      for (const venue of ALL_UNIFIED_VENUES) {
        getLlmsLineForVenue(llmsFull, venue.id);
      }
    });

    it('/attributions reports 114 of 120 MiLB parks measured (6 pending aerial verification)', () => {
      const attributionsSrc = fs.readFileSync(path.join(repoRoot, 'app/attributions/page.tsx'), 'utf8');
      expect(attributionsSrc).not.toContain('all 120 MiLB parks');
      expect(attributionsSrc).toContain('114 of 120 MiLB parks');
      expect(attributionsSrc).toMatch(/six newer parks pending aerial verification/i);
    });
  });

  describe('P0.5: Legal/trust routes & 404 metadata hygiene (no homepage OG/Twitter leakage)', () => {
    const HOMEPAGE_TITLE = 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games';

    const LEGAL_TRUST_ROUTES: Array<{ route: string; file: string }> = [
      { route: '/attributions', file: 'app/attributions/page.tsx' },
      { route: '/contact', file: 'app/contact/page.tsx' },
      { route: '/cookies', file: 'app/cookies/page.tsx' },
      { route: '/disclaimer', file: 'app/disclaimer/page.tsx' },
      { route: '/dmca', file: 'app/dmca/page.tsx' },
      { route: '/privacy', file: 'app/privacy/page.tsx' },
      { route: '/terms', file: 'app/terms/page.tsx' },
      { route: '/accessibility', file: 'app/accessibility/page.tsx' },
      { route: '/do-not-sell', file: 'app/do-not-sell/layout.tsx' },
      { route: '/privacy-rights', file: 'app/privacy-rights/layout.tsx' },
    ];

    it.each(LEGAL_TRUST_ROUTES)(
      '$route exports self-referencing canonical, og:url, twitter:title, and concise description',
      ({ route, file }) => {
        const mod = require(path.join(repoRoot, file)) as { metadata?: Metadata };
        const meta = mod.metadata;
        expect(meta).toBeDefined();

        const title = String(meta?.title ?? '');
        const description = String(meta?.description ?? '');
        const expectedUrl = `https://theshadium.com${route}`;

        expect(title).toContain('| The Shadium');
        expect(title).not.toBe(HOMEPAGE_TITLE);
        expect(description.length).toBeGreaterThanOrEqual(80);
        expect(description.length).toBeLessThanOrEqual(160);

        expect(meta?.alternates?.canonical).toBe(expectedUrl);
        expect(meta?.openGraph?.url).toBe(expectedUrl);
        expect(meta?.openGraph?.title).toBeTruthy();
        expect(meta?.openGraph?.title).not.toBe(HOMEPAGE_TITLE);
        expect(meta?.openGraph?.images).toBeTruthy();

        expect(meta?.twitter?.title).toBeTruthy();
        expect(meta?.twitter?.title).not.toBe(HOMEPAGE_TITLE);
        expect(meta?.twitter?.description).toBeTruthy();
      },
    );

    it('contact, disclaimer, privacy, and terms reflect consistent branding and MLB/NFL/MiLB coverage', () => {
      const contactMeta = require(path.join(repoRoot, 'app/contact/page.tsx')).metadata as Metadata;
      expect(contactMeta.title).toBe('Contact Us | The Shadium');
      expect(String(contactMeta.description).length).toBeGreaterThan(80);

      for (const file of ['app/disclaimer/page.tsx', 'app/privacy/page.tsx', 'app/terms/page.tsx']) {
        const meta = require(path.join(repoRoot, file)).metadata as Metadata;
        const desc = String(meta.description ?? '');
        expect(desc).toMatch(/MLB/);
        expect(desc).toMatch(/NFL/);
        expect(desc).toMatch(/MiLB/);
      }

      const termsSrc = fs.readFileSync(path.join(repoRoot, 'app/terms/page.tsx'), 'utf8');
      expect(termsSrc).not.toContain('primarily Major League Baseball (MLB) stadiums');
      expect(termsSrc).toContain('National Football League (NFL)');
      expect(termsSrc).toContain('Minor League');
    });

    it('app/not-found.tsx is a Server Component exporting noindex 404 metadata without homepage og:url', () => {
      const notFoundSrc = fs.readFileSync(path.join(repoRoot, 'app/not-found.tsx'), 'utf8');
      expect(notFoundSrc).not.toMatch(/['"]use client['"]/);

      const { metadata } = require(path.join(repoRoot, 'app/not-found.tsx')) as { metadata?: Metadata };
      expect(metadata).toBeDefined();
      expect(String(metadata?.title)).toMatch(/404|Not Found/i);
      expect(String(metadata?.title)).not.toBe(HOMEPAGE_TITLE);
      expect(String(metadata?.description).length).toBeGreaterThan(40);
      expect(metadata?.robots).toEqual({ index: false, follow: true });
      expect(metadata?.openGraph?.title).toMatch(/404|Not Found/i);
      expect(metadata?.openGraph?.url).toBeUndefined();
      expect(metadata?.twitter?.title).toMatch(/404|Not Found/i);
    });
  });

  describe('P0.6: Infra & crawl hygiene (middleware, next.config.js, robots.txt, manifest.json, OG image)', () => {
    it('middleware matcher excludes llms.txt and llms-full.txt while still matching HTML routes', () => {
      const { config } = require(path.join(repoRoot, 'middleware.ts')) as { config: { matcher: string[] } };
      const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match');

      const matcher = config.matcher[0];
      expect(matcher).toContain('llms\\.txt');
      expect(matcher).toContain('llms-full\\.txt');

      const match = getPathMatch(matcher);
      expect(Boolean(match('/llms.txt'))).toBe(false);
      expect(Boolean(match('/llms-full.txt'))).toBe(false);
      expect(Boolean(match('/robots.txt'))).toBe(false);
      expect(Boolean(match('/sitemap.xml'))).toBe(false);
      expect(Boolean(match('/'))).toBe(true);
      expect(Boolean(match('/stadium/yankees'))).toBe(true);
    });

    it('next.config.js sends X-Robots-Tag: noindex, nofollow on /api/:path*', async () => {
      const nextConfig = require(path.join(repoRoot, 'next.config.js'));
      const headersList = await nextConfig.headers();
      const apiRule = headersList.find((rule: { source: string }) => rule.source === '/api/:path*');
      expect(apiRule).toBeDefined();
      expect(apiRule.headers).toEqual(
        expect.arrayContaining([{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]),
      );
    });

    it('public/robots.txt repeats explicit User-agent: * Disallow rules for all named search/AI bot groups (RFC 9309)', () => {
      const robots = fs.readFileSync(path.join(repoRoot, 'public/robots.txt'), 'utf8');

      // Parse RFC 9309 groups: consecutive User-agent lines followed by directives.
      const groups: Array<{ agents: string[]; allows: string[]; disallows: string[] }> = [];
      let current: { agents: string[]; allows: string[]; disallows: string[] } | null = null;
      let seenRule = false;

      for (const rawLine of robots.split('\n')) {
        const line = rawLine.replace(/#.*$/, '').trim();
        if (!line) continue;
        const [directiveRaw, ...rest] = line.split(':');
        const directive = directiveRaw.trim().toLowerCase();
        const value = rest.join(':').trim();

        if (directive === 'user-agent') {
          if (!current || seenRule) {
            current = { agents: [], allows: [], disallows: [] };
            groups.push(current);
            seenRule = false;
          }
          current.agents.push(value);
        } else if (directive === 'allow' && current) {
          current.allows.push(value);
          seenRule = true;
        } else if (directive === 'disallow' && current) {
          current.disallows.push(value);
          seenRule = true;
        }
      }

      const wildcard = groups.find((g) => g.agents.includes('*'));
      expect(wildcard).toBeDefined();
      expect(wildcard!.disallows).toEqual(expect.arrayContaining(['/api/', '/admin', '/.env', '/draft', '/staging']));

      const namedAllowBots = [
        'Googlebot',
        'Bingbot',
        'OAI-SearchBot',
        'ChatGPT-User',
        'GPTBot',
        'PerplexityBot',
        'ClaudeBot',
        'Claude-SearchBot',
        'Applebot-Extended',
        'Google-Extended',
      ];

      for (const bot of namedAllowBots) {
        const group = groups.find((g) => g.agents.includes(bot));
        expect(group).toBeDefined();
        expect(group!.allows).toContain('/');
        for (const disallowed of wildcard!.disallows) {
          expect(group!.disallows).toContain(disallowed);
        }
      }
    });

    it('public/manifest.json matches app/layout.tsx themeColor and has no logo512 screenshot placeholder', () => {
      const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'public/manifest.json'), 'utf8'));
      const layoutSrc = fs.readFileSync(path.join(repoRoot, 'app/layout.tsx'), 'utf8');
      const themeMatch = layoutSrc.match(/themeColor:\s*['"]([^'"]+)['"]/);
      expect(themeMatch).not.toBeNull();
      expect(manifest.theme_color).toBe(themeMatch![1]);
      expect(manifest.screenshots).toBeUndefined();
    });

    it('stadium opengraph-image resolves canonical aliases and calls notFound() for unknown slugs', async () => {
      mockNotFound.mockClear();
      mockImageResponse.mockClear();

      const StadiumOgImage = require(path.join(repoRoot, 'app/stadium/[stadiumId]/opengraph-image.tsx')).default;

      await StadiumOgImage({ params: Promise.resolve({ stadiumId: 'yankee-stadium' }) });
      expect(mockImageResponse).toHaveBeenCalledTimes(1);
      expect(extractText(mockImageResponse.mock.calls[0][0])).toContain('Yankee Stadium');
      expect(extractText(mockImageResponse.mock.calls[0][0])).toContain('New York Yankees');

      mockImageResponse.mockClear();
      await StadiumOgImage({ params: Promise.resolve({ stadiumId: 'sutter-health-park' }) });
      expect(extractText(mockImageResponse.mock.calls[0][0])).toContain('Sutter Health Park');

      mockImageResponse.mockClear();
      await StadiumOgImage({ params: Promise.resolve({ stadiumId: 'Lambeau-Field' }) });
      expect(extractText(mockImageResponse.mock.calls[0][0])).toContain('Lambeau Field');

      await expect(
        StadiumOgImage({ params: Promise.resolve({ stadiumId: 'not-a-real-stadium-slug' }) }),
      ).rejects.toThrow('NEXT_NOT_FOUND');
      expect(mockNotFound).toHaveBeenCalledTimes(1);
    });
  });
});
