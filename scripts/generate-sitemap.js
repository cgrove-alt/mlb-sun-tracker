const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { execFileSync } = require('child_process');

// Read venues from unifiedVenues.ts
const unifiedVenuesPath = path.join(__dirname, '../src/data/unifiedVenues.ts');
const unifiedVenuesContent = fs.readFileSync(unifiedVenuesPath, 'utf-8');

const venuesMatch = unifiedVenuesContent.match(/export const ALL_UNIFIED_VENUES: UnifiedVenue\[\] = (\[[\s\S]*?\]);/);
if (!venuesMatch) {
  console.error('Could not parse venues from unifiedVenues.ts');
  process.exit(1);
}

const venuesArray = eval(venuesMatch[1]);

// Read NFL and MiLB orientation measurement records so llms-full.txt never
// presents unmeasured/placeholder bearings as verified compass directions.
function parseRecordExport(relativePath, exportPattern, label) {
  const fullPath = path.join(__dirname, relativePath);
  const content = fs.readFileSync(fullPath, 'utf-8');
  const match = content.match(exportPattern);
  if (!match) {
    console.error(`Could not parse ${label} from ${relativePath}`);
    process.exit(1);
  }
  return new Function(`return (${match[1]});`)();
}

const nflFieldAxes = parseRecordExport(
  '../src/data/nflOrientationMeasurements.ts',
  /export const NFL_FIELD_AXES: Record<string, NflFieldAxis> = (\{[\s\S]*?\n\});/,
  'NFL_FIELD_AXES',
);

const milbFieldDirections = parseRecordExport(
  '../src/data/milbOrientationMeasurements.ts',
  /export const MILB_FIELD_DIRECTIONS: Record<string, MilbFieldDirection> = (\{[\s\S]*?\n\});/,
  'MILB_FIELD_DIRECTIONS',
);

const mlbVenues = venuesArray.filter((v) => v.league === 'MLB');
const nflVenues = venuesArray.filter((v) => v.league === 'NFL');
const milbVenues = venuesArray.filter((v) => v.league === 'MiLB');

// Read published blog posts from content/blog
const blogDir = path.join(__dirname, '../content/blog');
let blogPosts = [];
try {
  blogPosts = fs.readdirSync(blogDir)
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
    .filter(Boolean);
} catch (err) {
  console.warn('No blog posts found or error reading them:', err.message);
}

// Core static pages in main sitemap.xml.
// Guides & /blog live exclusively in sitemap-guides.xml (zero duplicates across sub-sitemaps).
const staticPages = [
  '',
  'stadiums',
  'seats-shade-finder',
  'how-it-works',
  'faq',
  'attributions',
  'contact',
  'privacy',
  'terms',
  'accessibility',
];

const guidePages = [
  'guide',
  'guide/best-shaded-seats-mlb',
  'guide/how-to-find-shaded-seats',
  'guide/avoid-sun-baseball-games',
  'blog',
];

const leaguePages = [
  'league/mlb',
  'league/nfl',
  'league/milb',
];

const baseUrl = 'https://theshadium.com';
const publicDir = path.join(__dirname, '../public');
const repoRoot = path.join(__dirname, '..');
const today = new Date().toISOString().split('T')[0];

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

const urlEntry = (loc, { changefreq = 'weekly', priority = '0.5', lastmod } = {}) => `
  <url>
    <loc>${loc}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

const pageLastmod = (page) => {
  const loc = pageLoc(page);
  const sources = page === '' ? ['app/page.tsx', 'app/HomePage.tsx'] : [routeFiles(`app/${page}`)];
  return sourceDate(loc, sources);
};

const leagueLastmod = (page) => sourceDate(`${baseUrl}/${page}`, [routeFiles('app/league/[leagueId]')]);

const venueLastmod = (venueId, league) => {
  const sources = [routeFiles('app/stadium/[stadiumId]')];
  const sectionFile = `src/data/sections/${league}/${venueId}.ts`;
  if (fs.existsSync(path.join(repoRoot, sectionFile))) sources.push(sectionFile);
  return sourceDate(`${baseUrl}/stadium/${venueId}`, sources);
};

const newest = (dates) => dates.filter(Boolean).sort().pop();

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

// 2. Stadiums sitemap (all MLB, NFL, MiLB venues under canonical /stadium/)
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

// 5. Sitemap index
const indexEntry = (file, lastmod) => `
  <sitemap>
    <loc>${baseUrl}/${file}</loc>${lastmod ? `
    <lastmod>${lastmod}</lastmod>` : ''}
  </sitemap>`;

let committedIndex = '';
try {
  committedIndex = fs.readFileSync(path.join(publicDir, 'sitemap-index.xml'), 'utf-8');
} catch {
  // No committed index yet.
}
const committedImagesDate = committedIndex.match(/sitemap-images\.xml<\/loc>\s*<lastmod>([^<]+)</)?.[1];
const imagesDate = fullHistory
  ? sourceDate(`${baseUrl}/sitemap-images.xml`, ['public/sitemap-images.xml']) || committedImagesDate
  : committedImagesDate;

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
  indexEntry('sitemap.xml', newest(mainDates))}${
  indexEntry('sitemap-stadiums.xml', newest(stadiumDates))}${
  indexEntry('sitemap-guides.xml', newest(guideDates))}${
  indexEntry('sitemap-blog.xml', newestPost)}${
  indexEntry('sitemap-images.xml', imagesDate)}
</sitemapindex>`;

// 6. Generate public/llms-full.txt (complete machine-readable AEO directory for all 182 venues)
const COMPASS_16 = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
function compassDir(deg) {
  if (typeof deg !== 'number' || Number.isNaN(deg)) return 'Unmeasured';
  const normalized = ((deg % 360) + 360) % 360;
  return `${COMPASS_16[Math.round(normalized / 22.5) % 16]} (${Math.round(normalized)}°)`;
}

function isOpaqueFixedRoof(v) {
  return (
    v.roof === 'fixed' &&
    v.roofTranslucency !== 'translucent' &&
    v.roofTranslucency !== 'translucent-open-sides'
  );
}

function formatRoof(v) {
  if (v.roof === 'fixed') {
    if (v.roofTranslucency === 'translucent-open-sides') {
      return 'Fixed translucent ETFE canopy (open sides)';
    }
    if (v.roofTranslucency === 'translucent') {
      return 'Fixed translucent ETFE roof';
    }
    return 'Fixed roof';
  }
  if (v.roof === 'retractable') return 'Retractable roof';
  if (v.canopyCoveragePct) return `Open air (~${v.canopyCoveragePct}% permanent canopy)`;
  return 'Open air';
}

function formatOrientation(v) {
  if (isOpaqueFixedRoof(v)) return 'Opaque covered bowl (all seats shaded)';
  if (v.league === 'NFL' && nflFieldAxes[v.id]?.method === 'not-measured') {
    return 'Orientation: Unmeasured (pending aerial verification; roof closed in aerial imagery)';
  }
  if (v.league === 'MiLB' && milbFieldDirections[v.id]?.method === 'unverified') {
    return 'Orientation: Unmeasured (pending aerial verification)';
  }
  return `Orientation: ${compassDir(v.orientation)}`;
}

function venueSummaryLine(v) {
  const url = `${baseUrl}/stadium/${v.id}`;
  const loc = `${v.city}, ${v.state}`;
  const roof = formatRoof(v);
  const orient = formatOrientation(v);
  const glarePart = v.sunGlareNote ? ` | Sun/Glare: ${v.sunGlareNote}` : '';
  const levelPart = v.level ? ` [${v.level}]` : '';
  const capPart = v.capacity ? ` | Capacity: ${v.capacity.toLocaleString()}` : '';
  return `- ${v.name} (${v.team}${levelPart}) — ${loc} | ${roof} | ${orient}${glarePart}${capPart} | ${url}`;
}

const llmsFull = [
  '# The Shadium — Complete Venue Directory (llms-full.txt)',
  '',
  '> Machine-readable reference of all 182 sports venues covered by The Shadium (https://theshadium.com), helping fans find shaded seats for specific MLB, NFL, and MiLB games.',
  '',
  '## How to Query Specific Games',
  `- MLB interactive section-by-section shade map: ${baseUrl}/stadium/{id} (direct link: ?game={mlbGamePk}&section={sectionId})`,
  `- NFL & MiLB specific-game shade lookup: ${baseUrl}/stadium/{id} or ${baseUrl}/seats-shade-finder?venue={id}&datetime={ISO8601}`,
  `- Search all venues: ${baseUrl}/stadiums?q={query}`,
  `- 30-Park MLB quick-comparison table: ${baseUrl}/guide/best-shaded-seats-mlb`,
  `- Methodology (NREL SPA + USGS lidar + MLB StatsAPI + ESPN + Open-Meteo): ${baseUrl}/how-it-works`,
  '',
  `## Major League Baseball (${mlbVenues.length} Ballparks)`,
  'Each MLB page provides server-rendered 1:05 PM, 4:05 PM, and 7:05 PM shade summaries plus an interactive inning-by-inning seat map with High/Medium/Low confidence labels.',
  '',
  ...[...mlbVenues].sort((a, b) => a.name.localeCompare(b.name)).map(venueSummaryLine),
  '',
  `## National Football League (${nflVenues.length} Team Guides across 30 Stadiums)`,
  'Each NFL page provides early/late kickoff sideline shade guidance plus an interactive game-by-game kickoff lookup.',
  '',
  ...[...nflVenues].sort((a, b) => a.name.localeCompare(b.name)).map(venueSummaryLine),
  '',
  `## Minor League Baseball (${milbVenues.length} Parks)`,
  'Each MiLB page provides day-game orientation shade guidance plus an interactive game-by-game first-pitch lookup.',
  '',
  ...[...milbVenues].sort((a, b) => a.name.localeCompare(b.name)).map(venueSummaryLine),
  '',
].join('\n');

// Write sitemaps + llms-full.txt
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), mainSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-stadiums.xml'), stadiumsSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-guides.xml'), guidesSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-blog.xml'), blogSitemap);
fs.writeFileSync(path.join(publicDir, 'sitemap-index.xml'), sitemapIndex);
fs.writeFileSync(path.join(publicDir, 'llms-full.txt'), llmsFull);

// Calculate stats
const mainUrls = staticPages.length + leaguePages.length;
const stadiumUrls = mlbVenues.length + nflVenues.length + milbVenues.length;
const guideUrls = guidePages.length;
const blogUrls = blogPosts.length + indexedBlogCategories.length;
const totalUrls = mainUrls + stadiumUrls + guideUrls + blogUrls;

console.log(`✓ Sitemaps generated with ${totalUrls} unique URLs (dates from ${fullHistory ? 'git history' : 'the committed sitemaps'})`);
console.log(`  Main sitemap: ${mainUrls} URLs (core static + league pages)`);
console.log(`  Stadiums sitemap: ${stadiumUrls} URLs (${mlbVenues.length} MLB, ${nflVenues.length} NFL, ${milbVenues.length} MiLB)`);
console.log(`  Guides sitemap: ${guideUrls} URLs`);
console.log(`  Blog sitemap: ${blogUrls} URLs`);
console.log(`✓ Generated ${publicDir}/llms-full.txt (${venuesArray.length} venues)`);
