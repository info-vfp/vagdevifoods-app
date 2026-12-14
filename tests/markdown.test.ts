import { describe, expect, it } from 'vitest';
import { extractFaq, extractToc, parseMarkdown, plainText, slugify } from '../content/blog/markdown';

const SAMPLE = `Intro with **bold** and a [link](/products).

## Raw or boiled?

- one
- two

1. first
2. second

| | Raw | Boiled |
|---|---|---|
| Colour | White | Golden |

> A quote

## Questions people ask

### Is it rice?

Yes, it is.

### Twice?

First part.

Second part.
`;

describe('parseMarkdown', () => {
  const blocks = parseMarkdown(SAMPLE);

  it('reads every block type in order', () => {
    expect(blocks.map((b) => b.type)).toEqual(['p', 'h2', 'ul', 'ol', 'table', 'quote', 'h2', 'h3', 'p', 'h3', 'p', 'p']);
  });

  it('gives headings URL-safe ids', () => {
    expect(blocks[1]).toMatchObject({ type: 'h2', text: 'Raw or boiled?', id: 'raw-or-boiled' });
  });

  it('keeps a blank corner cell and drops the |---| rule from tables', () => {
    expect(blocks[4]).toEqual({ type: 'table', head: ['', 'Raw', 'Boiled'], rows: [['Colour', 'White', 'Golden']] });
  });

  it('makes repeated headings unique', () => {
    const ids = parseMarkdown('## Same\n\n## Same').map((b) => ('id' in b ? b.id : ''));
    expect(ids).toEqual(['same', 'same-2']);
  });
});

describe('extractFaq', () => {
  it('pairs each question with all of its answer', () => {
    expect(extractFaq(parseMarkdown(SAMPLE))).toEqual([
      { q: 'Is it rice?', a: 'Yes, it is.' },
      { q: 'Twice?', a: 'First part. Second part.' },
    ]);
  });

  it('returns nothing when a post has no questions section', () => {
    expect(extractFaq(parseMarkdown('## Only\n\nText.'))).toEqual([]);
  });
});

describe('helpers', () => {
  it('lists sections for the table of contents', () => {
    expect(extractToc(parseMarkdown(SAMPLE)).map((h) => h.id)).toEqual(['raw-or-boiled', 'questions-people-ask']);
  });

  it('strips inline markup to plain text', () => {
    expect(plainText('A **bold** [link](/x).')).toBe('A bold link.');
  });

  it('slugifies headings with punctuation and markup', () => {
    expect(slugify('**JSR**: when the grain has to stay whole')).toBe('jsr-when-the-grain-has-to-stay-whole');
  });
});
