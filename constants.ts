import type {
  NavLink, RiceVarietyInfo, RiceBrandInfo, PillarInfo, StrengthInfo,
  CertificationInfo, ExportSpecRow, PackSizeInfo, ByProductInfo, ColourSwatch, HeroStat,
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
export const GEO_COORDINATES = { lat: 16.8769, lng: 79.5974 };

export const MILL_ADDRESS_LINES = ["Sy. Nos. 328–333, Vijayawada Road,", "Yadgarpally, Miryalaguda,", "Nalgonda District, Telangana 508207"];
export const REGISTERED_OFFICE_LINES = ["1-98/1/JSIC/6F/604-B, 6th Floor,", "Jain Sadguru Capital Park, Madhapur,", "Hyderabad, Telangana 500082"];

// The mill's own Google Maps listing (its CID, decoded from the embed below). Used as the
// map link and as the business's sameAs profile in structured data.
export const GOOGLE_MAPS_PLACE_URL = "https://maps.google.com/?cid=10937146777008686077";

export const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3817.9789240473942!2d79.59740769999999!3d16.876937100000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35250429b5232d%3A0x97c88d0bd3e943fd!2sVagdevi%20Food%20Products%20Private%20Limited!5e0!3m2!1sen!2sin!4v1756100292717!5m2!1sen!2sin";

export const buildWhatsAppLink = (message: string): string =>
  `https://wa.me/${COMPANY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const buildVarietyQuoteLink = (varietyName: string): string =>
  buildWhatsAppLink(`Hello Vagdevi Food Products, I would like a quote for ${varietyName}.\n• Steam / Double boiled: \n• Quantity: \n• Delivery city: `);

export const WHATSAPP_BULK_QUOTE_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'd like a bulk rice quote for:\n• Variety: \n• Quantity: \n• Delivery city: "
);

export const WHATSAPP_DWAARKA_LINK = buildWhatsAppLink(
  "Hello Vagdevi Food Products, I'm a trader and would like to enquire about Dwaarka premium JSR raw rice.\n• City: \n• Firm name: \n• Monthly volume: "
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

export const ABOUT_PROMOTER_IMAGE_URL = "images/illustrations/about_promoter.webp";

// `labelKey` points at the translated label, so the nav follows the language switcher.
export const NAV_LINKS: NavLink[] = [
  { labelKey: "navHome", path: "/" },
  { labelKey: "navAbout", path: "/about" },
  { labelKey: "navMill", path: "/mill" },
  { labelKey: "navProducts", path: "/products" },
  { labelKey: "navExports", path: "/business" },
  { labelKey: "navContact", path: "/contact" },
];

export const RICE_VARIETIES_DATA: RiceVarietyInfo[] = [
  {
    name: "JSR",
    altName: "Lachkari Kolam",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/jsr_rice.webp",
    description: "Our largest-selling grain and the rice inside the pink Surya pack. Cooks fluffy and separate, and holds its shape in pulao and everyday meals."
  },
  {
    name: "HMT",
    altName: "Sona Masoori · Ponni type",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/hmt_rice.webp",
    description: "Fine, light and easily digestible. Sold as the black Surya pack and preferred wherever boiled rice is the daily staple."
  },
  {
    name: "RNR",
    altName: "Telangana Sona",
    types: ["Steam Rice", "Double Boiled Rice"],
    imageUrl: "images/products/varieties/rnr_rice.webp",
    description: "A short-duration variety with a low glycaemic index, increasingly asked for by health-conscious households and institutional buyers."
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
];

export const BYPRODUCTS_DATA: ByProductInfo[] = [
  { n: "Rice Bran", d: "Drawn off at the polishing stage and sold on for oil extraction and cattle feed." },
  { n: "Broken Rice", d: "Graded fine and coarse, for food processing, brewing and feed applications." },
  { n: "Husk", d: "Used as boiler fuel, in board manufacture and as a soil conditioner." },
];

export const PACK_SIZES: PackSizeInfo[] = [
  { kg: "10 kg", use: "Retail shelf" },
  { kg: "26 kg", use: "Household staple" },
  { kg: "30 kg", use: "Kitchens & HoReCa" },
];

export const SURYA_SWATCHES: ColourSwatch[] = [
  { n: "Pink · JSR", c: "#D6197B" },
  { n: "Black · HMT", c: "#141414" },
  { n: "Dark Green", c: "#12603A" },
  { n: "Parrot Green", c: "#3FA935" },
  { n: "Orange", c: "#EE7A1E" },
  { n: "Red", c: "#C81E28" },
  { n: "Blue", c: "#1B4F9C" },
  { n: "Silver", c: "#B9BEC4" },
];

export const HERO_STATS: HeroStat[] = [
  { n: "2017", l: "Incorporated" },
  { n: "30+", l: "Years promoter experience" },
  { n: "7", l: "States supplied" },
  { n: "3", l: "Certifications" },
];

export const TICKER_ITEMS = [
  "JSR / Lachkari Kolam", "HMT Sona Masoori", "RNR Telangana Sona", "Steam Rice",
  "Double Boiled Rice", "Rice Bran", "Broken Rice", "Husk", "Private Label", "Bulk Export",
];

export const PILLARS_DATA: PillarInfo[] = [
  { i: "I", t: "Same-day paddy", d: "Farmers from the surrounding mandals deliver straight to our gate. Nothing sits in a trader’s godown losing moisture and character before it reaches us." },
  { i: "II", t: "One roof, one lot", d: "Drying, milling, grading, colour sorting and packing all happen on the same premises, so a lot number stays intact from weighbridge to warehouse." },
  { i: "III", t: "Dispatch to seven states", d: "Maharashtra, Tamil Nadu, Karnataka, Andhra Pradesh, Chhattisgarh, Telangana and Odisha — with the Vijayawada highway and the Miryalaguda railhead at the door." },
];

export const STRENGTHS_DATA: StrengthInfo[] = [
  { n: "30+", t: "Promoter experience", d: "Three decades in paddy procurement and milling, carried into every purchase decision." },
  { n: "01", t: "Single-site control", d: "Nothing is job-worked out. What we sell, we milled." },
  { n: "07", t: "States served", d: "A distribution network that has grown outward from Telangana year on year." },
  { n: "03", t: "Live certifications", d: "FSSAI, ISO 22000:2018 and APEDA — all current, all verifiable." },
];

export const CERTIFICATIONS: CertificationInfo[] = [
  { name: "ISO 22000:2018", src: "images/certs/iso_22000_2018.webp", numberLabel: "Certificate", number: "HYM/UAS/FMS/9186414/001", validTo: "19 Jan 2027", validToISO: "2027-01-19", issuer: "HYM International Certifications Pvt. Ltd.", description: "Food safety management covering processing, milling and export of rice and by-products. Certified since January 2018." },
  { name: "FSSAI State Licence", src: "images/certs/fssai_licence.webp", numberLabel: "Licence no.", number: "13618008000475", validTo: "30 Dec 2028", validToISO: "2028-12-30", issuer: "Food Safety and Standards Authority of India", description: "Issued by the Government of Telangana for the authorised premises at Yadgarpally, Miryalaguda." },
  { name: "APEDA RCMC", src: "images/certs/apeda_rcmc.webp", numberLabel: "Registration", number: "221976", validTo: "31 Mar 2029", validToISO: "2029-03-31", issuer: "Agricultural and Processed Food Products Export Development Authority (APEDA)", description: "Registered as a Manufacturer Exporter of rice under the Foreign Trade Policy. IEC AAGCV1018C." },
];

export const EXPORT_PROPS: PillarInfo[] = [
  { i: "I", t: "Export-ready quality", d: "Moisture, whiteness, broken ratio and average length checked in-house, with a signed report per lot." },
  { i: "II", t: "Private labelling", d: "Your artwork on 10, 26, 30 and 50 kg bags — the same lines that print Surya and Dwaarka." },
  { i: "III", t: "Logistics from Miryalaguda", d: "On the Vijayawada highway with rail access, and reachable dry ports for container movement." },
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
