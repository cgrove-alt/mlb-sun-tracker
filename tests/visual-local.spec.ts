import { test, expect } from '@playwright/test';

// The site header is fixed to the top of the window. Every page must start
// below it, at desktop and phone widths, or its first lines are hidden.
test.describe('Page content starts below the fixed header (Local)', () => {
  const paths = [
    '/',
    '/stadium/yankees',
    '/stadium/dodgers',
    '/stadium/metlife-stadium-giants',
    '/stadium/las-vegas-aviators',
    '/stadiums',
    '/seats-shade-finder',
    '/league/mlb',
    '/league/nfl',
    '/guide',
    '/guide/best-shaded-seats-mlb',
    '/blog',
    '/faq',
    '/how-it-works',
    '/contact',
    '/privacy',
    '/terms',
    '/accessibility',
  ];

  for (const path of paths) {
    test(`${path} starts below the header`, async ({ page }) => {
      test.setTimeout(120_000);
      for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
        await page.setViewportSize(viewport);
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const { headerBottom, first } = await page.evaluate(() => {
          const header = document.querySelector('.sticky-top-nav');
          const main = document.querySelector('#main-content');
          const walker = document.createTreeWalker(main!, NodeFilter.SHOW_TEXT, {
            acceptNode: (n) => (n.textContent!.trim().length > 1 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP),
          });
          let node: Node | null;
          while ((node = walker.nextNode())) {
            const el = node.parentElement!;
            const style = getComputedStyle(el);
            if (style.display === 'none' || style.visibility === 'hidden' || el.closest('.sr-only')) continue;
            const box = el.getBoundingClientRect();
            if (box.width <= 1 || box.height <= 1) continue;
            return {
              headerBottom: header!.getBoundingClientRect().bottom,
              first: { text: node.textContent!.trim().slice(0, 40), top: box.top },
            };
          }
          return { headerBottom: header!.getBoundingClientRect().bottom, first: null };
        });
        expect(first, `${path} has no visible text`).not.toBeNull();
        // The header's 1 px bottom border may touch the content's first pixel.
        expect(
          first!.top,
          `${path} at ${viewport.width}px: "${first!.text}" starts at ${Math.round(first!.top)}px, under the header (bottom ${Math.round(headerBottom)}px)`,
        ).toBeGreaterThanOrEqual(headerBottom - 1);
      }
    });
  }
});

test.describe('Visual Overflow Tests (Local)', () => {
  test('no horizontal overflow at mobile viewport', async ({ page }) => {
    const paths = [
      '/',
      '/league/mlb',
      '/league/nfl',
      '/league/milb',
      '/seats-shade-finder',
      '/stadiums',
      '/guide',
      '/faq',
      '/blog',
      '/contact',
      '/privacy',
      '/terms',
      '/guide/how-to-find-shaded-seats',
      '/guide/best-shaded-seats-mlb',
      '/guide/avoid-sun-baseball-games',
      '/stadium/yankees',
      '/stadium/dodgers'
    ];

    for (const path of paths) {
      await test.step(`Testing ${path}`, async () => {
        await page.goto(path);
        
        // Test at minimum mobile viewport (360px)
        await page.setViewportSize({ width: 360, height: 800 });
        
        // Wait for page to be fully loaded
        await page.waitForLoadState('networkidle');
        
        // Check for horizontal overflow
        const hasHorizontalOverflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > document.documentElement.clientWidth;
        });
        
        if (hasHorizontalOverflow) {
          // Take screenshot for debugging
          await page.screenshot({ 
            path: `test-results/overflow-${path.replace(/\//g, '-')}-360px.png`,
            fullPage: true 
          });
        }
        
        expect(hasHorizontalOverflow, `Page ${path} has horizontal overflow at 360px width`).toBeFalsy();
        
        // Also test at common mobile breakpoints
        const breakpoints = [375, 390, 414]; // iPhone sizes
        
        for (const width of breakpoints) {
          await page.setViewportSize({ width, height: 800 });
          const overflow = await page.evaluate(() => {
            return document.documentElement.scrollWidth > document.documentElement.clientWidth;
          });
          
          if (overflow) {
            await page.screenshot({ 
              path: `test-results/overflow-${path.replace(/\//g, '-')}-${width}px.png`,
              fullPage: true 
            });
          }
          
          expect(overflow, `Page ${path} has horizontal overflow at ${width}px width`).toBeFalsy();
        }
      });
    }
  });

  test('no text overflow in cards and headers', async ({ page }) => {
    await page.goto('/stadiums');
    await page.setViewportSize({ width: 360, height: 800 });
    
    await page.waitForLoadState('networkidle');
    
    // Check that all text elements are properly contained
    const textOverflow = await page.evaluate(() => {
      const elements = document.querySelectorAll('h1, h2, h3, p, .card, .rounded-xl');
      let hasOverflow = false;
      let overflowElements: string[] = [];
      
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.width > window.innerWidth) {
          hasOverflow = true;
          overflowElements.push(`${el.tagName}.${el.className}: ${rect.width}px > ${window.innerWidth}px`);
        }
      });
      
      return { hasOverflow, overflowElements };
    });
    
    if (textOverflow.hasOverflow) {
      console.log('Elements with overflow:', textOverflow.overflowElements);
      await page.screenshot({ path: 'test-results/text-overflow-stadiums.png', fullPage: true });
    }
    
    expect(textOverflow.hasOverflow).toBeFalsy();
  });
});