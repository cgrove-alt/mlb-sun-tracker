/**
 * Track A (P1.2 & P1.5) SEO/AEO regression guards:
 * - Answer-bearing public/llms-full.txt for all 182 MLB/NFL/MiLB venues
 * - Crawlable public/data/mlb-shade-summary.{json,csv} datasets
 * - llmstxt.org-formatted public/llms.txt + <link rel="alternate"> in app/layout.tsx
 * - Single-hop 301 redirects in next.config.js (53 MLB aliases + relocated MiLB + parent routes)
 * - Per-venue <lastmod> in sitemap-stadiums.xml, full OG coverage in sitemap-images.xml,
 *   legal noindex consistency, robots.txt contact unification
 * - No client-side <html lang> mutation in i18nContext.tsx & dead legacy file cleanup
 *
 * @jest-environment jsdom
 */
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { fireEvent, render } from '@testing-library/react';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { stadiumSlugMap } from '@/src/utils/stadiumSlugMapping';
import { MILB_FIELD_DIRECTIONS } from '@/src/data/milbOrientationMeasurements';
import { NFL_FIELD_AXES } from '@/src/data/nflOrientationMeasurements';
import { getAllPosts } from '@/lib/blog';
import { I18nProvider, useI18n } from '@/src/i18n/i18nContext';

const repoRoot = path.join(__dirname, '..', '..');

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

function getVenueBlock(llmsFull: string, venueId: string): string {
  const lines = llmsFull.split('\n');
  const url = `https://theshadium.com/stadium/${venueId}`;
  const startIdx = lines.findIndex((l) => l.endsWith(`| ${url}`));
  expect(startIdx).toBeGreaterThanOrEqual(0);
  const block = [lines[startIdx]];
  for (let i = startIdx + 1; i < lines.length; i += 1) {
    if (lines[i].startsWith('  - ')) {
      block.push(lines[i]);
    } else {
      break;
    }
  }
  return block.join('\n');
}

describe('P1 Track A: Answer-bearing llms files, MLB datasets, redirects, sitemaps, and dead-file cleanup', () => {
  describe('P1.2: Answer-bearing public/llms-full.txt', () => {
    const llmsFull = fs.readFileSync(path.join(repoRoot, 'public/llms-full.txt'), 'utf8');

    it('provides 1:05/4:05/7:05 PM shade answers, covered tiers, confidence, and deep-dive links for all 30 MLB parks', () => {
      for (const stadium of MLB_STADIUMS) {
        const block = getVenueBlock(llmsFull, stadium.id);
        expect(block).toContain('Confidence:');
        if (stadium.roof === 'fixed') {
          expect(block).toContain('Opaque covered bowl (all seats shaded)');
          expect(block).toContain('100%, permanent fixed roof');
        } else {
          expect(block).toContain('1:05 PM shade:');
          expect(block).toContain('4:05 PM shade:');
          expect(block).toContain('7:05 PM shade:');
          expect(block).toContain('Covered tiers:');
        }
      }

      expect(getVenueBlock(llmsFull, 'yankees')).toContain(
        'Verified deep-dive: https://theshadium.com/blog/complete-guide-shaded-seats-yankee-stadium',
      );
      expect(getVenueBlock(llmsFull, 'redsox')).toContain(
        'Verified deep-dive: https://theshadium.com/blog/shaded-seats-fenway-park',
      );
      expect(getVenueBlock(llmsFull, 'athletics')).toContain('Orientation: NE (47°)');
    });

    it('provides kickoff sideline shade with true local kickoff labels, glare/canopy notes, and honest unmeasured Lucas Oil', () => {
      const nflVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL');
      expect(nflVenues).toHaveLength(32);

      for (const venue of nflVenues) {
        const block = getVenueBlock(llmsFull, venue.id);
        expect(block).toContain('Kickoff shade:');
      }

      // True local kickoff labels for Pacific/Mountain parks (never fake 1:00 PM)
      const levis = getVenueBlock(llmsFull, 'levis-stadium');
      expect(levis).toContain('1:25 PM PDT');
      expect(levis).not.toContain('1:00 PM');

      const mileHigh = getVenueBlock(llmsFull, 'empower-field');
      expect(mileHigh).toContain('2:25 PM MDT');
      expect(mileHigh).not.toContain('1:00 PM');

      const lambeau = getVenueBlock(llmsFull, 'lambeau-field');
      expect(lambeau).toContain('12:00 PM CDT');
      expect(lambeau).toContain('3:25 PM CDT');
      expect(lambeau).toMatch(/west sideline shaded first/i);

      // P0 invariants preserved: translucent ETFE, AT&T glare, canopy %, Lucas Oil unmeasured
      for (const id of ['sofi-stadium-chargers', 'sofi-stadium-rams', 'allegiant-stadium', 'us-bank-stadium']) {
        const block = getVenueBlock(llmsFull, id);
        expect(block).toMatch(/translucent ETFE/i);
        expect(block).not.toContain('Opaque covered bowl');
      }

      expect(getVenueBlock(llmsFull, 'at-t-stadium')).toMatch(/west-facing.*glass/i);
      expect(getVenueBlock(llmsFull, 'hard-rock-stadium')).toContain('~92% permanent canopy');
      expect(getVenueBlock(llmsFull, 'lumen-field')).toContain('~70% permanent canopy');
      expect(getVenueBlock(llmsFull, 'highmark-stadium')).toContain('~65% permanent canopy');

      expect(NFL_FIELD_AXES['lucas-oil-stadium'].method).toBe('not-measured');
      const lucasOil = getVenueBlock(llmsFull, 'lucas-oil-stadium');
      expect(lucasOil).toContain('Orientation: Unmeasured');
      expect(lucasOil).toContain('withheld pending aerial field-axis verification');
      expect(lucasOil).not.toContain('N (0°)');
    });

    it('provides day-game shade answers for all 120 MiLB parks and honest unmeasured caveats for the 6 unverified parks', () => {
      const milbVenues = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MiLB');
      expect(milbVenues).toHaveLength(120);

      const unverifiedIds = new Set(
        Object.entries(MILB_FIELD_DIRECTIONS)
          .filter(([, dir]) => dir.method === 'unverified')
          .map(([id]) => id),
      );
      expect(unverifiedIds.size).toBe(6);

      for (const venue of milbVenues) {
        const block = getVenueBlock(llmsFull, venue.id);
        expect(block).toContain('Day-game shade:');
        if (unverifiedIds.has(venue.id)) {
          expect(block).toContain('Orientation: Unmeasured (pending aerial verification)');
          expect(block).not.toContain('ENE (65°)');
        } else {
          expect(block).toContain('1:05 PM day games');
        }
      }

      expect(getVenueBlock(llmsFull, 'sacramento-river-cats')).toContain('Orientation: NE (47°)');
    });
  });

  describe('P1.2: Static JSON and CSV MLB shade datasets', () => {
    const jsonPath = path.join(repoRoot, 'public/data/mlb-shade-summary.json');
    const csvPath = path.join(repoRoot, 'public/data/mlb-shade-summary.csv');

    it('publishes valid structured JSON matching all 30 MLB parks and Track C dataset contract', () => {
      expect(fs.existsSync(jsonPath)).toBe(true);
      const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

      expect(data.schemaVersion).toBe('1.0');
      expect(data.verifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(data.methodologyUrl).toBe('https://theshadium.com/how-it-works');
      expect(data.comparisonGuideUrl).toBe('https://theshadium.com/guide/best-shaded-seats-mlb');
      expect(data.totalParks).toBe(30);
      expect(data.parks).toHaveLength(30);

      const ids = new Set(data.parks.map((p: { id: string }) => p.id));
      for (const stadium of MLB_STADIUMS) {
        expect(ids.has(stadium.id)).toBe(true);
      }

      for (const park of data.parks) {
        expect(park.canonicalUrl).toBe(`https://theshadium.com/stadium/${park.id}`);
        expect(['open', 'retractable', 'fixed']).toContain(park.roof);
        expect(typeof park.orientationDeg).toBe('number');
        expect(park.confidence).toBeTruthy();
        expect(park.coveredTiers).toBeTruthy();
        expect(park.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);

        for (const winKey of ['day_1305', 'afternoon_1605', 'night_1905'] as const) {
          const w = park.windows[winKey];
          expect(w).toBeDefined();
          expect(w.shadedPct).toBeGreaterThanOrEqual(0);
          expect(w.shadedPct).toBeLessThanOrEqual(100);
          expect(w.shadedSummary.length).toBeGreaterThan(5);
        }
      }

      const yankees = data.parks.find((p: { id: string }) => p.id === 'yankees');
      const redsox = data.parks.find((p: { id: string }) => p.id === 'redsox');
      expect(yankees.deepDiveUrl).toBe('https://theshadium.com/blog/complete-guide-shaded-seats-yankee-stadium');
      expect(redsox.deepDiveUrl).toBe('https://theshadium.com/blog/shaded-seats-fenway-park');
    });

    it('publishes valid RFC-4180 CSV matching the JSON dataset 1:1', () => {
      expect(fs.existsSync(csvPath)).toBe(true);
      const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      const csvText = fs.readFileSync(csvPath, 'utf8');
      const rows = parseCsv(csvText);

      expect(rows).toHaveLength(31);
      const [headers, ...records] = rows;
      expect(headers).toEqual(
        expect.arrayContaining([
          'id',
          'name',
          'team',
          'roof',
          'orientation_deg',
          'confidence',
          'covered_tiers',
          'day_1305_shaded_pct',
          'afternoon_1605_shaded_pct',
          'night_1905_shaded_pct',
          'canonical_url',
          'deep_dive_url',
        ]),
      );

      const col = (name: string) => headers.indexOf(name);
      records.forEach((record, idx) => {
        expect(record).toHaveLength(headers.length);
        const park = data.parks[idx];
        expect(record[col('id')]).toBe(park.id);
        expect(record[col('name')]).toBe(park.name);
        expect(record[col('roof')]).toBe(park.roof);
        expect(Number(record[col('orientation_deg')])).toBe(park.orientationDeg);
        expect(Number(record[col('day_1305_shaded_pct')])).toBe(park.windows.day_1305.shadedPct);
        expect(Number(record[col('afternoon_1605_shaded_pct')])).toBe(park.windows.afternoon_1605.shadedPct);
        expect(Number(record[col('night_1905_shaded_pct')])).toBe(park.windows.night_1905.shadedPct);
        expect(record[col('canonical_url')]).toBe(park.canonicalUrl);
        expect(record[col('deep_dive_url')]).toBe(park.deepDiveUrl ?? '');
      });
    });
  });

  describe('P1.2: llmstxt.org-formatted public/llms.txt & app/layout.tsx alternate discovery link', () => {
    it('formats public/llms.txt per llmstxt.org with required Markdown links', () => {
      const llms = fs.readFileSync(path.join(repoRoot, 'public/llms.txt'), 'utf8');
      const lines = llms.split('\n');

      expect(lines[0]).toBe('# The Shadium');
      expect(lines.some((l) => l.startsWith('> '))).toBe(true);
      expect(lines.filter((l) => l.startsWith('## ')).length).toBeGreaterThanOrEqual(4);

      const bulletLinks = lines.filter((l) => l.startsWith('- '));
      expect(bulletLinks.length).toBeGreaterThanOrEqual(15);
      for (const bullet of bulletLinks) {
        expect(bullet).toMatch(/^- \[[^\]]+\]\(https:\/\/theshadium\.com[^)]*\): .+/);
      }

      const requiredUrls = [
        'https://theshadium.com/llms-full.txt',
        'https://theshadium.com/data/mlb-shade-summary.json',
        'https://theshadium.com/data/mlb-shade-summary.csv',
        'https://theshadium.com/how-it-works',
        'https://theshadium.com/guide/best-shaded-seats-mlb',
        'https://theshadium.com/guide/how-to-find-shaded-seats',
        'https://theshadium.com/guide/avoid-sun-baseball-games',
        'https://theshadium.com/stadiums',
        'https://theshadium.com/league/mlb',
        'https://theshadium.com/league/nfl',
        'https://theshadium.com/league/milb',
        ...getAllPosts().map((p) => `https://theshadium.com/blog/${p.slug}`),
      ];
      for (const url of requiredUrls) {
        expect(llms).toContain(`](${url}):`);
      }
    });

    it('declares <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" /> in app/layout.tsx <head>', () => {
      const layoutSrc = fs.readFileSync(path.join(repoRoot, 'app/layout.tsx'), 'utf8');
      expect(layoutSrc).toMatch(
        /<link\s+rel="alternate"\s+type="text\/plain"\s+title="LLMs\.txt"\s+href="\/llms\.txt"\s*\/>/,
      );
    });
  });

  describe('P1.5: Single-hop 301 redirects in next.config.js', () => {
    it('emits direct /venue/<alias> -> /stadium/<canonical> 301s before generic /venue/:venueId plus parent-route 301s', async () => {
      const nextConfig = require(path.join(repoRoot, 'next.config.js'));
      const redirects: Array<{ source: string; destination: string; statusCode?: number }> =
        await nextConfig.redirects();

      const genericVenueIdx = redirects.findIndex((r) => r.source === '/venue/:venueId');
      expect(genericVenueIdx).toBeGreaterThan(0);

      const nonIdentityAliases = Object.entries(stadiumSlugMap).filter(([alias, canonical]) => alias !== canonical);
      expect(nonIdentityAliases).toHaveLength(53);

      for (const [alias, canonical] of nonIdentityAliases) {
        const idx = redirects.findIndex(
          (r) =>
            r.source === `/venue/${alias}` &&
            r.destination === `/stadium/${canonical}` &&
            r.statusCode === 301,
        );
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(idx).toBeLessThan(genericVenueIdx);
      }

      const downEastIdx = redirects.findIndex(
        (r) =>
          r.source === '/venue/down-east-wood-ducks' &&
          r.destination === '/stadium/hub-city-spartanburgers' &&
          r.statusCode === 301,
      );
      expect(downEastIdx).toBeGreaterThanOrEqual(0);
      expect(downEastIdx).toBeLessThan(genericVenueIdx);

      expect(redirects).toContainEqual({ source: '/stadium', destination: '/stadiums', statusCode: 301 });
      expect(redirects).toContainEqual({ source: '/league', destination: '/stadiums', statusCode: 301 });
      expect(redirects).toContainEqual({ source: '/blog/category', destination: '/blog', statusCode: 301 });
    });
  });

  describe('P1.5: Per-venue <lastmod>, full OG sitemap-images.xml, legal noindex, and robots.txt email', () => {
    it('emits varied provenance-backed per-venue <lastmod> dates across all 182 venues in sitemap-stadiums.xml', () => {
      const xml = fs.readFileSync(path.join(repoRoot, 'public/sitemap-stadiums.xml'), 'utf8');
      const entries = new Map<string, string>();
      for (const [, loc, lastmod] of xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
        entries.set(loc, lastmod);
      }

      expect(entries.size).toBe(ALL_UNIFIED_VENUES.length);
      const distinctDates = new Set(entries.values());
      expect(distinctDates.size).toBeGreaterThanOrEqual(5);

      // Spot-check real provenance differentiation across leagues
      expect(entries.get('https://theshadium.com/stadium/bluejays')).toBe('2026-12-01');
      expect(entries.get('https://theshadium.com/stadium/lambeau-field')).toBe('2026-11-10');
      expect(entries.get('https://theshadium.com/stadium/highmark-stadium')).toBe('2026-11-24');
      expect(entries.get('https://theshadium.com/stadium/sacramento-river-cats')).toBe('2026-12-03');
    });

    it('auto-generates public/sitemap-images.xml covering homepage, hubs, guides, blog posts, and all 182 stadium OG images', () => {
      const xml = fs.readFileSync(path.join(repoRoot, 'public/sitemap-images.xml'), 'utf8');
      expect(xml).not.toContain('<image:title>');
      expect(xml).not.toContain('<image:caption>');
      expect(xml).not.toContain('250+');

      const imageLocs = new Set(Array.from(xml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g), (m) => m[1]));
      const pageLocs = new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]));

      expect(imageLocs.has('https://theshadium.com/opengraph-image')).toBe(true);
      for (const hub of [
        'https://theshadium.com',
        'https://theshadium.com/stadiums',
        'https://theshadium.com/seats-shade-finder',
        'https://theshadium.com/how-it-works',
        'https://theshadium.com/guide/best-shaded-seats-mlb',
        'https://theshadium.com/blog',
      ]) {
        expect(pageLocs.has(hub)).toBe(true);
      }

      for (const league of ['mlb', 'nfl', 'milb']) {
        expect(imageLocs.has(`https://theshadium.com/league/${league}/opengraph-image`)).toBe(true);
      }

      for (const post of getAllPosts()) {
        expect(imageLocs.has(`https://theshadium.com/blog/${post.slug}/opengraph-image`)).toBe(true);
      }

      for (const venue of ALL_UNIFIED_VENUES) {
        expect(pageLocs.has(`https://theshadium.com/stadium/${venue.id}`)).toBe(true);
        expect(imageLocs.has(`https://theshadium.com/stadium/${venue.id}/opengraph-image`)).toBe(true);
      }
    });

    it('marks /do-not-sell and /privacy-rights noindex, follow (excluded from sitemap.xml) and includes all 5 indexable legal pages', () => {
      const doNotSellMeta = (require(path.join(repoRoot, 'app/do-not-sell/layout.tsx')) as { metadata: Metadata })
        .metadata;
      const privacyRightsMeta = (
        require(path.join(repoRoot, 'app/privacy-rights/layout.tsx')) as { metadata: Metadata }
      ).metadata;

      expect(doNotSellMeta.robots).toEqual({ index: false, follow: true });
      expect(privacyRightsMeta.robots).toEqual({ index: false, follow: true });

      const mainSitemap = fs.readFileSync(path.join(repoRoot, 'public/sitemap.xml'), 'utf8');
      expect(mainSitemap).not.toContain('https://theshadium.com/do-not-sell');
      expect(mainSitemap).not.toContain('https://theshadium.com/privacy-rights');

      for (const legalRoute of ['/cookies', '/disclaimer', '/dmca', '/privacy', '/terms']) {
        expect(mainSitemap).toContain(`<loc>https://theshadium.com${legalRoute}</loc>`);
      }
    });

    it('unifies public/robots.txt contact comment to support@theshadium.com', () => {
      const robots = fs.readFileSync(path.join(repoRoot, 'public/robots.txt'), 'utf8');
      expect(robots).toContain('# Contact: support@theshadium.com');
      expect(robots).not.toContain('webmaster@theshadium.com');
    });
  });

  describe('P1.5: No client-side <html lang> mutation and dead tracked legacy files removed', () => {
    it('does not mutate document.documentElement.lang when initializing or switching language in I18nProvider', () => {
      const i18nSrc = fs.readFileSync(path.join(repoRoot, 'src/i18n/i18nContext.tsx'), 'utf8');
      expect(i18nSrc).not.toMatch(/document\.documentElement\.lang\s*=/);

      document.documentElement.lang = 'en';

      function SwitchHarness() {
        const { language, setLanguage } = useI18n();
        return React.createElement(
          'button',
          { type: 'button', onClick: () => setLanguage('ja') },
          `lang:${language}`,
        );
      }

      const Provider = I18nProvider as React.ComponentType<{
        initialLanguage?: 'en' | 'es' | 'ja';
        children?: React.ReactNode;
      }>;
      const { getByRole } = render(
        React.createElement(Provider, { initialLanguage: 'es' }, React.createElement(SwitchHarness)),
      );
      expect(document.documentElement.lang).toBe('en');

      fireEvent.click(getByRole('button'));
      expect(getByRole('button').textContent).toBe('lang:ja');
      expect(document.documentElement.lang).toBe('en');
    });

    it('removes confirmed dead legacy files while preserving active public/ assets', () => {
      const deletedLegacyPaths = [
        'locales',
        'public/locales',
        '_headers',
        '_config.yml',
        'favicon.ico',
        'logo192.png',
        'logo512.png',
        'manifest.json',
        'privacy',
        'terms',
        'venues.json',
        'nfl-venues-generated.json',
        'src/utils/seoSchema.ts',
        'src/components/AttributionFooter.tsx',
        'src/components/AttributionFooter.css',
      ];
      for (const rel of deletedLegacyPaths) {
        expect(fs.existsSync(path.join(repoRoot, rel))).toBe(false);
      }

      for (const activePublicAsset of [
        'public/favicon.ico',
        'public/logo192.png',
        'public/logo512.png',
        'public/manifest.json',
      ]) {
        expect(fs.existsSync(path.join(repoRoot, activePublicAsset))).toBe(true);
      }

      const safeSchemaSrc = fs.readFileSync(path.join(repoRoot, 'components/SafeSchema.tsx'), 'utf8');
      expect(safeSchemaSrc).not.toContain('WebApplicationSchema');
    });
  });
});
