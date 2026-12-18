import { SITE_CONTENT, type Product } from '@/utils/data-content';

export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) {
    return SITE_CONTENT.placeholders.price;
  }
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatProductDisplayName(product: Pick<Product, 'name' | 'isSample'>): string {
  return product.isSample ? `${product.name} · SAMPLE` : product.name;
}

export function formatFieldValue(value: string | null | undefined, fallback: string): string {
  return value && value.trim().length > 0 ? value : fallback;
}
