import { expect, test } from '@playwright/test';

test.describe('MLB shade trust boundary (production runtime)', () => {
  test('renders real shade confidence and source-review disclosures without browser failures', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') consoleErrors.push(message.text());
    });
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) {
        failedResponses.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto('/stadium/padres');
    await page.waitForLoadState('networkidle');

    await expect(page.locator('body')).toContainText('Petco Park');

    // SSR shade summary table communicates model methodology and section confidence levels.
    const ssrSummaryHeading = page.locator('#ssr-shade-summary-title');
    await expect(ssrSummaryHeading).toBeVisible();
    await expect(ssrSummaryHeading).toContainText('Shaded seats at Petco Park by game start time');
    await expect(page.locator('table th', { hasText: 'Confidence' })).toBeVisible();
    await expect(page.locator('main a[href="/how-it-works"]').first()).toBeVisible();

    // Interactive ShadeFinder explains what confidence ratings mean without claiming exact row certainty.
    await expect(
      page.getByText(/Confidence is how sure we are: High means the answer holds even if our ballpark measurements are a little off\./i),
    ).toBeVisible();

    // Provenance footer discloses section source review date (never claims shade geometry is verified).
    const provenance = page.locator('.shade-data-verified');
    await expect(provenance).toBeVisible();
    await expect(provenance).toContainText('Section source last reviewed:');
    await expect(provenance.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);

    // Guard against unvalidated precision claims leaking onto stadium pages.
    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toMatch(/guaranteed shade|highly accurate shade|shows you exactly which/i);

    const runtimeState = await page.evaluate(() => ({
      bodyHasContent: document.body.innerText.trim().length > 0,
      errorOverlay: Boolean(document.querySelector(
        '[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay',
      )),
    }));
    expect(runtimeState).toEqual({ bodyHasContent: true, errorOverlay: false });
    expect(pageErrors).toEqual([]);
    expect(consoleErrors, failedResponses.join('\n')).toEqual([]);
    expect(failedResponses).toEqual([]);
  });

  test('withholds precise 2D and 3D API payloads for every unvalidated park', async ({ request }) => {
    for (const query of [
      'date=2026-08-07&time=13:10',
      'date=2026-08-07&time=13:10&use3d=true',
    ]) {
      const response = await request.get(`/api/stadium/padres/rows/shade?${query}`);
      expect(response.status()).toBe(409);
      expect(response.headers()['cache-control']).toBe('no-store');

      const body = await response.json();
      expect(body).toMatchObject({
        publicationState: 'withheld',
        stadium: { id: 'padres', name: 'Petco Park' },
        confidence: {
          observationValidation: 'not-started',
          publicationBlockers: expect.any(Array),
        },
      });
      expect(body.confidence.publicationBlockers.length).toBeGreaterThan(0);
      expect(body).not.toHaveProperty('sections');
      expect(body).not.toHaveProperty('rows');
    }

    const invalidRequest = await request.get(
      '/api/stadium/padres/rows/shade?date=2026-08-07&time=13:10&typo=true',
    );
    expect(invalidRequest.status()).toBe(400);
    await expect(invalidRequest.json()).resolves.toMatchObject({
      code: 'UNKNOWN_PARAMETER',
      unknownParams: ['typo'],
    });
  });
});
