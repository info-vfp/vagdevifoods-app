import React from 'react';
import { Link } from 'react-router-dom';
import type { Block } from '../content/blog/markdown';

/**
 * Renders the blocks from content/blog/markdown.ts as React elements. Links to pages on this
 * site become router links; anything else opens in a new tab. Nothing is set as raw HTML.
 */

const LINK = 'font-semibold text-jaju underline decoration-2 underline-offset-[5px] decoration-jaju/40 hover:decoration-jaju';

/** **bold** and [text](href) inside a line of text. */
function inline(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(<strong key={key++} className="font-semibold text-brand-dark">{inline(m[1])}</strong>);
    } else {
      const [label, href] = [m[2], m[3]];
      out.push(
        href.startsWith('/') ? (
          <Link key={key++} to={href} className={LINK}>{label}</Link>
        ) : (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className={LINK}>{label}</a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const Markdown: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      switch (b.type) {
        case 'h2':
          return (
            <h2 key={i} id={b.id} className="scroll-mt-28 font-head font-bold text-[28px] sm:text-[34px] leading-tight text-brand-dark mt-12 mb-4">
              {inline(b.text)}
            </h2>
          );
        case 'h3':
          return (
            <h3 key={i} id={b.id} className="scroll-mt-28 font-head font-semibold text-[22px] sm:text-[24px] leading-snug text-brand-dark mt-8 mb-2">
              {inline(b.text)}
            </h3>
          );
        case 'p':
          return <p key={i} className="mb-5">{inline(b.text)}</p>;
        case 'quote':
          return (
            <blockquote key={i} className="my-6 border-s-4 border-haldi bg-haldi-soft/60 rounded-e-2xl px-5 py-4">
              {inline(b.text)}
            </blockquote>
          );
        case 'ul':
          return (
            <ul key={i} className="mb-6 space-y-2 ps-6 list-disc marker:text-jaju">
              {b.items.map((item, j) => <li key={j} className="ps-1">{inline(item)}</li>)}
            </ul>
          );
        case 'ol':
          return (
            <ol key={i} className="mb-6 space-y-2 ps-6 list-decimal marker:font-semibold marker:text-jaju">
              {b.items.map((item, j) => <li key={j} className="ps-1">{inline(item)}</li>)}
            </ol>
          );
        case 'table':
          return (
            // Wide tables scroll inside their own box on a phone instead of pushing the page sideways.
            <div
              key={i}
              className="my-7 overflow-x-auto rounded-2xl border border-brand-line bg-white"
              role="region"
              // Named by its columns, so two tables on one page are told apart.
              aria-label={`Table: ${b.head.filter(Boolean).map((h) => h.replace(/\*\*/g, '')).join(', ')}`}
              tabIndex={0}
            >
              <table className="w-full min-w-[520px] text-start text-[16px] sm:text-[17px] leading-snug">
                <thead className="bg-haldi-soft">
                  <tr>
                    {b.head.map((h, j) =>
                      // A blank corner cell (rows are labelled down the side) is not a header.
                      h ? (
                        <th key={j} scope="col" className="px-4 py-3 text-start font-semibold text-brand-dark">{inline(h)}</th>
                      ) : (
                        <td key={j} />
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((row, r) => (
                    <tr key={r} className="border-t border-brand-line">
                      {row.map((c, j) =>
                        j === 0 ? (
                          <th key={j} scope="row" className="px-4 py-3 text-start font-semibold text-brand-dark align-top">{inline(c)}</th>
                        ) : (
                          <td key={j} className="px-4 py-3 align-top">{inline(c)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
      }
    })}
  </>
);

export default Markdown;
