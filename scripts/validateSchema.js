/**
 * JSON-LD schema validator (audit Phase 4 + P0.4 + P1.4 entity graph hardening).
 *
 * Extracts every <script type="application/ld+json"> block from built HTML,
 * unwraps `@graph` arrays so nested entities are individually validated, and
 * checks required fields, disallowed properties, ItemList parity, `@id` name
 * collisions, consolidated venue `@graph` linkages, `speakable`,
 * `additionalProperty`, `BlogPosting.about`, `Blog`, `AboutPage`,
 * `ContactPage`, and `Dataset.distribution`.
 *
 * This is a structural lint (not a substitute for the Google Rich Results Test,
 * which remains a manual step). Run after `npm run build`:
 *   node scripts/validateSchema.js
 */
const fs = require('fs');
const path = require('path');

const APP = path.join(__dirname, '../.next/server/app');
const TARGETS = [
  { label: 'Homepage', file: path.join(APP, 'index.html') },
  { label: 'MLB venue (yankees)', file: path.join(APP, 'stadium/yankees.html') },
  { label: 'MiLB venue (durham-bulls)', file: path.join(APP, 'stadium/durham-bulls.html') },
  { label: 'NFL venue (sofi-stadium-rams)', file: path.join(APP, 'stadium/sofi-stadium-rams.html') },
  { label: 'Stadiums directory', file: path.join(APP, 'stadiums.html') },
  { label: 'How It Works', file: path.join(APP, 'how-it-works.html') },
  { label: 'About', file: path.join(APP, 'about.html') },
  { label: 'Guide (best-shaded-seats-mlb)', file: path.join(APP, 'guide/best-shaded-seats-mlb.html') },
  { label: 'Guide (best-shaded-seats-nfl)', file: path.join(APP, 'guide/best-shaded-seats-nfl.html') },
  { label: 'Guide (mlb-retractable-roof-twilight-glare)', file: path.join(APP, 'guide/mlb-retractable-roof-twilight-glare.html') },
  { label: 'Guide (how-to-find-shaded-seats)', file: path.join(APP, 'guide/how-to-find-shaded-seats.html') },
  { label: 'Guide (avoid-sun-baseball-games)', file: path.join(APP, 'guide/avoid-sun-baseball-games.html') },
  { label: 'FAQ', file: path.join(APP, 'faq.html') },
  { label: 'Blog index', file: path.join(APP, 'blog.html') },
  { label: 'Blog post', file: path.join(APP, 'blog/complete-guide-shaded-seats-yankee-stadium.html') },
];

const BLOCK = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

// Required top-level fields per @type.
const REQUIRED = {
  Article: ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher'],
  BlogPosting: ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher'],
  TechArticle: ['headline', 'description', 'datePublished', 'dateModified', 'author', 'publisher'],
  Blog: ['name', 'url', 'publisher'],
  StadiumOrArena: ['name', 'address'],
  SportsTeam: ['name', 'sport', 'homeLocation'],
  CollectionPage: ['name', 'url'],
  AboutPage: ['name', 'url'],
  ContactPage: ['name', 'url'],
  WebPage: ['url'],
  Dataset: ['name', 'description'],
  FAQPage: ['mainEntity'],
  BreadcrumbList: ['itemListElement'],
  Organization: ['name', 'url'],
  WebSite: ['url', 'potentialAction'],
  WebApplication: ['name'],
};

const ARTICLE_TYPES = new Set(['Article', 'BlogPosting', 'TechArticle']);

/**
 * Unwrap a parsed JSON-LD document (single node, array of nodes, or `@graph`
 * container) into a flat list of `{ node, hasContext, inGraph }` entries.
 */
function unwrapSchemaDocument(doc, inheritedContext = false, inGraph = false) {
  if (Array.isArray(doc)) {
    return doc.flatMap((item) => unwrapSchemaDocument(item, inheritedContext, inGraph));
  }
  if (!doc || typeof doc !== 'object') {
    return [{ node: null, hasContext: inheritedContext, inGraph, error: 'JSON-LD entry is not an object' }];
  }

  const hasContext = Boolean(doc['@context']) || inheritedContext;

  if (Object.prototype.hasOwnProperty.call(doc, '@graph')) {
    if (!Array.isArray(doc['@graph']) || doc['@graph'].length === 0) {
      return [{ node: doc, hasContext, inGraph: true, error: '@graph must be a non-empty array' }];
    }
    return doc['@graph'].flatMap((item) => unwrapSchemaDocument(item, hasContext, true));
  }

  return [{ node: doc, hasContext, inGraph }];
}

function normalizeTypes(rawType) {
  if (Array.isArray(rawType)) return rawType.filter((t) => typeof t === 'string' && t.trim().length > 0);
  if (typeof rawType === 'string' && rawType.trim().length > 0) return [rawType];
  return [];
}

function validateSpeakable(speakable, issues) {
  if (!speakable || typeof speakable !== 'object' || Array.isArray(speakable)) {
    issues.push('speakable must be a SpeakableSpecification object');
    return;
  }
  if (speakable['@type'] !== 'SpeakableSpecification') {
    issues.push('speakable must have @type "SpeakableSpecification"');
  }
  const hasCss =
    Array.isArray(speakable.cssSelector) &&
    speakable.cssSelector.length > 0 &&
    speakable.cssSelector.every((s) => typeof s === 'string' && s.trim().length > 0);
  const hasXpath =
    Array.isArray(speakable.xpath) &&
    speakable.xpath.length > 0 &&
    speakable.xpath.every((s) => typeof s === 'string' && s.trim().length > 0);
  if (!hasCss && !hasXpath) {
    issues.push('speakable must include non-empty cssSelector or xpath array');
  }
}

function validateAdditionalProperty(props, issues) {
  if (!Array.isArray(props) || props.length === 0) {
    issues.push('additionalProperty must be a non-empty array of PropertyValue objects');
    return;
  }
  for (let i = 0; i < props.length; i++) {
    const pv = props[i];
    if (!pv || typeof pv !== 'object') {
      issues.push(`additionalProperty[${i}] must be an object`);
      continue;
    }
    if (pv['@type'] !== 'PropertyValue') {
      issues.push(`additionalProperty[${i}] must have @type "PropertyValue"`);
    }
    if (typeof pv.name !== 'string' || pv.name.trim().length === 0) {
      issues.push(`additionalProperty[${i}] missing name`);
    }
    if (pv.value == null || (typeof pv.value === 'string' && pv.value.trim().length === 0)) {
      issues.push(`additionalProperty[${i}] missing value`);
    }
  }
}

function extractAboutRefs(about) {
  if (!about) return [];
  const items = Array.isArray(about) ? about : [about];
  return items.filter((item) => item && typeof item === 'object');
}

/**
 * Validate a single unwrapped JSON-LD node. Returns `{ type, issues }`.
 */
function validateNode(entry) {
  if (entry.error) {
    return { type: '(invalid)', issues: [entry.error] };
  }
  const { node, hasContext } = entry;
  const types = normalizeTypes(node['@type']);
  const typeLabel = types.length ? types.join(', ') : '(no @type)';
  const issues = [];

  if (!hasContext) issues.push('missing @context');
  if (types.length === 0) {
    issues.push('missing @type');
    return { type: typeLabel, issues };
  }

  if (Object.prototype.hasOwnProperty.call(node, 'speakable')) {
    validateSpeakable(node.speakable, issues);
  }

  for (const type of types) {
    const req = REQUIRED[type] || [];
    for (const f of req) {
      if (node[f] == null || node[f] === '') {
        issues.push(`missing ${f}`);
      }
    }

    if (ARTICLE_TYPES.has(type)) {
      if (node.datePublished === '2024-01-01') {
        issues.push('datePublished is the old hardcoded 2024-01-01');
      }
      if (typeof node.description === 'string' && node.description.trim().endsWith('...')) {
        issues.push('description is truncated with trailing "..."');
      }
      if (
        node.author &&
        typeof node.author === 'object' &&
        node.publisher &&
        typeof node.publisher === 'object' &&
        node.author['@id'] &&
        node.author['@id'] === node.publisher['@id'] &&
        node.author.name &&
        node.publisher.name &&
        node.author.name !== node.publisher.name
      ) {
        issues.push(
          `@id collision on ${node.author['@id']}: author name "${node.author.name}" !== publisher name "${node.publisher.name}"`,
        );
      }
    }

    if (type === 'BlogPosting' && Object.prototype.hasOwnProperty.call(node, 'about')) {
      const refs = extractAboutRefs(node.about);
      if (refs.length === 0) {
        issues.push('BlogPosting.about must be an entity reference object with @id or name');
      } else {
        for (const ref of refs) {
          if (!ref['@id'] && !ref.name) {
            issues.push('BlogPosting.about entry missing @id or name');
          }
          if (ref['@type'] === 'StadiumOrArena' && (!ref['@id'] || !String(ref['@id']).includes('#stadium'))) {
            issues.push('BlogPosting.about StadiumOrArena must reference canonical #stadium @id');
          }
        }
      }
    }

    if (type === 'Blog') {
      if (Object.prototype.hasOwnProperty.call(node, 'blogPost')) {
        if (!Array.isArray(node.blogPost)) {
          issues.push('Blog.blogPost must be an array');
        } else {
          for (let i = 0; i < node.blogPost.length; i++) {
            const p = node.blogPost[i];
            if (!p || !p.headline || !p.url) {
              issues.push(`Blog.blogPost[${i}] missing headline or url`);
            }
          }
        }
      }
    }

    if (type === 'StadiumOrArena') {
      if (Object.prototype.hasOwnProperty.call(node, 'sport')) {
        issues.push('invalid Schema.org property "sport" on StadiumOrArena (emit on SportsTeam instead)');
      }
      if (Object.prototype.hasOwnProperty.call(node, 'additionalProperty')) {
        validateAdditionalProperty(node.additionalProperty, issues);
      }
    }

    if (type === 'SportsTeam') {
      const home = node.homeLocation;
      if (!home || typeof home !== 'object' || (!home['@id'] && !home.name)) {
        issues.push('homeLocation must reference a StadiumOrArena object with @id or name');
      }
    }

    if (type === 'CollectionPage') {
      if (!node.mainEntity && !node.hasPart) {
        issues.push('CollectionPage missing mainEntity or hasPart');
      }
      if (node.mainEntity && typeof node.mainEntity === 'object') {
        const main = node.mainEntity;
        if (main['@type'] === 'ItemList') {
          if (!Array.isArray(main.itemListElement) || main.itemListElement.length === 0) {
            issues.push('CollectionPage mainEntity ItemList has empty itemListElement');
          } else if (
            main.numberOfItems != null &&
            main.numberOfItems !== main.itemListElement.length
          ) {
            issues.push(
              `CollectionPage ItemList numberOfItems (${main.numberOfItems}) !== itemListElement.length (${main.itemListElement.length})`,
            );
          }
        }
      }
    }

    if (type === 'Dataset') {
      if (typeof node.description === 'string' && node.description.trim().length < 20) {
        issues.push('Dataset description is too short (< 20 chars)');
      }
      if (Object.prototype.hasOwnProperty.call(node, 'distribution')) {
        const dists = Array.isArray(node.distribution) ? node.distribution : [node.distribution];
        if (dists.length === 0) {
          issues.push('Dataset.distribution must be non-empty when present');
        }
        for (let i = 0; i < dists.length; i++) {
          const d = dists[i];
          if (!d || typeof d !== 'object' || d['@type'] !== 'DataDownload' || !d.contentUrl || !d.encodingFormat) {
            issues.push(`Dataset.distribution[${i}] must be a DataDownload with contentUrl and encodingFormat`);
          }
        }
      }
    }

    if (type === 'FAQPage') {
      if (!Array.isArray(node.mainEntity) || node.mainEntity.length === 0) {
        issues.push('FAQPage mainEntity must be a non-empty array');
      } else {
        for (let i = 0; i < node.mainEntity.length; i++) {
          const q = node.mainEntity[i];
          if (!q || !q.name || !q.acceptedAnswer || !q.acceptedAnswer.text) {
            issues.push(`FAQPage mainEntity[${i}] missing Question name or acceptedAnswer.text`);
          }
        }
      }
    }

    if (type === 'BreadcrumbList') {
      if (!Array.isArray(node.itemListElement) || node.itemListElement.length === 0) {
        issues.push('BreadcrumbList itemListElement must be a non-empty array');
      }
    }

    if (type === 'WebSite' && node.potentialAction && node.potentialAction['@type'] !== 'SearchAction') {
      issues.push('potentialAction is not a SearchAction');
    }
  }

  return { type: typeLabel, issues };
}

/**
 * Recursively collect `@id` -> distinct `name` values across all parsed JSON-LD
 * objects on a page to detect conflicting entity names sharing one `@id`.
 */
function findIdNameCollisions(docs) {
  const namesById = new Map();

  function walk(value) {
    if (!value || typeof value !== 'object') return;
    if (Array.isArray(value)) {
      for (const item of value) walk(item);
      return;
    }
    const id = typeof value['@id'] === 'string' ? value['@id'].trim() : '';
    const name = typeof value.name === 'string' ? value.name.trim() : '';
    if (id && name) {
      let set = namesById.get(id);
      if (!set) {
        set = new Set();
        namesById.set(id, set);
      }
      set.add(name);
    }
    for (const v of Object.values(value)) {
      if (v && typeof v === 'object') walk(v);
    }
  }

  for (const doc of docs) walk(doc);

  const collisions = [];
  for (const [id, names] of namesById.entries()) {
    if (names.size > 1) {
      collisions.push(`@id collision on ${id}: conflicting names [${Array.from(names).join(', ')}]`);
    }
  }
  return collisions;
}

/**
 * Cross-node entity-graph checks for consolidated venue pages (pages emitting
 * both `Article` and `StadiumOrArena`).
 */
function validateVenueGraphRelations(entries) {
  const issues = [];
  const validEntries = entries.filter((e) => !e.error && e.node && typeof e.node === 'object');
  const findByType = (t) => validEntries.find((e) => normalizeTypes(e.node['@type']).includes(t));

  const stadiumEntry = findByType('StadiumOrArena');
  const articleEntry = findByType('Article');
  const teamEntry = findByType('SportsTeam');

  if (!stadiumEntry || !articleEntry) {
    return issues;
  }

  if (!stadiumEntry.inGraph || !articleEntry.inGraph) {
    issues.push('venue JSON-LD nodes should be consolidated into a single @graph');
  }

  const stadiumId = stadiumEntry.node['@id'];
  if (!stadiumId) {
    issues.push('StadiumOrArena missing @id');
  } else {
    const aboutRefs = extractAboutRefs(articleEntry.node.about);
    if (!aboutRefs.some((ref) => ref['@id'] === stadiumId)) {
      issues.push(`Article.about does not reference StadiumOrArena @id (${stadiumId})`);
    }
    if (teamEntry && teamEntry.node.homeLocation && teamEntry.node.homeLocation['@id'] !== stadiumId) {
      issues.push(`SportsTeam.homeLocation @id does not match StadiumOrArena @id (${stadiumId})`);
    }
  }

  if (!articleEntry.node.speakable) {
    issues.push('venue Article missing speakable specification');
  }

  if (!Array.isArray(stadiumEntry.node.additionalProperty) || stadiumEntry.node.additionalProperty.length === 0) {
    issues.push('venue StadiumOrArena missing additionalProperty metadata');
  }

  return issues;
}

/**
 * Validate an array of parsed JSON-LD documents from a single page.
 */
function validatePageSchemas(docs) {
  const results = [];
  const allEntries = [];
  let issueCount = 0;

  for (const doc of docs) {
    const entries = unwrapSchemaDocument(doc);
    for (const entry of entries) {
      allEntries.push(entry);
      const res = validateNode(entry);
      results.push(res);
      issueCount += res.issues.length;
    }
  }

  const collisions = findIdNameCollisions(docs);
  for (const msg of collisions) {
    results.push({ type: '@id graph', issues: [msg] });
    issueCount += 1;
  }

  const venueGraphIssues = validateVenueGraphRelations(allEntries);
  for (const msg of venueGraphIssues) {
    results.push({ type: 'venue @graph', issues: [msg] });
    issueCount += 1;
  }

  return { results, issueCount };
}

/**
 * Extract and validate all JSON-LD <script> blocks from raw HTML.
 */
function validateHtml(html) {
  const blocks = [...html.matchAll(BLOCK)].map((m) => m[1]);
  if (!blocks.length) {
    return { results: [{ type: '(page)', issues: ['no JSON-LD <script> blocks found'] }], issueCount: 1 };
  }

  const docs = [];
  const parseErrors = [];
  for (const raw of blocks) {
    try {
      docs.push(JSON.parse(raw.trim()));
    } catch (err) {
      parseErrors.push({ type: '(json)', issues: [`invalid JSON: ${err.message}`] });
    }
  }

  const validated = validatePageSchemas(docs);
  return {
    results: [...parseErrors, ...validated.results],
    issueCount: parseErrors.length + validated.issueCount,
  };
}

function runCli() {
  let totalIssues = 0;

  for (const { label, file } of TARGETS) {
    console.log(`\n=== ${label} ===`);
    if (!fs.existsSync(file)) {
      console.log(`  ✗ built file missing: ${path.relative(process.cwd(), file)}`);
      totalIssues++;
      continue;
    }
    const html = fs.readFileSync(file, 'utf-8');
    const { results, issueCount } = validateHtml(html);
    totalIssues += issueCount;
    for (const { type, issues } of results) {
      if (issues.length) {
        console.log(`  ✗ ${type}: ${issues.join('; ')}`);
      } else {
        console.log(`  ✓ ${type}`);
      }
    }
  }

  console.log(`\n${totalIssues === 0 ? '✓ All JSON-LD valid with required fields.' : `✗ ${totalIssues} issue(s) found.`}`);
  process.exit(totalIssues === 0 ? 0 : 1);
}

module.exports = {
  REQUIRED,
  TARGETS,
  unwrapSchemaDocument,
  validateNode,
  findIdNameCollisions,
  validateVenueGraphRelations,
  validatePageSchemas,
  validateHtml,
};

if (require.main === module) {
  runCli();
}
