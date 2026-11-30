/**
 * The finder's own stylesheet, MobileApp.css, loads only on the finder, but its
 * rules are global. Where one of them uses only class names that the site-wide
 * components (the header and menu, the skip links, the footer) also use, it lands
 * on those too, and the finder's copy of the menu looks different from every
 * other page's: a white close button on a white menu, 32 px section titles (§53).
 * This holds MobileApp.css, and what it imports, to selectors that need at least
 * one class of the finder's own.
 */
import fs from 'fs';
import path from 'path';
import postcss from 'postcss';

const root = path.join(__dirname, '..', '..', '..');

// Every rule in a stylesheet and the stylesheets it @imports, with where it is.
function rules(file: string): Array<[string, string]> {
  const css = postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
  const out: Array<[string, string]> = [];
  css.walkAtRules('import', (at) => {
    const target = at.params.match(/['"]([^'"]+)['"]/)?.[1];
    if (target) out.push(...rules(path.join(path.dirname(file), target)));
  });
  css.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && (rule.parent as postcss.AtRule).name === 'keyframes') return;
    const where = `${path.relative(root, file)}:${rule.source?.start?.line}`;
    rule.selectors.forEach((s) => out.push([where, s.trim()]));
  });
  return out;
}

// The class names in a component's className attributes, including the ones it
// switches on and off (`${open ? 'open' : ''}`).
function classNames(file: string): Set<string> {
  const tsx = fs.readFileSync(path.join(root, file), 'utf8');
  const attrs = [...tsx.matchAll(/className=(\{`[^`]*`\}|"[^"]*"|\{'[^']*'\}|\{"[^"]*"\})/g)].map((m) => m[1]);
  return new Set(attrs.flatMap((a) => [...a.matchAll(/[a-zA-Z][\w:/.-]*/g)].map((m) => m[0])));
}

const siteWide = new Set(
  ['components/StickyTopNav.tsx', 'components/SkipLinks.tsx', 'components/FooterModern.tsx']
    .flatMap((f) => [...classNames(f)]),
);
const finderRules = rules(path.join(root, 'src', 'MobileApp.css'));

describe("the finder's stylesheet", () => {
  it('has rules to check, and site-wide class names to check them against', () => {
    expect(finderRules.some(([, selector]) => selector === '.mobile-app')).toBe(true);
    expect(siteWide.has('mobile-menu-close')).toBe(true);
    expect(siteWide.has('skip-link')).toBe(true);
  });

  it("has no selector made only of the site-wide components' classes", () => {
    const reaching = finderRules
      .filter(([, selector]) => {
        const classes = [...selector.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]);
        return classes.length > 0 && classes.every((c) => siteWide.has(c));
      })
      .map(([where, selector]) => `${where} ${selector}`);
    expect(reaching).toEqual([]);
  });

  // Keyframe names are global and the last one loaded wins, so an animation that
  // leans on another sheet's @keyframes changes with load order. MobileApp.css's
  // fadeIn used to come from the MobileHeader.css it imported; without it, the
  // finder in production would get ErrorBoundary.css's, which also slides (§53).
  it('defines every animation it uses', () => {
    const css = postcss.parse(fs.readFileSync(path.join(root, 'src', 'MobileApp.css'), 'utf8'));
    const defined = new Set<string>();
    css.walkAtRules('keyframes', (at) => { defined.add(at.params); });
    const keywords = /^(ease|ease-in|ease-out|ease-in-out|linear|infinite|alternate|alternate-reverse|reverse|normal|forwards|backwards|both|none|running|paused)$/;
    const used = new Set<string>();
    css.walkDecls(/^animation(-name)?$/, (d) => {
      d.value.replace(/[a-z-]+\([^)]*\)/g, ' ').split(/[\s,]+/)
        .filter((t) => /^[a-zA-Z][\w-]*$/.test(t) && !keywords.test(t))
        .forEach((t) => used.add(t));
    });
    expect(used.size).toBeGreaterThan(0);
    expect([...used].filter((name) => !defined.has(name))).toEqual([]);
  });
});
