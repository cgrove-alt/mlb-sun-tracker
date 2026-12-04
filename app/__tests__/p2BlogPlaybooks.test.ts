/** @jest-environment node */
/**
 * P2 Track 3 verification suite for all 10 published MLB stadium shade playbooks
 * (Yankee Stadium, Fenway Park + the 8 newly published flagship playbooks).
 *
 * Verifies:
 *  - Publishing state (`draft: false`), category hygiene, and venue matching
 *  - SEO/CTR guardrails: rendered `<title>` <= 60 chars, description 115–155 chars
 *    (125–155 for the 8 P2 playbooks), 2026 freshness, zero `2025` strings
 *  - AEO/GEO structure: Markdown start-time comparison table, covered/overhang
 *    rows table, April/July/September seasonal progression, 3–4 FAQ questions
 *  - Internal links to `/stadium/<canonical-id>`, `/how-it-works`, and `/guide/*`
 *  - Live shade-engine verification: start-time percentages, orientation bearings,
 *    April/July/September solar altitudes, and concrete tier shade claims against
 *    `computeMlbSsrShadeSummary`, `parkGameShade`, and `STADIUM_STRUCTURES`
 */
import fs from 'node:fs';
import path from 'node:path';
import { getAllPosts, getCategories, getPostBySlug } from '@/lib/blog';
import { generateMetadata as generateBlogMetadata } from '@/app/blog/[slug]/page';
import { computeMlbSsrShadeSummary } from '@/app/stadium/[stadiumId]/mlbShadeSummary';
import { MLB_STADIUMS } from '@/src/data/stadiums';
import { getStadiumSections } from '@/src/data/stadium-data-aggregator';
import { getStadiumStructure } from '@/src/data/stadiumStructures';
import { getOrientationPrecision } from '@/src/data/stadiumOrientationProvenance';
import { parkGameShade } from '@/src/utils/parkShade';
import { stadiumLocalToUTC } from '@/src/utils/stadiumTime';
import { findVenueForPost } from '@/src/utils/venueForPost';
import { SITE_NAME } from '@/src/utils/pageMetadata';

jest.mock('../blog/[slug]/renderMarkdown', () => ({
  renderMarkdownWithToc: jest.fn(async () => ({ html: '<p>Rendered</p>', toc: [] })),
}));

interface PlaybookSpec {
  slug: string;
  stadiumId: string;
  isP2New: boolean;
}

const ALL_PUBLISHED_PLAYBOOKS: readonly PlaybookSpec[] = [
  { slug: 'complete-guide-shaded-seats-yankee-stadium', stadiumId: 'yankees', isP2New: false },
  { slug: 'shaded-seats-fenway-park', stadiumId: 'redsox', isP2New: false },
  { slug: 'shaded-seats-dodger-stadium', stadiumId: 'dodgers', isP2New: true },
  { slug: 'shaded-seats-wrigley-field', stadiumId: 'cubs', isP2New: true },
  { slug: 'shaded-seats-oracle-park', stadiumId: 'giants', isP2New: true },
  { slug: 'shaded-seats-petco-park', stadiumId: 'padres', isP2New: true },
  { slug: 'shaded-seats-coors-field', stadiumId: 'rockies', isP2New: true },
  { slug: 'shaded-seats-camden-yards', stadiumId: 'orioles', isP2New: true },
  { slug: 'shaded-seats-citi-field', stadiumId: 'mets', isP2New: true },
  { slug: 'shaded-seats-citizens-bank-park', stadiumId: 'phillies', isP2New: true },
];

const P2_NEW_PLAYBOOKS = ALL_PUBLISHED_PLAYBOOKS.filter((p) => p.isP2New);

function rawMdx(slug: string): string {
  return fs.readFileSync(path.join(process.cwd(), 'content/blog', `${slug}.mdx`), 'utf8');
}

describe('P2 Blog Playbooks: all 10 published MLB stadium guides', () => {
  it('publishes exactly the 10 verified playbooks under the single stadium-guides category', () => {
    const published = getAllPosts();
    const publishedSlugs = published.map((p) => p.slug);

    for (const spec of ALL_PUBLISHED_PLAYBOOKS) {
      expect(publishedSlugs).toContain(spec.slug);
    }
    expect(published).toHaveLength(10);
    expect(getCategories()).toEqual(['stadium-guides']);
  });

  it.each(ALL_PUBLISHED_PLAYBOOKS)(
    '$slug passes metadata, freshness, venue-link, and internal-link checks',
    async ({ slug, stadiumId }) => {
      const post = getPostBySlug(slug);
      expect(post).not.toBeNull();
      expect(post!.draft).toBe(false);
      expect(post!.redirectTo).toBeUndefined();
      expect(post!.category).toBe('stadium-guides');

      // Rendered <title> <= 60 chars (both direct formula and generateMetadata)
      const expectedTitle = `${post!.title} | ${SITE_NAME}`;
      expect(expectedTitle.length).toBeLessThanOrEqual(60);
      const meta = await generateBlogMetadata({ params: Promise.resolve({ slug }) });
      expect(String(meta.title)).toBe(expectedTitle);
      expect(String(meta.title).length).toBeLessThanOrEqual(60);

      // Differentiated playbook positioning (not duplicating /stadium/<id> head term)
      expect(post!.title).not.toMatch(/^Shaded Seats at /i);
      expect(post!.title).toMatch(/Playbook/i);

      // Meta description length (115–155 chars), 2026 fresh, zero 2025
      expect(post!.description.length).toBeGreaterThanOrEqual(115);
      expect(post!.description.length).toBeLessThanOrEqual(155);
      expect(post!.description).toContain('2026');
      expect(post!.description).not.toContain('2025');

      // Canonical venue attribution for JSON-LD BlogPosting.about + callout banner
      expect(findVenueForPost(post!)?.id).toBe(stadiumId);

      // Required internal links
      expect(post!.content).toContain(`(/stadium/${stadiumId})`);
      expect(post!.content).toContain('(/how-it-works)');
      expect(post!.content).toContain('(/guide/best-shaded-seats-mlb)');
    },
  );
});

describe('P2 Flagship 8 Playbooks: AEO/GEO structure & zero-2025 hygiene', () => {
  it.each(P2_NEW_PLAYBOOKS)(
    '$slug has zero 2025 strings, 125–155 char description, start-time & overhang tables, seasonal section, FAQs, and guide links',
    async ({ slug, stadiumId }) => {
      const raw = rawMdx(slug);
      const post = getPostBySlug(slug)!;

      // Zero stale 2025 strings anywhere in frontmatter or body
      expect(raw).not.toContain('2025');
      expect(raw).toMatch(/^draft:\s*false$/m);
      expect(post.description.length).toBeGreaterThanOrEqual(125);
      expect(post.description.length).toBeLessThanOrEqual(155);

      // Additional guide link to sun-safety guide
      expect(post.content).toContain('(/guide/avoid-sun-baseball-games)');
      expect(post.content).toContain(`(/stadium/${stadiumId})`);

      // Concise 50–80 word direct-answer opening paragraph
      const firstPara = post.content.split('## The short answer')[1]?.trim().split(/\n\n/)[0] ?? '';
      const firstParaWords = firstPara.split(/\s+/).filter(Boolean).length;
      expect(firstParaWords).toBeGreaterThanOrEqual(50);
      expect(firstParaWords).toBeLessThanOrEqual(80);

      // Markdown Start-Time Comparison Table covering 1:05 PM, 4:05 PM, 7:05 PM
      expect(post.content).toMatch(/\|\s*Start Time \(Local\)\s*\|/);
      expect(post.content).toMatch(/\|\s*\*\*1:05 PM\*\*\s*\|/);
      expect(post.content).toMatch(/\|\s*\*\*4:05 PM\*\*\s*\|/);
      expect(post.content).toMatch(/\|\s*\*\*7:05 PM\*\*\s*\|/);

      // Covered & Overhang Rows section + table
      expect(post.content).toContain('## Covered and overhang rows');
      expect(post.content).toMatch(/\|\s*Seating Tier\s*\|\s*Sections\s*\|\s*Total Rows\s*\|\s*Covered From Row\s*\|/);

      // April vs. July vs. September progression
      expect(post.content).toContain('## April vs. July vs. September sun progression');
      expect(post.content).toContain('April 15 (1:05 PM)');
      expect(post.content).toContain('July 15 (1:05 PM)');
      expect(post.content).toContain('September 15 (1:05 PM)');

      // 3–4 Question FAQ section
      expect(post.content).toContain('## Frequently asked questions');
      const faqSection = post.content.split('## Frequently asked questions')[1].split('## How we worked this out')[0];
      const faqQuestions = faqSection.match(/^### .+\?$/gm) ?? [];
      expect(faqQuestions.length).toBeGreaterThanOrEqual(3);
      expect(faqQuestions.length).toBeLessThanOrEqual(4);

      // Verify at least 2 well-formed GFM Markdown tables (header + separator + data rows) and rich heading hierarchy
      const separatorRows = post.content.match(/^\|(?:\s*---+\s*\|){4,}$/gm) ?? [];
      expect(separatorRows.length).toBeGreaterThanOrEqual(2);
      const headings = post.content.match(/^#{2,3} .+$/gm) ?? [];
      expect(headings.length).toBeGreaterThanOrEqual(8);
    },
  );
});

describe('P2 Flagship 8 Playbooks: 100% live engine verification', () => {
  it.each(P2_NEW_PLAYBOOKS)(
    '$slug matches computeMlbSsrShadeSummary windows, orientation bearing, and seasonal NREL solar altitudes',
    async ({ slug, stadiumId }) => {
      const post = getPostBySlug(slug)!;
      const stadium = MLB_STADIUMS.find((s) => s.id === stadiumId)!;
      const sections = await getStadiumSections(stadiumId, 'MLB');
      const structure = getStadiumStructure(stadiumId)!;
      const precisionDeg = getOrientationPrecision(stadiumId);
      const summary = computeMlbSsrShadeSummary(stadium, sections);

      expect(summary.profiled).toBe(true);
      expect(structure.stadiumId).toBe(stadiumId);

      // Verify every single-section code token in the post matches a real section ID in the club's dataset
      const validIds = new Set(sections.map((s) => s.id));
      const singleTokens = Array.from(post.content.matchAll(/`([A-Z0-9]+)`/g)).map((m) => m[1]);
      const unknownTokens = singleTokens.filter(
        (t) => !validIds.has(t) && !/^[A-Z]$/.test(t) && !/^row/i.test(t),
      );
      expect(unknownTokens).toEqual([]);

      // Verify GIS orientation bearing is cited accurately
      expect(post.content).toContain(`${stadium.orientation}° ± 1°`);

      // Verify exact start-time table counts & percentages match computeMlbSsrShadeSummary
      for (const w of summary.windows) {
        const pct = Math.round((w.shadedCount / w.totalRated) * 100);
        const expectedCell = `**${pct}%** (${w.shadedCount} of ${w.totalRated})`;
        expect(post.content).toContain(expectedCell);
      }

      // Verify April 15, July 15, September 15 1:05 PM NREL solar altitudes match engine
      const seasonalDates = [
        { label: 'April 15 (1:05 PM)', date: '2026-04-15' },
        { label: 'July 15 (1:05 PM)', date: '2026-07-15' },
        { label: 'September 15 (1:05 PM)', date: '2026-09-15' },
      ];
      for (const { label, date } of seasonalDates) {
        const res = parkGameShade(
          stadium,
          sections,
          stadiumLocalToUTC(date, '13:05', stadium.timezone),
          precisionDeg,
        );
        const alt0 = res.sun[0].altitudeDeg.toFixed(1);
        const alt150 = res.sun[5].altitudeDeg.toFixed(1);
        const line = post.content.split('\n').find((l) => l.includes(label));
        expect(line).toBeDefined();
        expect(line).toContain(`${alt0}° altitude`);
        expect(line).toContain(`${alt150}°`);
      }

      // Verify July 15 7:05 PM full-bowl shade timing (all fan sections shaded by 4th or 6th inning)
      const nightRes = parkGameShade(
        stadium,
        sections,
        stadiumLocalToUTC('2026-07-15', '19:05', stadium.timezone),
        precisionDeg,
      );
      const fanNight = nightRes.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair');
      const allShadedAt60 = fanNight.every((s) => s.samples[2].status === 'shaded'); // 60m = 4th inning
      const allShadedAt90 = fanNight.every((s) => s.samples[3].status === 'shaded'); // 90m = 6th inning
      if (allShadedAt60) {
        expect(post.content).toMatch(/100%.*4th inning/i);
      } else {
        expect(allShadedAt90).toBe(true);
        expect(post.content).toMatch(/100%.*6th inning/i);
      }
    },
  );

  it('verifies flagship concrete tier claims against parkGameShade across all 8 parks', async () => {
    const checkTierAllStatus = async (
      stadiumId: string,
      date: string,
      time: string,
      tierKey: string,
      expectedStatus: 'shaded' | 'sun',
      filterFn?: (sectionId: string) => boolean,
    ) => {
      const stadium = MLB_STADIUMS.find((s) => s.id === stadiumId)!;
      const sections = await getStadiumSections(stadiumId, 'MLB');
      const res = parkGameShade(
        stadium,
        sections,
        stadiumLocalToUTC(date, time, stadium.timezone),
        getOrientationPrecision(stadiumId),
      );
      const matched = res.sections.filter(
        (s) => s.tier === tierKey && (!filterFn || filterFn(s.sectionId)),
      );
      expect(matched.length).toBeGreaterThan(0);
      const wrong = matched
        .filter((s) => s.samples.some((x) => x.status !== expectedStatus))
        .map((s) => s.sectionId);
      expect(wrong).toEqual([]);
    };

    // Dodger Stadium: Club level (17) shaded all game at 1:05 PM & 4:05 PM; Baseline Club & Pavilions sun all game at 1:05 PM
    await checkTierAllStatus('dodgers', '2026-07-15', '13:05', 'club', 'shaded');
    await checkTierAllStatus('dodgers', '2026-07-15', '16:05', 'club', 'shaded');
    await checkTierAllStatus('dodgers', '2026-07-15', '13:05', 'baselineClub', 'sun');
    await checkTierAllStatus('dodgers', '2026-07-15', '13:05', 'pavilion', 'sun');

    // Wrigley Field: Upper 300s (28) & 400s (26) shaded all game at 1:05 PM; Club boxes, Front boxes, Bleachers sun all game
    await checkTierAllStatus('cubs', '2026-07-15', '13:05', 'upperBox', 'shaded');
    await checkTierAllStatus('cubs', '2026-07-15', '13:05', 'upperReserved', 'shaded');
    await checkTierAllStatus('cubs', '2026-07-15', '13:05', 'clubBox', 'sun');
    await checkTierAllStatus('cubs', '2026-07-15', '13:05', 'box', 'sun');
    await checkTierAllStatus('cubs', '2026-07-15', '13:05', 'bleachers', 'sun');

    // Oracle Park: 1B Club (202-211) shaded all game at 1:05 PM; ALL Club (32) shaded all game at 4:05 PM; Bleachers & Arcade sun all game at 1:05 & 4:05 PM
    await checkTierAllStatus('giants', '2026-07-15', '13:05', 'club', 'shaded', (id) => Number(id) >= 202 && Number(id) <= 211);
    await checkTierAllStatus('giants', '2026-07-15', '16:05', 'club', 'shaded');
    await checkTierAllStatus('giants', '2026-07-15', '13:05', 'bleachers', 'sun');
    await checkTierAllStatus('giants', '2026-07-15', '16:05', 'arcade', 'sun');

    // Petco Park: 3B Terrace (212-222 even) shaded all game at 1:05 & 4:05 PM; LF Lower (126-134 even) & LF Reserved (226-230) shaded all game at 4:05 PM; Field VIP & RF Lower sun all game at 1:05 PM
    await checkTierAllStatus('padres', '2026-07-15', '13:05', 'terrace', 'shaded', (id) => Number(id) % 2 === 0);
    await checkTierAllStatus('padres', '2026-07-15', '16:05', 'leftLower', 'shaded');
    await checkTierAllStatus('padres', '2026-07-15', '16:05', 'leftReserved', 'shaded');
    await checkTierAllStatus('padres', '2026-07-15', '13:05', 'fieldVip', 'sun');
    await checkTierAllStatus('padres', '2026-07-15', '13:05', 'rightLower', 'sun');

    // Coors Field: 3B Club (234-247) & U332/U336/U340/U344 shaded all game at 1:05 & 4:05 PM; Rockpile, Left stands, Reserve OF sun all game at 1:05 PM
    await checkTierAllStatus('rockies', '2026-07-15', '13:05', 'club', 'shaded', (id) => /^\d+$/.test(id) && Number(id) >= 234);
    await checkTierAllStatus('rockies', '2026-07-15', '16:05', 'club', 'shaded', (id) => /^\d+$/.test(id) && Number(id) >= 234);
    await checkTierAllStatus('rockies', '2026-07-15', '13:05', 'upperBack', 'shaded', (id) => ['U332', 'U336', 'U340', 'U344'].includes(id));
    await checkTierAllStatus('rockies', '2026-07-15', '13:05', 'rockpile', 'sun');
    await checkTierAllStatus('rockies', '2026-07-15', '13:05', 'leftStands', 'sun');
    await checkTierAllStatus('rockies', '2026-07-15', '13:05', 'rightReserve', 'sun');

    // Camden Yards: All Terrace (29) & Terrace behind home (6) shaded all game at 1:05 PM; RF corner & RF bleachers sun all game at 1:05 & 4:05 PM
    await checkTierAllStatus('orioles', '2026-07-15', '13:05', 'terrace', 'shaded');
    await checkTierAllStatus('orioles', '2026-07-15', '13:05', 'terraceHome', 'shaded');
    await checkTierAllStatus('orioles', '2026-07-15', '13:05', 'rightCorner', 'sun');
    await checkTierAllStatus('orioles', '2026-07-15', '13:05', 'bleachers', 'sun');

    // Citi Field: Excelsior 312-333 shaded all game at 1:05 PM; 3B Sterling (226-239) shaded all game at 4:05 PM; Field boxes & RF (140-143) sun all game at 1:05 PM
    await checkTierAllStatus('mets', '2026-07-15', '13:05', 'excelsior', 'shaded', (id) => Number(id) >= 312 && Number(id) <= 333);
    await checkTierAllStatus('mets', '2026-07-15', '16:05', 'sterling', 'shaded', (id) => Number(id) >= 226 && Number(id) <= 239);
    await checkTierAllStatus('mets', '2026-07-15', '13:05', 'fieldBox', 'sun');
    await checkTierAllStatus('mets', '2026-07-15', '13:05', 'rightOutfield', 'sun');

    // Citizens Bank Park: 200-level 220-237 & Terrace 418-430 shaded all game at 1:05 PM; Dugout boxes, LF 200s, Rooftop bleachers sun all game at 1:05 PM
    await checkTierAllStatus('phillies', '2026-07-15', '13:05', 'twoHundred', 'shaded', (id) => Number(id) >= 220 && Number(id) <= 237);
    await checkTierAllStatus('phillies', '2026-07-15', '13:05', 'terrace', 'shaded', (id) => Number(id) >= 418 && Number(id) <= 430);
    await checkTierAllStatus('phillies', '2026-07-15', '13:05', 'dugoutBox', 'sun');
    await checkTierAllStatus('phillies', '2026-07-15', '13:05', 'leftField200', 'sun');
    await checkTierAllStatus('phillies', '2026-07-15', '13:05', 'bleachers', 'sun');
  });
});
