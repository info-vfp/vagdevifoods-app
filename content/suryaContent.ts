import { SURYA_PRICES, inr } from '../constants';
import type { FaqItem } from './faq';

export interface SuryaSku {
  key: 'pink' | 'black';
  tag: string;
  name: string;
  short: string;
  variety: string;
  img: string;
  pitch: string;
  dishes: string[];
  specs: { k: string; v: string }[];
}

export const SURYA_SKUS: SuryaSku[] = [
  {
    key: 'pink', tag: 'Best-seller in the north', name: 'Surya Pink', short: 'Pink', variety: 'JSR Lachkari Kolam',
    img: 'images/products/surya/pack_pink_jsr.webp',
    pitch: 'The everyday cooker rice. Cooks fluffy and separate, never gluey: the grain that holds up in pulao, jeera rice and a plain dal-chawal night.',
    dishes: ['Pulao', 'Jeera rice', 'Dal-chawal', 'Biryani'],
    specs: [
      { k: 'Grain', v: 'Medium, slender' },
      { k: 'Cooks', v: 'Fluffy and separate' },
      { k: 'Packs', v: '10, 26 and 30 kg' },
    ],
  },
  {
    key: 'black', tag: 'Best-seller in the south', name: 'Surya Black', short: 'Black', variety: 'HMT boiled',
    img: 'images/products/surya/pack_black_hmt.webp',
    pitch: 'Boiled rice for kitchens where rice is the meal, not the side. Soft, light and easy to digest: the one that goes with sambar, rasam and curd rice.',
    dishes: ['Sambar rice', 'Rasam', 'Curd rice', 'Lemon rice'],
    specs: [
      { k: 'Grain', v: 'Short, fine' },
      { k: 'Cooks', v: 'Soft and light' },
      { k: 'Packs', v: '10, 26 and 30 kg' },
    ],
  },
];

/**
 * The cooking guides. The first three are exactly what is printed on the back of the 30 kg
 * pink bag, for one 200 g cup; keep them in step with the print. Biryani is not on the bag.
 */
export interface CookMethod {
  key: 'cooker' | 'electric' | 'drain' | 'biryani';
  label: string;
  title: string;
  blurb: string;
  dials: { k: string; v: string }[];
  pack: string;
  steps: { n: string; t: string; d: string }[];
}

export const COOK_METHODS: CookMethod[] = [
  {
    key: 'cooker', label: 'Pressure cooker', title: 'Pressure cooker',
    blurb: 'How most homes cook it, as printed on the back of the bag.',
    dials: [{ k: 'Rice : water', v: '1 : 2' }, { k: 'Whistles', v: '3' }, { k: 'Wait', v: '15 min' }],
    pack: 'Pink JSR (black HMT takes one more whistle)',
    steps: [
      { n: '1', t: 'Rinse and add water', d: 'Rinse 1 cup (200 g) of rice and put it in the cooker with 2 cups (400 ml) of water.' },
      { n: '2', t: 'Medium heat', d: 'Close the lid and cook on a medium flame.' },
      { n: '3', t: 'Three whistles', d: 'Turn off the stove after the third whistle.' },
      { n: '4', t: 'Wait 15 minutes', d: 'Leave the lid on for 15 minutes before you open it. One cup serves two or three.' },
    ],
  },
  {
    key: 'electric', label: 'Electric cooker', title: 'Electric rice cooker',
    blurb: 'Set it and leave it. A rice cooker keeps its steam in, so it needs only a little more water than a pressure cooker.',
    dials: [{ k: 'Rice : water', v: '1 : 2¼' }, { k: 'Cycle', v: 'Auto' }, { k: 'Wait', v: '10 min' }],
    pack: 'Pink JSR',
    steps: [
      { n: '1', t: 'Rinse and add water', d: 'Rinse 1 cup (200 g) of rice and add 2¼ cups (450 ml) of water.' },
      { n: '2', t: 'Switch it on', d: 'Switch the cooker on and let it run its cycle without lifting the lid.' },
      { n: '3', t: 'Wait 10 minutes', d: 'When the cycle ends, leave it closed for another 10 minutes before you serve.' },
    ],
  },
  {
    key: 'drain', label: 'Draining method', title: 'The draining method',
    blurb: 'The traditional way, in a big open pot. The extra water carries the starch away and the grains stay separate.',
    dials: [{ k: 'Water', v: '5–6 cups' }, { k: 'Boil', v: '15–20 min' }, { k: 'Rest', v: '5 min' }],
    pack: 'Pink JSR · Black HMT',
    steps: [
      { n: '1', t: 'Plenty of water', d: 'Rinse 1 cup (200 g) of rice and put it in a large pot with lots of water, 5 to 6 cups.' },
      { n: '2', t: 'Rolling boil, uncovered', d: 'Bring it to a rolling boil and cook uncovered for 15 to 20 minutes.' },
      { n: '3', t: 'Drain it all', d: 'Pour it through a strainer and drain away all the extra water. (Many homes keep the kanji to drink.)' },
      { n: '4', t: 'Let it rest', d: 'Leave the rice uncovered, or spread it out, for 5 minutes.' },
    ],
  },
  {
    key: 'biryani', label: 'Biryani & pulao', title: 'Biryani & pulao',
    blurb: 'Not on the bag: this is how our own kitchen does it. JSR holds its shape under layering and dum.',
    dials: [{ k: 'Soak', v: '30 min' }, { k: 'Cook to', v: '70%' }, { k: 'Dum', v: '15 min' }],
    pack: 'Pink JSR',
    steps: [
      { n: '1', t: 'Soak a full 30 minutes', d: 'Longer soak, shorter boil. The grain grows longer instead of breaking when you layer it.' },
      { n: '2', t: 'Par-boil to seventy percent', d: 'In salted water with a bay leaf and cloves. The grain should still resist at the centre.' },
      { n: '3', t: 'Layer while hot, seal the pot', d: 'Rice over the masala, saffron milk and fried onion on top. Seal with dough or a tight lid and a weight.' },
      { n: '4', t: 'Dum on the lowest flame, 15 minutes', d: 'Put a tawa under the pot. Rest it another ten minutes before you open it at the table.' },
    ],
  },
];

/** The three "perfect rice secrets" at the foot of the bag's cooking box. */
export const COOK_TIPS: { t: string; d: string }[] = [
  { t: 'Rinse well', d: 'for fluffier grains' },
  { t: 'Always rest', d: 'the rice after cooking' },
  { t: 'Fluff with a fork', d: 'before serving' },
];

/**
 * What each mark on the 30 kg pink bag means. x and y place the numbered dot, in percent of
 * public/images/surya/bag_front.webp or bag_back.webp. The back image is the back panel and
 * the part of the seam flap that shows beside it, cropped from the print file.
 */
export interface BagMark {
  key: string;
  x: number;
  y: number;
  t: string;
  d: string;
  link?: { label: string; href: string };
}

export const BAG_MARKS: { front: BagMark[]; back: BagMark[] } = {
  front: [
    { key: 'iso', x: 9, y: 3.9, t: 'ISO 22000:2018', d: 'An international food-safety standard. Our mill at Yadgarpally is certified to it.' },
    { key: 'clean', x: 88, y: 8.2, t: 'Machine-cleaned', d: 'Before it is packed, the rice runs through machines that take out stones, husk and discoloured grains.' },
    { key: 'gmp', x: 88, y: 20.5, t: 'GMP', d: 'Good Manufacturing Practice: the hygiene rules for how food is handled and packed.' },
    { key: 'qr', x: 14.7, y: 57.2, t: 'Scan to check us', d: 'Point your phone camera at the code to see the company’s address details.' },
    { key: 'love', x: 50, y: 53.4, t: 'Love in every bite', d: 'The line on every Surya bag, in every colour.' },
    { key: 'weight', x: 84.4, y: 56.1, t: 'Net weight 30 kg', d: 'Surya also comes in 10 kg and 26 kg bags.' },
    { key: 'scripts', x: 50, y: 89.4, t: 'Four scripts', d: 'The rice’s name in Hindi, Telugu, Kannada and Tamil, so anyone at home can read it.' },
  ],
  back: [
    { key: 'about', x: 60.5, y: 48.9, t: 'What is inside', d: 'JSR Lachkari Kolam, a medium-long grain, chosen for how well it cooks, its aroma and how long it keeps.' },
    { key: 'cook', x: 35, y: 57.8, t: 'How to cook it', d: 'Pressure cooker, electric cooker and the draining method, step by step. They are on this page too.', link: { label: 'Cooking guide', href: '#cook' } },
    { key: 'nutrition', x: 73.4, y: 57.8, t: 'Nutrition per 100 g', d: '365 kcal, 82 g carbohydrate, 7 g protein, 3 g fibre and 1 g fat. No cholesterol.' },
    { key: 'care', x: 33, y: 70, t: 'Customer care', d: 'Suggestions and complaints go to our customer care desk, on the number and email printed here.', link: { label: '63005 02646', href: 'tel:+916300502646' } },
    { key: 'fssai', x: 22, y: 78.7, t: 'FSSAI licence', d: 'Licence number 13618008000475. Every packed food sold in India must carry one.' },
    { key: 'batch', x: 45, y: 84.4, t: 'Batch and packing month', d: 'Each bag carries its batch number and the month it was packed. Best before 24 months from packing.' },
    { key: 'care-bag', x: 55, y: 96.4, t: 'Handle with care', d: 'Please don’t lift the bag with hooks, and recycle it when it is empty.' },
  ],
};

export interface SuryaColour {
  name: string;
  hex: string;
  img: string;
  variety: string;
  d: string;
  sizes: string;
}

export const SURYA_COLOURS: SuryaColour[] = [
  { name: 'Pink', hex: '#D6197B', img: 'images/surya/shelf_pink.webp', variety: 'JSR Lachkari Kolam', d: 'The flagship. Our highest-volume pack, strongest across the northern markets.', sizes: '10, 26 and 30 kg' },
  { name: 'Black', hex: '#141414', img: 'images/surya/shelf_black.webp', variety: 'HMT boiled', d: 'Equal in volume to pink. The boiled-rice pack that moves through the south.', sizes: '10, 26 and 30 kg' },
  { name: 'Dark green', hex: '#12603A', img: 'images/surya/shelf_darkgreen.webp', variety: 'JSR steam', d: 'A steam-milled JSR for buyers who want the same grain without the boil.', sizes: '26 and 30 kg' },
  { name: 'Parrot green', hex: '#3FA935', img: 'images/surya/shelf_parrotgreen.webp', variety: 'JSR steam', d: 'A second steam line, for dealers who run two grades side by side.', sizes: '26 and 30 kg' },
  { name: 'Orange', hex: '#EE7A1E', img: 'images/surya/shelf_orange.webp', variety: 'JSR', d: 'A regional favourite with a loyal pocket of kirana shops behind it.', sizes: '26 and 30 kg' },
  { name: 'Red', hex: '#C81E28', img: 'images/surya/shelf_red.webp', variety: 'JSR', d: 'Stands out on a crowded shelf, and easy for a regular customer to point at.', sizes: '26 and 30 kg' },
  { name: 'Blue', hex: '#1B4F9C', img: 'images/surya/shelf_blue.webp', variety: 'JSR', d: 'Sold in the dealer territories where blue is the Surya bag people know.', sizes: '26 and 30 kg' },
  { name: 'Silver', hex: '#B9BEC4', img: 'images/surya/shelf_silver.webp', variety: 'JSR premium', d: 'The top of the range: the cleanest mill run of the season.', sizes: '26 and 30 kg' },
];

export interface SuryaBuyer {
  who: string;
  t: string;
  d: string;
  img: string;
  alt: string;
  cta: string;
  waMessage: string;
}

export const SURYA_BUYERS: SuryaBuyer[] = [
  {
    who: 'Home kitchens', t: 'A bag that lasts the month',
    d: 'The 26 kg bag is the size most families buy. Ask your kirana shop for Surya by colour, or message us and we will tell you the nearest shop.',
    img: 'images/shoot/range.webp', alt: 'Bags of Vagdevi rice lined up on a bench at the mill',
    cta: 'Find a shop near me',
    waMessage: "Hello, where can I buy Vagdevi's Surya rice?\n• My city / area: \n• Pink or Black: ",
  },
  {
    who: 'Chefs & cloud kitchens', t: 'The same rice, delivery after delivery',
    d: 'Same variety, same mill, the same behaviour in the pot, so your rice does not change between one order and the next.',
    img: 'images/shoot/inspect.webp', alt: 'A man at the mill smelling a handful of rice to check it',
    cta: 'Ask for a sample',
    waMessage: "Hello, I run a kitchen and would like a Surya rice sample.\n• Restaurant / kitchen: \n• City: \n• Monthly requirement: ",
  },
  {
    who: 'Dealers & distributors', t: 'A bag your customers come back for',
    d: 'Eight colours, three pack sizes, and a mill that answers the phone. Supplied territory by territory from Miryalaguda.',
    img: 'images/shoot/truck_gate.webp', alt: 'A lorry loaded with sacks at the Vagdevi Food Products gate',
    cta: 'Talk about stocking',
    waMessage: "Hello, I'd like to become a Surya dealer.\n• City / territory: \n• Existing business: \n• Monthly volume: ",
  },
];

/**
 * What people search for about Surya, answered on the page. Search Console shows most visits
 * come from price and "where to buy" searches. Every answer here is rendered on /surya, and the
 * FAQPage structured data is built from this same array.
 */
export const SURYA_FAQ: FaqItem[] = [
  {
    q: 'What is the price of Surya rice?',
    a: `${inr(SURYA_PRICES.bag30)} for a 30 kg bag and ${inr(SURYA_PRICES.bag26)} for a 26 kg bag, about ${inr(SURYA_PRICES.perKg)} a kilo. The price is the same for pink JSR and black HMT. For dealer and bulk orders, message us on WhatsApp.`,
  },
  {
    q: 'Where can I buy Surya rice?',
    a: 'Ask for Surya at your kirana shop by the colour of the bag. If your shop does not stock it yet, message us on WhatsApp with your city: we will tell you the nearest shop, or supply you direct.',
  },
  {
    q: 'What is the difference between Surya pink and black?',
    a: 'Pink is JSR Lachkari Kolam, a medium, slender grain that cooks fluffy and separate, for pulao, jeera rice and everyday meals. Black is HMT boiled rice, short and fine, soft and light, for sambar, rasam and curd rice.',
  },
  {
    q: 'Which bag sizes does Surya come in?',
    a: 'Pink and black come in 10, 26 and 30 kg bags. The other colours come in 26 and 30 kg bags.',
  },
  {
    q: 'How do I cook Surya rice in a pressure cooker?',
    a: 'Rinse 1 cup (200 g) of rice, add 2 cups (400 ml) of water and cook on a medium flame. Turn off the stove after 3 whistles and wait 15 minutes before opening. One cup serves two or three.',
  },
];
