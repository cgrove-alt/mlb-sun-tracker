import { test, expect } from '@playwright/test';

// Guards the SEO strengths in the HTML the server sends, before any
// JavaScript runs: one H1 that names the page, valid JSON-LD, a canonical
// URL, and content that isn't parked in a hidden streaming placeholder
// (a loading.tsx on a prebuilt route did that, so the content painted up
// to 300 ms late).
const PAGES: Array<{ path: string; h1: string; text?: string }> = [
  { path: '/', h1: 'Will your seats be in the shade?' },
  { path: '/stadium/yankees', h1: 'Yankee Stadium', text: 'Shade for your game' },
  { path: '/stadium/metlife-stadium-jets', h1: 'MetLife Stadium (Jets)' },
  { path: '/stadium/las-vegas-aviators', h1: 'Las Vegas Ballpark' },
  { path: '/league/mlb', h1: 'Major League Baseball Stadium Shade Guide' },
  { path: '/stadiums', h1: 'All Stadium Sun Guides' },
  { path: '/blog', h1: 'The Shadium Blog' },
  { path: '/blog/complete-guide-shaded-seats-yankee-stadium', h1: 'Shaded Seats at Yankee Stadium: Where the Sun Hits', text: 'The short answer' },
  { path: '/faq', h1: 'Frequently Asked Questions' },
];

const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"');

const extractMeta = (html: string, property: string): string | undefined => {
  const propFirst = new RegExp(`<meta[^>]+property="${property}"[^>]+content="([^"]+)"`, 'i');
  const contentFirst = new RegExp(`<meta[^>]+content="([^"]+)"[^>]+property="${property}"`, 'i');
  const raw = html.match(propFirst)?.[1] ?? html.match(contentFirst)?.[1];
  return raw ? decode(raw) : undefined;
};

test.describe('Server-rendered SEO basics (local)', () => {
  for (const { path, h1, text } of PAGES) {
    test(`${path} ships one H1, JSON-LD and a canonical in its HTML`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status()).toBe(200);
      const html = await res.text();

      const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => decode(m[0].replace(/<[^>]+>/g, '').trim()));
      expect(h1s).toEqual([h1]);

      const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
      expect(ldBlocks.length).toBeGreaterThan(0);
      for (const block of ldBlocks) expect(() => JSON.parse(block)).not.toThrow();

      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      expect(canonical).toBe(`https://theshadium.com${path === '/' ? '' : path}`);

      expect(html).not.toMatch(/<div hidden id="S:/);
      if (text) expect(html).toContain(text);
    });
  }

  test('MLB SSR HTML (/stadium/yankees) ships non-empty shaded-section table data before JS runs', async ({ request }) => {
    const res = await request.get('/stadium/yankees');
    expect(res.status()).toBe(200);
    const html = await res.text();
    const plainHtml = html.replace(/<!--[\s\S]*?-->/g, '');

    expect(plainHtml).toContain('Shaded seats at Yankee Stadium by game start time');
    expect(plainHtml).toContain('<table');
    expect(plainHtml).toContain('Most-Shaded Sections by Tier');
    expect(plainHtml).toContain('1:05 PM');
    expect(plainHtml).toContain('4:05 PM');
    expect(plainHtml).toContain('7:05 PM');

    const tbodyMatch = plainHtml.match(/<tbody[\s>][\s\S]*?<\/tbody>/i);
    expect(tbodyMatch, 'SSR HTML must include a populated <tbody> for start-time shade rows').not.toBeNull();
    const tbodyText = decode(tbodyMatch![0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
    expect(tbodyText).toContain('Sec.');
    expect(tbodyText).not.toMatch(/Loading games|Working out the shade/i);

    const rowCount = [...tbodyMatch![0].matchAll(/<tr[\s>]/gi)].length;
    expect(rowCount).toBe(3);
  });

  test('distinct routes emit unique og:url and og:image tags', async ({ request }) => {
    const targets = [
      { path: '/', expectedUrl: 'https://theshadium.com', expectedImageFragment: '/opengraph-image' },
      { path: '/stadium/yankees', expectedUrl: 'https://theshadium.com/stadium/yankees', expectedImageFragment: '/stadium/yankees/opengraph-image' },
      { path: '/stadium/dodgers', expectedUrl: 'https://theshadium.com/stadium/dodgers', expectedImageFragment: '/stadium/dodgers/opengraph-image' },
    ];

    const ogUrls = new Set<string>();
    const ogImages = new Set<string>();

    for (const target of targets) {
      const res = await request.get(target.path);
      expect(res.status()).toBe(200);
      const html = await res.text();

      const ogUrl = extractMeta(html, 'og:url');
      const ogImage = extractMeta(html, 'og:image');

      expect(ogUrl, `Missing or mismatched og:url on ${target.path}`).toBe(target.expectedUrl);
      expect(ogImage, `Missing og:image on ${target.path}`).toBeTruthy();
      expect(ogImage!).toContain(target.expectedImageFragment);

      ogUrls.add(ogUrl!);
      ogImages.add(ogImage!);
    }

    expect(ogUrls.size).toBe(targets.length);
    expect(ogImages.size).toBe(targets.length);
  });

  test('/stadiums?q=yankee initializes search and filters matching venues', async ({ page }) => {
    await page.goto('/stadiums?q=yankee');
    await page.waitForLoadState('networkidle');

    const searchInput = page.locator('#stadiums-directory-search');
    await expect(searchInput).toBeVisible();
    await expect(searchInput).toHaveValue('yankee');

    const resultsPanel = page.locator('[aria-live="polite"]');
    await expect(resultsPanel).toBeVisible();
    await expect(resultsPanel).toContainText('Yankee Stadium');
    await expect(resultsPanel.locator('a[href="/stadium/yankees"]')).toBeVisible();
    await expect(resultsPanel).not.toContainText('Fenway Park');
  });
});
