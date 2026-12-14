// GENERATED FILE — do not edit by hand.
// Run `npm run blog` (or any `npm run build`) to regenerate from content/blog/posts/*.md.
// See scripts/generate-blog-index.mjs.

export interface BlogPostMeta {
  /** The file name, and the last part of the URL: /blog/<slug>. */
  slug: string;
  title: string;
  /** The meta description: what the post answers, 110–165 characters. */
  description: string;
  category: string;
  /** A photograph under public/, shown at the top of the post and on its card. */
  image: string;
  imageAlt: string;
  /** The short, direct answer shown first on the page, and quoted by AI search. */
  summary: string;
  related: readonly string[];
  /** ISO dates. */
  published: string;
  updated: string;
  words: number;
  minutes: number;
}

export const BLOG_CATEGORIES = ["Rice varieties","Cooking & storage","Buying & business","Inside the mill","Export"] as const;

/** Every post, newest first. */
export const BLOG_POSTS: readonly BlogPostMeta[] = [
  {
    "slug": "ponni-rice-guide",
    "title": "Ponni Rice and Akshaya Ponni: A Guide for Tamil Kitchens",
    "description": "Ponni is the everyday rice of Tamil Nadu. What Ponni and Akshaya Ponni are, raw vs boiled Ponni, what to cook, and what to look for on the bag.",
    "category": "Rice varieties",
    "image": "images/products/tamil-express/pack_ponni.webp",
    "imageAlt": "The Tamil Express Akshaya Ponni rice bag",
    "summary": "Ponni is a fine, medium-short grain that is the everyday rice of Tamil Nadu: soft, light and easy to digest, for sambar sadam, rasam sadam, thayir sadam and pongal. Akshaya Ponni is a Ponni-type rice sold under that name. Raw Ponni is white and soft; boiled Ponni is firmer and cream-coloured. Aged Ponni cooks fluffier.",
    "related": [
      "what-is-hmt-rice",
      "why-aged-rice-cooks-better",
      "best-rice-for-idli-and-dosa"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 507,
    "minutes": 2
  },
  {
    "slug": "raw-vs-steam-vs-boiled-rice",
    "title": "Raw, Steam and Boiled Rice: What's the Difference?",
    "description": "Raw, steam and boiled (parboiled) rice come from the same paddy but cook very differently. How each is made, how it tastes and which one to buy.",
    "category": "Rice varieties",
    "image": "images/mill/boiler_14ton.webp",
    "imageAlt": "The 14-tonne boiler that makes steam for parboiling at the Vagdevi mill",
    "summary": "Raw rice is milled from dried paddy with no heat; it is white, aromatic and soft. Steam rice is paddy steamed briefly before milling; it cooks fluffier and more separate. Boiled or parboiled rice is soaked and steamed before milling; it is firm, slightly golden, breaks less and holds well in large pots.",
    "related": [
      "what-is-double-boiled-rice",
      "sona-masoori-vs-jsr-vs-hmt",
      "best-rice-for-idli-and-dosa"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 602,
    "minutes": 3
  },
  {
    "slug": "rnr-15048-telangana-sona",
    "title": "RNR 15048 (Telangana Sona) Rice: What Buyers Should Know",
    "description": "RNR 15048, sold as Telangana Sona, is a fine rice bred in Telangana and noted for a lower glycaemic index. How it cooks, who it suits and how to buy it.",
    "category": "Rice varieties",
    "image": "images/products/varieties/rnr_rice.webp",
    "imageAlt": "A close-up of fine RNR rice grains",
    "summary": "RNR 15048, better known as Telangana Sona, is a fine-grain rice variety bred by Telangana's state agricultural university at its Rajendranagar research centre, which gives it the letters RNR. It cooks soft like Sona Masoori and has been reported to have a lower glycaemic index than many common varieties, which is why people watching their blood sugar often ask for it.",
    "related": [
      "sona-masoori-vs-jsr-vs-hmt",
      "what-is-hmt-rice",
      "how-to-check-rice-quality"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 538,
    "minutes": 2
  },
  {
    "slug": "sona-masoori-vs-jsr-vs-hmt",
    "title": "Sona Masoori, JSR or HMT: Which Rice Should You Buy?",
    "description": "JSR, HMT and Sona Masoori compared by grain, texture and best dishes, so you can pick the right everyday rice for your kitchen, hotel or shop.",
    "category": "Rice varieties",
    "image": "images/products/varieties/jsr_rice.webp",
    "imageAlt": "A close-up of JSR rice grains on a plate",
    "summary": "Pick JSR when you want long, separate grains for pulao, jeera rice and biryani-style dishes. Pick HMT or Sona Masoori when you want soft, light rice for sambar, rasam, curd rice and daily meals. All three are medium-fine grains from South India and come as raw, steam or boiled rice.",
    "related": [
      "what-is-jsr-rice",
      "what-is-hmt-rice",
      "raw-vs-steam-vs-boiled-rice"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 677,
    "minutes": 3
  },
  {
    "slug": "what-is-double-boiled-rice",
    "title": "What Is Double-Boiled Rice and Who Buys It?",
    "description": "Double-boiled rice is paddy soaked and steamed before milling. It cooks firm, separate and forgiving. How it is made, how to cook it and who it suits.",
    "category": "Rice varieties",
    "image": "images/shoot/furnace.webp",
    "imageAlt": "The boiler furnace at the Vagdevi mill, fired with rice husk",
    "summary": "Double-boiled rice is parboiled rice: the paddy is soaked, steamed thoroughly and dried before the husk is removed. The grain comes out firm, cream-coloured and very hard to overcook, which makes it the rice of choice for hostels, messes, canteens, caterers and many South Indian homes.",
    "related": [
      "raw-vs-steam-vs-boiled-rice",
      "bulk-rice-buying-guide",
      "best-rice-for-idli-and-dosa"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 594,
    "minutes": 3
  },
  {
    "slug": "what-is-hmt-rice",
    "title": "What Is HMT Rice? A Guide to the Soft Everyday Grain",
    "description": "HMT rice is a fine, short grain that cooks soft and light, ideal for sambar, rasam and curd rice. Where it comes from, how it cooks and how to buy it.",
    "category": "Rice varieties",
    "image": "images/products/varieties/hmt_rice.webp",
    "imageAlt": "A close-up of fine HMT rice grains",
    "summary": "HMT is a fine, short-grain rice that cooks soft and light. It is the everyday rice of many homes in Telangana, Andhra Pradesh and Tamil Nadu, traded alongside Sona Masoori and Ponni-type rice, and it suits sambar rice, rasam rice, curd rice and pongal.",
    "related": [
      "sona-masoori-vs-jsr-vs-hmt",
      "ponni-rice-guide",
      "pressure-cooker-rice-water-ratio"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 513,
    "minutes": 2
  },
  {
    "slug": "what-is-jsr-rice",
    "title": "What Is JSR Rice? Lachkari Kolam Explained",
    "description": "JSR rice, also sold as Lachkari Kolam, is a medium-fine grain that cooks into separate, fluffy grains. What it is, how it cooks and what to make with it.",
    "category": "Rice varieties",
    "image": "images/shoot/grain_heap.webp",
    "imageAlt": "Golden paddy pouring into a heap at the Vagdevi mill",
    "summary": "JSR is a medium-fine rice grown widely in Telangana and traded across South and West India, often under the name Lachkari Kolam. It cooks into separate, fluffy grains that hold their shape, which makes it a favourite for pulao, jeera rice, bagara annam and large-batch biryani.",
    "related": [
      "sona-masoori-vs-jsr-vs-hmt",
      "best-rice-for-biryani-and-pulao",
      "raw-vs-steam-vs-boiled-rice"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 581,
    "minutes": 3
  },
  {
    "slug": "best-rice-for-biryani-and-pulao",
    "title": "Best Rice for Biryani and Pulao When Basmati Isn't the Answer",
    "description": "Basmati isn't the only biryani rice. Why caterers and homes in Telangana use JSR for pulao, bagara annam and large-batch biryani, and how to cook it.",
    "category": "Cooking & storage",
    "image": "images/tamil-express/bowl.webp",
    "imageAlt": "A bowl of cooked white rice with separate grains",
    "summary": "For long-grain dum biryani, basmati is the classic choice. For pulao, bagara annam, jeera rice and biryani cooked for large functions, JSR is the practical favourite in Telangana: it stays in separate grains, holds its shape through layering and dum, and costs far less. Soak it 30 minutes, par-boil to about 70 percent and finish on dum.",
    "related": [
      "what-is-jsr-rice",
      "rice-quantity-per-person-for-functions",
      "sona-masoori-vs-jsr-vs-hmt"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 560,
    "minutes": 3
  },
  {
    "slug": "rice-quantity-per-person-for-functions",
    "title": "How Much Rice Per Person for a Wedding or Function?",
    "description": "A cook's rule of thumb for rice per guest at weddings and functions: 125 g uncooked when rice is the meal, 75 g when it is a side, with worked examples.",
    "category": "Cooking & storage",
    "image": "images/festival/scene.webp",
    "imageAlt": "An illustrated parade of Indian festivals and a bowl of pulao",
    "summary": "Plan about 125 g of uncooked rice per guest when rice is the main dish, such as biryani or a rice-and-curry meal, and about 75 g per guest when rice is one dish among many. For 200 guests with rice as the main dish that is 25 kg, about one 26 kg bag. Add 5 to 10 percent for second helpings and the cooks.",
    "related": [
      "best-rice-for-biryani-and-pulao",
      "bulk-rice-buying-guide",
      "what-is-jsr-rice"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 513,
    "minutes": 2
  },
  {
    "slug": "how-to-store-rice-at-home",
    "title": "How to Store a 26 kg Rice Bag at Home Without Pests",
    "description": "Keep a month's rice fresh and free of weevils: where to keep the bag, which containers work, natural repellents, and what to do if pests get in.",
    "category": "Cooking & storage",
    "image": "images/shoot/stack.webp",
    "imageAlt": "Rice sacks stacked high in a dry warehouse",
    "summary": "Keep rice cool, dry, off the floor and away from walls. Transfer what you will use in the next week or two into a clean, airtight container, keep the bag tightly closed, and add dried neem or bay leaves as a deterrent. Check it weekly, and use older rice first.",
    "related": [
      "why-aged-rice-cooks-better",
      "rice-bag-label-guide",
      "how-to-check-rice-quality"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 597,
    "minutes": 3
  },
  {
    "slug": "pressure-cooker-rice-water-ratio",
    "title": "Pressure Cooker Rice: Water Ratio, Whistles and Resting Time",
    "description": "The water ratio, number of whistles and resting time for perfect pressure cooker rice, plus rice cooker and draining methods, as printed on our Surya bag.",
    "category": "Cooking & storage",
    "image": "images/surya/bag_cooking.webp",
    "imageAlt": "The cooking instructions printed on the back of the Surya rice bag",
    "summary": "For one cup (200 g) of rinsed rice, use two cups (400 ml) of water in a pressure cooker, cook to three whistles, turn off the stove and leave the lid on for 15 minutes. Boiled HMT takes one more whistle. In an electric rice cooker use 2¼ cups of water and rest 10 minutes after the cycle.",
    "related": [
      "what-is-jsr-rice",
      "what-is-hmt-rice",
      "why-aged-rice-cooks-better"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 586,
    "minutes": 3
  },
  {
    "slug": "telangana-festival-rice-dishes",
    "title": "Rice for Every Festival: Telangana's Year in Rice Dishes",
    "description": "From Sankranti pongal and Ugadi pulihora to Bonalu bonam, Bathukamma daddojanam and Eid biryani: the rice dishes of Telangana's festivals and which rice suits each.",
    "category": "Cooking & storage",
    "image": "images/festival/scene.webp",
    "imageAlt": "An illustrated parade of Indian festivals with a bowl of pulao",
    "summary": "In Telangana, almost every festival has its rice dish: pongal at Sankranti, pulihora at Ugadi, bonam at Bonalu, pulihora and daddojanam at Bathukamma, pulao and payasam at Diwali, and biryani at Eid, Christmas and weddings. Soft rice such as HMT suits pongal, pulihora and curd rice; JSR, which keeps separate grains, suits biryani and pulao.",
    "related": [
      "rice-quantity-per-person-for-functions",
      "best-rice-for-biryani-and-pulao",
      "what-is-hmt-rice"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 532,
    "minutes": 2
  },
  {
    "slug": "best-rice-for-idli-and-dosa",
    "title": "Which Rice for Idli and Dosa Batter?",
    "description": "Boiled rice makes the softest idlis; raw rice gives crisp dosas. Which rice to use, the usual rice-to-urad ratios, and tips for a batter that ferments well.",
    "category": "Cooking & storage",
    "image": "images/shoot/hands_pour.webp",
    "imageAlt": "Hands letting golden paddy run through the fingers",
    "summary": "For soft, spongy idlis, use parboiled (boiled) rice, often sold as idli rice. For crisp dosas, many cooks use raw rice or a mix of raw and boiled rice. A common home ratio is about four parts rice to one part urad dal for idli, and three to one for dosa, with methi seeds to help fermentation.",
    "related": [
      "raw-vs-steam-vs-boiled-rice",
      "what-is-double-boiled-rice",
      "ponni-rice-guide"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 550,
    "minutes": 3
  },
  {
    "slug": "why-aged-rice-cooks-better",
    "title": "Why Aged (Old) Rice Cooks Better Than New Rice",
    "description": "Old rice cooks fluffier and less sticky than new-crop rice. Why rice changes in storage, how to tell old from new, and why aged rice costs more.",
    "category": "Cooking & storage",
    "image": "images/shoot/warehouse.webp",
    "imageAlt": "Rice sacks stacked high in the Vagdevi warehouse",
    "summary": "In the months after harvest, the starch and proteins in rice slowly change. Aged or old-crop rice absorbs more water, swells more, and cooks into firmer, separate grains, while new-crop rice tends to turn soft and sticky. That is why aged rice, like Tamil Express Akshaya Ponni, is prized and often costs more.",
    "related": [
      "kharif-vs-rabi-rice",
      "how-to-store-rice-at-home",
      "ponni-rice-guide"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 616,
    "minutes": 3
  },
  {
    "slug": "which-rice-bag-size-to-buy",
    "title": "10, 26 or 30 kg: Which Rice Bag Size Should You Buy?",
    "description": "How long a 10, 26 or 30 kg rice bag lasts for families, hostels and restaurants, how to work out your monthly rice, and when bigger bags stop being a saving.",
    "category": "Buying & business",
    "image": "images/shoot/carry.webp",
    "imageAlt": "A worker guiding a jute rice sack up a conveyor",
    "summary": "A 10 kg bag suits a small household or anyone trying a new rice. A 26 kg bag is roughly a month of rice for a family that eats rice twice a day. A 30 kg bag suits restaurants, canteens and large families, and 50 kg bags are for bulk buyers. Buy a size you will finish within about six weeks so the rice stays fresh.",
    "related": [
      "how-to-store-rice-at-home",
      "bulk-rice-buying-guide",
      "rice-quantity-per-person-for-functions"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 441,
    "minutes": 2
  },
  {
    "slug": "bulk-rice-buying-guide",
    "title": "Buying Rice in Bulk: A Guide for Restaurants and Caterers",
    "description": "How to buy rice in bulk direct from a mill: choosing variety and process, bag sizes, samples, lab reports, lot numbers, delivery and storage for kitchens.",
    "category": "Buying & business",
    "image": "images/shoot/truck_gate.webp",
    "imageAlt": "A loaded truck at the Vagdevi mill gate",
    "summary": "Decide the variety (JSR, HMT or RNR) and the process (steam or boiled) from the dishes you cook, ask for a sample and the lab report for the lot, agree bag size, price and delivery date in writing, and check lot numbers on arrival. Buying direct from a mill gives you consistency from one order to the next.",
    "related": [
      "what-is-double-boiled-rice",
      "reading-a-rice-lab-report",
      "how-to-check-rice-quality"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 630,
    "minutes": 3
  },
  {
    "slug": "how-to-check-rice-quality",
    "title": "How to Check Rice Quality Before You Buy: 8 Simple Tests",
    "description": "Eight simple checks for rice quality at home or in the shop: colour, broken grains, chalkiness, stones, smell, moisture, a test cook and the label.",
    "category": "Buying & business",
    "image": "images/mill/grain_samples.webp",
    "imageAlt": "Paddy, brown rice, white rice, broken rice and bran laid out on a blue plate",
    "summary": "Spread a handful of rice on a white plate and check for even colour, few broken or chalky grains and no stones or husk. Smell it for mustiness, bite a grain to check it is dry and hard, read the bag for the packing date, lot number and FSSAI licence, and always cook a small test batch before buying in bulk.",
    "related": [
      "reading-a-rice-lab-report",
      "what-is-sortex-rice",
      "rice-bag-label-guide"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 553,
    "minutes": 3
  },
  {
    "slug": "reading-a-rice-lab-report",
    "title": "How to Read a Rice Lab Report: Moisture, Broken %, Whiteness",
    "description": "What each line on a rice quality report means (moisture, broken percentage, grain length, whiteness, purity and crop year) and what figures to expect.",
    "category": "Buying & business",
    "image": "images/shoot/lab.webp",
    "imageAlt": "Rice samples being weighed in the Vagdevi quality lab",
    "summary": "A rice lab report tells you how a lot will store, look and cook. Moisture around 13 to 14 percent keeps rice stable. Broken percentage tells you how many grains are not whole. Average grain length confirms the variety and grade. Whiteness, measured on a Kett meter, shows the degree of milling and polish. Purity tells you how much of the rice is the stated variety.",
    "related": [
      "bulk-rice-buying-guide",
      "rice-export-documents-india",
      "how-to-check-rice-quality"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 632,
    "minutes": 3
  },
  {
    "slug": "kharif-vs-rabi-rice",
    "title": "Kharif vs Rabi Rice: What the Season Means for Buyers",
    "description": "Kharif (vanakalam) and rabi (yasangi) paddy in Telangana differ in season, milling and supply. What the crop season means for rice quality, price and buying.",
    "category": "Buying & business",
    "image": "images/shoot/yard.webp",
    "imageAlt": "Workers raking heaps of paddy in a sunlit yard",
    "summary": "In Telangana, kharif or vanakalam paddy is grown in the monsoon and harvested around October and November; rabi or yasangi paddy is grown in the dry season and harvested around March to May. Rabi paddy, harvested in summer heat, tends to break more when milled as raw rice, which is one reason much of it is parboiled. New-crop rice from either season cooks softer until it has aged.",
    "related": [
      "why-aged-rice-cooks-better",
      "miryalaguda-rice-hub",
      "raw-vs-steam-vs-boiled-rice"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 514,
    "minutes": 2
  },
  {
    "slug": "private-label-rice-packing",
    "title": "Private-Label Rice: How to Launch Your Own Rice Brand",
    "description": "How private-label rice works in India: choosing the rice, bag sizes, artwork, labelling and FSSAI, samples, lot numbers and working with a mill that packs for you.",
    "category": "Buying & business",
    "image": "images/shoot/range.webp",
    "imageAlt": "A row of rice bags in different brand colours",
    "summary": "In private-label rice, a mill mills and packs rice in bags printed with your brand. You choose the variety, process and bag size, supply artwork that meets Indian labelling rules, hold your own food licence as the brand owner, approve a sample, and the mill packs each lot with a lot number and lab report.",
    "related": [
      "bulk-rice-buying-guide",
      "rice-bag-label-guide",
      "iso-22000-rice-mill"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 654,
    "minutes": 3
  },
  {
    "slug": "rice-bag-label-guide",
    "title": "What's Printed on a Rice Bag: MRP, FSSAI Number, Lot and More",
    "description": "How to read a rice bag in India: MRP, net weight, packing date, lot number, FSSAI licence, packer's address, variety and consumer care, and why each matters.",
    "category": "Buying & business",
    "image": "images/surya/bag_back.webp",
    "imageAlt": "The back of a Surya rice bag showing its printed details",
    "summary": "A packaged rice bag in India should show the product and variety, net quantity, MRP inclusive of taxes, the name and address of the packer or brand owner, the month and year of packing, a lot or batch number, the FSSAI logo and licence number, and consumer care details. Check them before you buy: they tell you who stands behind the rice and how fresh it is.",
    "related": [
      "how-to-check-rice-quality",
      "how-to-store-rice-at-home",
      "private-label-rice-packing"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 528,
    "minutes": 2
  },
  {
    "slug": "how-a-rice-mill-works",
    "title": "From Paddy to Packet: How a Modern Rice Mill Works",
    "description": "A step-by-step walk through a modern rice mill: weighbridge, sampling, moisture testing, drying, silos, husking, whitening, colour sorting, grading and packing.",
    "category": "Inside the mill",
    "image": "images/shoot/polishers.webp",
    "imageAlt": "Rice polishing machines in the Vagdevi milling house",
    "summary": "At a modern rice mill, paddy is weighed, sampled and tested for moisture at the gate, then unloaded and given a lot number. It is dried and stored in silos, husked, whitened and polished in stages, sorted by optical colour sorters, graded by length, tested in the lab, packed, stitched and dispatched. The husk fuels the boiler and the bran is sold for oil and feed.",
    "related": [
      "what-is-sortex-rice",
      "reading-a-rice-lab-report",
      "rice-by-products-bran-husk-broken"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 658,
    "minutes": 3
  },
  {
    "slug": "miryalaguda-rice-hub",
    "title": "Miryalaguda: Why So Much of Telangana's Rice Comes From Here",
    "description": "Miryalaguda in Nalgonda district is one of Telangana's biggest rice-milling centres. Canal water, paddy, mills and roads, and what that means for rice buyers.",
    "category": "Inside the mill",
    "image": "images/mill/warehouse_yard.webp",
    "imageAlt": "The Vagdevi mill buildings and yard at Yadgarpally, Miryalaguda",
    "summary": "Miryalaguda, in Telangana's Nalgonda district, sits in the command area of the Nagarjuna Sagar project's canals, so paddy grows here in two seasons a year. That steady supply drew a large cluster of rice mills, and with the Vijayawada highway and a railhead close by, the town has become one of Telangana's best-known rice-milling hubs.",
    "related": [
      "kharif-vs-rabi-rice",
      "how-a-rice-mill-works",
      "bulk-rice-buying-guide"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 523,
    "minutes": 2
  },
  {
    "slug": "rice-by-products-bran-husk-broken",
    "title": "Rice Bran, Husk and Broken Rice: Nothing at a Mill Goes to Waste",
    "description": "What happens to rice husk, bran and broken rice at a mill: boiler fuel, rice bran oil, cattle feed, flour and more, and how buyers can source them in bulk.",
    "category": "Inside the mill",
    "image": "images/mill/gallery/husk_belt.webp",
    "imageAlt": "Rice husk moving along a conveyor belt at the mill",
    "summary": "Milling paddy produces white rice plus three by-products. Husk, the outer shell, is burned as boiler fuel and also used for board and soil improvement. Bran, the brown layer polished off the grain, goes to rice bran oil extraction and cattle feed. Broken rice is graded fine and coarse and used for flour, brewing and animal feed.",
    "related": [
      "how-a-rice-mill-works",
      "raw-vs-steam-vs-boiled-rice",
      "bulk-rice-buying-guide"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 513,
    "minutes": 2
  },
  {
    "slug": "what-is-sortex-rice",
    "title": "What Is Sortex Rice? Colour Sorting Explained",
    "description": "\"Sortex rice\" means rice cleaned by an optical colour sorter that removes discoloured grains, stones and impurities. How it works and why it matters to buyers.",
    "category": "Inside the mill",
    "image": "images/shoot/sorter.webp",
    "imageAlt": "The optical colour sorter at the Vagdevi mill",
    "summary": "\"Sortex\" is a brand name that became the everyday word for optical colour sorting. A colour sorter photographs a falling stream of rice and uses tiny jets of air to blow out grains that are the wrong colour, such as yellow, black-tipped, chalky or red grains, along with stones and husk. Sortex-cleaned rice looks uniform and has far fewer impurities.",
    "related": [
      "how-a-rice-mill-works",
      "how-to-check-rice-quality",
      "reading-a-rice-lab-report"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 468,
    "minutes": 2
  },
  {
    "slug": "iso-22000-rice-mill",
    "title": "What ISO 22000:2018 Certification Means for the Rice You Buy",
    "description": "ISO 22000:2018 is the international food safety management standard. What it requires of a rice mill, how it differs from FSSAI, and how to check a certificate.",
    "category": "Inside the mill",
    "image": "images/mill/quality_lab.webp",
    "imageAlt": "The quality control lab at the Vagdevi rice mill",
    "summary": "ISO 22000:2018 is an international standard for food safety management. A certified rice mill has identified the hazards in its process, from paddy intake to packing, put controls and checks in place, keeps records, traces every lot, and is audited by an independent certification body. It is voluntary, unlike the FSSAI licence, which is a legal requirement.",
    "related": [
      "reading-a-rice-lab-report",
      "how-a-rice-mill-works",
      "private-label-rice-packing"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 549,
    "minutes": 2
  },
  {
    "slug": "rice-export-documents-india",
    "title": "Exporting Rice from India: Documents and Registrations You Need",
    "description": "The registrations and shipping documents behind an Indian rice export, from IEC and APEDA RCMC to the phytosanitary certificate, and how importers should check them.",
    "category": "Export",
    "image": "images/shoot/lift.webp",
    "imageAlt": "Four workers lifting a heavy jute sack together",
    "summary": "An Indian rice exporter needs an Importer Exporter Code (IEC) from DGFT, registration with APEDA (the RCMC), an FSSAI licence and GST registration. Each shipment usually travels with a commercial invoice, packing list, certificate of origin, phytosanitary certificate, fumigation certificate where required, bill of lading and the mill's quality report. Export rules for rice change, so always check the current DGFT notifications.",
    "related": [
      "reading-a-rice-lab-report",
      "iso-22000-rice-mill",
      "private-label-rice-packing"
    ],
    "published": "2026-12-14",
    "updated": "2026-12-14",
    "words": 596,
    "minutes": 3
  }
];
