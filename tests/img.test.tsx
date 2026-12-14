import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Img from '../components/Img';
import { IMAGE_SIZES } from '../content/imageSizes';

const attrs = (html: string) => Object.fromEntries([...html.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

describe('<Img>', () => {
  it('offers every generated size, smallest first, with the original last', () => {
    const a = attrs(renderToStaticMarkup(<Img src="images/shoot/arrival.webp" alt="Paddy arriving" sizes="50vw" />));
    expect(a.srcSet).toBe(
      '/images/shoot/arrival-400.webp 400w, /images/shoot/arrival-800.webp 800w, /images/shoot/arrival-1200.webp 1200w, /images/shoot/arrival.webp 1600w',
    );
    expect(a.sizes).toBe('50vw');
  });

  it('reserves space with the intrinsic size and loads lazily by default', () => {
    const { w, h } = IMAGE_SIZES['images/shoot/arrival.webp'];
    const a = attrs(renderToStaticMarkup(<Img src="/images/shoot/arrival.webp" alt="" />));
    expect([a.width, a.height]).toEqual([String(w), String(h)]);
    expect(a.loading).toBe('lazy');
    expect(a.src).toBe('/images/shoot/arrival.webp');
  });

  it('keeps an empty alt for decorative images', () => {
    expect(renderToStaticMarkup(<Img src="images/shoot/arrival.webp" alt="" />)).toContain('alt=""');
  });

  it('does not invent a srcset for an image without copies', () => {
    const html = renderToStaticMarkup(<Img src="images/logos/surya_logo_sm.webp" alt="Surya" sizes="96px" />);
    const hasCopies = Boolean(IMAGE_SIZES['images/logos/surya_logo_sm.webp']?.v?.length);
    expect(html.includes('srcSet') || html.includes('srcset')).toBe(hasCopies);
  });
});
