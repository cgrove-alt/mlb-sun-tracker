const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { execFileSync } = require('child_process');

const repoRoot = path.join(__dirname, '..');
const publicDir = path.join(repoRoot, 'public');
const baseUrl = 'https://theshadium.com';
const today = new Date().toISOString().split('T')[0];

// Read venues from unifiedVenues.ts
const unifiedVenuesPath = path.join(repoRoot, 'src/data/unifiedVenues.ts');
const unifiedVenuesContent = fs.readFileSync(unifiedVenuesPath, 'utf-8');

const venuesMatch = unifiedVenuesContent.match(
  /export const ALL_UNIFIED_VENUES: UnifiedVenue\[\] = (\[[\s\S]*?\]);/,
);
if (!venuesMatch) {
  console.error('Could not parse venues from unifiedVenues.ts');
  process.exit(1);
}

const venuesArray = eval(venuesMatch[1]);

const mlbVenues = venuesArray.filter((v) => v.league === 'MLB');
const nflVenues = venuesArray.filter((v) => v.league === 'NFL');
const milbVenues = venuesArray.filter((v) => v.league === 'MiLB');

// Read SHADE_DATA_VERIFIED_ISO as fallback provenance date
const shadeVerifiedSrc = fs.readFileSync(
  path.join(repoRoot, 'src/data/shadeDataVerified.ts'),
  'utf-8',
);
const shadeVerifiedMatch = shadeVerifiedSrc.match(
  /SHADE_DATA_VERIFIED_ISO\s*=\s*['"](\d{4}-\d{2}-\d{2})['"]/,
);
const shadeDataVerifiedIso = shadeVerifiedMatch ? shadeVerifiedMatch[1] : today;

// Parse MLB per-venue provenance dates directly from TypeScript data sources
// so template edits in app/stadium/[stadiumId] never reset all 182 venues together.
function parseMlbSectionProvenanceDates() {
  const src = fs.readFileSync(
    path.join(repoRoot, 'src/data/stadiumSectionProvenance.ts'),
    'utf-8',
  );
  const defaultMatch = src.match(/const reviewedOn = ['"](\d{4}-\d{2}-\d{2})['"];/);
  const defaultDate = defaultMatch ? defaultMatch[1] : undefined;
  const dates = new Map();
  for (const line of src.split('\n')) {
    const idMatch = line.match(/stadiumId:\s*['"]([a-z0-9-]+)['"]/);
    if (!idMatch) continue;
    const explicit = line.match(/reviewedOn:\s*['"](\d{4}-\d{2}-\d{2})['"]/);
    if (explicit) {
      dates.set(idMatch[1], explicit[1]);
    } else if (defaultDate && /\breviewedOn\b/.test(line)) {
      dates.set(idMatch[1], defaultDate);
    }
  }
  return dates;
}

function parseMlbStructureDates() {
  const src = fs.readFileSync(
    path.join(repoRoot, 'src/data/stadiumStructures.ts'),
    'utf-8',
  );
  const dates = new Map();
  for (const [, id, date] of src.matchAll(
    /stadiumId:\s*'([a-z0-9-]+)'[\s\S]*?reviewedOn:\s*'(\d{4}-\d{2}-\d{2})'/g,
  )) {
    dates.set(id, date);
  }
  return dates;
}

function parseMlbOrientationDates() {
  const src = fs.readFileSync(
    path.join(repoRoot, 'src/data/stadiumOrientationProvenance.ts'),
    'utf-8',
  );
  const dates = new Map();
  for (const line of src.split('\n')) {
    const match = line.match(
      /stadiumId:\s*'([a-z0-9-]+)'[\s\S]*?lastReviewed:\s*'(\d{4}-\d{2}-\d{2})'/,
    );
    if (match) dates.set(match[1], match[2]);
  }
  return dates;
}

const mlbSectionProvenanceDates = parseMlbSectionProvenanceDates();
const mlbStructureDates = parseMlbStructureDates();
const mlbOrientationDates = parseMlbOrientationDates();

// Read published blog posts from content/blog
const blogDir = path.join(repoRoot, 'content/blog');
let blogPosts = [];
try {
  blogPosts = fs
    .readdirSync(blogDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => {
      const fullPath = path.join(blogDir, f);
      const raw = fs.readFileSync(fullPath, 'utf-8');
      const { data } = matter(raw);
      if (data.draft === true) return null; // unpublished: redirects elsewhere
      const slug = f.replace(/\.mdx$/, '');
      const effective = data.dateModified || data.date;
      const dateISO = effective
        ? new Date(effective).toISOString().split('T')[0]
        : new Date(fs.statSync(fullPath).mtime).toISOString().split('T')[0];
      return { slug, lastmod: dateISO, category: data.category || 'general' };
    })
    .filter(Boolean)
    .sort((a, b) => a.slug.localeCompare(b.slug));
} catch (err) {
  console.warn('No blog posts found or error reading them:', err.message);
}

// Core static pages in main sitemap.xml.
// Guides & /blog live exclusively in sitemap-guides.xml (zero duplicates across sub-sitemaps).
// Indexable legal pages (/cookies, /disclaimer, /dmca, /privacy, /terms) are included consistently;
// interactive CCPA/DSAR utility forms (/do-not-sell, /privacy-rights) are noindex, follow and excluded.
const staticPages = [
  '',
  'stadiums',
  'seats-shade-finder',
  'how-it-works',
  'about',
  'faq',
  'attributions',
  'contact',
  'cookies',
  'disclaimer',
  'dmca',
  'privacy',
  'terms',
  'accessibility',
];

const guidePages = [
  'guide',
  'guide/best-shaded-seats-mlb',
  'guide/best-shaded-seats-nfl',
  'guide/mlb-retractable-roof-twilight-glare',
  'guide/how-to-find-shaded-seats',
  'guide/avoid-sun-baseball-games',
  'blog',
];

const leaguePages = ['league/mlb', 'league/nfl', 'league/milb'];

const git = (args) => execFileSync('git', args, { cwd: repoRoot, encoding: 'utf-8' }).trim();
let fullHistory = false;
try {
  fullHistory = git(['rev-parse', '--is-shallow-repository']) === 'false';
} catch {
  fullHistory = false;
}

const committedLastmod = new Map();
for (const file of ['sitemap.xml', 'sitemap-stadiums.xml', 'sitemap-guides.xml', 'sitemap-blog.xml']) {
  try {
    const xml = fs.readFileSync(path.join(publicDir, file), 'utf-8');
    for (const [, loc, lastmod] of xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
      committedLastmod.set(loc, lastmod);
    }
  } catch {
    // No committed sitemap yet.
  }
}

/**
 * Extract per-venue YYYY-MM-DD timestamps from single-line venue measurement
 * maps via `git blame --date=short` (fast: 1 git call per file).
 */
function parseBlameVenueDates(relativeFile) {
  const dates = new Map();
  if (!fullHistory) return dates;
  try {
    const out = git(['blame', '--date=short', '--', relativeFile]);
    for (const line of out.split('\n')) {
      const m = line.match(/\(\s*.*?\s+(\d{4}-\d{2}-\d{2})\s+\d+\)\s+'([a-z0-9-]+)':/);
      if (m) dates.set(m[2], m[1]);
    }
  } catch {
    // Fall back gracefully when git history is unavailable.
  }
  return dates;
}

const nflMeasurementDates = parseBlameVenueDates('src/data/nflOrientationMeasurements.ts');
const milbMeasurementDates = parseBlameVenueDates('src/data/milbOrientationMeasurements.ts');

/** Last change to any of `sources` (paths or git pathspecs), as YYYY-MM-DD. */
function sourceDate(loc, sources) {
  if (!fullHistory) return committedLastmod.get(loc);
  try {
    if (git(['status', '--porcelain', '--', ...sources])) return today;
    return git(['log', '-1', '--format=%cs', '--', ...sources]) || committedLastmod.get(loc);
  } catch {
    return committedLastmod.get(loc);
  }
}

const routeFiles = (dir) => `:(glob)${dir}/*.*`;
const pageLoc = (page) => (page === '' ? baseUrl : `${baseUrl}/${page}`);
const newest = (dates) => dates.filter((d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d)).sort().pop();

const urlEntry = (loc, { changefreq = 'weekly', priority = '0.5', lastmod } = {}) => `
  <url>
    <loc>${loc}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

const pageLastmod = (page) => {
  const loc = pageLoc(page);
  if (page !== '' && !fs.existsSync(path.join(repoRoot, 'app', page))) {
    return committedLastmod.get(loc) || today;
  }
  const sources = page === '' ? ['app/page.tsx', 'app/HomePage.tsx'] : [routeFiles(`app/${page}`)];
  return sourceDate(loc, sources) || today;
};

const leagueLastmod = (page) => sourceDate(`${baseUrl}/${page}`, [routeFiles('app/league/[leagueId]')]);

/**
 * Compute per-venue <lastmod> strictly from actual venue data/provenance
 * timestamps — never from shared `app/stadium/[stadiumId]` template files.
 */
function venueLastmod(venueId, league) {
  const loc = `${baseUrl}/stadium/${venueId}`;

  if (league === 'mlb') {
    const candidates = [
      mlbSectionProvenanceDates.get(venueId),
      mlbStructureDates.get(venueId),
      mlbOrientationDates.get(venueId),
    ];
    const sectionFile = `src/data/sections/mlb/${venueId}.ts`;
    if (fullHistory && fs.existsSync(path.join(repoRoot, sectionFile))) {
      candidates.push(sourceDate(loc, [sectionFile]));
    }
    return newest(candidates) || committedLastmod.get(loc) || shadeDataVerifiedIso;
  }

  if (league === 'nfl') {
    const measuredDate = nflMeasurementDates.get(venueId);
    if (measuredDate) return measuredDate;
    return committedLastmod.get(loc) || shadeDataVerifiedIso;
  }

  if (league === 'milb') {
    const measuredDate = milbMeasurementDates.get(venueId);
    if (measuredDate) return measuredDate;
    return committedLastmod.get(loc) || shadeDataVerifiedIso;
  }

  return committedLastmod.get(loc) || shadeDataVerifiedIso;
}

// 1. Main sitemap (core pages + league hubs — no duplicate guide/blog URLs)
let mainSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
const mainDates = [];

staticPages.forEach((page) => {
  const priority = page === '' ? '1.0' : page === 'stadiums' || page === 'seats-shade-finder' ? '0.9' : '0.6';
  const changefreq = page === '' ? 'daily' : 'weekly';
  const lastmod = pageLastmod(page);
  mainDates.push(lastmod);
  mainSitemap += urlEntry(pageLoc(page), { changefreq, priority, lastmod });
});

leaguePages.forEach((page) => {
  const lastmod = leagueLastmod(page);
  mainDates.push(lastmod);
  mainSitemap += urlEntry(`${baseUrl}/${page}`, { changefreq: 'weekly', priority: '0.8', lastmod });
});

mainSitemap += `
</urlset>`;

// 2. Stadiums sitemap (all MLB, NFL, MiLB venues under canonical /stadium/ with per-venue <lastmod>)
let stadiumsSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
const stadiumDates = [];

[
  [mlbVenues.map((v) => v.id), 'mlb', '0.9'],
  [nflVenues.map((v) => v.id), 'nfl', '0.8'],
  [milbVenues.map((v) => v.id), 'milb', '0.7'],
].forEach(([venueIds, league, priority]) => {
  venueIds.forEach((venueId) => {
    const lastmod = venueLastmod(venueId, league);
    stadiumDates.push(lastmod);
    stadiumsSitemap += urlEntry(`${baseUrl}/stadium/${venueId}`, { changefreq: 'weekly', priority, lastmod });
  });
});

stadiumsSitemap += `
</urlset>`;

// 3. Guides sitemap (sole owner of /guide, /guide/*, and /blog)
const newestPost = newest(blogPosts.map((post) => post.lastmod));
const lastmodForGuide = (page) => (page === 'blog' ? newest([pageLastmod(page), newestPost]) : pageLastmod(page));

let guidesSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
const guideDates = [];

guidePages.forEach((page) => {
  const lastmod = lastmodForGuide(page);
  guideDates.push(lastmod);
  guidesSitemap += urlEntry(`${baseUrl}/${page}`, {
    changefreq: page === 'blog' ? 'weekly' : 'monthly',
    priority: '0.8',
    lastmod,
  });
});

guidesSitemap += `
</urlset>`;

// 4. Blog sitemap (published posts; category pages only when > 1 category exists so no thin duplicate of /blog)
let blogSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

blogPosts.forEach(({ slug, lastmod }) => {
  blogSitemap += urlEntry(`${baseUrl}/blog/${slug}`, {
    changefreq: 'monthly',
    priority: '0.7',
    lastmod,
  });
});

const blogCategories = [...new Set(blogPosts.map((post) => post.category))].sort();
const indexedBlogCategories = blogCategories.length > 1 ? blogCategories : [];
indexedBlogCategories.forEach((category) => {
  const lastmod = newest(blogPosts.filter((post) => post.category === category).map((post) => post.lastmod));
  blogSitemap += urlEntry(`${baseUrl}/blog/category/${category}`, { changefreq: 'weekly', priority: '0.5', lastmod });
});

blogSitemap += `
</urlset>`;

// 5. Auto-generated Images sitemap covering ALL pre-rendered OpenGraph images:
//    homepage, hubs, guides, league hubs, published blog posts, and all 182 stadium OG images.
//    Matches Next.js App Router opengraph-image.tsx URLs directly (no deprecated image:title/caption).
const xmlEscape = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const imageUrlEntry = (loc, imageLocs) => `
  <url>
    <loc>${xmlEscape(loc)}</loc>${imageLocs
      .map(
        (img) => `
    <image:image>
      <image:loc>${xmlEscape(img)}</image:loc>
    </image:image>`,
      )
      .join('')}
  </url>`;

const defaultOgImage = `${baseUrl}/opengraph-image`;
const imageEntries = [
  // Homepage (root opengraph-image.tsx + site logo)
  [baseUrl, [defaultOgImage, `${baseUrl}/logo512.png`]],
  // Core hubs & editorial guides (share root default OG image)
  ...['stadiums', 'seats-shade-finder', 'how-it-works', 'about', 'faq', ...guidePages].map((page) => [
    `${baseUrl}/${page}`,
    [defaultOgImage],
  ]),
  // League hubs (app/league/[leagueId]/opengraph-image.tsx)
  ...leaguePages.map((page) => [`${baseUrl}/${page}`, [`${baseUrl}/${page}/opengraph-image`]]),
  // Published blog posts (app/blog/[slug]/opengraph-image.tsx)
  ...blogPosts.map(({ slug }) => [
    `${baseUrl}/blog/${slug}`,
    [`${baseUrl}/blog/${slug}/opengraph-image`],
  ]),
  // All 182 stadium pages (app/stadium/[stadiumId]/opengraph-image.tsx)
  ...[...mlbVenues, ...nflVenues, ...milbVenues].map((v) => [
    `${baseUrl}/stadium/${v.id}`,
    [`${baseUrl}/stadium/${v.id}/opengraph-image`],
  ]),
];

const imagesSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${imageEntries
          .map(([loc, imgs]) => imageUrlEntry(loc, imgs))
          .join('')}
</urlset>`;

// 6. Sitemap index
const indexEntry = (file, lastmod) => `
  <sitemap>
    <loc>${baseUrl}/${file}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
  </sitemap>`;

const imagesDate = newest([...mainDates, ...stadiumDates, ...guideDates, newestPost]) || shadeDataVerifiedIso;

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
  indexEntry('sitemap.xml', newest(mainDates))}${
  indexEntry('sitemap-stadiums.xml', newest(stadiumDates))}${
  indexEntry('sitemap-guides.xml', newest(guideDates))}${
  indexEntry('sitemap-blog.xml', newestPost)}${
  indexEntry('sitemap-images.xml', imagesDate)}
</sitemapindex>`;

// Write all sitemaps (llms.txt, llms-full.txt, and datasets are generated by scripts/generate-llms-and-datasets.ts)
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), mainSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-stadiums.xml'), stadiumsSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-guides.xml'), guidesSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-blog.xml'), blogSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-images.xml'), imagesSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-index.xml'), sitemapIndex);

// Calculate stats
const mainUrls = staticPages.length + leaguePages.length;
const stadiumUrls = mlbVenues.length + nflVenues.length + milbVenues.length;
const guideUrls = guidePages.length;
const blogUrls = blogPosts.length + indexedBlogCategories.length;
const totalUrls = mainUrls + stadiumUrls + guideUrls + blogUrls;
const distinctStadiumDates = new Set(stadiumDates.filter(Boolean)).size;

console.log(
  `✓ Sitemaps generated with ${totalUrls} unique URLs (dates from ${fullHistory ? 'provenance + git history' : 'provenance + committed sitemaps'})`,
);
console.log(`  Main sitemap: ${mainUrls} URLs (core static + indexable legal + league hubs)`);
console.log(
  `  Stadiums sitemap: ${stadiumUrls} URLs (${mlbVenues.length} MLB, ${nflVenues.length} NFL, ${milbVenues.length} MiLB; ${distinctStadiumDates} distinct <lastmod> dates)`,
);
console.log(`  Guides sitemap: ${guideUrls} URLs`);
console.log(`  Blog sitemap: ${blogUrls} URLs`);
console.log(`  Images sitemap: ${imageEntries.length} URLs covering all pre-rendered OG images`);
