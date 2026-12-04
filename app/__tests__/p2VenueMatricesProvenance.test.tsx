/**
 * Regression & feature tests for P2 Track 1:
 * - Full SSR overhang-row & collapsible all-tier section + seasonal shade matrices (all 30 MLB parks)
 * - Per-park E-E-A-T VenueProvenanceCard across MLB, NFL, and MiLB (including unmeasured/pending venues)
 * - ReportInaccuracyModal exact API payload contract & accessible states
 * - VenueShareEmbedBar Markdown copy, /embed/[id] iframe snippet, lazy modal, and zero heavy data imports
 * - Deduplicated stadiumAmenities.ts keys
 *
 * @jest-environment jsdom
 */
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { TextDecoder, TextEncoder } from 'node:util';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { ALL_UNIFIED_VENUES } from '@/src/data/unifiedVenues';
import { getStadiumSections } from '@/src/data/stadium-data-aggregator';
import { getStadiumAmenities, STADIUM_AMENITIES } from '@/src/data/stadiumAmenities';
import StadiumPage from '../stadium/[stadiumId]/page';
import StadiumPageSSR from '../stadium/[stadiumId]/StadiumPageSSR';
import {
  buildMlbMarkdownSummary,
  buildMlbStadiumFaqs,
  buildNonMlbMarkdownSummary,
  computeMlbSsrShadeSummary,
  computeMlbVenueProvenance,
  computeNonMlbVenueProvenance,
} from '../stadium/[stadiumId]/mlbShadeSummary';
import { VenueProvenanceCard } from '@/src/components/VenueProvenanceCard';
import ReportInaccuracyModal from '@/src/components/ReportInaccuracyModal';
import VenueShareEmbedBar, { buildVenueEmbedCode } from '@/src/components/VenueShareEmbedBar';

if (!globalThis.TextEncoder) {
  Object.assign(globalThis, { TextEncoder, TextDecoder });
}
const { renderToString } = require('react-dom/server') as typeof import('react-dom/server');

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

describe('P2 Track 1: Venue SSR matrices, provenance, reporting modal, embed bar & amenities dedup', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('SSR Covered & Overhang Rows table and fixed-dome guard (P2.1)', () => {
    it.each(['yankees', 'dodgers', 'redsox', 'rangers'])(
      'renders SSR overhang-rows table with real tier cover rows and depths for %s',
      async (stadiumId) => {
        const stadium = MLB_STADIUMS.find((s) => s.id === stadiumId)!;
        const sections = await getStadiumSections(stadium.id, 'MLB');
        const shadeSummary = computeMlbSsrShadeSummary(stadium, sections);
        const faqs = buildMlbStadiumFaqs(stadium, shadeSummary);

        expect(shadeSummary.overhangTiers.length).toBeGreaterThanOrEqual(4);
        const coveredTiers = shadeSummary.overhangTiers.filter((t) => t.coveredSectionCount > 0);
        expect(coveredTiers.length).toBeGreaterThan(0);
        for (const tier of coveredTiers) {
          expect(tier.minCoveredFromRow).not.toBeNull();
          expect(tier.overhangDepthFt).toBeGreaterThan(0);
          expect(tier.overhangDepthMeters).toBeGreaterThan(0);
        }

        const html = renderToString(
          <StadiumPageSSR
            stadium={stadium}
            amenities={getStadiumAmenities(stadium.id)}
            shadeSummary={shadeSummary}
            faqs={faqs}
          />,
        );

        expect(html).toContain('Covered &amp; Overhang Rows by Seating Tier');
        expect(html).toContain('data-testid="mlb-overhang-table"');
        expect(html).toMatch(/Row \d+\+|All rows \(Row 1\+\)/);
        expect(html).toMatch(/~\d+ ft \(\d+(\.\d+)? m\)/);
      },
    );

    it('renders explicit fixed-dome callout instead of overhang table for Tropicana Field (rays)', async () => {
      const rays = MLB_STADIUMS.find((s) => s.id === 'rays')!;
      const sections = await getStadiumSections(rays.id, 'MLB');
      const shadeSummary = computeMlbSsrShadeSummary(rays, sections);
      const faqs = buildMlbStadiumFaqs(rays, shadeSummary);

      expect(shadeSummary.overhangTiers).toEqual([]);

      const html = renderToString(
        <StadiumPageSSR
          stadium={rays}
          amenities={null}
          shadeSummary={shadeSummary}
          faqs={faqs}
        />,
      );

      expect(html).toContain('Covered &amp; Overhang Rows by Seating Tier');
      expect(html).not.toContain('data-testid="mlb-overhang-table"');
      expect(html).toContain('Permanent fixed dome');
    });

    it('covers overhang tiers for all 29 non-dome MLB parks', async () => {
      for (const stadium of MLB_STADIUMS) {
        if (stadium.roof === 'fixed') continue;
        const sections = await getStadiumSections(stadium.id, 'MLB');
        const summary = computeMlbSsrShadeSummary(stadium, sections);
        expect(summary.overhangTiers.length).toBeGreaterThan(0);
        expect(summary.overhangTiers.some((t) => t.coveredSectionCount > 0)).toBe(true);
      }
    });
  });

  describe('Collapsible <details> Full-Tier Section & Seasonal Shade Matrix (P2.1)', () => {
    it('renders actual section IDs across 1:05/4:05/7:05 PM plus April/July/September shifts in SSR HTML', async () => {
      const yankees = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const sections = await getStadiumSections('yankees', 'MLB');
      const shadeSummary = computeMlbSsrShadeSummary(yankees, sections);
      const faqs = buildMlbStadiumFaqs(yankees, shadeSummary);

      // Verify seasonal shift rows come from NREL SPA math (July peak > April > September)
      expect(shadeSummary.seasonalShifts).toHaveLength(3);
      const [apr, jul, sep] = shadeSummary.seasonalShifts;
      expect(apr.isoDate).toBe('2026-04-15');
      expect(jul.isoDate).toBe('2026-07-15');
      expect(sep.isoDate).toBe('2026-09-15');
      expect(jul.peakSolarAltitudeDeg).toBeGreaterThan(apr.peakSolarAltitudeDeg);
      expect(apr.peakSolarAltitudeDeg).toBeGreaterThan(sep.peakSolarAltitudeDeg);
      expect(apr.sunsetLocal).toMatch(/^\d{1,2}:\d{2} PM$/);
      expect(jul.sunsetLocal).toMatch(/^\d{1,2}:\d{2} PM$/);
      expect(sep.sunsetLocal).toMatch(/^\d{1,2}:\d{2} PM$/);
      expect(jul.sunsetLocal).not.toBe(sep.sunsetLocal);

      const html = renderToString(
        <StadiumPageSSR
          stadium={yankees}
          amenities={getStadiumAmenities('yankees')}
          shadeSummary={shadeSummary}
          faqs={faqs}
        />,
      );

      // Semantic collapsed <details><summary> present in initial SSR HTML
      expect(html).toContain('<details');
      expect(html).toContain('data-testid="mlb-full-section-matrix"');
      expect(html).toContain('<summary');
      expect(html).toContain('data-testid="mlb-section-tier-matrix-table"');
      expect(html).toContain('data-testid="mlb-seasonal-shift-table"');

      // Actual Yankee Stadium section IDs indexed inside the matrix
      for (const secId of ['023', '103', '115', '205', '320B', '420C']) {
        expect(html).toContain(secId);
      }

      // All three start-time columns & seasonal shift dates present
      expect(html).toContain('1:05 PM');
      expect(html).toContain('4:05 PM');
      expect(html).toContain('7:05 PM');
      expect(html).toContain('Early Season (Apr 15)');
      expect(html).toContain('Peak Summer (Jul 15)');
      expect(html).toContain('Pennant Race (Sep 15)');
      expect(html).toContain(jul.sunsetLocal);
    });

    it('renders seasonal shifts with park-specific sunset differences across timezones (Seattle vs Phoenix)', async () => {
      const mariners = MLB_STADIUMS.find((s) => s.id === 'mariners')!;
      const dbacks = MLB_STADIUMS.find((s) => s.id === 'diamondbacks')!;
      const seaSummary = computeMlbSsrShadeSummary(mariners, await getStadiumSections('mariners', 'MLB'));
      const phxSummary = computeMlbSsrShadeSummary(dbacks, await getStadiumSections('diamondbacks', 'MLB'));

      // Seattle (47.6°N) has lower peak sun altitude & later July sunset than Phoenix (33.4°N)
      expect(phxSummary.seasonalShifts[1].peakSolarAltitudeDeg).toBeGreaterThan(
        seaSummary.seasonalShifts[1].peakSolarAltitudeDeg + 10,
      );
      expect(seaSummary.seasonalShifts[1].sunsetLocal).toMatch(/^9:0\d PM$/);
      expect(phxSummary.seasonalShifts[1].sunsetLocal).toMatch(/^7:3\d PM$/);
    });
  });

  describe('VenueProvenanceCard across MLB, NFL, and MiLB (P2.3)', () => {
    it('renders real lidar, NAIP, club seating chart, and real-game validation provenance for MLB (yankees)', () => {
      const yankees = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const provenance = computeMlbVenueProvenance(yankees);
      const { container } = render(<VenueProvenanceCard provenance={provenance} />);
      const text = container.textContent ?? '';

      expect(text).toContain('USGS Lidar + NAIP GIS');
      expect(text).toContain('75° ENE (±1°)');
      expect(text).toContain('2019-08-30');
      expect(text).toContain('USGS 3DEP Airborne Lidar (2014)');
      expect(text).toContain('222 sections reconciled');
      expect(text).toContain('Real-game checked');
      expect(container.querySelector('a[href="/how-it-works"]')).not.toBeNull();
      expect(container.querySelector('a[href="/about"]')).not.toBeNull();
    });

    it('renders OSM + NAIP provenance for measured NFL (lambeau-field) and honest pending status for unmeasured NFL (lucas-oil-stadium)', () => {
      const lambeau = ALL_UNIFIED_VENUES.find((v) => v.id === 'lambeau-field')!;
      const lucas = ALL_UNIFIED_VENUES.find((v) => v.id === 'lucas-oil-stadium')!;

      const { container: lambeauContainer, unmount: unmountLambeau } = render(
        <VenueProvenanceCard provenance={computeNonMlbVenueProvenance(lambeau)} />,
      );
      expect(lambeauContainer.textContent).toContain('OSM + NAIP Measured');
      expect(lambeauContainer.textContent).toContain('OSM way 145797338');
      expect(lambeauContainer.textContent).toContain('±3°');
      expect(lambeauContainer.querySelector('a[href="/how-it-works"]')).not.toBeNull();
      expect(lambeauContainer.querySelector('a[href="/about"]')).not.toBeNull();
      unmountLambeau();

      const { container: lucasContainer } = render(
        <VenueProvenanceCard provenance={computeNonMlbVenueProvenance(lucas)} />,
      );
      expect(lucasContainer.textContent).toContain('Pending Aerial Survey');
      expect(lucasContainer.textContent).toContain('Pending open-roof aerial survey');
      expect(lucasContainer.textContent).toContain('Roof closed on NAIP');
    });

    it('renders NAIP photo provenance for measured MiLB (durham-bulls) and honest pending status for unverified MiLB (modesto-nuts)', () => {
      const durham = ALL_UNIFIED_VENUES.find((v) => v.id === 'durham-bulls')!;
      const modesto = ALL_UNIFIED_VENUES.find((v) => v.id === 'modesto-nuts')!;

      const { container: durhamContainer, unmount: unmountDurham } = render(
        <VenueProvenanceCard provenance={computeNonMlbVenueProvenance(durham)} />,
      );
      expect(durhamContainer.textContent).toContain('USGS NAIP Photo Fit');
      expect(durhamContainer.textContent).toContain('73° ENE (±5°)');
      expect(durhamContainer.textContent).toContain('Sentinel-2 2025');
      unmountDurham();

      const { container: modestoContainer } = render(
        <VenueProvenanceCard provenance={computeNonMlbVenueProvenance(modesto)} />,
      );
      expect(modestoContainer.textContent).toContain('Pending Aerial Survey');
      expect(modestoContainer.textContent).toContain('ONT Field');
      expect(modestoContainer.textContent).toContain('pending aerial survey');
    });

    it('mounts VenueProvenanceCard and VenueShareEmbedBar on full MLB, NFL, and MiLB StadiumPage routes', async () => {
      for (const venueId of ['yankees', 'lambeau-field', 'durham-bulls']) {
        const el = await StadiumPage({ params: Promise.resolve({ stadiumId: venueId }) });
        const { container, unmount } = render(el!);
        expect(container.querySelector('[data-testid="venue-provenance-card"]')).not.toBeNull();
        expect(container.querySelector('[data-testid="venue-share-embed-bar"]')).not.toBeNull();
        unmount();
      }
    });
  });

  describe('ReportInaccuracyModal exact API contract & states (P2.3)', () => {
    it('submits exact ReportInaccuracyPayload expected by /api/report-inaccuracy and handles success state', async () => {
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      const fetchMock = jest.fn().mockResolvedValue({
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          message: 'Report submitted successfully. Thank you for your feedback!',
        }),
      });
      globalThis.fetch = fetchMock as unknown as typeof fetch;

      const onClose = jest.fn();
      render(
        <ReportInaccuracyModal
          venueId="yankees"
          venueName="Yankee Stadium"
          teamName="New York Yankees"
          league="MLB"
          onClose={onClose}
        />,
      );

      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Yankee Stadium · New York Yankees/)).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText(/Issue category/i), {
        target: { value: 'section-info' },
      });
      fireEvent.change(screen.getByLabelText(/Section \/ Row/i), {
        target: { value: 'Sec 115, Row 14' },
      });
      fireEvent.change(screen.getByLabelText(/Game date \/ time/i), {
        target: { value: 'Jul 15, 1:05 PM' },
      });
      fireEvent.change(screen.getByLabelText(/What did you see/i), {
        target: { value: 'Overhang covered us starting at row 13 during first pitch.' },
      });
      fireEvent.change(screen.getByLabelText(/Email/i), {
        target: { value: 'fan@example.com' },
      });

      fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));

      await waitFor(() => {
        expect(screen.getByRole('status')).toHaveTextContent(/Report submitted successfully/i);
      });

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url, init] = fetchMock.mock.calls[0];
      expect(url).toBe('/api/report-inaccuracy');
      expect(init.method).toBe('POST');
      expect(init.headers).toEqual({ 'Content-Type': 'application/json' });

      const body = JSON.parse(init.body);
      expect(body).toEqual({
        stadium: 'yankees',
        stadiumName: 'Yankee Stadium',
        section: 'Sec 115, Row 14',
        issueType: 'section-info',
        description: '[Game time: Jul 15, 1:05 PM] Overhang covered us starting at row 13 during first pitch.',
        email: 'fan@example.com',
        timestamp: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      });
      // Only exact schema keys sent
      expect(Object.keys(body).sort()).toEqual([
        'description',
        'email',
        'issueType',
        'section',
        'stadium',
        'stadiumName',
        'timestamp',
      ]);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });

    it('validates short descriptions locally, handles 429/server errors without console errors, and closes on Escape', async () => {
      const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      const fetchMock = jest.fn().mockResolvedValue({
        ok: false,
        status: 429,
        json: async () => ({
          success: false,
          error: 'Too many submissions. Please try again later.',
        }),
      });
      globalThis.fetch = fetchMock as unknown as typeof fetch;

      const onClose = jest.fn();
      render(
        <ReportInaccuracyModal
          venueId="lambeau-field"
          venueName="Lambeau Field"
          teamName="Green Bay Packers"
          league="NFL"
          onClose={onClose}
        />,
      );

      // Client validation rejects < 10 chars without calling fetch
      fireEvent.change(screen.getByLabelText(/What did you see/i), {
        target: { value: 'Too short' },
      });
      fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/at least 10 characters/i);
      expect(fetchMock).not.toHaveBeenCalled();

      // Valid submission hitting server 429 displays inline alert cleanly
      fireEvent.change(screen.getByLabelText(/What did you see/i), {
        target: { value: 'East sideline upper bowl was shaded earlier than expected.' },
      });
      fireEvent.click(screen.getByRole('button', { name: /Submit report/i }));

      await waitFor(() => {
        expect(screen.getByRole('alert')).toHaveTextContent(/Too many submissions/i);
      });
      expect(consoleErrorSpy).not.toHaveBeenCalled();

      // Escape key closes modal
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('VenueShareEmbedBar embed snippet, Markdown copy & bundle hygiene (P2.3)', () => {
    it('generates exact https://theshadium.com/embed/<id> iframe snippet and copies Markdown & embed code', async () => {
      const writeText = jest.fn().mockResolvedValue(undefined);
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText },
        configurable: true,
      });

      const yankees = MLB_STADIUMS.find((s) => s.id === 'yankees')!;
      const summary = computeMlbSsrShadeSummary(yankees, await getStadiumSections('yankees', 'MLB'));
      const markdown = buildMlbMarkdownSummary(yankees, summary);

      expect(markdown).toContain('### Yankee Stadium (New York Yankees)');
      expect(markdown).toContain('| Start Time (Mid-July) |');
      expect(markdown).toContain('https://theshadium.com/stadium/yankees');

      render(
        <VenueShareEmbedBar
          venueId="yankees"
          venueName="Yankee Stadium"
          teamName="New York Yankees"
          league="MLB"
          markdownSummary={markdown}
        />,
      );

      // Copy Markdown table
      fireEvent.click(screen.getByRole('button', { name: /Copy Markdown Shade Table/i }));
      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith(markdown);
      });

      // Toggle Embed Shade Card & verify exact /embed/<id> iframe snippet
      fireEvent.click(screen.getByRole('button', { name: /Embed Shade Card/i }));
      const expectedSnippet = buildVenueEmbedCode('yankees', 'Yankee Stadium');
      expect(expectedSnippet).toContain('src="https://theshadium.com/embed/yankees"');
      expect(expectedSnippet).toMatch(/^<iframe\s+[\s\S]+<\/iframe>$/);

      const textarea = screen.getByLabelText(/Embed code for Yankee Stadium/i) as HTMLTextAreaElement;
      expect(textarea.value).toBe(expectedSnippet);

      fireEvent.click(screen.getByRole('button', { name: /Copy snippet/i }));
      await waitFor(() => {
        expect(writeText).toHaveBeenCalledWith(expectedSnippet);
      });

      // Clicking "Report a shade or seating update" lazy-loads and opens the dialog
      fireEvent.click(screen.getByRole('button', { name: /Report a shade or seating update/i }));
      await waitFor(() => {
        expect(screen.getByRole('dialog')).toBeInTheDocument();
      });
      expect(screen.getByText(/Yankee Stadium · New York Yankees/)).toBeInTheDocument();
    });

    it('computes clean, non-empty provenance summaries across all 182 MLB, NFL, and MiLB venues', () => {
      for (const stadium of MLB_STADIUMS) {
        const prov = computeMlbVenueProvenance(stadium);
        expect(prov.facts.length).toBeGreaterThanOrEqual(3);
        expect(prov.summaryLine).not.toMatch(/undefined|NaN/);
        for (const f of prov.facts) {
          expect(f.value.length).toBeGreaterThan(2);
          expect(f.value).not.toMatch(/undefined|NaN/);
          if (f.detail) expect(f.detail).not.toMatch(/undefined|NaN/);
        }
      }

      const nonMlb = ALL_UNIFIED_VENUES.filter((v) => v.league !== 'MLB');
      expect(nonMlb).toHaveLength(152);
      for (const venue of nonMlb) {
        const prov = computeNonMlbVenueProvenance(venue);
        expect(prov.facts.length).toBeGreaterThanOrEqual(3);
        expect(prov.summaryLine).not.toMatch(/undefined|NaN/);
        for (const f of prov.facts) {
          expect(f.value.length).toBeGreaterThan(2);
          expect(f.value).not.toMatch(/undefined|NaN/);
          if (f.detail) expect(f.detail).not.toMatch(/undefined|NaN/);
        }
      }
    });

    it('builds valid Markdown summaries for NFL and MiLB venues', () => {
      const lambeau = ALL_UNIFIED_VENUES.find((v) => v.id === 'lambeau-field')!;
      const durham = ALL_UNIFIED_VENUES.find((v) => v.id === 'durham-bulls')!;

      const nflMd = buildNonMlbMarkdownSummary(lambeau, { orientationMeasured: true });
      const milbMd = buildNonMlbMarkdownSummary(durham, {
        milbShadeSides: ['seating behind home plate'],
        orientationMeasured: true,
      });

      expect(nflMd).toContain('### Lambeau Field (Green Bay Packers)');
      expect(nflMd).toContain('https://theshadium.com/stadium/lambeau-field');
      expect(milbMd).toContain('### Durham Bulls Athletic Park (Durham Bulls)');
      expect(milbMd).toContain('seating behind home plate');
      expect(milbMd).toContain('https://theshadium.com/stadium/durham-bulls');
    });

    it('keeps VenueShareEmbedBar and ReportInaccuracyModal free of heavy data module imports', () => {
      for (const relPath of [
        'src/components/VenueShareEmbedBar.tsx',
        'src/components/ReportInaccuracyModal.tsx',
      ]) {
        const src = fs.readFileSync(path.join(process.cwd(), relPath), 'utf8');
        expect(src).not.toMatch(/unifiedVenues|stadiumStructures|stadiums\.ts|stadium-data-aggregator/);
      }
    });
  });

  describe('stadiumAmenities.ts deduplication (P2.1)', () => {
    it('contains zero duplicate stadiumIds and zero duplicate amenity IDs per stadium', () => {
      const seenStadiums = new Set<string>();
      for (const entry of STADIUM_AMENITIES) {
        expect(seenStadiums.has(entry.stadiumId)).toBe(false);
        seenStadiums.add(entry.stadiumId);

        const seenAmenityIds = new Set<string>();
        for (const amenity of entry.amenities) {
          expect(seenAmenityIds.has(amenity.id)).toBe(false);
          seenAmenityIds.add(amenity.id);
        }
      }

      const dodgers = getStadiumAmenities('dodgers');
      expect(dodgers).not.toBeNull();
      const names = dodgers!.amenities.map((a) => a.name);
      expect(names).toContain('Blue Heaven Family Area');
      expect(names).toContain('Coca-Cola All You Can Eat Pavilion');
      // Only one Pavilion Play Sun Smart Station (no duplicate)
      expect(names.filter((n) => n === 'Play Sun Smart Station - Pavilion')).toHaveLength(1);
    });
  });
});
