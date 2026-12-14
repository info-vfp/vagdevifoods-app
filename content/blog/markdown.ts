/**
 * The small slice of Markdown the blog posts use, parsed into blocks.
 *
 * A full Markdown library would add tens of kilobytes to every post page for features the
 * posts never use, and most of them render through innerHTML. This handles exactly what the
 * posts are written in, and returns data that components/Markdown.tsx turns into React
 * elements, so nothing is injected as HTML:
 *
 *   ## Heading, ### Heading, paragraphs, - lists, 1. lists, | tables |, > quotes,
 *   and inside text: **bold** and [links](/path).
 *
 * scripts/generate-blog-index.mjs checks posts when they are indexed; anything it cannot
 * parse here falls back to a plain paragraph rather than disappearing.
 */

export type Block =
  | { type: 'h2' | 'h3'; text: string; id: string }
  | { type: 'p' | 'quote'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] };

/** A heading's text as a URL fragment: 'Raw or boiled?' -> 'raw-or-boiled'. */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/\*\*|\[|\]\([^)]*\)/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  const used = new Map<string, number>();
  const uniqueId = (text: string) => {
    const base = slugify(text) || 'section';
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    if (heading) {
      const text = heading[2].trim();
      blocks.push({ type: heading[1].length === 2 ? 'h2' : 'h3', text, id: uniqueId(text) });
      i++;
      continue;
    }

    if (/^\s*\|/.test(line)) {
      const rows: string[] = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
      // Row two is the |---|---| rule under the header.
      const body = rows.slice(1).filter((r) => !/^\s*\|?\s*:?-{3,}/.test(r));
      blocks.push({ type: 'table', head: cells(rows[0]), rows: body.map(cells) });
      continue;
    }

    const bullet = /^\s*[-*]\s+/;
    const numbered = /^\s*\d+\.\s+/;
    if (bullet.test(line) || numbered.test(line)) {
      const pattern = bullet.test(line) ? bullet : numbered;
      const items: string[] = [];
      while (i < lines.length && pattern.test(lines[i])) items.push(lines[i++].replace(pattern, '').trim());
      blocks.push({ type: pattern === bullet ? 'ul' : 'ol', items });
      continue;
    }

    if (/^>\s?/.test(line)) {
      const parts: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) parts.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push({ type: 'quote', text: parts.join(' ') });
      continue;
    }

    // A paragraph runs until a blank line or the start of another block.
    const parts: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3}\s|\s*\||\s*[-*]\s|\s*\d+\.\s|>)/.test(lines[i])) {
      parts.push(lines[i++].trim());
    }
    blocks.push({ type: 'p', text: parts.join(' ') });
  }
  return blocks;
}

/** Inline text with **bold** and [links](href) removed, for structured data and counts. */
export const plainText = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

/** The heading under which each post keeps its questions and answers. */
const FAQ_HEADING = /^questions people ask$/i;

/** The post's questions and answers, from its "Questions people ask" section. */
export function extractFaq(blocks: Block[]): { q: string; a: string }[] {
  const start = blocks.findIndex((b) => b.type === 'h2' && FAQ_HEADING.test(b.text));
  if (start < 0) return [];
  const faq: { q: string; a: string }[] = [];
  for (const b of blocks.slice(start + 1)) {
    if (b.type === 'h2') break;
    if (b.type === 'h3') faq.push({ q: plainText(b.text), a: '' });
    else if (faq.length && (b.type === 'p' || b.type === 'quote')) {
      const last = faq[faq.length - 1];
      last.a = [last.a, plainText(b.text)].filter(Boolean).join(' ');
    } else if (faq.length && (b.type === 'ul' || b.type === 'ol')) {
      const last = faq[faq.length - 1];
      last.a = [last.a, b.items.map(plainText).join('; ')].filter(Boolean).join(' ');
    }
  }
  return faq.filter((f) => f.a);
}

/** The post's sections, for the table of contents. */
export const extractToc = (blocks: Block[]) =>
  blocks.flatMap((b) => (b.type === 'h2' ? [{ id: b.id, text: plainText(b.text) }] : []));
