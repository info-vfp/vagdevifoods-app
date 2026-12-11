export interface DwaarkaPack {
  key: 'black' | 'pink';
  name: string;
  short: string;
  img: string;
  pitch: string;
}

/** What every Dwaarka bag holds. The two bags differ in artwork, not in grain. */
export const DWAARKA_VARIETY = 'JSR Lachkari Wada Kolam';

export const DWAARKA_PACKS: DwaarkaPack[] = [
  {
    key: 'black', name: 'Dwaarka Black', short: 'Black',
    img: 'images/products/dwaarka/pack_black_jsr.webp',
    pitch: 'Black and gold, for the counter where the premium rice is kept apart from the rest.',
  },
  {
    key: 'pink', name: 'Dwaarka Pink', short: 'Pink',
    img: 'images/products/dwaarka/pack_pink_jsr.webp',
    pitch: 'The same raw rice in bright pink and gold, for shelves that sell by colour from across the shop.',
  },
];

export const DWAARKA_SPECS: { k: string; v: string }[] = [
  { k: 'Variety', v: DWAARKA_VARIETY },
  { k: 'Processing', v: 'Raw' },
  { k: 'Grade', v: 'Premium' },
  { k: 'Pack', v: '26 kg' },
];

/** The cooking directions on the back of the bag, in the order they are printed there. */
export const DWAARKA_COOKING: { t: string; water: string; time: string; d: string }[] = [
  { t: 'Gentle boil', water: '6–8 cups', time: '12–14 min', d: 'Boil on low heat with the lid off, stirring now and then. Drain well.' },
  { t: 'Covered pan', water: '1½ cups', time: '12–14 min', d: 'Bring to the boil, cover and simmer. Off the heat, leave covered for 5–10 minutes.' },
  { t: 'Microwave', water: '1½ cups', time: '15 min', d: 'Cover loosely and cook on medium-high. Stand for 5 minutes, then fluff with a fork.' },
];

/**
 * Paddy to bag, as the finger holes of the flute. The two silent ones are the steps raw rice
 * leaves out.
 */
export const RAW_NOTES: { t: string; d: string; silent?: boolean; img?: string }[] = [
  { t: 'Tested', d: 'Every load is sampled for moisture before it gets in.', img: 'images/mill/intake_sampling.webp' },
  { t: 'Steamed', d: 'Left out', silent: true },
  { t: 'Boiled', d: 'Left out', silent: true },
  { t: 'Dried', d: 'Dryers bring the paddy down to storage moisture.', img: 'images/mill/mysilo.webp' },
  { t: 'Hulled', d: 'The husk comes off, leaving brown rice.', img: 'images/mill/grain_samples.webp' },
  { t: 'Whitened', d: 'The bran comes away in stages, gentle on the grain.', img: 'images/mill/satake_polishers.webp' },
  { t: 'Sorted', d: 'Optical sorters throw out every off-colour grain.', img: 'images/mill/colour_sorter.webp' },
  { t: 'Bagged', d: 'Stitched at 26 kg with a lot number.', img: 'images/products/dwaarka/pack_black_jsr.webp' },
];

export interface RiceProcess {
  key: 'raw' | 'steam' | 'boiled';
  name: string;
  how: string;
  plate: string;
  /** The one Dwaarka is sold as. */
  ours?: boolean;
}

export const RICE_PROCESSES: RiceProcess[] = [
  { key: 'raw', name: 'Raw', how: 'Paddy is dried and milled with no steam and no boiling.', plate: 'White grain with its own aroma, soft on the plate.', ours: true },
  { key: 'steam', name: 'Steam', how: 'Paddy is steamed briefly and dried before milling.', plate: 'Firmer grain that cooks up fluffier and more separate.' },
  { key: 'boiled', name: 'Double boiled', how: 'Paddy is soaked and parboiled before it is dried and milled.', plate: 'Firm grain with a light golden tint, the daily rice in much of the south.' },
];

export const DWAARKA_STEPS: { n: string; t: string; d: string }[] = [
  { n: '01', t: 'Tell us about your trade', d: 'Send your city, your firm and the volume you move in a month. A WhatsApp message is enough.' },
  { n: '02', t: 'See the rice first', d: 'Ask for a sample, or come to the mill at Yadgarpally and look at the lot before you commit.' },
  { n: '03', t: 'Agree terms with the mill', d: 'If it is a fit on both sides, we settle price, quantity and dispatch with you directly.' },
];
