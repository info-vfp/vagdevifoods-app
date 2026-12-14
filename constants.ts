import type {
  NavLink, RiceVarietyInfo, RiceBrandInfo, PillarInfo,
  CertificationInfo, ExportSpecRow, PackSizeInfo, ByProductInfo,
} from './types';

export const COMPANY_NAME = "Vagdevi Food Products Private Limited";
export const SHORT_COMPANY_NAME = "Vagdevi Foods";
export const COMPANY_CONTACT_EMAIL = "info@vagdevifoods.com";
export const COMPANY_CONTACT_PHONE = "+91 90004 16808";
export const COMPANY_CONTACT_PHONE_FORMATTED = "+91 90004-16808";
export const COMPANY_WHATSAPP_NUMBER = "919000416808";
export const COMPANY_TEL_HREF = `tel:+${COMPANY_WHATSAPP_NUMBER}`;

export const FARMER_PAYMENTS_PHONE_FORMATTED = "95504 16809";
export const FARMER_PAYMENTS_WHATSAPP_NUMBER = "919550416809";

export const INCORPORATION_DATE = "15 September 2017";

/** States the mill dispatches to — the list behind every "seven states" on the site. */
export const STATES_SERVED = [
  "Maharashtra", "Tamil Nadu", "Karnataka", "Andhra Pradesh", "Chhattisgarh", "Telangana", "Odisha",
];
export const IEC_NUMBER = "AAGCV1018C";
// The pin on the mill's Google Maps listing.
export const GEO_COORDINATES = { lat: 16.87705, lng: 79.59792 };

export const MILL_ADDRESS_LINES = ["Sy. Nos. 328–333, Vijayawada Road,", "Yadgarpally, Miryalaguda,", "Nalgonda District, Telangana 508207"];
export const REGISTERED_OFFICE_LINES = ["1-98/1/JSIC/6F/604-B, 6th Floor,", "Jain Sadguru Capital Park, Madhapur,", "Hyderabad, Telangana 500082"];

// The mill's own Google Maps listing (its CID, decoded from the embed below). Used as the
// map link and as the business's sameAs profile in structured data.
export const GOOGLE_MAPS_PLACE_URL = "https://maps.google.com/?cid=10937146777008686077";

/** The listing's own share link: opens the place, with directions and reviews, in the Maps app. */
export const GOOGLE_MAPS_SHARE_URL = "https://maps.app.goo.gl/zf2zENFzrUS4E6uK9";

export const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.9789240473942!2d79.59740769999999!3d16.876937100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35250429b5232d%3A0x97c88d0bd3e943fd!2sVagdevi%20Food%20Products%20Private%20Limited!5e0!3m2!1sen!2sin!4v1756100292717!5m2!1sen!2sin";

export const buildWhatsAppLink = (message: string): string =>
  `https://wa.me/${COMPANY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildVarietyQuoteLink = (varietyName: string): string =>
  buildWhatsAppLink(`Hello Vagdevi Food Products, I would like a quote for ${varietyName}.\n• Steam / Double boiled: \n• Quantity: \n• Delivery city: `);

/** "Please send today's rate": the order button for a rice, since rates change every few days. */
export const buildRateLink = (variety: string): string =>
  buildWhatsAppLink(`Hello Vagdevi Foods, please send today's rate for ${variety}.\n• Bag size: \n• Number of bags: \n• Delivery city: `);

export const WHATSAPP_CATERER_LINK = buildWhatsAppLink(
  "Hello, I'm a caterer and need rice for an event.\n• Event date: \n• Number of guests: \n• Delivery city: "
);

export const WHATSAPP_BULK_QUOTE_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'd like a bulk rice quote for:\n• Variety: \n• Quantity: \n• Delivery city: "
);

export const WHATSAPP_DWAARKA_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'm a trader and would like to enquire about Dwaarka premium JSR raw rice.\n• City: \n• Firm name: \n• Monthly volume: "
);

export const WHATSAPP_FESTIVAL_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'd like to ask about Festival rice.\n• JSR Lachkari Kolam or HMT: \n• Number of 26 kg bags: \n• Delivery city: "
);
export const WHATSAPP_TAMIL_EXPRESS_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'd like to order Tamil Express Akshaya Ponni rice.\n• Number of 26 kg bags: \n• Delivery city: "
);

export const WHATSAPP_HELLO_LINK = buildWhatsAppLink("Hello Vagdevi Foods!");

export const WHATSAPP_FIND_SHOP_LINK = buildWhatsAppLink(
  "Hello, where can I buy Vagdevi rice near me?\n• My city / area: \n• Which rice (if you know): "
);

export const WHATSAPP_STOCKIST_LINK = buildWhatsAppLink(
  "Hello, I run a shop and would like to stock Vagdevi rice.\n• City: \n• Shop name: \n• Monthly volume: "
);

export const WHATSAPP_MILL_VISIT_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I would like to visit the mill at Yadgarpally.\n• Company: \n• Preferred date: \n• What I want to see: "
);

export const NAV_LOGO_URL = "images/logos/vagdevi_nav_logo.webp";
export const FOOTER_LOGO_URL = "images/logos/vagdevi_footer_logo.webp";

// Surya retail prices in rupees. Kept here because they appear in the Surya hero, on both
// pack cards, in the ticker, in the page's search snippet and in its Product structured
// data — change them in one place. The 30 kg bag is priced pro rata to the 26 kg bag
// (₹3,000 ÷ 26 ≈ ₹115/kg).
export const SURYA_PRICES = { perKg: 115, bag26: 3000, bag30: 3460 };

/** Formats rupees the Indian way: inr(3000) -> "₹3,000". */
export const inr = (amount: number): string => `₹${amount.toLocaleString('en-IN')}`;

export const SURYA_PACK_PINK_URL = "images/products/surya/pack_pink_jsr.webp";
export const SURYA_PACK_BLACK_URL = "images/products/surya/pack_black_hmt.webp";

export const DWAARKA_MEDALLION_URL = "images/logos/dwaarka_medallion.webp";
export const DWAARKA_PACK_BLACK_URL = "images/products/dwaarka/pack_black_jsr.webp";
export const DWAARKA_PACK_PINK_URL = "images/products/dwaarka/pack_pink_jsr.webp";

export const FESTIVAL_LOGO_URL = "images/logos/festival_logo.webp";
export const TAMIL_EXPRESS_LOGO_URL = "images/logos/tamil_express_logo.webp";
export const TAMIL_EXPRESS_PACK_URL = "images/products/tamil-express/pack_ponni.webp";
export const FESTIVAL_PACK_PINK_URL = "images/products/festival/pack_pink_jsr.webp";
export const FESTIVAL_PACK_BLACK_URL = "images/products/festival/pack_black_hmt.webp";

export const ABOUT_PROMOTER_IMAGE_URL = "images/illustrations/about_promoter.webp";

// `labelKey` points at the translated label, so the nav follows the language switcher.
export const NAV_LINKS: NavLink[] = [
  { labelKey: "navHome", path: "/" },
  { labelKey: "navAbout", path: "/about" },
  { labelKey: "navMill", path: "/mill" },
  { labelKey: "navProducts", path: "/products" },
  { labelKey: "navExports", path: "/business" },
  { labelKey: "navBlog", path: "/blog" },
  { labelKey: "navContact", path: "/contact" },
];

/** The brands, for the nav menu and the footer. */
export const BRAND_LINKS = [
  { name: "Surya", path: "/surya", logo: "images/logos/surya_brand_logo.webp", line: "For every day" },
  { name: "Dwaarka", path: "/dwaarka", logo: DWAARKA_MEDALLION_URL, line: "Premium raw rice" },
  { name: "Festival", path: "/festival", logo: FESTIVAL_LOGO_URL, line: "For the big days" },
  { name: "Tamil Express", path: "/tamil-express", logo: TAMIL_EXPRESS_LOGO_URL, line: "Aged Akshaya Ponni" },
];

export const RICE_VARIETIES_DATA: RiceVarietyInfo[] = [
  {
    name: "JSR",
    altName: "Lachkari Kolam",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/jsr_rice.webp",
    description: "Fluffy, separate grains that hold their shape. The one for pulao, jeera rice and a plain dal-chawal night. It’s our best-seller, in the pink Surya bag."
  },
  {
    name: "HMT",
    altName: "Sona Masoori · Ponni type",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/hmt_rice.webp",
    description: "Soft, light and easy on the stomach. The one for sambar, rasam and curd rice, every single day. Look for the black Surya bag."
  },
  {
    name: "RNR",
    altName: "Telangana Sona",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/rnr_rice.webp",
    description: "A fine grain with a low glycaemic index, for anyone who is watching their sugar but won’t give up rice."
  },
];

export const RICE_BRANDS_DATA: RiceBrandInfo[] = [
  {
    name: "Surya",
    logoUrl: "images/logos/surya_brand_logo.webp",
    tagline: "Love in every bite.",
    description: "Pink for the north, black for the south. JSR Lachkari Kolam and HMT boiled, in 10, 26 and 30 kg packs — the rice that shows up on lakhs of plates across seven states.",
    packagingImageUrls: [
      "images/products/brands/surya_pack_1.webp",
      "images/products/brands/surya_blue_jsr.webp",
      "images/products/brands/surya_darkGreen_jsr.webp",
      "images/products/brands/surya_orange_jsr.webp",
      "images/products/brands/surya_parrotGreen_jsr.webp",
      "images/products/brands/surya_pink_jsr.webp",
      "images/products/brands/surya_red_jsr.webp",
      "images/products/brands/surya_silver_jsr.webp",
    ]
  },
  {
    name: "Dwaarka",
    logoUrl: DWAARKA_MEDALLION_URL,
    tagline: "The Taste of Tradition, The Promise of Quality.",
    description: "Premium JSR Lachkari Wada Kolam, milled raw and packed in 26 kg bags. Supplied mainly to a select group of traders.",
    packagingImageUrls: [
      DWAARKA_PACK_BLACK_URL,
      DWAARKA_PACK_PINK_URL,
    ]
  },
  {
    name: "Festival",
    logoUrl: FESTIVAL_LOGO_URL,
    tagline: "Every festival starts in the kitchen.",
    description: "Surya Festival is for the days the whole family comes home. JSR Lachkari Kolam in the pink bag and HMT in the black, both 26 kg.",
    packagingImageUrls: [
      FESTIVAL_PACK_PINK_URL,
      FESTIVAL_PACK_BLACK_URL,
    ]
  },
  {
    name: "Tamil Express",
    path: "/tamil-express",
    logoUrl: TAMIL_EXPRESS_LOGO_URL,
    tagline: "From the house of Vagdevi's Surya.",
    description: "Aged Akshaya Ponni rice: soft, fragrant and a little sweet, Sortex-cleaned and packed in 26 kg bags.",
    packagingImageUrls: [
      TAMIL_EXPRESS_PACK_URL,
    ]
  },
];

export const BYPRODUCTS_DATA: ByProductInfo[] = [
  { n: "Rice bran", d: "Goes to be pressed for oil, and to feed cattle." },
  { n: "Broken rice", d: "Graded fine and coarse, for flour, brewing and feed." },
  { n: "Husk", d: "Heats our own boiler. The rest becomes board and enriches soil." },
];

export const PACK_SIZES: PackSizeInfo[] = [
  { kg: "10 kg", use: "For a small kitchen" },
  { kg: "26 kg", use: "A month for the family" },
  { kg: "30 kg", use: "Restaurants and canteens" },
];

export const PILLARS_DATA: PillarInfo[] = [
  { t: "Paddy from next door", d: "Farmers from the villages around us deliver straight to our gate, so the grain reaches the mill fresh." },
  { t: "Everything under one roof", d: "We dry, mill, grade, sort and pack in one place, and every bag carries a lot number." },
  { t: "On plates in seven states", d: "Our rice goes to Maharashtra, Tamil Nadu, Karnataka, Andhra Pradesh, Chhattisgarh, Telangana and Odisha." },
];

export const CERTIFICATIONS: CertificationInfo[] = [
  { name: "ISO 22000:2018", src: "images/certs/iso_22000_2018.webp", numberLabel: "Certificate", number: "HYM/UAS/FMS/9186414/001", validTo: "19 Jan 2027", validToISO: "2027-01-19", issuer: "HYM International Certifications Pvt. Ltd.", description: "Food safety management covering processing, milling and export of rice and by-products. Certified since January 2018." },
  { name: "FSSAI State Licence", src: "images/certs/fssai_licence.webp", numberLabel: "Licence no.", number: "13618008000475", validTo: "30 Dec 2028", validToISO: "2028-12-30", issuer: "Food Safety and Standards Authority of India", description: "Issued by the Government of Telangana for the authorised premises at Yadgarpally, Miryalaguda." },
  { name: "APEDA RCMC", src: "images/certs/apeda_rcmc.webp", numberLabel: "Registration", number: "221976", validTo: "31 Mar 2029", validToISO: "2029-03-31", issuer: "Agricultural and Processed Food Products Export Development Authority (APEDA)", description: "Registered as a Manufacturer Exporter of rice under the Foreign Trade Policy. IEC AAGCV1018C." },
];

export const EXPORT_PROPS: PillarInfo[] = [
  { t: "Checked before it ships", d: "We test moisture, whiteness, broken grain and length in our own lab, and a signed report travels with every lot." },
  { t: "Your name on the bag", d: "We print your artwork on 10, 26, 30 and 50 kg bags, on the same lines that pack Surya, Dwaarka, Festival and Tamil Express." },
  { t: "Easy to reach, easy to ship", d: "We’re on the Vijayawada highway with the railhead close by, and dry ports within reach for containers." },
];

export const EXPORT_SPECS: Record<'sona' | 'steam', ExportSpecRow[]> = {
  sona: [
    { p: "Moisture content", v: "13% max" },
    { p: "Average grain length", v: "5.0 – 5.2 mm" },
    { p: "Broken ratio", v: "under 2%" },
    { p: "Whiteness (KETT)", v: "38 – 42" },
    { p: "Purity", v: "99%" },
    { p: "Crop year", v: "Current or old" },
  ],
  steam: [
    { p: "Moisture content", v: "13.5% max" },
    { p: "Average grain length", v: "4.8 – 5.0 mm" },
    { p: "Broken ratio", v: "under 5%" },
    { p: "Whiteness (KETT)", v: "35 – 38" },
    { p: "Purity", v: "98%" },
    { p: "Crop year", v: "Current" },
  ],
};
