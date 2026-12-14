#!/usr/bin/env node
/**
 * Measures every image under public/images/, emits smaller variants of the large ones, and
 * writes both facts to content/imageSizes.ts.
 *
 * Two problems, one walk of the tree:
 *
 * 1. Browsers cannot reserve space for an image until they know its aspect ratio, so an <img>
 *    with no width/height leaves a hole that collapses once the file arrives. Hand-writing
 *    dimensions for 59 files and keeping them correct as photography is swapped is exactly
 *    the kind of bookkeeping that rots, so components/Img.tsx reads them from here instead.
 *
 * 2. The photography is capped at 1600px so it holds up on a desktop grid, but the same file
 *    is often shown in a card a few hundred pixels wide — and the certificate scans render as
 *    a 96px strip on a phone. This audience is largely on metered mobile data, so each large
 *    image also gets 400, 800 and 1200px siblings (logos get 200 and 400) and Img serves
 *    whichever the device needs.
 *
 * A variant is only written when it is meaningfully smaller than the source (see
 * MIN_SHRINK_FACTOR) — a 990px file gains nothing from an 800px copy.
 *
 * Runs as part of `npm run build`; `npm run manifest` regenerates it by hand after adding
 * photos. Safe to re-run — existing variants are left alone.
 */
import { readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMAGE_DIR = path.join(ROOT, 'public', 'images');
const OUT = path.join(ROOT, 'content', 'imageSizes.ts');

const MEASURABLE = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif', '.gif']);

/**
 * Which copies each folder gets.
 *
 * Photographs get 400 and 800 for phones and cards, and 1200 for phones with 3x screens and
 * 2x laptops: a photo 350 CSS px wide on a 3x phone needs 1050 real pixels, and with only 400
 * and 800 on offer the browser jumped to the 1600px original, about twice the bytes.
 *
 * Logos and packshots are stored large for the brand pages' headers and heroes, but menus,
 * doors, cards and the festival bag counter draw them 40–220px wide, so they get small copies
 * too. Logos are encoded at a higher quality: flat colour and hard edges show artefacts.
 *
 * A srcset never costs more than the plain file, because the original is always its largest
 * candidate. But a call site that draws an image small must pass `sizes`, or the browser
 * assumes the image fills the viewport and takes the original anyway.
 */
const DEFAULT_RULE = { widths: [400, 800, 1200], minSource: 900, quality: 80 };
const RULES_BY_DIR = {
  logos: { widths: [200, 400], minSource: 0, quality: 88 },
  products: { widths: [240, 400, 800, 1200], minSource: 0, quality: 82 },
};
/** Only emit a copy at least this much narrower than its source: 15% narrower is ~30% fewer bytes. */
const MIN_SHRINK_FACTOR = 1.15;
/** Hand-made sizes ('pack_ponni-sm', 'pack_ponni-480') are measured but get no copies of their own. */
const HAND_SIZED_RE = /-(sm|\d+)$/;

const ALL_WIDTHS = [...new Set([DEFAULT_RULE, ...Object.values(RULES_BY_DIR)].flatMap((r) => r.widths))];
const variantName = (stem, width) => `${stem}-${width}.webp`;
const VARIANT_RE = new RegExp(`-(${ALL_WIDTHS.join('|')})$`);

const ruleFor = (filePath) => RULES_BY_DIR[path.relative(IMAGE_DIR, filePath).split(path.sep)[0]] ?? DEFAULT_RULE;
const variantsFor = (width, stem, rule) =>
  width < rule.minSource || HAND_SIZED_RE.test(stem) ? [] : rule.widths.filter((w) => width >= w * MIN_SHRINK_FACTOR);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

async function exists(filePath) {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

const entries = [];
let generated = 0;

for await (const filePath of walk(IMAGE_DIR)) {
  const ext = path.extname(filePath).toLowerCase();
  if (!MEASURABLE.has(ext)) continue;

  // Skip the variants we generate ourselves, or we would recurse into -800-400.
  const stem = path.basename(filePath, ext);
  if (VARIANT_RE.test(stem)) continue;

  const { width, height } = await sharp(filePath).metadata();
  if (!width || !height) {
    console.warn(`skipped (no dimensions): ${path.relative(ROOT, filePath)}`);
    continue;
  }

  const rule = ruleFor(filePath);
  const variants = variantsFor(width, stem, rule);

  for (const w of variants) {
    const variantPath = path.join(path.dirname(filePath), variantName(stem, w));
    if (await exists(variantPath)) continue;

    await sharp(filePath)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: rule.quality, alphaQuality: 100, effort: 6 })
      .toFile(variantPath);
    generated++;
  }

  // Keys match how the markup references them: 'images/mill/plant_silos.webp'.
  const key = ['images', ...path.relative(IMAGE_DIR, filePath).split(path.sep)].join('/');
  entries.push({ key, width, height, variants });
}

entries.sort((a, b) => a.key.localeCompare(b.key));

const body = entries
  .map(({ key, width, height, variants }) => {
    const v = variants.length ? `, v: [${variants.join(', ')}]` : '';
    return `  '${key}': { w: ${width}, h: ${height}${v} },`;
  })
  .join('\n');

await writeFile(
  OUT,
  `// GENERATED FILE — do not edit by hand.
// Run \`npm run manifest\` (or any \`npm run build\`) to regenerate from public/images/.
// See scripts/generate-image-manifest.mjs for why this exists.

export interface ImageSize {
  /** Intrinsic width in pixels. */
  w: number;
  /** Intrinsic height in pixels. */
  h: number;
  /** Widths of the smaller variants on disk, stored as \`<name>-<width>.webp\`. */
  v?: readonly number[];
}

/** Every image under public/images/, keyed by the path used in \`src\`. */
export const IMAGE_SIZES: Record<string, ImageSize> = {
${body}
};
`,
  'utf8'
);

const withVariants = entries.filter((e) => e.variants.length).length;
console.log(
  `Wrote ${path.relative(ROOT, OUT)} — ${entries.length} image(s) measured, ` +
    `${withVariants} with smaller variants (${generated} newly generated).`
);
