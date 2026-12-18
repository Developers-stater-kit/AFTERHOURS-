import { SITE_CONTENT } from '@/utils/data-content';
import { formatPrice } from './format';

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  isSample?: boolean;
  colour: string;
  colourHex: string;
  size: string;
  price: number | null;
  image: string;
  quantity: number;
};

export const CART_STORAGE_KEY = 'afterhours_cart_v4';

export function makeCartLineId(slug: string, colour: string, size: string): string {
  return `${slug}__${colour.toLowerCase()}__${size.toLowerCase()}`;
}

export function loadCartFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

export function computeSubtotal(items: CartItem[]): string {
  if (items.length === 0) return SITE_CONTENT.placeholders.subtotal;
  const allPriced = items.every((item) => typeof item.price === 'number');
  if (!allPriced) return SITE_CONTENT.placeholders.subtotal;
  const sum = items.reduce((acc, item) => acc + (item.price ?? 0) * item.quantity, 0);
  return formatPrice(sum);
}

export function countCartItems(items: CartItem[]): number {
  return items.reduce((acc, item) => acc + item.quantity, 0);
}
