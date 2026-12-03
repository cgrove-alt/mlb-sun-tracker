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
import {
  addressCountryForState,
  formatStadiumHeading,
  formatStadiumOgTitle,
  formatStadiumTitle,
  SHARED_VENUE_NAMES,
} from '@/src/utils/pageMetadata';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '@/src/data/shadeDataVerified';
import { computeMlbSsrShadeSummary, buildMlbStadiumFaqs, buildNonMlbStadiumFaqs } from '../stadium/[stadiumId]/mlbShadeSummary';
import { kickoffSunSides } from '@/src/utils/nflSunSide';
import { HOMEPAGE_FAQS } from '../HomepageSchema';
import HomePage from '../HomePage';
import { finderParks } from '@/src/components/ShadeFinder/finderParks';
import StadiumPage, { generateMetadata as generateStadiumMetadata } from '../stadium/[stadiumId]/page';
import { generateMetadata as generateLeagueMetadata } from '../league/[leagueId]/page';
import StadiumsSearch from '../stadiums/StadiumsSearch';
import StadiumsPageSSR from '../stadiums/StadiumsPageSSR';
import VenueGameLookup from '@/src/components/VenueGameLookup';
import StadiumTitleBlock from '@/src/components/StadiumTitleBlock';
import BestShadedSeatsMLBPage from '../guide/best-shaded-seats-mlb/page';
import HowToFindShadedSeatsPage from '../guide/how-to-find-shaded-seats/page';
import AvoidSunBaseballGamesPage from '../guide/avoid-sun-baseball-games/page';
import FAQPage from '../faq/page';
import BlogPostPage from '../blog/[slug]/page';

const schemaValidator = require('../../scripts/validateSchema.js');

jest.mock('../blog/[slug]/renderMarkdown', () => ({
  renderMarkdownWithToc: jest.fn(async () => ({ html: '<p>Rendered blog content</p>', toc: [] })),
}));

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

  describe('P0.4 / P0.5 / P0.6: Schema correctness, metadata hygiene, shared venues, and freshness', () => {
    function parseJsonLdBlocks(container: HTMLElement): any[] {
      return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
        JSON.parse(s.textContent || '{}'),
      );
    }

    it('keeps all 30 MLB metaDescriptions <=155 chars without ellipses, fixes grammar & athletics casing', async () => {
      for (const stadium of MLB_STADIUMS) {
        const sections = await getStadiumSections(stadium.id, 'MLB');
        const summary = computeMlbSsrShadeSummary(stadium, sections);
        const faqs = buildMlbStadiumFaqs(stadium, summary);

        expect(summary.metaDescription.length).toBeLessThanOrEqual(155);
        expect(summary.metaDescription).not.toContain('...');
        expect(summary.metaDescription.endsWith('.')).toBe(true);
        expect(summary.articleDescription).not.toContain('...');

        expect(summary.summaryParagraph).not.toMatch(
          /\bthe (first base side|third base side|seating behind home plate) (generally )?shade\b/i,
        );
        expect(summary.summaryParagraph).not.toMatch(/include (Partial|Minimal)\b/);
        for (const faq of faqs) {
          expect(faq.answer).not.toMatch(
            /\bthe (first base side|third base side|seating behind home plate) (generally )?shade\b/i,
          );
          expect(faq.answer).not.toMatch(/include (Partial|Minimal)\b/);
        }
      }

      const athletics = MLB_STADIUMS.find((s) => s.id === 'athletics')!;
      const athleticsSummary = computeMlbSsrShadeSummary(
        athletics,
        await getStadiumSections('athletics', 'MLB'),
      );
      expect(athleticsSummary.summaryParagraph).toContain(
        'the seating behind home plate generally shades earliest',
      );
      expect(athleticsSummary.summaryParagraph).toContain('include partial shade in back/covered rows:');
      expect(athleticsSummary.summaryParagraph).not.toContain('include Partial shade');
    });

    it('keeps all 152 non-MLB meta descriptions <=155 chars without ellipses across NFL & MiLB', async () => {
      const nonMlb = ALL_UNIFIED_VENUES.filter((v) => v.league !== 'MLB');
      expect(nonMlb).toHaveLength(152);

      for (const venue of nonMlb) {
        const meta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: venue.id }) });
        const desc = String(meta.description ?? '');
        expect(desc.length).toBeGreaterThanOrEqual(50);
        expect(desc.length).toBeLessThanOrEqual(155);
        expect(desc).not.toContain('...');
        expect(desc.endsWith('.')).toBe(true);
      }
    });

    it('emits unique <title>, og:title, and <h1> across all 182 venues including shared venues', async () => {
      // Guard that SHARED_VENUE_NAMES covers every duplicated stadium name in ALL_UNIFIED_VENUES
      const nameCounts = new Map<string, number>();
      for (const v of ALL_UNIFIED_VENUES) {
        const key = v.name.trim().toLowerCase();
        nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
      }
      for (const [nameKey, count] of nameCounts.entries()) {
        if (count > 1) {
          expect(SHARED_VENUE_NAMES.has(nameKey)).toBe(true);
        }
      }

      const seenTitles = new Set<string>();
      const seenOgTitles = new Set<string>();
      const seenHeadings = new Set<string>();

      for (const venue of ALL_UNIFIED_VENUES) {
        const title = formatStadiumTitle(venue.name, venue.team);
        const ogTitle = formatStadiumOgTitle(venue.name, venue.team);
        const heading = formatStadiumHeading(venue.name, venue.team);

        expect(seenTitles.has(title)).toBe(false);
        expect(seenOgTitles.has(ogTitle)).toBe(false);
        expect(seenHeadings.has(heading)).toBe(false);
        seenTitles.add(title);
        seenOgTitles.add(ogTitle);
        seenHeadings.add(heading);
      }

      // Verify shared-venue pairs explicitly in metadata and StadiumTitleBlock H1
      const sharedPairs: Array<[string, string]> = [
        ['metlife-stadium-jets', 'metlife-stadium-giants'],
        ['sofi-stadium-chargers', 'sofi-stadium-rams'],
        ['jupiter-hammerheads', 'palm-beach-cardinals'],
        ['athletics', 'sacramento-river-cats'],
      ];

      for (const [aId, bId] of sharedPairs) {
        const aMeta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: aId }) });
        const bMeta = await generateStadiumMetadata({ params: Promise.resolve({ stadiumId: bId }) });
        expect(aMeta.title).not.toBe(bMeta.title);
        expect(String(aMeta.title).length).toBeLessThanOrEqual(65);
        expect(String(bMeta.title).length).toBeLessThanOrEqual(65);
        expect(aMeta.openGraph?.title).not.toBe(bMeta.openGraph?.title);

        const aVenue = ALL_UNIFIED_VENUES.find((v) => v.id === aId)!;
        const bVenue = ALL_UNIFIED_VENUES.find((v) => v.id === bId)!;
        const { container: cA } = render(
          <StadiumTitleBlock
            data={{
              purpose: 'shade-guide',
              stadium: { id: aVenue.id, name: aVenue.name },
              team: { name: aVenue.team, league: aVenue.league },
              quickFacts: {
                location: { city: aVenue.city, state: aVenue.state },
                capacity: aVenue.capacity,
                roofType: aVenue.roof ?? 'open',
              },
            }}
          />,
        );
        const { container: cB } = render(
          <StadiumTitleBlock
            data={{
              purpose: 'shade-guide',
              stadium: { id: bVenue.id, name: bVenue.name },
              team: { name: bVenue.team, league: bVenue.league },
              quickFacts: {
                location: { city: bVenue.city, state: bVenue.state },
                capacity: bVenue.capacity,
                roofType: bVenue.roof ?? 'open',
              },
            }}
          />,
        );
        const h1A = cA.querySelector('h1')?.textContent;
        const h1B = cB.querySelector('h1')?.textContent;
        expect(h1A).toBeTruthy();
        expect(h1B).toBeTruthy();
        expect(h1A).not.toBe(h1B);
      }
    });

    it('emits valid SportsTeam (with sport + homeLocation) and StadiumOrArena (without sport) + max dateModified on venue pages', async () => {
      const bluejaysEl = await StadiumPage({ params: Promise.resolve({ stadiumId: 'bluejays' }) });
      const { container: mlbContainer } = render(bluejaysEl);
      const mlbSchemas = parseJsonLdBlocks(mlbContainer);
      expect(schemaValidator.validatePageSchemas(mlbSchemas).issueCount).toBe(0);

      const mlbStadium = mlbSchemas.find((s) => s['@type'] === 'StadiumOrArena');
      const mlbTeam = mlbSchemas.find((s) => s['@type'] === 'SportsTeam');
      const mlbArticle = mlbSchemas.find((s) => s['@type'] === 'Article');
      expect(mlbStadium).toBeDefined();
      expect(mlbStadium).not.toHaveProperty('sport');
      expect(mlbTeam).toBeDefined();
      expect(mlbTeam.sport).toBe('Baseball');
      expect(mlbTeam.homeLocation['@id']).toBe(mlbStadium['@id']);
      expect(mlbArticle.dateModified).toBe('2026-12-01');
      expect(mlbArticle.description).not.toContain('...');

      const yankeesEl = await StadiumPage({ params: Promise.resolve({ stadiumId: 'yankees' }) });
      const { container: yankeesContainer } = render(yankeesEl);
      const yankeesArticle = parseJsonLdBlocks(yankeesContainer).find((s) => s['@type'] === 'Article');
      expect(yankeesArticle.dateModified).toBe('2026-11-12');

      const nflEl = await StadiumPage({ params: Promise.resolve({ stadiumId: 'sofi-stadium-rams' }) });
      const { container: nflContainer } = render(nflEl);
      const nflSchemas = parseJsonLdBlocks(nflContainer);
      expect(schemaValidator.validatePageSchemas(nflSchemas).issueCount).toBe(0);

      const nflStadium = nflSchemas.find((s) => s['@type'] === 'StadiumOrArena');
      const nflTeam = nflSchemas.find((s) => s['@type'] === 'SportsTeam');
      const nflArticle = nflSchemas.find((s) => s['@type'] === 'Article');
      expect(nflStadium).not.toHaveProperty('sport');
      expect(nflTeam.sport).toBe('American Football');
      expect(nflTeam.homeLocation['@id']).toBe(nflStadium['@id']);
      expect(nflArticle.dateModified).toBe(SHADE_DATA_VERIFIED_ISO);
      expect(nflArticle.description).not.toContain('...');
    });

    it('replaces deprecated HowTo on all 3 /guide/* pages with Article (+ Dataset / FAQPage) and shows verified dates', () => {
      expect(SHADE_DATA_VERIFIED_ISO).toBe('2026-12-01');

      const { container: bestContainer } = render(<BestShadedSeatsMLBPage />);
      const bestSchemas = parseJsonLdBlocks(bestContainer);
      expect(bestSchemas.some((s) => s['@type'] === 'HowTo')).toBe(false);
      expect(bestSchemas.some((s) => s['@type'] === 'Article')).toBe(true);
      expect(bestSchemas.some((s) => s['@type'] === 'Dataset')).toBe(true);
      expect(schemaValidator.validatePageSchemas(bestSchemas).issueCount).toBe(0);
      expect(bestContainer.querySelector(`time[dateTime="${SHADE_DATA_VERIFIED_ISO}"]`)?.textContent).toBe(
        SHADE_DATA_VERIFIED_LABEL,
      );

      const { container: howToContainer } = render(<HowToFindShadedSeatsPage />);
      const howToSchemas = parseJsonLdBlocks(howToContainer);
      expect(howToSchemas.some((s) => s['@type'] === 'HowTo')).toBe(false);
      expect(howToSchemas.some((s) => s['@type'] === 'Article')).toBe(true);
      const guideFaq = howToSchemas.find((s) => s['@type'] === 'FAQPage');
      expect(guideFaq).toBeDefined();
      expect(guideFaq.mainEntity).toHaveLength(3);
      const howToVisibleText = howToContainer.textContent?.replace(/\s+/g, ' ') ?? '';
      for (const q of guideFaq.mainEntity) {
        expect(howToVisibleText).toContain(q.name);
        expect(howToVisibleText).toContain(q.acceptedAnswer.text);
      }
      expect(schemaValidator.validatePageSchemas(howToSchemas).issueCount).toBe(0);

      const { container: avoidContainer } = render(<AvoidSunBaseballGamesPage />);
      const avoidSchemas = parseJsonLdBlocks(avoidContainer);
      expect(avoidSchemas.some((s) => s['@type'] === 'HowTo')).toBe(false);
      expect(avoidSchemas.some((s) => s['@type'] === 'Article')).toBe(true);
      expect(schemaValidator.validatePageSchemas(avoidSchemas).issueCount).toBe(0);

      const { container: faqContainer } = render(<FAQPage />);
      const faqSchemas = parseJsonLdBlocks(faqContainer);
      expect(schemaValidator.validatePageSchemas(faqSchemas).issueCount).toBe(0);
      expect(faqContainer.querySelector(`time[dateTime="${SHADE_DATA_VERIFIED_ISO}"]`)?.textContent).toBe(
        SHADE_DATA_VERIFIED_LABEL,
      );
    });

    it('aligns /stadiums CollectionPage ItemList with 30 MLB parks and fixes BlogPosting #organization @id collision', async () => {
      const { container: stadiumsContainer } = render(<StadiumsPageSSR />);
      const stadiumsSchemas = parseJsonLdBlocks(stadiumsContainer);
      expect(schemaValidator.validatePageSchemas(stadiumsSchemas).issueCount).toBe(0);
      const collection = stadiumsSchemas.find((s) => s['@type'] === 'CollectionPage');
      expect(collection).toBeDefined();
      expect(collection.mainEntity.numberOfItems).toBe(MLB_STADIUMS.length);
      expect(collection.mainEntity.itemListElement).toHaveLength(MLB_STADIUMS.length);
      expect(collection.mainEntity.name).toContain('MLB');
      expect(collection.mainEntity.name).not.toMatch(/NFL|MiLB/);
      expect(collection.hasPart).toHaveLength(3);

      const blogEl = await BlogPostPage({
        params: Promise.resolve({ slug: 'complete-guide-shaded-seats-yankee-stadium' }),
      });
      const { container: blogContainer } = render(blogEl);
      const blogSchemas = parseJsonLdBlocks(blogContainer);
      expect(schemaValidator.validatePageSchemas(blogSchemas).issueCount).toBe(0);
      const posting = blogSchemas.find((s) => s['@type'] === 'BlogPosting');
      expect(posting).toBeDefined();
      expect(posting.author['@id']).toBe(posting.publisher['@id']);
      expect(posting.author.name).toBe(posting.publisher.name);
      expect(posting.author.name).toBe('The Shadium');
    });

    it('validateSchema.js unwraps @graph and enforces StadiumOrArena, SportsTeam, ItemList, and @id collision rules', () => {
      // Unwraps @graph and flags missing required fields inside nested nodes
      const badGraph = [
        {
          '@context': 'https://schema.org',
          '@graph': [
            { '@type': 'Organization', name: 'The Shadium' }, // missing url
            { '@type': 'WebSite', url: 'https://theshadium.com', potentialAction: { '@type': 'SearchAction' } },
          ],
        },
      ];
      const graphRes = schemaValidator.validatePageSchemas(badGraph);
      expect(graphRes.issueCount).toBeGreaterThan(0);
      expect(graphRes.results.some((r: any) => r.type === 'Organization' && r.issues.includes('missing url'))).toBe(
        true,
      );

      // Rejects invalid sport on StadiumOrArena
      const badStadium = [
        {
          '@context': 'https://schema.org',
          '@type': 'StadiumOrArena',
          name: 'Test Park',
          sport: 'Baseball',
          address: { '@type': 'PostalAddress', addressLocality: 'NY' },
        },
      ];
      expect(schemaValidator.validatePageSchemas(badStadium).issueCount).toBeGreaterThan(0);

      // Rejects @id collision between author and publisher
      const badBlog = [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: 'Test',
          description: 'A valid non-truncated test description for validation.',
          image: ['https://theshadium.com/og.png'],
          datePublished: '2026-06-01',
          dateModified: '2026-06-02',
          author: { '@type': 'Organization', '@id': 'https://theshadium.com/#organization', name: 'The Shadium Team' },
          publisher: { '@type': 'Organization', '@id': 'https://theshadium.com/#organization', name: 'The Shadium' },
        },
      ];
      expect(schemaValidator.validatePageSchemas(badBlog).issueCount).toBeGreaterThan(0);

      // Rejects CollectionPage ItemList numberOfItems mismatch
      const badCollection = [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'All Stadiums',
          url: 'https://theshadium.com/stadiums',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: 182,
            itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Yankee Stadium' }],
          },
        },
      ];
      expect(schemaValidator.validatePageSchemas(badCollection).issueCount).toBeGreaterThan(0);
    });
  });
});
