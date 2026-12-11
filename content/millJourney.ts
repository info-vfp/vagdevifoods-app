export interface MillStageFact {
  k: string;
  v: string;
}

export interface MillStage {
  n: string;
  label: string;
  where: string;
  title: string;
  body: string;
  src: string;
  pos: string;
  /** Not shown on the page; carried into llms-full.txt. */
  facts: MillStageFact[];
}

const S = 'images/shoot/';

/** The walk through the mill, in the order the grain takes it. */
export const MILL_STAGES: MillStage[] = [
  {
    n: '01', label: 'The gate', where: 'Weighbridge, main gate',
    title: 'It begins with a truck and a wave',
    body: 'Paddy arrives from farmers in the villages around us and from the mandi. Every truck stops at the yellow weighbridge room on its way in and again on its way out, so nobody has to argue about the weight.',
    src: `${S}arrival.webp`, pos: 'center 60%',
    facts: [{ k: 'Recorded at', v: 'Gate cabin' }, { k: 'Weighed', v: 'In and out' }],
  },
  {
    n: '02', label: 'The sample', where: 'Intake bay',
    title: 'Let’s have a look at it, then',
    body: 'Before anything is unloaded we push a probe deep into the sacks and draw out a scoop from top to bottom. The good paddy can’t hide the bad.',
    src: `${S}sample.webp`, pos: '45% center',
    facts: [{ k: 'Drawn from', v: 'Multiple depths' }, { k: 'Before', v: 'Unloading' }],
  },
  {
    n: '03', label: 'The lab', where: 'Quality control room',
    title: 'A quick test in our little lab',
    body: 'The sample is weighed and tested for moisture while the truck waits. Too damp, and we say no, kindly but firmly. It saves everyone trouble later.',
    src: `${S}lab.webp`, pos: 'center 35%',
    facts: [{ k: 'Moisture band', v: '13–13.5%' }, { k: 'Decision', v: 'Accept / return' }],
  },
  {
    n: '04', label: 'Unloading', where: 'Intake pit',
    title: 'Then everybody lends a hand',
    body: 'Sack by sack, the paddy is tipped into the pit and lifted into the mill. This is where it gets its lot number, which stays with it all the way to your kitchen.',
    src: `${S}unload.webp`, pos: 'center 55%',
    facts: [{ k: 'Lot number', v: 'Assigned here' }, { k: 'Handling', v: 'Manual tip' }],
  },
  {
    n: '05', label: 'Drying and silos', where: 'Dryers and steel silos',
    title: 'A rest, until it’s ready',
    body: 'Dryers bring the grain down gently, and tall steel silos keep it dry. That’s why the rice you buy in April cooks just like the rice you bought in November.',
    src: `${S}silos.webp`, pos: 'center',
    facts: [{ k: 'Storage', v: 'Steel silos' }, { k: 'Drying', v: 'Mechanical' }],
  },
  {
    n: '06', label: 'Milling', where: 'Milling house',
    title: 'Off comes the husk',
    body: 'First the husk, then the bran, a little at a time. Going slowly is kinder to the grain, so more of it reaches you whole.',
    src: `${S}polishers.webp`, pos: 'center',
    facts: [{ k: 'Whiteners', v: 'SATAKE' }, { k: 'Stages', v: 'Multi-pass' }],
  },
  {
    n: '07', label: 'Polish and sort', where: 'Grading floor',
    title: 'Only the good ones get through',
    body: 'The rice is polished until it shines, then runs past cameras that spot every discoloured grain and puff it out of the way.',
    src: `${S}sorter.webp`, pos: '60% center',
    facts: [{ k: 'Sorting', v: 'Optical' }, { k: 'Grading', v: 'By length' }],
  },
  {
    n: '08', label: 'Bag and dispatch', where: 'Warehouse and loading yard',
    title: 'And it’s on its way to you',
    body: 'Into the bag, stitched shut, stacked and loaded. The papers are done the same day, and the truck pulls out past the same gate it came in by.',
    src: `${S}range.webp`, pos: 'center',
    facts: [{ k: 'Pack sizes', v: '10–50 kg' }, { k: 'Dispatch', v: 'Same day' }],
  },
];

export interface MachineryItem {
  tag: string;
  t: string;
  d: string;
  src: string;
  pos: string;
}

export const MILL_MACHINERY: MachineryItem[] = [
  { tag: 'Steam generation', t: 'The husk keeps the fire going', d: 'What comes off the paddy goes into our own 14-tonne boiler and makes the steam for the next batch. Nothing bought in, nothing thrown away.', src: `${S}furnace.webp`, pos: '35% center' },
  { tag: 'Storage', t: 'Room for a whole harvest', d: 'Our godown holds a season’s paddy, so we can buy when the farmer is ready to sell.', src: `${S}warehouse.webp`, pos: 'center' },
  { tag: 'Quality control', t: 'Every grain, side by side', d: 'Paddy, brown rice, white rice, broken and bran from the same lot, laid out on one blue plate and looked at together.', src: 'images/mill/grain_samples.webp', pos: 'center' },
];

export interface AlbumPhoto {
  src: string;
  alt: string;
  cap: string;
  tall?: boolean;
  pos?: string;
}

export const MILL_ALBUM: AlbumPhoto[] = [
  { src: `${S}winnow.webp`, alt: 'A man tossing grain in a red tray in a shaft of sunlight', cap: 'Winnowing, the old way', tall: true },
  { src: `${S}lift.webp`, alt: 'Four people lifting a heavy jute sack together', cap: 'Nobody lifts alone' },
  { src: `${S}hands.webp`, alt: 'Cupped hands full of golden paddy', cap: 'This is what it’s all about' },
  { src: `${S}smile.webp`, alt: 'A man in a pink shirt and orange turban, smiling', cap: 'Hello again!', tall: true, pos: 'center 30%' },
  { src: `${S}hut.webp`, alt: 'Four of the team talking outside the yellow weighbridge room', cap: 'Outside the weighbridge room' },
  { src: `${S}tractor.webp`, alt: 'A man on a red tractor', cap: 'On the red tractor', tall: true, pos: 'center 70%' },
  { src: `${S}yard.webp`, alt: 'Four workers with rakes beside heaps of paddy in a sunlit yard', cap: 'Sun, dust and paddy' },
  { src: `${S}thumbs.webp`, alt: 'Three workers giving a thumbs up', cap: 'All good here' },
  { src: `${S}carry.webp`, alt: 'A worker guiding a jute sack up a conveyor', cap: 'Up it goes', tall: true },
  { src: `${S}grain_heap.webp`, alt: 'Grain pouring into a golden heap', cap: 'Pouring gold' },
  { src: `${S}sunset.webp`, alt: 'A worker giving a thumbs up in evening light', cap: 'End of the day' },
  { src: `${S}dust.webp`, alt: 'A worker walking through a dusty, sunlit yard', cap: 'Evening in the yard', tall: true },
];
