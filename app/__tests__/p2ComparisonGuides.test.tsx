/**
 * P2 Track 2 regression tests:
 * - /guide/best-shaded-seats-nfl (30 stadiums / 32 NFL teams comparison hub)
 * - /guide/mlb-retractable-roof-twilight-glare (7 retractable + fixed dome + 30-park 7 PM twilight matrix)
 * - Hub & sibling cross-links (/guide, /guide/*, /league/nfl, /league/mlb)
 *
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { SHADE_DATA_VERIFIED_ISO } from '@/src/data/shadeDataVerified';
import { SunCalculator } from '@/src/utils/sunCalculator';
import { stadiumLocalToUTC } from '@/src/utils/stadiumTime';
import BestShadedSeatsNFLPage, { metadata as nflGuideMetadata } from '../guide/best-shaded-seats-nfl/page';
import MlbRetractableRoofTwilightGlarePage, {
  metadata as mlbTwilightMetadata,
} from '../guide/mlb-retractable-roof-twilight-glare/page';
import GuidesPage from '../guide/page';
import BestShadedSeatsMLBPage from '../guide/best-shaded-seats-mlb/page';
import HowToFindShadedSeatsPage from '../guide/how-to-find-shaded-seats/page';
import AvoidSunBaseballGamesPage from '../guide/avoid-sun-baseball-games/page';
import LeaguePage from '../league/[leagueId]/page';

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

function parseJsonLd(container: HTMLElement): any[] {
  return Array.from(container.querySelectorAll('script[type="application/ld+json"]')).map((s) =>
    JSON.parse(s.textContent || '{}'),
  );
}

describe('P2 Track 2: NFL 30-Stadium (32-Team) Comparison Hub', () => {
  it('renders all 32 NFL team links across 30 physical stadium rows with accurate local slots, ETFE caveats, Lucas Oil survey caveat, and dataset downloads', () => {
    expect(String(nflGuideMetadata.description ?? '').length).toBeLessThanOrEqual(160);
    expect(nflGuideMetadata.alternates?.canonical).toBe('https://theshadium.com/guide/best-shaded-seats-nfl');

    const { container } = render(<BestShadedSeatsNFLPage />);
    const nflVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL');
    expect(nflVenues).toHaveLength(32);

    // 30 physical stadium rows in the primary comparison table
    const table = container.querySelector('table')!;
    expect(table).not.toBeNull();
    const rows = table.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(30);

    // Every one of the 32 NFL team /stadium/<id> links appears in the table
    for (const venue of nflVenues) {
      expect(table.querySelector(`a[href="/stadium/${venue.id}"]`)).not.toBeNull();
    }

    // Shared venue annotations for MetLife (Giants/Jets) & SoFi (Chargers/Rams)
    const metlifeRow = table.querySelector('a[href="/stadium/metlife-stadium-giants"]')!.closest('tr')!;
    expect(metlifeRow.querySelector('a[href="/stadium/metlife-stadium-jets"]')).not.toBeNull();
    expect(metlifeRow.textContent).toContain('Shared venue');

    const sofiRow = table.querySelector('a[href="/stadium/sofi-stadium-chargers"]')!.closest('tr')!;
    expect(sofiRow.querySelector('a[href="/stadium/sofi-stadium-rams"]')).not.toBeNull();
    expect(sofiRow.textContent).toContain('Shared venue');
    expect(sofiRow.textContent).toContain('1:25 PM PDT');
    expect(sofiRow.textContent).toContain('Late-only');

    // True local kickoff labels for Mountain/Pacific vs Eastern/Central venues
    const empowerRow = table.querySelector('a[href="/stadium/empower-field"]')!.closest('tr')!;
    expect(empowerRow.textContent).toContain('2:25 PM MDT');
    expect(empowerRow.textContent).toContain('Late-only');
    expect(empowerRow.textContent).not.toContain('1:00 PM EDT');

    const levisRow = table.querySelector('a[href="/stadium/levis-stadium"]')!.closest('tr')!;
    expect(levisRow.textContent).toContain('1:25 PM PDT');
    expect(levisRow.textContent).toContain('Late-only');

    const hardRockRow = table.querySelector('a[href="/stadium/hard-rock-stadium"]')!.closest('tr')!;
    expect(hardRockRow.textContent).toContain('92% Canopy');
    expect(hardRockRow.textContent).toContain('1:00 PM EDT');
    expect(hardRockRow.textContent).toContain('4:25 PM EDT');

    const lumenRow = table.querySelector('a[href="/stadium/lumen-field"]')!.closest('tr')!;
    expect(lumenRow.textContent).toContain('70% Canopy');

    const highmarkRow = table.querySelector('a[href="/stadium/highmark-stadium"]')!.closest('tr')!;
    expect(highmarkRow.textContent).toContain('65% Canopy');

    // Honest Pending survey caveat for Lucas Oil Stadium
    const lucasOilRow = table.querySelector('a[href="/stadium/lucas-oil-stadium"]')!.closest('tr')!;
    expect(lucasOilRow.textContent).toMatch(/Pending survey/i);

    // Translucent ETFE & glass-wall glare caveats grounded verbatim in unifiedVenues.ts
    const visibleText = container.textContent?.replace(/\s+/g, ' ') ?? '';
    for (const id of ['sofi-stadium-chargers', 'allegiant-stadium', 'us-bank-stadium', 'at-t-stadium']) {
      const venue = nflVenues.find((v) => v.id === id)!;
      expect(venue.sunGlareNote).toBeTruthy();
      expect(visibleText).toContain(venue.sunGlareNote!);
    }

    // Download Dataset links matching Track 4's exact static paths
    expect(screen.getByRole('link', { name: /Download JSON/i })).toHaveAttribute(
      'href',
      '/data/nfl-shade-summary.json',
    );
    expect(screen.getByRole('link', { name: /Download CSV/i })).toHaveAttribute(
      'href',
      '/data/nfl-shade-summary.csv',
    );
    expect(screen.getByRole('link', { name: /Download Markdown/i })).toHaveAttribute(
      'href',
      '/data/nfl-shade-summary.md',
    );

    // Verified <time> date, methodology link, and speakable executive summary
    const timeEl = container.querySelector(`time[datetime="${SHADE_DATA_VERIFIED_ISO}"]`);
    expect(timeEl).not.toBeNull();
    expect(container.querySelector('a[href="/how-it-works"]')).not.toBeNull();
    expect(container.querySelector('.shade-answer-speakable')).not.toBeNull();

    // Shared SVG sprite rendered once
    expect(container.querySelectorAll('svg[data-venue-icon-sprite]')).toHaveLength(1);
  });

  it('emits valid @graph JSON-LD (Article+speakable, Dataset+DataDownload, 5-Q FAQPage matching DOM verbatim, BreadcrumbList) with 0 validator issues', () => {
    const { container } = render(<BestShadedSeatsNFLPage />);
    const schemas = parseJsonLd(container);
    expect(schemas).toHaveLength(1);
    expect(Array.isArray(schemas[0]['@graph'])).toBe(true);
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);

    const graph: any[] = schemas[0]['@graph'];
    const types = graph.map((n) => n['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'Dataset', 'FAQPage', 'BreadcrumbList']));

    const article = graph.find((n) => n['@type'] === 'Article');
    expect(article.speakable['@type']).toBe('SpeakableSpecification');
    for (const sel of article.speakable.cssSelector) {
      expect(container.querySelector(sel)).not.toBeNull();
    }

    const dataset = graph.find((n) => n['@type'] === 'Dataset');
    expect(dataset.distribution).toEqual([
      {
        '@type': 'DataDownload',
        encodingFormat: 'application/json',
        contentUrl: 'https://theshadium.com/data/nfl-shade-summary.json',
      },
      {
        '@type': 'DataDownload',
        encodingFormat: 'text/csv',
        contentUrl: 'https://theshadium.com/data/nfl-shade-summary.csv',
      },
    ]);

    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(5);
    const visibleText = container.textContent?.replace(/\s+/g, ' ') ?? '';
    for (const q of faq.mainEntity) {
      expect(visibleText).toContain(q.name);
      expect(visibleText).toContain(q.acceptedAnswer.text);
    }
  });
});

describe('P2 Track 2: MLB Retractable-Roof & 7 PM Twilight Glare Guide', () => {
  it('renders all 7 retractable-roof parks + Tropicana Field and all 30 MLB parks with real NREL 7:05 PM solar angles', async () => {
    expect(String(mlbTwilightMetadata.description ?? '').length).toBeLessThanOrEqual(160);
    expect(mlbTwilightMetadata.alternates?.canonical).toBe(
      'https://theshadium.com/guide/mlb-retractable-roof-twilight-glare',
    );

    const el = await MlbRetractableRoofTwilightGlarePage();
    const { container } = render(el);

    const tables = Array.from(container.querySelectorAll('table'));
    expect(tables).toHaveLength(3);

    // Table 1: 7 retractable-roof parks + fixed-dome Tropicana Field = 8 rows
    const roofedTable = tables[0];
    expect(roofedTable.querySelectorAll('tbody tr')).toHaveLength(8);
    for (const id of ['diamondbacks', 'astros', 'rangers', 'marlins', 'brewers', 'bluejays', 'mariners', 'rays']) {
      expect(roofedTable.querySelector(`a[href="/stadium/${id}"]`)).not.toBeNull();
    }
    expect(roofedTable.textContent).toContain('1:05 PM:');
    expect(roofedTable.textContent).toContain('4:05 PM:');
    expect(roofedTable.textContent).toContain('7:05 PM:');

    // Tables 2 + 3: All 30 MLB parks across Direct Setting-Sun Glare + Back-Lit Infield / Fixed Dome
    const directTable = tables[1];
    const backlitTable = tables[2];
    const totalTwilightRows =
      directTable.querySelectorAll('tbody tr').length + backlitTable.querySelectorAll('tbody tr').length;
    expect(totalTwilightRows).toBe(30);

    for (const stadium of MLB_STADIUMS) {
      const inDirect = directTable.querySelector(`a[href="/stadium/${stadium.id}"]`);
      const inBacklit = backlitTable.querySelector(`a[href="/stadium/${stadium.id}"]`);
      expect(Boolean(inDirect) || Boolean(inBacklit)).toBe(true);
    }

    // Verify real computed NREL solar altitude matches SunCalculator for sample parks
    const coors = MLB_STADIUMS.find((s) => s.id === 'rockies')!;
    const coorsJun = new SunCalculator(coors).calculateSunPosition(
      stadiumLocalToUTC('2026-06-21', '19:05', coors.timezone),
    );
    const coorsRow = directTable.querySelector('a[href="/stadium/rockies"]')!.closest('tr')!;
    expect(coorsRow.textContent).toContain(`${(Math.round(coorsJun.altitude * 10) / 10).toFixed(1)}° alt`);
    expect(coorsRow.textContent).toContain('First-base line & right-field');

    // SSE-facing Truist Park has 3B & LF glare
    const truistRow = directTable.querySelector('a[href="/stadium/braves"]')!.closest('tr')!;
    expect(truistRow.textContent).toContain('Third-base line & left-field');

    // Fenway Park is below horizon at 7:05 PM on September 15
    const fenwayRow = directTable.querySelector('a[href="/stadium/redsox"]')!.closest('tr')!;
    expect(fenwayRow.textContent).toContain('Below horizon');

    // Back-lit infield park (Target Field) & Fixed dome (Tropicana Field) sit in Table 3
    expect(backlitTable.querySelector('a[href="/stadium/twins"]')).not.toBeNull();
    expect(backlitTable.querySelector('a[href="/stadium/rays"]')).not.toBeNull();

    // Verified <time>, /how-it-works, .shade-answer-speakable, and shared sprite
    expect(container.querySelector(`time[datetime="${SHADE_DATA_VERIFIED_ISO}"]`)).not.toBeNull();
    expect(container.querySelector('a[href="/how-it-works"]')).not.toBeNull();
    expect(container.querySelector('.shade-answer-speakable')).not.toBeNull();
    expect(container.querySelectorAll('svg[data-venue-icon-sprite]')).toHaveLength(1);
  });

  it('emits valid @graph JSON-LD (Article+speakable, 5-Q FAQPage matching DOM verbatim, BreadcrumbList) with 0 validator issues', async () => {
    const el = await MlbRetractableRoofTwilightGlarePage();
    const { container } = render(el);
    const schemas = parseJsonLd(container);
    expect(schemas).toHaveLength(1);
    expect(Array.isArray(schemas[0]['@graph'])).toBe(true);
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);

    const graph: any[] = schemas[0]['@graph'];
    const types = graph.map((n) => n['@type']);
    expect(types).toEqual(expect.arrayContaining(['Article', 'FAQPage', 'BreadcrumbList']));

    const article = graph.find((n) => n['@type'] === 'Article');
    expect(article.speakable['@type']).toBe('SpeakableSpecification');
    for (const sel of article.speakable.cssSelector) {
      expect(container.querySelector(sel)).not.toBeNull();
    }

    const faq = graph.find((n) => n['@type'] === 'FAQPage');
    expect(faq.mainEntity).toHaveLength(5);
    const visibleText = container.textContent?.replace(/\s+/g, ' ') ?? '';
    for (const q of faq.mainEntity) {
      expect(visibleText).toContain(q.name);
      expect(visibleText).toContain(q.acceptedAnswer.text);
    }
  });
});

describe('P2 Track 2: Guide hub, sibling guide & league hub cross-links', () => {
  it('/guide lists all 5 guides in DOM cards and CollectionPage ItemList JSON-LD', () => {
    const { container } = render(<GuidesPage />);
    const cards = container.querySelectorAll('section[aria-label="Featured guides"] article');
    expect(cards).toHaveLength(5);

    const expectedPaths = [
      '/guide/how-to-find-shaded-seats',
      '/guide/best-shaded-seats-mlb',
      '/guide/best-shaded-seats-nfl',
      '/guide/mlb-retractable-roof-twilight-glare',
      '/guide/avoid-sun-baseball-games',
    ];
    for (const p of expectedPaths) {
      expect(container.querySelector(`a[href="${p}"]`)).not.toBeNull();
    }

    const schemas = parseJsonLd(container);
    const collection = schemas.find((s) => s['@type'] === 'CollectionPage');
    expect(collection.mainEntity.numberOfItems).toBe(5);
    expect(collection.mainEntity.itemListElement.map((i: any) => i.url)).toEqual(
      expectedPaths.map((p) => `https://theshadium.com${p}`),
    );
    expect(schemaValidator.validatePageSchemas(schemas).issueCount).toBe(0);
  });

  it('best-shaded-seats-mlb links /data/mlb-shade-summary.md and both new guides', () => {
    const { container } = render(<BestShadedSeatsMLBPage />);
    expect(screen.getByRole('link', { name: /Download Markdown/i })).toHaveAttribute(
      'href',
      '/data/mlb-shade-summary.md',
    );
    expect(container.querySelector('a[href="/guide/best-shaded-seats-nfl"]')).not.toBeNull();
    expect(container.querySelector('a[href="/guide/mlb-retractable-roof-twilight-glare"]')).not.toBeNull();
  });

  it('how-to-find-shaded-seats and avoid-sun-baseball-games both link to both new guides in Related Guides', () => {
    for (const PageComponent of [HowToFindShadedSeatsPage, AvoidSunBaseballGamesPage]) {
      const { container, unmount } = render(<PageComponent />);
      const heading = Array.from(container.querySelectorAll('h2')).find((h) => h.textContent === 'Related Guides');
      expect(heading).toBeDefined();
      const section = heading!.closest('section')!;
      expect(within(section).getByRole('link', { name: /NFL/i })).toHaveAttribute(
        'href',
        '/guide/best-shaded-seats-nfl',
      );
      expect(within(section).getByRole('link', { name: /Retractable-Roof/i })).toHaveAttribute(
        'href',
        '/guide/mlb-retractable-roof-twilight-glare',
      );
      unmount();
    }
  });

  it('/league/nfl links to /guide/best-shaded-seats-nfl and /league/mlb links to both MLB comparison guides', async () => {
    const nflEl = await LeaguePage({ params: Promise.resolve({ leagueId: 'nfl' }) });
    const { container: nflContainer, unmount: unmountNfl } = render(nflEl);
    expect(nflContainer.querySelector('a[href="/guide/best-shaded-seats-nfl"]')).not.toBeNull();
    unmountNfl();

    const mlbEl = await LeaguePage({ params: Promise.resolve({ leagueId: 'mlb' }) });
    const { container: mlbContainer, unmount: unmountMlb } = render(mlbEl);
    expect(mlbContainer.querySelector('a[href="/guide/best-shaded-seats-mlb"]')).not.toBeNull();
    expect(mlbContainer.querySelector('a[href="/guide/mlb-retractable-roof-twilight-glare"]')).not.toBeNull();
    unmountMlb();
  });
});
