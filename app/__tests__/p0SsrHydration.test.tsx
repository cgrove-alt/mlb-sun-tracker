/**
 * Regression guards for P0 Track 2 (SSR determinism, hydration safety,
 * MLB answer-first layout & loading-text suppression, fixed-dome sun-tip guard).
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
import { getStadiumAmenities } from '@/src/data/stadiumAmenities';
import { nflApi } from '@/src/services/nflApi';
import { milbApi } from '@/src/services/milbApi';
import VenueGameLookup from '@/src/components/VenueGameLookup';
import FooterModern from '@/components/FooterModern';
import StadiumPageSSR from '../stadium/[stadiumId]/StadiumPageSSR';
import { buildMlbStadiumFaqs, computeMlbSsrShadeSummary } from '../stadium/[stadiumId]/mlbShadeSummary';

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

const stripComments = (html: string) => html.replace(/<!--[\s\S]*?-->/g, '');

describe('P0 Track 2: SSR determinism, hydration safety, MLB answer-first & fixed-dome guard', () => {
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  describe('VenueGameLookup SSR determinism & post-hydration live date sync', () => {
    it('produces byte-identical SSR HTML for NFL and MiLB venues regardless of system clock', () => {
      const lambeau = ALL_UNIFIED_VENUES.find((v) => v.id === 'lambeau-field')!;
      const aviators = ALL_UNIFIED_VENUES.find((v) => v.id === 'las-vegas-aviators')!;

      jest.useFakeTimers();

      jest.setSystemTime(new Date('2026-12-01T18:00:00Z'));
      const nflDec = renderToString(<VenueGameLookup venue={lambeau} fieldAxisMeasured={true} />);
      const milbDec = renderToString(<VenueGameLookup venue={aviators} fieldAxisMeasured={true} />);

      jest.setSystemTime(new Date('2026-07-04T18:00:00Z'));
      const nflJul = renderToString(<VenueGameLookup venue={lambeau} fieldAxisMeasured={true} />);
      const milbJul = renderToString(<VenueGameLookup venue={aviators} fieldAxisMeasured={true} />);

      jest.setSystemTime(new Date('2027-02-10T18:00:00Z'));
      const nflFeb = renderToString(<VenueGameLookup venue={lambeau} fieldAxisMeasured={true} />);
      const milbFeb = renderToString(<VenueGameLookup venue={aviators} fieldAxisMeasured={true} />);

      expect(nflDec).toBe(nflJul);
      expect(nflDec).toBe(nflFeb);
      expect(nflDec).toContain('value="2026-09-13"');
      expect(nflDec).not.toContain('value="2026-12-01"');

      expect(milbDec).toBe(milbJul);
      expect(milbDec).toBe(milbFeb);
      expect(milbDec).toContain('value="2026-07-15"');
      expect(milbDec).not.toContain('value="2026-12-01"');
    });

    it('switches to todayInZone() inside useEffect after mount while preserving interactivity', async () => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2026-10-18T17:00:00Z'));
      jest.spyOn(nflApi, 'getUpcomingVenueGames').mockResolvedValue([]);

      const lambeau = ALL_UNIFIED_VENUES.find((v) => v.id === 'lambeau-field')!;
      const { container } = render(<VenueGameLookup venue={lambeau} fieldAxisMeasured={true} />);

      const dateInput = container.querySelector('input[type="date"]') as HTMLInputElement;
      expect(dateInput).not.toBeNull();
      await waitFor(() => {
        expect(dateInput.value).toBe('2026-10-18');
      });

      // Interactive date & preset selection still triggers live shade call.
      fireEvent.change(dateInput, { target: { value: '2026-09-20' } });
      expect(dateInput.value).toBe('2026-09-20');
      const liveRegion = container.querySelector('[role="status"]');
      expect(liveRegion?.textContent).toContain('Lambeau Field');
    });

    it('uses live in-season date for MiLB in summer and upcoming July 15 off-season after mount', async () => {
      jest.useFakeTimers();
      jest.spyOn(milbApi, 'getTeamScheduleByLevel').mockResolvedValue({ dates: [] });
      const aviators = ALL_UNIFIED_VENUES.find((v) => v.id === 'las-vegas-aviators')!;

      jest.setSystemTime(new Date('2026-06-20T19:00:00Z'));
      const summer = render(<VenueGameLookup venue={aviators} fieldAxisMeasured={true} />);
      const summerInput = summer.container.querySelector('input[type="date"]') as HTMLInputElement;
      await waitFor(() => {
        expect(summerInput.value).toBe('2026-06-20');
      });
      summer.unmount();

      jest.setSystemTime(new Date('2026-12-03T19:00:00Z'));
      const winter = render(<VenueGameLookup venue={aviators} fieldAxisMeasured={true} />);
      const winterInput = winter.container.querySelector('input[type="date"]') as HTMLInputElement;
      await waitFor(() => {
        expect(winterInput.value).toBe('2027-07-15');
      });
    });
  });

  describe('FooterModern copyright year hydration safety', () => {
    it('renders identical SSR HTML across New Year boundaries and updates client year post-hydration', async () => {
      jest.useFakeTimers();

      jest.setSystemTime(new Date('2026-12-30T12:00:00Z'));
      const ssr2026 = renderToString(<FooterModern />);

      jest.setSystemTime(new Date('2027-01-02T12:00:00Z'));
      const ssr2027 = renderToString(<FooterModern />);

      expect(ssr2026).toBe(ssr2027);
      expect(stripComments(ssr2026)).toContain('© 2026 The Shadium™');

      render(<FooterModern />);
      await waitFor(() => {
        expect(screen.getByText(/© 2027 The Shadium™/)).toBeInTheDocument();
      });
    });
  });

  describe('StadiumPageSSR fixed-dome guard and answer-before-ShadeFinder ordering', () => {
    async function renderMlbSsrHtml(stadiumId: string): Promise<string> {
      const stadium = MLB_STADIUMS.find((s) => s.id === stadiumId)!;
      const sections = await getStadiumSections(stadium.id, 'MLB');
      const shadeSummary = computeMlbSsrShadeSummary(stadium, sections);
      const faqs = buildMlbStadiumFaqs(stadium, shadeSummary);
      const amenities = getStadiumAmenities(stadium.id);

      return renderToString(
        <StadiumPageSSR
          stadium={stadium}
          sections={[]}
          amenities={amenities}
          guide={null}
          shadeSummary={shadeSummary}
          faqs={faqs}
        />,
      );
    }

    it('omits outdoor sun protection tips on fixed-dome /stadium/rays (Tropicana Field)', async () => {
      const raysHtml = await renderMlbSsrHtml('rays');

      expect(raysHtml).not.toContain('Sun Protection Tips');
      expect(raysHtml).not.toContain('Peak Sun Hours');
      expect(raysHtml).not.toContain('Portable shade umbrella');
      expect(raysHtml).not.toContain('Sunscreen Stations');
      expect(raysHtml).toContain('permanent fixed roof');
    });

    it('keeps outdoor sun protection tips on open-air and retractable-roof MLB parks', async () => {
      const yankeesHtml = stripComments(await renderMlbSsrHtml('yankees'));
      const astrosHtml = stripComments(await renderMlbSsrHtml('astros'));

      expect(yankeesHtml).toContain('Sun Protection Tips for Yankee Stadium');
      expect(yankeesHtml).toContain('Peak Sun Hours');
      expect(astrosHtml).toContain('Sun Protection Tips for Daikin Park');
      expect(astrosHtml).toContain('Peak Sun Hours');
    });

    it.each(['yankees', 'athletics', 'astros', 'rays'])(
      'places answer-first SSR shade summary before ShadeFinder with zero SSR loading text on %s',
      async (stadiumId) => {
        const stadium = MLB_STADIUMS.find((s) => s.id === stadiumId)!;
        const html = await renderMlbSsrHtml(stadiumId);

        // No noisy SSR placeholder loading text in initial static HTML.
        expect(html).not.toContain('Loading games');
        expect(html).not.toContain('Working out the shade');

        // Answer-first SSR shade summary must appear BEFORE <ShadeFinder>.
        const answerMarker = `aria-label="Where are the shaded seats at ${stadium.name}?"`;
        const finderMarker = 'aria-label="Shade finder"';
        const answerIdx = html.indexOf(answerMarker);
        const finderIdx = html.indexOf(finderMarker);

        expect(answerIdx).toBeGreaterThan(-1);
        expect(finderIdx).toBeGreaterThan(-1);
        expect(answerIdx).toBeLessThan(finderIdx);

        // ShadeFinder marks itself aria-busy during initial loading with visual skeleton.
        expect(html).toContain('aria-busy="true"');

        // Plain-text check: the shade answer appears early (well within first 100 words) before ShadeFinder.
        const beforeFinderText = html
          .slice(0, finderIdx)
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim();
        const wordsBeforeAnswer = html
          .slice(0, answerIdx)
          .replace(/<[^>]+>/g, ' ')
          .replace(/\s+/g, ' ')
          .trim()
          .split(' ')
          .filter(Boolean).length;
        expect(wordsBeforeAnswer).toBeLessThan(70);
        expect(beforeFinderText).toMatch(/shaded|shades|shade|fixed roof/i);

        // 3-window table remains intact in SSR HTML.
        expect(html).toContain('1:05 PM');
        expect(html).toContain('4:05 PM');
        expect(html).toContain('7:05 PM');
      },
    );

    it('reserves explicit responsive min-height on ShadeFinder .finder to prevent CLS', () => {
      const css = fs.readFileSync(
        path.join(process.cwd(), 'src/components/ShadeFinder/ShadeFinder.module.css'),
        'utf8',
      );
      expect(css).toMatch(/\.finder\s*\{[^}]*min-height:\s*\d+px;/s);
      expect(css).toMatch(/@media\s*\(max-width:\s*639px\)\s*\{[\s\S]*?\.finder\s*\{[^}]*min-height:\s*\d+px;/);
    });
  });
});
