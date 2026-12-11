import { FESTIVAL_PACK_BLACK_URL, FESTIVAL_PACK_PINK_URL } from '../constants';

export interface FestivalPack {
  key: 'pink' | 'black';
  name: string;
  variety: string;
  img: string;
  good: string;
}

export const FESTIVAL_PACKS: FestivalPack[] = [
  { key: 'pink', name: 'Festival Pink', variety: 'JSR Lachkari Kolam', img: FESTIVAL_PACK_PINK_URL, good: 'Biryani, pulao, bagara annam. Long, separate grains for the dishes that are the centre of the table.' },
  { key: 'black', name: 'Festival Black', variety: 'HMT', img: FESTIVAL_PACK_BLACK_URL, good: 'Meals, pulihora, curd rice and pongal. Soft and light, for feeding a crowd plate after plate.' },
];

export interface FestivalDay {
  name: string;
  when: string;
  dish: string;
  pack: FestivalPack['key'];
  colour: string;
}

/** A year of celebrations and what is usually cooking for each. */
export const FESTIVAL_DAYS: FestivalDay[] = [
  { name: 'Sankranti', when: 'January', dish: 'Pongal, sweet and savoury', pack: 'black', colour: '#FFC90E' },
  { name: 'Ugadi', when: 'March or April', dish: 'Pulihora', pack: 'black', colour: '#38B44A' },
  { name: 'Eid', when: 'Moves through the year', dish: 'Biryani', pack: 'pink', colour: '#1FA0E0' },
  { name: 'Bonalu', when: 'July', dish: 'Bonam, rice with jaggery and milk', pack: 'black', colour: '#F59A2E' },
  { name: 'Bathukamma', when: 'September or October', dish: 'Pulihora and daddojanam', pack: 'black', colour: '#E4187C' },
  { name: 'Diwali', when: 'October or November', dish: 'Pulao and payasam', pack: 'pink', colour: '#FF5A36' },
  { name: 'Christmas', when: 'December', dish: 'Biryani', pack: 'pink', colour: '#7B3FB5' },
  { name: 'Weddings', when: 'All year round', dish: 'Biryani, pulao, bagara annam', pack: 'pink', colour: '#E4187C' },
];

/**
 * Uncooked rice per guest, in grams, for the feast calculator. A cook's rule of thumb, not a
 * measurement: about 125 g when rice is the meal, 75 g when it is one dish among many.
 */
export const GRAMS_PER_GUEST = { main: 125, side: 75 };
export const BAG_KG = 26;
