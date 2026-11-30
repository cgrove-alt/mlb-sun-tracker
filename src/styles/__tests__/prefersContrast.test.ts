/**
 * The site's high-contrast styles were all written as `(prefers-contrast: high)`,
 * a value browsers don't know, so none of them ever applied (§50). This holds
 * every `prefers-contrast` query to the values browsers match, and keeps out a
 * rule for `*`: Tailwind's preflight makes every element's border solid (width
 * 0), so a `*` border-width in one of these blocks boxed every element.
 */
import fs from 'fs';
import path from 'path';
import postcss, { AtRule } from 'postcss';

const root = path.join(__dirname, '..', '..', '..');
const KNOWN = ['more', 'less', 'custom', 'no-preference'];

function stylesheets(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'node_modules' ? [] : stylesheets(full);
    return entry.name.endsWith('.css') ? [full] : [];
  });
}

const queries: Array<[string, AtRule]> = [];
for (const file of ['src', 'components', 'app'].flatMap((d) => stylesheets(path.join(root, d)))) {
  postcss.parse(fs.readFileSync(file, 'utf8'), { from: file }).walkAtRules('media', (rule) => {
    if (rule.params.includes('prefers-contrast')) {
      queries.push([`${path.relative(root, file)}:${rule.source?.start?.line}`, rule]);
    }
  });
}

describe('prefers-contrast queries', () => {
  it('finds the 13 to check', () => {
    expect(queries).toHaveLength(13);
  });

  it.each(queries)('%s uses a value browsers match', (_where, rule) => {
    const values = [...rule.params.matchAll(/prefers-contrast\s*:\s*([\w-]+)/g)].map((m) => m[1]);
    expect(values.length).toBeGreaterThan(0);
    values.forEach((v) => expect(KNOWN).toContain(v));
  });

  it.each(queries)('%s has no rule for every element (*)', (_where, rule) => {
    const universal: string[] = [];
    rule.walkRules((r) => {
      if (r.selectors.some((s) => s.trim() === '*')) universal.push(r.selector);
    });
    expect(universal).toEqual([]);
  });
});
