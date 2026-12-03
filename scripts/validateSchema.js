/**
 * JSON-LD schema validator (audit Phase 4, step 3 + P0.4 hardening).
 *
 * Extracts every <script type="application/ld+json"> block from built HTML,
 * unwraps `@graph` arrays so nested entities are individually validated, and
 * checks required fields, disallowed properties, ItemList parity, and `@id`
 * name collisions.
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
  { label: 'Guide (best-shaded-seats-mlb)', file: path.join(APP, 'guide/best-shaded-seats-mlb.html') },
  { label: 'Guide (how-to-find-shaded-seats)', file: path.join(APP, 'guide/how-to-find-shaded-seats.html') },
  { label: 'Guide (avoid-sun-baseball-games)', file: path.join(APP, 'guide/avoid-sun-baseball-games.html') },
  { label: 'FAQ', file: path.join(APP, 'faq.html') },
  { label: 'Blog post', file: path.join(APP, 'blog/complete-guide-shaded-seats-yankee-stadium.html') },
];

const BLOCK = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;

// Required top-level fields per @type.
const REQUIRED = {
  Article: ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher'],
  BlogPosting: ['headline', 'description', 'image', 'datePublished', 'dateModified', 'author', 'publisher'],
  TechArticle: ['headline', 'description', 'datePublished', 'dateModified', 'author', 'publisher'],
  StadiumOrArena: ['name', 'address'],
  SportsTeam: ['name', 'sport', 'homeLocation'],
  CollectionPage: ['name', 'url', 'mainEntity'],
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
 * container) into a flat list of `{ node, hasContext }` entries.
 */
function unwrapSchemaDocument(doc, inheritedContext = false) {
  if (Array.isArray(doc)) {
    return doc.flatMap((item) => unwrapSchemaDocument(item, inheritedContext));
  }
  if (!doc || typeof doc !== 'object') {
    return [{ node: null, hasContext: inheritedContext, error: 'JSON-LD entry is not an object' }];
  }

  const hasContext = Boolean(doc['@context']) || inheritedContext;

  if (Object.prototype.hasOwnProperty.call(doc, '@graph')) {
    if (!Array.isArray(doc['@graph']) || doc['@graph'].length === 0) {
      return [{ node: doc, hasContext, error: '@graph must be a non-empty array' }];
    }
    return doc['@graph'].flatMap((item) => unwrapSchemaDocument(item, hasContext));
  }

  return [{ node: doc, hasContext }];
}

function normalizeTypes(rawType) {
  if (Array.isArray(rawType)) return rawType.filter((t) => typeof t === 'string' && t.trim().length > 0);
  if (typeof rawType === 'string' && rawType.trim().length > 0) return [rawType];
  return [];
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

    if (type === 'StadiumOrArena') {
      if (Object.prototype.hasOwnProperty.call(node, 'sport')) {
        issues.push('invalid Schema.org property "sport" on StadiumOrArena (emit on SportsTeam instead)');
      }
    }

    if (type === 'SportsTeam') {
      const home = node.homeLocation;
      if (!home || typeof home !== 'object' || (!home['@id'] && !home.name)) {
        issues.push('homeLocation must reference a StadiumOrArena object with @id or name');
      }
    }

    if (type === 'CollectionPage' && node.mainEntity && typeof node.mainEntity === 'object') {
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

    if (type === 'Dataset') {
      if (typeof node.description === 'string' && node.description.trim().length < 20) {
        issues.push('Dataset description is too short (< 20 chars)');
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
 * Validate an array of parsed JSON-LD documents from a single page.
 */
function validatePageSchemas(docs) {
  const results = [];
  let issueCount = 0;

  for (const doc of docs) {
    const entries = unwrapSchemaDocument(doc);
    for (const entry of entries) {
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
  validatePageSchemas,
  validateHtml,
};

if (require.main === module) {
  runCli();
}
