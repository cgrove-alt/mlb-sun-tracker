import { Marked } from 'marked';

export interface TocItem {
  level: number;
  text: string;
  id: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

/**
 * Render markdown with deterministic, deduplicated `id` attributes on every
 * heading AND return the matching Table of Contents items (h2/h3) from the
 * exact same pass so TOC anchor links can never drift from rendered heading IDs.
 */
export async function renderMarkdownWithToc(markdown: string): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = [];
  const seen = new Map<string, number>();
  const instance = new Marked({ gfm: true, breaks: true });

  instance.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const plain = inner
          .replace(/<[^>]+>/g, '')
          .replace(/&amp;/g, '&')
          .replace(/&#39;|&apos;/g, "'")
          .replace(/&quot;/g, '"')
          .trim();
        const base = slugifyHeading(plain) || `section-${toc.length + 1}`;
        const count = seen.get(base) ?? 0;
        seen.set(base, count + 1);
        const id = count === 0 ? base : `${base}-${count + 1}`;
        if (depth === 2 || depth === 3) {
          toc.push({ level: depth, text: plain, id });
        }
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
    },
  });

  const html = await instance.parse(markdown);
  return { html, toc };
}
