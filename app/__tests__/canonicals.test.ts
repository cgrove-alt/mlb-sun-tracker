/**
 * Every static page tells search engines its own URL. A page without a
 * canonical can be indexed under tracking-parameter variants of its URL.
 */
import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

const appDir = path.join(__dirname, '..');

function staticRoutes(dir: string, route = ''): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('[') || entry.name.startsWith('_') || entry.name === '__tests__' || entry.name === 'api') continue;
    found.push(...staticRoutes(path.join(dir, entry.name), `${route}/${entry.name}`));
  }
  if (fs.existsSync(path.join(dir, 'page.tsx'))) found.push(route || '/');
  return found;
}

function loadRouteMetadata(route: string): Metadata | undefined {
  const dir = path.join(appDir, route);
  for (const file of ['page.tsx', 'layout.tsx']) {
    const fullPath = path.join(dir, file);
    if (!fs.existsSync(fullPath)) continue;
    const mod = require(fullPath);
    if (mod.metadata) return mod.metadata as Metadata;
  }
  return undefined;
}

describe('canonical tags', () => {
  const routes = staticRoutes(appDir);

  it('finds the static pages', () => {
    expect(routes).toEqual(expect.arrayContaining(['/', '/stadiums', '/privacy', '/terms', '/contact', '/cookies']));
  });

  it.each(routes)('%s declares its own canonical URL', (route) => {
    const meta = loadRouteMetadata(route);
    const canonical = meta?.alternates?.canonical;
    const actual = typeof canonical === 'string' ? canonical : canonical?.toString();
    const expectedNoSlash = `https://theshadium.com${route === '/' ? '' : route}`;
    const expectedWithSlash = `https://theshadium.com${route === '/' ? '/' : route}`;
    expect([expectedNoSlash, expectedWithSlash]).toContain(actual);
  });

  const CORE_SEO_ROUTES = [
    '/',
    '/stadiums',
    '/seats-shade-finder',
    '/faq',
    '/how-it-works',
    '/guide',
    '/guide/best-shaded-seats-mlb',
    '/guide/how-to-find-shaded-seats',
    '/guide/avoid-sun-baseball-games',
    '/blog',
  ];

  it.each(CORE_SEO_ROUTES)('%s declares unique OpenGraph and Twitter metadata (no homepage leakage)', (route) => {
    const meta = loadRouteMetadata(route);
    expect(meta?.title).toBeTruthy();
    expect(meta?.description).toBeTruthy();
    expect(meta?.openGraph?.url).toBe(route === '/' ? 'https://theshadium.com/' : `https://theshadium.com${route}`);
    expect(meta?.openGraph?.title).toBeTruthy();
    expect(meta?.twitter?.title).toBeTruthy();
    if (route !== '/') {
      expect(meta?.openGraph?.images).toBeTruthy();
    }
  });
});
