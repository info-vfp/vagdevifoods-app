/**
 * Tamil Express: aged Akshaya Ponni rice in a 26 kg bag, "from the house of Vagdevi's Surya".
 * Everything claimed here is printed on the bag (aged crop, Sortex rice, rich aroma, sweet taste,
 * less than 1% fat, sugar, cholesterol and saturated fat, gluten free) or is how the mill works.
 * The bag carries no printed price, so the page quotes none.
 */

export const TAMIL_EXPRESS_VARIETY = 'Akshaya Ponni';
export const TAMIL_EXPRESS_BAG_KG = 26;
export const TAMIL_EXPRESS_PACK = 'images/products/tamil-express/pack_ponni.webp';

/** What the bag promises, one coach each. */
export const TE_COACHES: { key: string; t: string; d: string }[] = [
  { key: 'aged', t: 'Aged crop', d: 'Stored after harvest and allowed to age, so it cooks softer and the grains stay separate.' },
  { key: 'sortex', t: 'Sortex rice', d: 'Every grain passes our Sortex colour sorters, which pick out discoloured and damaged grains.' },
  { key: 'aroma', t: 'Rich aroma', d: 'A gentle Ponni fragrance that fills the kitchen while the rice cooks.' },
  { key: 'sweet', t: 'Sweet taste', d: 'A mild, natural sweetness that sits well with sambar, rasam and curd.' },
  { key: 'light', t: 'Less than 1%', d: 'Fat, sugar, cholesterol and saturated fat, and gluten free, as printed on every bag.' },
];

/**
 * The route through the mill. The first and last stops are drawn as Indian station boards,
 * with the name in the scripts of the places they stand for.
 */
export interface TeStop {
  key: string;
  board?: { en: string; other: { lang: string; text: string }[] };
  t: string;
  d: string;
  img: string;
  alt: string;
}

export const TE_STOPS: TeStop[] = [
  {
    key: 'start', board: { en: 'MIRYALAGUDA', other: [{ lang: 'te', text: 'మిర్యాలగూడ' }, { lang: 'hi', text: 'मिर्यालगुडा' }] },
    t: 'Paddy comes in', d: 'Paddy arrives from farmers at our mill in Miryalaguda, Telangana, and every load is tested for moisture before it is taken in.',
    img: 'images/shoot/arrival.webp', alt: 'A lorry piled high with paddy sacks arriving at the mill',
  },
  {
    key: 'aged', t: 'Left to age', d: 'The crop is stored and given time. Aged rice absorbs water evenly and cooks soft without turning sticky.',
    img: 'images/shoot/stack.webp', alt: 'Sacks of paddy stacked to the roof in the mill godown',
  },
  {
    key: 'sortex', t: 'Milled and Sortex-cleaned', d: 'Milled, graded, then passed through Sortex colour sorters that take out stones, husk and discoloured grains.',
    img: 'images/shoot/sorter.webp', alt: 'A worker at the Sortex colour sorter in the Vagdevi mill',
  },
  {
    key: 'packed', t: 'Packed in 26 kg', d: 'Weighed into the black-and-gold Tamil Express bag, with the batch number and packing date on every one.',
    img: 'images/shoot/carry.webp', alt: 'A worker carrying a sack up a loading conveyor',
  },
  {
    key: 'end', board: { en: 'YOUR KITCHEN', other: [{ lang: 'ta', text: 'உங்கள் சமையலறை' }] },
    t: 'Arrives at your kitchen', d: 'Soft, fragrant and a little sweet: rice for sambar, rasam, curd rice and a pot of pongal.',
    img: 'images/tamil-express/bowl.webp', alt: 'A bowl of cooked Ponni rice, from the Tamil Express bag',
  },
];

/** The departures board: the dishes Ponni is cooked for, at the hour they are usually eaten. */
export const TE_DEPARTURES: { time: string; en: string; ta: string; platform: number; boarding?: boolean }[] = [
  { time: '07:30', en: 'Ven pongal', ta: 'வெண் பொங்கல்', platform: 1 },
  { time: '12:30', en: 'Sambar sadam', ta: 'சாம்பார் சாதம்', platform: 2 },
  { time: '13:00', en: 'Rasam sadam', ta: 'ரசம் சாதம்', platform: 3, boarding: true },
  { time: '13:30', en: 'Thayir sadam', ta: 'தயிர் சாதம்', platform: 4 },
  { time: '16:30', en: 'Elumichai sadam', ta: 'எலுமிச்சை சாதம்', platform: 5 },
  { time: '20:00', en: 'Puliyodarai', ta: 'புளியோதரை', platform: 6 },
];
