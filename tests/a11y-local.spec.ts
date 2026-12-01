import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility Tests (Local)', () => {
  test('homepage passes axe accessibility checks', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    
    if (accessibilityScanResults.violations.length > 0) {
      console.log('Accessibility violations on homepage:');
      accessibilityScanResults.violations.forEach(violation => {
        console.log(`\n${violation.id}: ${violation.description}`);
        console.log(`Impact: ${violation.impact}`);
        console.log(`Help: ${violation.help}`);
        violation.nodes.forEach(node => {
          console.log(`  - ${node.target}`);
        });
      });
    }
    
    expect(accessibilityScanResults.violations).toEqual([]);
  });

  test('color contrast on key pages', async ({ page }) => {
    const criticalPaths = [
      '/',
      '/stadiums',
      '/league/mlb',
      '/seats-shade-finder',
      '/guide',
      '/faq'
    ];

    for (const path of criticalPaths) {
      await test.step(`Testing contrast on ${path}`, async () => {
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        
        const results = await new AxeBuilder({ page })
          .withRules(['color-contrast'])
          .analyze();
        
        if (results.violations.length > 0) {
          console.log(`\nColor contrast violations on ${path}:`);
          results.violations.forEach(violation => {
            violation.nodes.forEach(node => {
              console.log(`  - Element: ${node.target}`);
              const match = node.failureSummary?.match(/contrast ratio of ([\d.]+)/);
              if (match) {
                console.log(`    Current ratio: ${match[1]} (needs 4.5:1 for normal text, 3:1 for large text)`);
              }
            });
          });
        }
        
        expect(results.violations, `Color contrast violations on ${path}`).toEqual([]);
      });
    }
  });

  test('navigation landmarks exist', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Check for proper landmarks
    const landmarks = await page.evaluate(() => {
      return {
        hasNav: document.querySelector('nav') !== null,
        hasMain: document.querySelector('main') !== null,
        hasHeader: document.querySelector('header') !== null || document.querySelector('[role="banner"]') !== null,
        hasFooter: document.querySelector('footer') !== null || document.querySelector('[role="contentinfo"]') !== null
      };
    });
    
    expect(landmarks.hasNav, 'Page should have navigation landmark').toBeTruthy();
    expect(landmarks.hasMain, 'Page should have main landmark').toBeTruthy();
  });

  test('form labels and ARIA on contact page', async ({ page }) => {
    await page.goto('/contact');
    await page.waitForLoadState('networkidle');
    
    const results = await new AxeBuilder({ page })
      .withRules(['label', 'aria-allowed-attr', 'aria-required-attr', 'aria-valid-attr'])
      .analyze();
    
    if (results.violations.length > 0) {
      console.log('Form accessibility violations:');
      results.violations.forEach(violation => {
        console.log(`- ${violation.id}: ${violation.help}`);
      });
    }
    
    expect(results.violations).toEqual([]);
  });

  test('focus indicators visible', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const focusedElements: Array<{ descriptor: string; hasVisibleIndicator: boolean }> = [];

    // Tab through first five keyboard-focusable controls and assert each renders a real focus ring.
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');

      const info = await page.evaluate(() => {
        const activeElement = document.activeElement as HTMLElement | null;
        if (!activeElement || activeElement === document.body) {
          return { descriptor: 'document.body', hasVisibleIndicator: false };
        }

        const styles = window.getComputedStyle(activeElement);
        const outlineWidth = parseFloat(styles.outlineWidth || '0');
        const hasOutline = styles.outlineStyle !== 'none' && outlineWidth > 0 && styles.outlineColor !== 'rgba(0, 0, 0, 0)';
        const hasBoxShadow = styles.boxShadow !== 'none' && styles.boxShadow !== '';

        const tag = activeElement.tagName.toLowerCase();
        const cls = typeof activeElement.className === 'string' && activeElement.className.trim()
          ? `.${activeElement.className.trim().split(/\s+/).join('.')}`
          : '';
        return {
          descriptor: `${tag}${cls} ("${(activeElement.textContent || activeElement.getAttribute('aria-label') || '').trim().slice(0, 30)}")`,
          hasVisibleIndicator: hasOutline || hasBoxShadow,
        };
      });

      focusedElements.push(info);
      expect(
        info.hasVisibleIndicator,
        `Tab stop #${i + 1} (${info.descriptor}) must show a visible keyboard focus outline or box-shadow`,
      ).toBe(true);
    }

    expect(focusedElements.length).toBe(5);
  });

  test('OS dark mode preserves readable contrast on homepage and stadium pages', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });

    for (const path of ['/', '/stadium/yankees']) {
      await test.step(`Checking OS dark-mode contrast on ${path}`, async () => {
        await page.goto(path);
        await page.waitForLoadState('networkidle');

        const colorScheme = await page.evaluate(() => window.getComputedStyle(document.documentElement).colorScheme);
        expect(colorScheme).toContain('light');

        const results = await new AxeBuilder({ page })
          .withRules(['color-contrast'])
          .analyze();

        expect(results.violations, `OS dark mode contrast violations on ${path}`).toEqual([]);
      });
    }
  });

  test('mobile viewport passes axe-core and nav drawer enforces inert + Escape close', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const accessibilityScanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(accessibilityScanResults.violations, 'Mobile WCAG 2A/2AA violations on /').toEqual([]);

    const drawer = page.locator('#site-nav-drawer');
    const hamburger = page.locator('button.hamburger-menu');
    await expect(drawer).toHaveAttribute('aria-hidden', 'true');
    await expect(hamburger).toHaveAttribute('aria-expanded', 'false');

    const closedInert = await drawer.evaluate((el) => Boolean((el as HTMLElement & { inert?: boolean }).inert));
    expect(closedInert, 'Closed mobile nav drawer must be inert').toBe(true);

    // Tabbing while drawer is closed must never leak focus into hidden drawer links.
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      const leakedIntoDrawer = await page.evaluate(() => {
        const navDrawer = document.getElementById('site-nav-drawer');
        return Boolean(navDrawer && document.activeElement && navDrawer.contains(document.activeElement));
      });
      expect(leakedIntoDrawer, `Tab #${i + 1} leaked focus into closed #site-nav-drawer`).toBe(false);
    }

    // Open mobile drawer -> becomes non-inert and focuses close button.
    await hamburger.click();
    await expect(drawer).toHaveAttribute('aria-hidden', 'false');
    await expect(hamburger).toHaveAttribute('aria-expanded', 'true');
    const openInert = await drawer.evaluate((el) => Boolean((el as HTMLElement & { inert?: boolean }).inert));
    expect(openInert, 'Open mobile nav drawer must not be inert').toBe(false);
    await expect(drawer.locator('button.mobile-menu-close')).toBeFocused();

    // Press Escape -> closes drawer, restores inert, and returns focus to hamburger toggle.
    await page.keyboard.press('Escape');
    await expect(drawer).toHaveAttribute('aria-hidden', 'true');
    await expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    const reclosedInert = await drawer.evaluate((el) => Boolean((el as HTMLElement & { inert?: boolean }).inert));
    expect(reclosedInert, 'Re-closed mobile nav drawer must be inert again').toBe(true);
    await expect(hamburger).toBeFocused();
  });

  test('/seats-shade-finder supports keyboard arrow switching between Real Games and Custom Time', async ({ page }) => {
    await page.goto('/seats-shade-finder?venue=lambeau-field');
    await page.waitForLoadState('networkidle');

    const gamesTab = page.getByRole('tab', { name: /Real Games/i });
    const customTab = page.getByRole('tab', { name: /Custom Time/i });
    await expect(gamesTab).toBeVisible();
    await expect(customTab).toBeVisible();

    await gamesTab.focus();
    await expect(gamesTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#games-panel')).toBeVisible();
    await expect(page.locator('#games-panel')).toHaveAttribute('aria-labelledby', 'games-tab');

    // ArrowRight switches to Custom Time tab and moves focus + tabpanel.
    await page.keyboard.press('ArrowRight');
    await expect(customTab).toHaveAttribute('aria-selected', 'true');
    await expect(customTab).toBeFocused();
    await expect(gamesTab).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#custom-panel')).toBeVisible();
    await expect(page.locator('#custom-panel')).toHaveAttribute('aria-labelledby', 'custom-tab');

    // ArrowLeft switches back to Real Games tab and moves focus + tabpanel.
    await page.keyboard.press('ArrowLeft');
    await expect(gamesTab).toHaveAttribute('aria-selected', 'true');
    await expect(gamesTab).toBeFocused();
    await expect(customTab).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#games-panel')).toBeVisible();
    await expect(page.locator('#games-panel')).toHaveAttribute('aria-labelledby', 'games-tab');
  });

  test('heading hierarchy', async ({ page }) => {
    await page.goto('/guide');
    await page.waitForLoadState('networkidle');
    
    const headingIssues = await page.evaluate(() => {
      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'));
      const issues: string[] = [];
      let lastLevel = 0;
      
      headings.forEach((h, i) => {
        const level = parseInt(h.tagName[1]);
        
        // Check for multiple h1s
        if (level === 1 && i > 0 && headings.filter(h => h.tagName === 'H1').length > 1) {
          issues.push('Multiple H1 tags found');
        }
        
        // Check for skipped levels
        if (lastLevel > 0 && level > lastLevel + 1) {
          issues.push(`Heading level skipped: H${lastLevel} → H${level}`);
        }
        
        lastLevel = level;
      });
      
      return issues;
    });
    
    if (headingIssues.length > 0) {
      console.log('Heading hierarchy issues:', headingIssues);
    }
    
    expect(headingIssues).toEqual([]);
  });
});