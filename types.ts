
export interface NavLink {
  /** Key into MainTranslation for the visible label. */
  labelKey: 'navHome' | 'navAbout' | 'navMill' | 'navProducts' | 'navExports' | 'navBlog' | 'navContact';
  path: string;
}

export interface RiceVarietyInfo {
  name: string;
  altName: string;
  types: string[];
  imageUrl: string;
  description: string;
}

export interface RiceBrandInfo {
  name: string;
  /** The brand page, when it is not simply "/" + the lower-cased name. */
  path?: string;
  logoUrl: string;
  tagline: string;
  description: string;
  packagingImageUrls: string[];
}

export interface PillarInfo {
  t: string;
  d: string;
}

export interface CertificationInfo {
  name: string;
  src: string;
  numberLabel: string;
  number: string;
  validTo: string;
  /** The same date in ISO 8601, for structured data. */
  validToISO: string;
  /** The body that issued it, as printed on the certificate. */
  issuer: string;
  description: string;
}

export interface ExportSpecRow {
  p: string;
  v: string;
}

export interface PackSizeInfo {
  kg: string;
  use: string;
}

export interface ByProductInfo {
  n: string;
  d: string;
}

