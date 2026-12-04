/**
 * Track 4 (P2.3 E-E-A-T, /how-it-works, /about, /embed/[stadiumId], framing
 * headers, NFL/MLB datasets & Markdown tables, sitemaps, llms.txt, schema targets)
 * regression tests.
 *
 * @jest-environment jsdom
 */
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { SHADE_DATA_VERIFIED_ISO } from '@/src/data/shadeDataVerified';
import { getMethodologyProvenanceStats } from '@/src/data/methodologyProvenanceStats';
import { DEFAULT_BLOG_AUTHOR_URL, getAllPosts, getPostBySlug, getPostSlugs } from '@/lib/blog';
import HowItWorksPage, { metadata as howItWorksMetadata } from '../how-it-works/page';
import AboutPage, { metadata as aboutMetadata } from '../about/page';
import FooterModern from '../../components/FooterModern';
import SiteChrome from '../../components/SiteChrome';
import EmbedStadiumCardPage, {
  generateMetadata as generateEmbedMetadata,
  generateStaticParams as generateEmbedStaticParams,
} from '../embed/[stadiumId]/page';
import { metadata as embedLayoutMetadata } from '../embed/[stadiumId]/layout';
import BlogPostPage, { generateMetadata as generateBlogPostMetadata } from '../blog/[slug]/page';

const schemaValidator = require('../../scripts/validateSchema.js');
const { getPathMatch } = require('next/dist/shared/lib/router/utils/path-match');

let mockPathname = '/';
const mockNotFound = jest.fn(() => {
  throw new Error('NEXT_NOT_FOUND');
});

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: Record<string, unknown>) =>
    React.createElement('a', { href: typeof href === 'string' ? href : '#', ...rest }, children as React.ReactNode),
}));

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), prefetch: jest.fn() }),
  usePathname: () => mockPathname,
  useSearchParams: () => new URLSearchParams(),
  notFound: () => mockNotFound(),
}));

jest.mock('../blog/[slug]/renderMarkdown', () => ({
  renderMarkdownWithToc: jest.fn(async () => ({ html: '<p>Rendered blog content</p>', toc: [] })),
}));

// Keep SiteChrome tests fast & deterministic without mounting lazy cookie/SW side effects.
jest.mock('../../components/CookieBannerLazy', () => ({
  __esModule: true,
  default: () => React.createElement('div', { 'data-testid': 'cookie-banner-mock' }),
}));

jest.mock('../../components/GoogleAnalyticsLazy', () => ({
  __esModule: true,
  default: () => React.createElement('div', { 'data-testid': 'ga-mock' }),
}));

const repoRoot = path.join(__dirname, '..', '..');

const TRACK3_PUBLISHED_SLUGS = [
  'shaded-seats-dodger-stadium',
  'shaded-seats-wrigley-field',
  'shaded-seats-oracle-park',
  'shaded-seats-petco-park',
  'shaded-seats-coors-field',
  'shaded-seats-camden-yards',
  'shaded-seats-citi-field',
  'shaded-seats-citizens-bank-park',
] as const;

/** Strict RFC-4180 CSV parser supporting quoted fields and doubled quotes. */
function parseCsv(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i += 1) {
    const ch = csvText[i];
    if (inQuotes) {
      if (ch === '"') {
        if (csvText[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && csvText[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (inQuotes) throw new Error('Unterminated quoted field in CSV');
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

function parseJsonLdBlocks(container: HTMLElement): Record<string, unknown>[] {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
    JSON.parse(s.textContent || '{}'),
  );
}

describe('P2 Track 4: E-E-A-T, /how-it-works, /about, /embed/[stadiumId], headers & datasets', () => {
  beforeEach(() => {
    mockNotFound.mockClear();
    mockPathname = '/';
  });

  describe('1. /how-it-works MLB, NFL & MiLB methodology with live computed provenance', () => {
    it('renders MLB, NFL, and MiLB methodology sections with live dynamically computed provenance counts', () => {
      const stats = getMethodologyProvenanceStats();
      expect(stats.totalVenues).toBe(182);
      expect(stats.mlb.totalParks).toBe(30);
      expect(stats.mlb.lidarMeasuredParks).toBe(24);
      expect(stats.mlb.gisMeasuredOrientations).toBe(28);
      expect(stats.mlb.sourceBackedSectionCharts).toBe(30);
      expect(stats.mlb.realGameReferenceValidatedParks).toBe(27);
      expect(stats.nfl.totalTeamGuides).toBe(32);
      expect(stats.nfl.physicalStadiums).toBe(30);
      expect(stats.nfl.measuredTeamGuides).toBe(29);
      expect(stats.milb.totalParks).toBe(120);
      expect(stats.milb.measuredParks).toBe(114);
      expect(stats.milb.aerialPhotoParks).toBe(108);
      expect(stats.milb.satelliteMeasuredParks).toBe(6);
      expect(stats.milb.pendingSurveyParks).toHaveLength(6);

      const { container } = render(React.createElement(HowItWorksPage));
      const text = container.textContent?.replace(/\s+/g, ' ') ?? '';

      // MLB 3D Solar-Geometry Engine
      expect(text).toContain('NREL Solar Position Algorithm');
      expect(text).toContain('±0.0003°');
      expect(text).toContain('MLB 3D Solar-Geometry Engine');
      expect(text).toContain(`${stats.mlb.lidarMeasuredParks} / ${stats.mlb.totalParks} lidar-profiled`);
      expect(text).toContain(`${stats.mlb.realGameReferenceValidatedParks} parks`);

      // NFL Sideline & Roof Glare Model
      expect(text).toContain('NFL Sideline & Roof Glare Model');
      expect(text).toContain('kickoffSunSides');
      expect(text).toContain('1:00 PM ET');
      expect(text).toContain('4:25 PM ET');
      expect(text).toContain('1:25 PM PT');
      expect(text).toContain('2:25 PM MT');
      expect(text).toContain('Hard Rock Stadium (~92% permanent canopy)');
      expect(text).toContain('Lumen Field (~70% permanent canopy)');
      expect(text).toContain('Highmark Stadium (~65% permanent canopy)');
      expect(text).toContain('SoFi Stadium');
      expect(text).toContain('Allegiant Stadium');
      expect(text).toContain('U.S. Bank Stadium');
      expect(text).toContain('AT&T Stadium');
      expect(text).toContain('Lucas Oil Stadium');

      // MiLB Ballpark Orientation Model
      expect(text).toContain('MiLB Ballpark Orientation Model');
      expect(text).toContain('dayGameShadeSides');
      expect(text).toContain(`${stats.milb.measuredParks} / ${stats.milb.totalParks} parks measured`);
      expect(text).toContain(`${stats.milb.aerialPhotoParks} parks`);
      expect(text).toContain(`${stats.milb.satelliteMeasuredParks} parks`);
      expect(text).toContain(`${stats.milb.pendingSurveyParks.length} of ${stats.milb.totalParks}`);

      // Cross-links
      for (const href of [
        '/about',
        '/attributions',
        '/guide/best-shaded-seats-mlb',
        '/guide/best-shaded-seats-nfl',
        '/guide/mlb-retractable-roof-twilight-glare',
        '/contact',
      ]) {
        expect(container.querySelector(`a[href="${href}"]`)).not.toBeNull();
      }

      // Metadata + schema hygiene
      expect(String(howItWorksMetadata.description).length).toBeLessThanOrEqual(160);
      const schemas = parseJsonLdBlocks(container);
      expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
    });
  });

  describe('2. /about E-E-A-T authority page, footer link & blog author connection', () => {
    it('exports compliant metadata and renders valid AboutPage + Organization + BreadcrumbList @graph JSON-LD', () => {
      expect(String(aboutMetadata.title)).toContain('| The Shadium');
      expect(String(aboutMetadata.description).length).toBeGreaterThanOrEqual(80);
      expect(String(aboutMetadata.description).length).toBeLessThanOrEqual(160);
      expect(aboutMetadata.alternates?.canonical).toBe('https://theshadium.com/about');
      expect(aboutMetadata.openGraph?.url).toBe('https://theshadium.com/about');

      const { container } = render(React.createElement(AboutPage));
      const text = container.textContent?.replace(/\s+/g, ' ') ?? '';

      expect(text).toContain('About The Shadium');
      expect(text).toContain('NREL Solar Position Algorithm');
      expect(text).toContain('USGS 3DEP Airborne Lidar');
      expect(text).toContain(SHADE_DATA_VERIFIED_ISO);
      expect(text).toContain('support@theshadium.com');
      expect(container.querySelector('a[href="/contact"]')).not.toBeNull();
      expect(container.querySelector('a[href="/how-it-works"]')).not.toBeNull();
      expect(container.querySelector('a[href="/attributions"]')).not.toBeNull();
      expect(container.querySelectorAll('main')).toHaveLength(0);

      const schemas = parseJsonLdBlocks(container);
      expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);

      const graph = (schemas[0]?.['@graph'] as Array<Record<string, unknown>>) ?? [];
      const types = graph.map((node) => node['@type']);
      expect(types).toEqual(expect.arrayContaining(['AboutPage', 'Organization', 'BreadcrumbList']));
    });

    it('links /about from FooterModern and connects lib/blog.ts & blog posts to https://theshadium.com/about', async () => {
      render(React.createElement(FooterModern));
      expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');

      expect(DEFAULT_BLOG_AUTHOR_URL).toBe('https://theshadium.com/about');
      const posts = getAllPosts();
      expect(posts.length).toBeGreaterThanOrEqual(2);
      for (const post of posts) {
        expect(post.authorUrl).toBe('https://theshadium.com/about');
      }

      const firstSlug = posts[0].slug;
      const blogMeta = await generateBlogPostMetadata({ params: Promise.resolve({ slug: firstSlug }) });
      expect(blogMeta.authors).toEqual([{ name: posts[0].author, url: 'https://theshadium.com/about' }]);

      const blogEl = await BlogPostPage({ params: Promise.resolve({ slug: firstSlug }) });
      const { container } = render(blogEl);
      expect(container.querySelector('a[href="/about"]')).not.toBeNull();
      const schemas = parseJsonLdBlocks(container);
      expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
    });
  });

  describe('3. /embed/[stadiumId] iframe-ready shade card & minimal chrome', () => {
    it('statically pre-renders all 182 venues and enforces noindex, follow + canonical /stadium/<id>', async () => {
      const params = await generateEmbedStaticParams();
      expect(params).toHaveLength(ALL_UNIFIED_VENUES.length);
      expect(embedLayoutMetadata.robots).toEqual({ index: false, follow: true });

      const yankeesMeta = await generateEmbedMetadata({ params: Promise.resolve({ stadiumId: 'yankees' }) });
      expect(yankeesMeta.robots).toEqual({ index: false, follow: true });
      expect(yankeesMeta.alternates?.canonical).toBe('https://theshadium.com/stadium/yankees');

      // Alias resolves cleanly to canonical /stadium/yankees
      const aliasMeta = await generateEmbedMetadata({ params: Promise.resolve({ stadiumId: 'yankee-stadium' }) });
      expect(aliasMeta.robots).toEqual({ index: false, follow: true });
      expect(aliasMeta.alternates?.canonical).toBe('https://theshadium.com/stadium/yankees');

      const lambeauMeta = await generateEmbedMetadata({ params: Promise.resolve({ stadiumId: 'lambeau-field' }) });
      expect(lambeauMeta.robots).toEqual({ index: false, follow: true });
      expect(lambeauMeta.alternates?.canonical).toBe('https://theshadium.com/stadium/lambeau-field');
    });

    it('renders MLB (yankees), NFL (lambeau-field, sofi-stadium-rams, lucas-oil-stadium), and MiLB (durham-bulls)', async () => {
      // MLB: Yankee Stadium
      const yankeesEl = await EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'yankees' }) });
      const { container: mlbContainer, unmount: unmountMlb } = render(yankeesEl!);
      const mlbText = mlbContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      expect(mlbText).toContain('Yankee Stadium');
      expect(mlbText).toContain('New York Yankees');
      expect(mlbText).toContain('1:05 PM');
      expect(mlbText).toContain('4:05 PM');
      expect(mlbText).toContain('7:05 PM');
      const mlbLink = mlbContainer.querySelector('a[href="https://theshadium.com/stadium/yankees"]');
      expect(mlbLink).not.toBeNull();
      expect(mlbLink?.getAttribute('target')).toBe('_blank');
      expect(mlbLink?.getAttribute('rel')).toBe('noopener');
      expect(mlbLink?.textContent).toContain('Full interactive shade map on The Shadium');
      unmountMlb();

      // NFL open-air: Lambeau Field
      const lambeauEl = await EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'lambeau-field' }) });
      const { container: lambeauContainer, unmount: unmountLambeau } = render(lambeauEl!);
      const lambeauText = lambeauContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      expect(lambeauText).toContain('Lambeau Field');
      expect(lambeauText).toContain('12:00 PM CDT');
      expect(lambeauText).toContain('3:25 PM CDT');
      expect(lambeauText).toMatch(/west sideline shades first/i);
      expect(lambeauContainer.querySelector('a[href="https://theshadium.com/stadium/lambeau-field"]')).not.toBeNull();
      unmountLambeau();

      // NFL translucent ETFE + open sides: SoFi Stadium (Rams)
      const sofiEl = await EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'sofi-stadium-rams' }) });
      const { container: sofiContainer, unmount: unmountSofi } = render(sofiEl!);
      const sofiText = sofiContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      expect(sofiText).toContain('SoFi Stadium');
      expect(sofiText).toMatch(/translucent ETFE/i);
      expect(sofiText).toMatch(/open sides/i);
      expect(sofiText).not.toMatch(/all seats shaded at every kickoff/i);
      unmountSofi();

      // NFL unmeasured retractable: Lucas Oil Stadium
      const lucasEl = await EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'lucas-oil-stadium' }) });
      const { container: lucasContainer, unmount: unmountLucas } = render(lucasEl!);
      const lucasText = lucasContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      expect(lucasText).toContain('Lucas Oil Stadium');
      expect(lucasText).toMatch(/unmeasured|pending/i);
      expect(lucasText).not.toContain('Axis N (0°)');
      unmountLucas();

      // MiLB: Durham Bulls
      const durhamEl = await EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'durham-bulls' }) });
      const { container: durhamContainer, unmount: unmountDurham } = render(durhamEl!);
      const durhamText = durhamContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      expect(durhamText).toContain('Durham Bulls Athletic Park');
      expect(durhamText).toContain('1:05 PM day games');
      expect(durhamContainer.querySelector('a[href="https://theshadium.com/stadium/durham-bulls"]')).not.toBeNull();
      unmountDurham();
    });

    it('calls notFound() for unknown slugs and strips site chrome on /embed/* routes', async () => {
      await expect(
        EmbedStadiumCardPage({ params: Promise.resolve({ stadiumId: 'definitely-not-a-stadium' }) }),
      ).rejects.toThrow('NEXT_NOT_FOUND');
      expect(mockNotFound).toHaveBeenCalledTimes(1);

      // Minimal layout check via SiteChrome
      mockPathname = '/embed/yankees';
      const { container: embedChrome, unmount: unmountEmbedChrome } = render(
        React.createElement(SiteChrome, null, React.createElement('div', { 'data-testid': 'card' }, 'Card')),
      );
      expect(embedChrome.querySelector('nav')).toBeNull();
      expect(embedChrome.querySelector('footer')).toBeNull();
      expect(embedChrome.querySelector('[data-testid="cookie-banner-mock"]')).toBeNull();
      expect(embedChrome.querySelector('[data-testid="ga-mock"]')).toBeNull();
      expect(embedChrome.querySelector('[data-testid="card"]')).not.toBeNull();
      unmountEmbedChrome();

      mockPathname = '/stadium/yankees';
      const { container: siteChrome } = render(
        React.createElement(SiteChrome, null, React.createElement('div', { 'data-testid': 'page' }, 'Page')),
      );
      expect(siteChrome.querySelector('#main-navigation')).not.toBeNull();
      expect(siteChrome.querySelector('#footer')).not.toBeNull();
      expect(siteChrome.querySelector('[data-testid="cookie-banner-mock"]')).not.toBeNull();
    });
  });

  describe('4. Framing headers (next.config.js, middleware.ts, vercel.json) & blog redirect sync', () => {
    it('configures next.config.js headers to allow framing on /embed/* while preserving X-Frame-Options: DENY elsewhere', async () => {
      const nextConfig = require(path.join(repoRoot, 'next.config.js'));
      const headersList: Array<{ source: string; headers: Array<{ key: string; value: string }> }> =
        await nextConfig.headers();

      const headersForPath = (pathname: string): Record<string, string> => {
        const merged: Record<string, string> = {};
        for (const rule of headersList) {
          const matcher = getPathMatch(rule.source);
          if (matcher(pathname)) {
            for (const h of rule.headers) {
              merged[h.key] = h.value;
            }
          }
        }
        return merged;
      };

      const embedHeaders = headersForPath('/embed/yankees');
      expect(embedHeaders['X-Frame-Options']).toBeUndefined();
      expect(embedHeaders['Content-Security-Policy']).toContain('frame-ancestors *');
      expect(embedHeaders['X-Robots-Tag']).toBe('noindex, follow');

      const homeHeaders = headersForPath('/');
      expect(homeHeaders['X-Frame-Options']).toBe('DENY');
      expect(homeHeaders['X-Robots-Tag']).toBeUndefined();

      const stadiumHeaders = headersForPath('/stadium/yankees');
      expect(stadiumHeaders['X-Frame-Options']).toBe('DENY');
      expect(stadiumHeaders['X-Robots-Tag']).toBeUndefined();
    });

    it('configures middleware.ts & vercel.json to allow framing on /embed/* while enforcing DENY on / and /stadium/*', () => {
      const middlewareSrc = fs.readFileSync(path.join(repoRoot, 'middleware.ts'), 'utf8');
      expect(middlewareSrc).toContain("pathname.startsWith('/embed/')");
      expect(middlewareSrc).toContain("'frame-ancestors *'");
      expect(middlewareSrc).toContain(`"frame-ancestors 'none'"`);
      expect(middlewareSrc).toContain("headers['X-Robots-Tag'] = 'noindex, follow'");
      expect(middlewareSrc).toContain("headers['X-Frame-Options'] = 'DENY'");

      // Execute middleware logic directly against mocked NextResponse to assert runtime header maps
      jest.isolateModules(() => {
        jest.doMock('next/server', () => ({
          NextResponse: {
            next: () => {
              const map = new Map<string, string>();
              return {
                headers: {
                  set: (k: string, v: string) => map.set(k.toLowerCase(), v),
                  get: (k: string) => map.get(k.toLowerCase()) ?? null,
                },
              };
            },
          },
        }));
        const { middleware } = require('../../middleware');

        const embedRes = middleware({ nextUrl: new URL('https://theshadium.com/embed/yankees') });
        expect(embedRes.headers.get('X-Frame-Options')).toBeNull();
        expect(embedRes.headers.get('Content-Security-Policy')).toContain('frame-ancestors *');
        expect(embedRes.headers.get('Content-Security-Policy')).not.toContain("frame-ancestors 'none'");
        expect(embedRes.headers.get('X-Robots-Tag')).toBe('noindex, follow');

        for (const nonEmbedUrl of ['https://theshadium.com/', 'https://theshadium.com/stadium/yankees']) {
          const res = middleware({ nextUrl: new URL(nonEmbedUrl) });
          expect(res.headers.get('X-Frame-Options')).toBe('DENY');
          expect(res.headers.get('Content-Security-Policy')).toContain("frame-ancestors 'none'");
          expect(res.headers.get('X-Robots-Tag')).toBeNull();
        }
      });

      const vercelConfig = JSON.parse(fs.readFileSync(path.join(repoRoot, 'vercel.json'), 'utf8'));
      const universalRule = vercelConfig.headers.find((h: { source: string }) => h.source === '/(.*)');
      expect(
        universalRule.headers.some((h: { key: string }) => h.key === 'X-Frame-Options'),
      ).toBe(false);
      const nonEmbedRule = vercelConfig.headers.find(
        (h: { source: string }) => h.source === '/((?!embed(?:/|$)).*)',
      );
      expect(nonEmbedRule?.headers).toContainEqual({ key: 'X-Frame-Options', value: 'DENY' });
      const embedRule = vercelConfig.headers.find((h: { source: string }) => h.source === '/embed/(.*)');
      expect(embedRule?.headers).toContainEqual({ key: 'X-Robots-Tag', value: 'noindex, follow' });
    });

    it('derives blog draft 301s dynamically without hardcoding the 8 Track 3 slugs in next.config.js', async () => {
      const nextConfigSrc = fs.readFileSync(path.join(repoRoot, 'next.config.js'), 'utf8');
      for (const slug of TRACK3_PUBLISHED_SLUGS) {
        expect(nextConfigSrc).not.toContain(slug);
      }

      const nextConfig = require(path.join(repoRoot, 'next.config.js'));
      const redirects: Array<{ source: string; destination: string; statusCode?: number }> =
        await nextConfig.redirects();
      const redirectSources = new Set(redirects.map((r) => r.source));

      // Every published post must NOT have a 301 redirect; every draft post must keep its 301 redirect.
      const allPosts = getPostSlugs().map((file) => getPostBySlug(file)!);
      for (const post of allPosts) {
        if (post.draft) {
          expect(redirects).toContainEqual({
            source: `/blog/${post.slug}`,
            destination: post.redirectTo,
            statusCode: 301,
          });
        } else {
          expect(redirectSources.has(`/blog/${post.slug}`)).toBe(false);
        }
      }

      // Once Track 3 flips those exact 8 posts from draft -> published, zero of the 8 remain in redirects.
      const publishedTrack3 = TRACK3_PUBLISHED_SLUGS.filter((slug) => {
        const post = getPostBySlug(slug);
        return post && !post.draft;
      });
      for (const slug of publishedTrack3) {
        expect(redirectSources.has(`/blog/${slug}`)).toBe(false);
      }
    });
  });

  describe('5. NFL datasets (JSON/CSV/MD), MLB Markdown table, llms.txt, sitemaps & validateSchema targets', () => {
    const nflJsonPath = path.join(repoRoot, 'public/data/nfl-shade-summary.json');
    const nflCsvPath = path.join(repoRoot, 'public/data/nfl-shade-summary.csv');
    const nflMdPath = path.join(repoRoot, 'public/data/nfl-shade-summary.md');
    const mlbMdPath = path.join(repoRoot, 'public/data/mlb-shade-summary.md');

    it('publishes valid nfl-shade-summary.json & 1:1 RFC-4180 CSV preserving all roof/glare/unmeasured invariants', () => {
      expect(fs.existsSync(nflJsonPath)).toBe(true);
      expect(fs.existsSync(nflCsvPath)).toBe(true);

      const nflData = JSON.parse(fs.readFileSync(nflJsonPath, 'utf8'));
      expect(nflData.schemaVersion).toBe('1.0');
      expect(nflData.totalTeamGuides).toBe(32);
      expect(nflData.totalPhysicalStadiums).toBe(30);
      expect(nflData.comparisonGuideUrl).toBe('https://theshadium.com/guide/best-shaded-seats-nfl');
      expect(nflData.venues).toHaveLength(32);

      const byId = new Map<string, Record<string, any>>(nflData.venues.map((v: Record<string, any>) => [v.id, v]));

      // Opaque fixed domes
      for (const id of ['ford-field', 'caesars-superdome']) {
        const v = byId.get(id)!;
        expect(v.roof).toBe('fixed');
        expect(v.roofTranslucency).toBe('opaque');
        expect(v.kickoffShadeSummary).toContain('permanent opaque fixed roof');
      }

      // Translucent ETFE roofs (never called opaque)
      for (const id of ['sofi-stadium-rams', 'sofi-stadium-chargers', 'allegiant-stadium', 'us-bank-stadium']) {
        const v = byId.get(id)!;
        expect(v.roof).toBe('fixed');
        expect(['translucent', 'translucent-open-sides']).toContain(v.roofTranslucency);
        expect(v.sunGlareNote).toBeTruthy();
        expect(v.kickoffShadeSummary).not.toContain('permanent opaque fixed roof');
      }

      // AT&T end-zone glass glare
      const att = byId.get('at-t-stadium')!;
      expect(att.roof).toBe('retractable');
      expect(att.sunGlareNote).toMatch(/west-facing.*glass/i);

      // Permanent canopy ratios
      expect(byId.get('hard-rock-stadium')!.canopyCoveragePct).toBe(92);
      expect(byId.get('lumen-field')!.canopyCoveragePct).toBe(70);
      expect(byId.get('highmark-stadium')!.canopyCoveragePct).toBe(65);

      // Mountain/Pacific true local kickoff slots (no fake 1:00 PM ET early slot)
      const levis = byId.get('levis-stadium')!;
      expect(levis.hostsEarlySlot).toBe(false);
      expect(levis.earlySlot).toBeNull();
      expect(levis.lateSlot.localKickoffLabel).toBe('1:25 PM PDT');

      const empower = byId.get('empower-field')!;
      expect(empower.hostsEarlySlot).toBe(false);
      expect(empower.earlySlot).toBeNull();
      expect(empower.lateSlot.localKickoffLabel).toBe('2:25 PM MDT');

      // Honest unmeasured Lucas Oil Stadium
      const lucas = byId.get('lucas-oil-stadium')!;
      expect(lucas.fieldAxisMeasured).toBe(false);
      expect(lucas.fieldAxisDeg).toBeNull();
      expect(lucas.fieldAxisCompass).toBeNull();
      expect(lucas.earlySlot).toBeNull();
      expect(lucas.lateSlot).toBeNull();
      expect(lucas.kickoffShadeSummary).toContain('withheld pending aerial field-axis verification');

      // CSV 1:1 parity
      const csvRows = parseCsv(fs.readFileSync(nflCsvPath, 'utf8'));
      expect(csvRows).toHaveLength(33);
      const [headers, ...records] = csvRows;
      const col = (name: string) => headers.indexOf(name);
      records.forEach((rec, idx) => {
        expect(rec).toHaveLength(headers.length);
        const venue = nflData.venues[idx];
        expect(rec[col('id')]).toBe(venue.id);
        expect(rec[col('name')]).toBe(venue.name);
        expect(rec[col('roof')]).toBe(venue.roof);
        expect(rec[col('canonical_url')]).toBe(venue.canonicalUrl);
        expect(rec[col('embed_url')]).toBe(`https://theshadium.com/embed/${venue.id}`);
      });
    });

    it('publishes clean copyable Markdown tables for NFL (32 rows) and MLB (30 rows)', () => {
      expect(fs.existsSync(nflMdPath)).toBe(true);
      expect(fs.existsSync(mlbMdPath)).toBe(true);

      const nflMd = fs.readFileSync(nflMdPath, 'utf8');
      const nflDataRows = nflMd.split('\n').filter((line) => line.startsWith('| ['));
      expect(nflDataRows).toHaveLength(32);
      expect(nflMd).toContain('https://theshadium.com/stadium/lambeau-field');
      expect(nflMd).toContain('Unmeasured (pending aerial survey)');
      expect(nflMd).toContain('~92% permanent canopy');
      expect(nflMd).toContain('Translucent ETFE');

      const mlbMd = fs.readFileSync(mlbMdPath, 'utf8');
      const mlbDataRows = mlbMd.split('\n').filter((line) => line.startsWith('| ['));
      expect(mlbDataRows).toHaveLength(MLB_STADIUMS.length);
      expect(mlbMd).toContain('https://theshadium.com/stadium/yankees');
      expect(mlbMd).toContain('Tropicana Field');
    });

    it('syncs llms.txt, llms-full.txt, sitemaps (excluding /embed/*), and validateSchema.js targets', () => {
      const llmsTxt = fs.readFileSync(path.join(repoRoot, 'public/llms.txt'), 'utf8');
      const llmsFull = fs.readFileSync(path.join(repoRoot, 'public/llms-full.txt'), 'utf8');

      for (const expected of [
        'https://theshadium.com/about',
        'https://theshadium.com/guide/best-shaded-seats-nfl',
        'https://theshadium.com/guide/mlb-retractable-roof-twilight-glare',
        'https://theshadium.com/data/nfl-shade-summary.json',
        'https://theshadium.com/data/nfl-shade-summary.csv',
        'https://theshadium.com/data/nfl-shade-summary.md',
        'https://theshadium.com/data/mlb-shade-summary.md',
        'https://theshadium.com/embed/',
      ]) {
        expect(llmsTxt).toContain(expected);
        expect(llmsFull).toContain(expected);
      }

      const mainSitemap = fs.readFileSync(path.join(repoRoot, 'public/sitemap.xml'), 'utf8');
      const guidesSitemap = fs.readFileSync(path.join(repoRoot, 'public/sitemap-guides.xml'), 'utf8');
      expect(mainSitemap).toContain('<loc>https://theshadium.com/about</loc>');
      expect(guidesSitemap).toContain('<loc>https://theshadium.com/guide/best-shaded-seats-nfl</loc>');
      expect(guidesSitemap).toContain(
        '<loc>https://theshadium.com/guide/mlb-retractable-roof-twilight-glare</loc>',
      );

      // /embed/* must NEVER appear in any sitemap
      for (const sitemapFile of [
        'sitemap.xml',
        'sitemap-stadiums.xml',
        'sitemap-guides.xml',
        'sitemap-blog.xml',
        'sitemap-images.xml',
      ]) {
        const xml = fs.readFileSync(path.join(repoRoot, 'public', sitemapFile), 'utf8');
        expect(xml).not.toContain('/embed/');
      }

      // validateSchema.js includes /about + Track 2's 2 new guides
      const targetFiles = (schemaValidator.TARGETS as Array<{ label: string; file: string }>).map((t) =>
        t.file.replace(/\\/g, '/'),
      );
      expect(targetFiles.some((f) => f.endsWith('/about.html'))).toBe(true);
      expect(targetFiles.some((f) => f.endsWith('/guide/best-shaded-seats-nfl.html'))).toBe(true);
      expect(targetFiles.some((f) => f.endsWith('/guide/mlb-retractable-roof-twilight-glare.html'))).toBe(true);
    });
  });
});
