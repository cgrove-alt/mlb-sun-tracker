/**
 * The color tokens carry their contrast on white in a comment ("10.35:1 on
 * white"). Those figures were once all wrong, some saying a color passed WCAG
 * AA when it didn't (§47). This works each one out again with the WCAG 2
 * formula, so a figure can't drift from its color, and holds every one of
 * those colors to AA's 4.5:1 for text (§48).
 */
import fs from 'fs';
import path from 'path';
import postcss from 'postcss';

const stylesDir = path.join(__dirname, '..');

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastOnWhite(hex: string): number {
  return 1.05 / (luminance(hex) + 0.05);
}

// `--name: #RRGGBB; /* ... N:1 on white ... */`
function claims(file: string): Array<[string, string, number]> {
  const css = fs.readFileSync(path.join(stylesDir, file), 'utf8');
  return [...css.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6});[^\n]*?(\d+(?:\.\d+)?):1 on white/g)]
    .map((m) => [m[1], m[2], Number(m[3])]);
}

describe.each([
  ['tokens.css', 26],
  ['main.css', 3],
])('%s', (file, count) => {
  const found = claims(file);

  it(`has ${count} contrast figures to check`, () => {
    expect(found).toHaveLength(count);
  });

  it.each(found)('--%s (%s) says %s:1 on white, and is', (_name, hex, claimed) => {
    expect(contrastOnWhite(hex).toFixed(2)).toBe(claimed.toFixed(2));
  });

  it.each(found)('--%s (%s) is at least 4.5:1 on white, AA for text', (_name, hex) => {
    expect(contrastOnWhite(hex)).toBeGreaterThanOrEqual(4.5);
  });
});

// main.css's semantic colors carry no figure, so they're checked here, following a
// `var(--x)` to tokens.css (§49).
function value(file: string, name: string): string | undefined {
  const css = fs.readFileSync(path.join(stylesDir, file), 'utf8');
  return css.match(new RegExp(`(?<![\\w-])--${name}:\\s*([^;]+);`))?.[1].trim();
}

describe('main.css semantic colors', () => {
  it.each(['success', 'warning', 'error', 'info'])('--color-%s is at least 4.5:1 on white', (name) => {
    let color = value('main.css', `color-${name}`) ?? '';
    const ref = color.match(/^var\(--([\w-]+)\)$/);
    if (ref) color = value('tokens.css', ref[1]) ?? '';
    expect(color).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(contrastOnWhite(color)).toBeGreaterThanOrEqual(4.5);
  });
});

// Tinted surface/ink token pairs (confidence pills, league chips, shade viz badges)
// must all meet WCAG AA (>= 4.5:1) against their paired background surface.
describe('tokens.css tinted surface/ink pairs', () => {
  const pairRatio = (a: string, b: string) => {
    const [la, lb] = [luminance(a), luminance(b)];
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };

  it.each([
    ['conf-high-ink', 'conf-high-bg'],
    ['conf-med-ink', 'conf-med-bg'],
    ['conf-low-ink', 'conf-low-bg'],
    ['league-mlb-ink', 'league-mlb-bg'],
    ['league-nfl-ink', 'league-nfl-bg'],
    ['league-milb-ink', 'league-milb-bg'],
    ['viz-shaded-ink', 'viz-shaded-bg'],
    ['viz-partial-ink', 'viz-partial-bg'],
    ['viz-sun-ink', 'viz-sun-bg'],
    ['brand-700', 'brand-100'],
    ['brand-600', 'bg-canvas'],
  ])('--%s on --%s is at least 4.5:1 (AA)', (fgName, bgName) => {
    const fg = value('tokens.css', fgName) ?? '';
    const bg = value('tokens.css', bgName) ?? '';
    expect(fg).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(bg).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(pairRatio(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });
});

// The stadium pages' "Shade guide" badge: 10-11 px text on a gradient (§51).
// Along a gradient between two hex colors, luminance is highest at one end, so
// the two stops set the lowest contrast anywhere on the badge.
describe('the Shade guide badge', () => {
  const css = fs.readFileSync(
    path.join(stylesDir, '..', 'components', 'StadiumTitleBlock', 'StadiumTitleBlock.module.css'),
    'utf8',
  );
  const rule = (name: string) => css.match(new RegExp(`\\n\\.${name} \\{([^}]*)\\}`))?.[1] ?? '';
  const text = rule('purposeText').match(/\n\s*color:\s*(#[0-9a-fA-F]{6})/)?.[1] ?? '';
  const background = rule('purposeBadge').match(/background:\s*([^;]+);/)?.[1] ?? '';
  const stops = [...background.matchAll(/(#[0-9a-fA-F]{6})|var\(--([\w-]+)\)/g)]
    .map((m) => m[1] ?? value('tokens.css', m[2]) ?? '');

  it('has a text color and two gradient stops', () => {
    expect(text).toMatch(/^#[0-9a-fA-F]{6}$/);
    expect(stops).toHaveLength(2);
  });

  it.each(stops)('its text is at least 4.5:1 on %s', (stop) => {
    expect(stop).toMatch(/^#[0-9a-fA-F]{6}$/);
    const [a, b] = [luminance(text), luminance(stop)];
    expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});

// The header's search button: its magnifier is drawn in the button's color, and
// with more contrast so is its box. An icon that identifies a control needs 3:1
// against the field's white, at rest (§52) and hovered (§54).
it.each(['.search-button', '.search-button:hover'])('%s is at least 3:1 on white', (selector) => {
  const css = fs.readFileSync(path.join(stylesDir, '..', '..', 'components', 'StickyTopNav.css'), 'utf8');
  const rule = new RegExp(`\\n${selector.replace(/[.:]/g, '\\$&')} \\{[^}]*?\\n\\s*color:\\s*([^;]+);`);
  let color = css.match(rule)?.[1].trim() ?? '';
  const ref = color.match(/^var\(--([\w-]+)\)$/);
  if (ref) color = value('tokens.css', ref[1]) ?? '';
  expect(color).toMatch(/^#[0-9a-fA-F]{3}(?:[0-9a-fA-F]{3})?$/);
  const hex = color.length === 4 ? '#' + [...color.slice(1)].map((c) => c + c).join('') : color;
  expect(contrastOnWhite(hex)).toBeGreaterThanOrEqual(3);
});

// The menu's link for the page you're on: 16 px bold text on a gradient, so 4.5:1
// against both stops, in the rule and its :hover twin. Secondary links are dimmed
// to 80% opacity, which would wash the current one's fill out with the white panel,
// so the active rule sets it back to 1 (§55).
describe("the menu's active link", () => {
  const css = postcss.parse(
    fs.readFileSync(path.join(stylesDir, '..', '..', 'components', 'StickyTopNav.css'), 'utf8'),
  );
  const ruleFor = (selector: string) => {
    let found: postcss.Rule | undefined;
    css.walkRules((r) => { if (r.selectors.map((s) => s.trim()).includes(selector)) found = r; });
    return found;
  };
  const decl = (rule: postcss.Rule | undefined, prop: string) => {
    let v = '';
    rule?.walkDecls(prop, (d) => { v = d.value.trim(); });
    return v;
  };
  const expand = (h: string) => (h.length === 4 ? '#' + [...h.slice(1)].map((c) => c + c).join('') : h);

  it.each(['.mobile-nav-section > a.active', '.mobile-nav-section > a.active:hover'])(
    '%s: its text is at least 4.5:1 on both gradient stops',
    (selector) => {
      const rule = ruleFor(selector);
      const text = expand(decl(rule, 'color'));
      const stops = [...decl(rule, 'background').matchAll(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g)].map((m) => expand(m[0]));
      expect(text).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(stops).toHaveLength(2);
      const under = stops
        .map((stop) => {
          const [a, b] = [luminance(text), luminance(stop)];
          return [stop, Number(((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2))] as const;
        })
        .filter(([, ratio]) => ratio < 4.5);
      expect(under).toEqual([]);
    },
  );

  it('is fully opaque', () => {
    expect(decl(ruleFor('.mobile-nav-section > a.active'), 'opacity')).toBe('1');
  });
});
