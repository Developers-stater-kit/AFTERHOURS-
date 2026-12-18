import siteContentJson from '@/data/site-content.json';
import catalogueJson from '@/data/catalogue.json';

export type CategorySlug = 'clothing' | 'outerwear' | 'footwear' | 'accessories';

export type Variant = {
  colour: string;
  colourHex: string;
  size: string;
  available: boolean | null;
};

export type ProductColour = {
  name: string;
  hex: string;
  images: string[];
};

export type Product = {
  slug: string;
  name: string;
  isSample?: boolean;
  category: CategorySlug;
  subCategory: string;
  isNew?: boolean;
  price: number | null;
  description: string | null;
  material: string | null;
  fit: string | null;
  care: string | null;
  origin: string | null;
  colours: ProductColour[];
  sizes: string[];
  variants: Variant[];
  lookId?: string;
  tag?: string | null;
};

export type LookHotspot = {
  id: string;
  number: number;
  x: number;
  y: number;
  productSlug: string;
};

export type Look = {
  id: string;
  number: string;
  time: string;
  title: string;
  location: string;
  image: string;
  productSlugs: string[];
  hotspots: LookHotspot[];
};

export const SITE_CONTENT = siteContentJson;
export const PRODUCTS = catalogueJson.products as Product[];
export const LOOKS = catalogueJson.looks as Look[];
export const CHAPTERS = siteContentJson.chapters;

export const TIME_MAP = {
  chapters: [
    { id: 'dusk', time: '22:00', label: '22:00 — DUSK', theme: 'bone' as const },
    { id: 'shop-window', time: '23:45', label: '23:45 — SHOP WINDOW', theme: 'bone' as const },
    { id: 'lookbook', time: '01:15', label: '01:15 — DEEP NIGHT', theme: 'charcoal' as const },
    { id: 'still-hour', time: '03:00', label: '03:00 — THE STILL HOUR', theme: 'ink' as const },
    { id: 'sodium', time: '04:40', label: '04:40 — SODIUM', theme: 'charcoal' as const },
    { id: 'dawn', time: '06:00', label: '06:00 — DAWN', theme: 'bone' as const },
  ],
  shopClock: { time: '23:45', label: '23:45 — SHOP WINDOW', theme: 'bone' as const },
};

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getLookById(id?: string): Look | undefined {
  if (!id) return undefined;
  return LOOKS.find((look) => look.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'all' || category === 'new-in') {
    return PRODUCTS;
  }
  return PRODUCTS.filter((item) => item.category === category);
}

export function getCategoryCount(category: string): number {
  if (category === 'lookbook') return LOOKS.length;
  if (category === 'story') return 1;
  return getProductsByCategory(category).length;
}
