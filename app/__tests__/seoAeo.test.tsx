/**
 * Comprehensive SEO & AEO regression guards for theshadium.com.
 *
 * @jest-environment jsdom
 */
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { getStadiumSections } from '@/src/data/stadium-data-aggregator';
import { getCanonicalStadiumId, needsRedirect } from '@/src/utils/stadiumSlugMapping';
import { addressCountryForState, formatStadiumTitle } from '@/src/utils/pageMetadata';
import { computeMlbSsrShadeSummary, buildMlbStadiumFaqs, buildNonMlbStadiumFaqs } from '../stadium/[stadiumId]/mlbShadeSummary';
import { kickoffSunSides } from '@/src/utils/nflSunSide';
import { HOMEPAGE_FAQS } from '../HomepageSchema';
import HomePage from '../HomePage';
import { finderParks } from '@/src/components/ShadeFinder/finderParks';
import { generateMetadata as generateStadiumMetadata } from '../stadium/[stadiumId]/page';
import { generateMetadata as generateLeagueMetadata } from '../league/[leagueId]/page';
import StadiumsSearch from '../stadiums/StadiumsSearch';
import VenueGameLookup from '@/src/components/VenueGameLookup';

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

const repoRoot = process.cwd();

describe('SEO & AEO guardrails', () => {
  describe('Homepage structured data parity', () => {
    it('renders every FAQPage JSON-LD question and answer visibly in DOM and emits unified @graph', () => {
      const { container } = render(<HomePage parks={finderParks()} />);
      const scripts = Array.from(container.querySelectorAll('script[type="application/ld+json"]'));
      expect(scripts.length).toBeGreaterThanOrEqual(2);

      const schemas = scripts.map((s) => JSON.parse(s.textContent || '{}'));
      const graphDoc = schemas.find((s) => Array.isArray(s['@graph']));
      expect(graphDoc).toBeDefined();
      const graphTypes = graphDoc['@graph'].map((n: any) => n['@type']);
      expect(graphTypes).toEqual(expect.arrayContaining(['Organization', 'WebSite', 'WebApplication']));

      const faqDoc = schemas.find((s) => s['@type'] === 'FAQPage');
      expect(faqDoc).toBeDefined();
      expect(faqDoc.mainEntity).toHaveLength(HOMEPAGE_FAQS.length);

      const visibleText = container.textContent?.replace(/\s+/g, ' ') ?? '';
      for (const q of faqDoc.mainEntity) {
        expect(visibleText).toContain(q.name);
        expect(visibleText).toContain(q.acceptedAnswer.text);
      }
    });
  });

  describe('MLB SSR shade summary & FAQs', () => {
    const sampleParks = ['yankees', 'dodgers', 'redsox', 'bluejays', 'rangers', 'rays', 'athletics'];

    it.each(sampleParks)('%s computes non-empty SSR start-time shade windows and park-specific FAQs', async (id) => {
      const stadium = MLB_STADIUMS.find((s) => s.id === id)!;
      const sections = await getStadiumSections(stadium.id, 'MLB');
      const summary = computeMlbSsrShadeSummary(stadium, sections);

      expect(summary.summaryParagraph.length).toBeGreaterThan(60);
      expect(summary.windows).toHaveLength(3);
      expect(summary.windows.map((w) => w.firstPitchLocal)).toEqual(['1:05 PM', '4:05 PM', '7:05 PM']);
      for (const w of summary.windows) {
        expect(w.shadedSummary.length).toBeGreaterThan(10);
        expect(w.shadedSummary).not.toMatch(/Loading games|Working out the shade/i);
      }

      const faqs = buildMlbStadiumFaqs(stadium, summary);
      expect(faqs.length).toBeGreaterThanOrEqual(3);
      for (const item of faqs) {
        expect(item.question).toContain(stadium.name);
        expect(item.answer.length).toBeGreaterThan(30);
      }
    });
  });

  describe('Metadata, Canadian addressCountry, titles, and slug aliases', () => {
    it('maps Canadian provinces to CA and US states to US', () => {
      expect(addressCountryForState('ON')).toBe('CA');
      expect(addressCountryForState('BC')).toBe('CA');
      expect(addressCountryForState('NY')).toBe('US');
      expect(addressCountryForState('CA')).toBe('US');
    });

    it('keeps stadium page titles concise across all 182 venues', () => {
      const overlyLong = ALL_UNIFIED_VENUES.filter(
        (v) => formatStadiumTitle(v.name, v.team).length > 80,
      );
      expect(overlyLong).toEqual([]);
    });

    it('resolves current and legacy MLB stadium aliases case-insensitively', () => {
      const cases: Array<[string, string]> = [
        ['loandepot-park', 'marlins'],
        ['loanDepot-park', 'marlins'],
        ['loan-depot-park', 'marlins'],
        ['rate-field', 'whitesox'],
        ['guaranteed-rate-field', 'whitesox'],
        ['sutter-health-park', 'athletics'],
        ['oakland-coliseum', 'athletics'],
        ['steinbrenner-field', 'rays'],
        ['george-m-steinbrenner-field', 'rays'],
        ['suntrust-park', 'braves'],
        ['miller-park', 'brewers'],
        ['at-t-park', 'giants'],
        ['yankee-stadium', 'yankees'],
      ];
      for (const [alias, canonical] of cases) {
        expect(getCanonicalStadiumId(alias)).toBe(canonical);
        expect(needsRedirect(alias)).toBe(true);
      }
    });

    it('resolves stadium alias metadata to canonical URL instead of Not Found', async () => {
      const meta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: 'loanDepot-park' }) });
      expect(meta.title).toContain('loanDepot park');
      expect(meta.alternates?.canonical).toBe('https://theshadium.com/stadium/marlins');
    });

    it('uses true local kickoff labels for NFL PT/MT venues in metadata and FAQs instead of 1:00 PM', async () => {
      const levis = ALL_UNIFIED_VENUES.find((v) => v.id === 'levis-stadium')!;
      const mileHigh = ALL_UNIFIED_VENUES.find((v) => v.id === 'empower-field')!;

      const levisMeta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: 'levis-stadium' }) });
      expect(levisMeta.description).toContain('1:25 PM PDT');
      expect(levisMeta.description).not.toContain('1:00 PM');

      const levisFaqs = buildNonMlbStadiumFaqs(levis, { nflSunSides: kickoffSunSides(levis) });
      expect(levisFaqs[0].answer).toContain('1:25 PM PDT');
      expect(levisFaqs[0].answer).not.toContain('1:00 PM');

      const mileHighMeta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: 'empower-field' }) });
      expect(mileHighMeta.description).toContain('2:25 PM MDT');
      expect(mileHighMeta.description).not.toContain('1:00 PM');

      const mileHighFaqs = buildNonMlbStadiumFaqs(mileHigh, { nflSunSides: kickoffSunSides(mileHigh) });
      expect(mileHighFaqs[0].answer).toContain('2:25 PM MDT');
      expect(mileHighFaqs[0].answer).not.toContain('1:00 PM');
    });

    it('normalizes mixed-case league canonical URLs to lowercase', async () => {
      const meta = await generateLeagueMetadata({ params: Promise.resolve({ leagueId: 'MLB' }) });
      expect(meta.alternates?.canonical).toBe('https://theshadium.com/league/mlb');
      expect(meta.openGraph?.url).toBe('https://theshadium.com/league/mlb');
      expect(meta.twitter?.title).toContain('Major League Baseball');
    });

    it('configures 301 redirects for relocated and legacy slugs in next.config.js', async () => {
      const config = require('../../next.config.js');
      const redirects = await config.redirects();
      expect(redirects).toContainEqual({
        source: '/stadium/down-east-wood-ducks',
        destination: '/stadium/hub-city-spartanburgers',
        statusCode: 301,
      });
      expect(redirects.some((r: any) => r.source === '/blog/shaded-seats-loandepot-park' && r.statusCode === 301)).toBe(true);
      expect(redirects.some((r: any) => r.source === '/blog/shaded-seats-tropicana-field' && r.statusCode === 301)).toBe(true);
    });
  });

  describe('Crawlability: robots.txt, sitemaps, llms.txt, llms-full.txt & legacy cleanup', () => {
    it('robots.txt allows /_next/static and AI search crawlers, disallows /api/, and has no Crawl-delay', () => {
      const robots = fs.readFileSync(path.join(repoRoot, 'public/robots.txt'), 'utf8');
      expect(robots).not.toMatch(/Disallow:\s*\/_next\/static/i);
      expect(robots).not.toMatch(/Disallow:\s*\/\*\.json\$/i);
      expect(robots).not.toMatch(/Crawl-delay/i);
      expect(robots).toMatch(/Disallow:\s*\/api\//);
      for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'GPTBot']) {
        expect(robots).toContain(`User-agent: ${bot}`);
      }
      expect(robots).toContain('Sitemap: https://theshadium.com/sitemap-index.xml');
    });

    it('sitemaps include /stadiums and all 182 venues with zero duplicate URLs across sub-sitemaps', () => {
      const files = ['sitemap.xml', 'sitemap-stadiums.xml', 'sitemap-guides.xml', 'sitemap-blog.xml'];
      const seen = new Set<string>();
      const dupes: string[] = [];

      for (const file of files) {
        const xml = fs.readFileSync(path.join(repoRoot, 'public', file), 'utf8');
        for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
          if (seen.has(loc)) dupes.push(loc);
          seen.add(loc);
        }
      }

      expect(dupes).toEqual([]);
      expect(seen.has('https://theshadium.com')).toBe(true);
      expect(seen.has('https://theshadium.com/stadiums')).toBe(true);
      expect(seen.has('https://theshadium.com/guide/best-shaded-seats-mlb')).toBe(true);

      for (const venue of ALL_UNIFIED_VENUES) {
        expect(seen.has(`https://theshadium.com/stadium/${venue.id}`)).toBe(true);
      }

      const imagesXml = fs.readFileSync(path.join(repoRoot, 'public/sitemap-images.xml'), 'utf8');
      expect(imagesXml).not.toContain('<image:title>');
      expect(imagesXml).not.toContain('<image:caption>');
      expect(imagesXml).not.toContain('250+');
    });

    it('llms.txt and llms-full.txt exist and cover all 182 venues', () => {
      const llms = fs.readFileSync(path.join(repoRoot, 'public/llms.txt'), 'utf8');
      expect(llms).toContain('https://theshadium.com/llms-full.txt');
      expect(llms).toContain('https://theshadium.com/guide/best-shaded-seats-mlb');

      const llmsFull = fs.readFileSync(path.join(repoRoot, 'public/llms-full.txt'), 'utf8');
      for (const venue of ALL_UNIFIED_VENUES) {
        expect(llmsFull).toContain(`https://theshadium.com/stadium/${venue.id}`);
      }
    });

    it('MiLB & MLB guides contain zero fabricated capacity addresses, copy-pasted weather, or stale venue names', () => {
      for (const file of ['aaStadiumGuides.ts', 'aPlusStadiumGuides.ts', 'singleAStadiumGuides.ts']) {
        const txt = fs.readFileSync(path.join(repoRoot, 'src/data/guides', file), 'utf8');
        expect(txt).not.toMatch(/address:\s*['"]\d{4,5}\s+[^,'"]+,/);
        expect(txt).not.toContain('Cool and sometimes rainy, layer up');
        expect(txt).not.toMatch(/year:\s*20(2[7-9]|3\d)/);
        expect(txt).not.toMatch(/"[^"\n]*\\\\'[^"\n]*"/);
        expect(txt).not.toContain('Dutchess Stadium');
      }

      const finalMlb = fs.readFileSync(path.join(repoRoot, 'src/data/guides/mlbStadiumGuidesFinal.ts'), 'utf8');
      expect(finalMlb).not.toContain("name: 'Oakland Coliseum'");
      expect(finalMlb).toContain("name: 'Sutter Health Park'");

      const nfl = fs.readFileSync(path.join(repoRoot, 'src/data/guides/nflStadiumGuides.ts'), 'utf8');
      expect(nfl).not.toContain('SunTrust Club');
    });

    it('legacy tracked root static folders are removed', () => {
      for (const legacy of ['stadium', 'faq', 'guide', '.htaccess', 'index.txt', 'public/_headers', 'scripts/generateSitemap.js']) {
        expect(fs.existsSync(path.join(repoRoot, legacy))).toBe(false);
      }
    });
  });

  describe('Interactive directory search and NFL/MiLB game lookup', () => {
    it('StadiumsSearch has labeled search landmark, filters all 182 venues, and expands >36 matches', () => {
      const searchable = ALL_UNIFIED_VENUES.map((v) => ({
        id: v.id,
        name: v.name,
        team: v.team,
        league: v.league,
        city: v.city,
        state: v.state,
        roof: v.roof ?? 'open',
      }));
      const { container } = render(<StadiumsSearch venues={searchable} />);
      const searchLandmark = container.querySelector('form[role="search"]');
      expect(searchLandmark?.getAttribute('aria-label')).toBeTruthy();

      fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Yankee' } });
      expect(screen.getByText('Yankee Stadium')).toBeTruthy();

      fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
      fireEvent.click(screen.getByRole('button', { name: 'MiLB' }));
      const showAllBtn = screen.getByRole('button', { name: /Show all \d+ matching venues/i });
      fireEvent.click(showAllBtn);
      expect(container.querySelectorAll('a[href^="/stadium/"]').length).toBeGreaterThan(36);
    });

    it('VenueGameLookup computes live shade call on date/time selection and links to full finder', () => {
      const metlife = ALL_UNIFIED_VENUES.find((v) => v.id === 'metlife-stadium-giants')!;
      const { container } = render(<VenueGameLookup venue={metlife} fieldAxisMeasured={true} />);
      const finderLink = container.querySelector('a[href^="/seats-shade-finder?venue=metlife-stadium-giants"]');
      expect(finderLink).not.toBeNull();

      fireEvent.click(screen.getByRole('button', { name: '4:25 PM' }));
      const liveRegion = container.querySelector('[role="status"]');
      expect(liveRegion?.textContent).toContain('MetLife Stadium');
      expect(liveRegion?.textContent).toMatch(/sideline|end zone|sun is down/i);
    });
  });
});
