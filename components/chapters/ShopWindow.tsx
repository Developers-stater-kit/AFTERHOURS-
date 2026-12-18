'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, SITE_CONTENT, type Product } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { Dot } from '@/components/ui/Dot';
import { ProductCard } from '@/components/product/ProductCard';
import styles from './ShopWindow.module.css';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'outerwear', label: 'Outerwear' },
  { id: 'clothing', label: 'Clothing' },
  { id: 'footwear', label: 'Footwear' },
  { id: 'accessories', label: 'Accessories' },
] as const;

export function ShopWindow() {
  const chapter = SITE_CONTENT.chapters[1];
  const { addToCart } = useStore();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'az'>('newest');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const base =
      activeTab === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeTab);
    if (sortBy === 'az') {
      return [...base].sort((a, b) => a.name.localeCompare(b.name));
    }
    return base;
  }, [activeTab, sortBy]);

  const featured =
    filtered.find((p) => p.slug === hoveredSlug) ?? filtered[0] ?? PRODUCTS[0];

  const handleRowAdd = (product: Product) => {
    const col = product.colours[0];
    const availableSize =
      product.sizes.find((s) =>
        product.variants.some((v) => v.colour === col.name && v.size === s && v.available !== false)
      ) ?? product.sizes[0];
    addToCart({
      slug: product.slug,
      name: product.name,
      isSample: product.isSample,
      colour: col.name,
      colourHex: col.hex,
      size: availableSize,
      price: product.price,
      image: col.images[0],
    });
  };

  return (
    <section id="shop-window" data-chapter="shop-window" className={styles.section}>
      <div className="container">
        <div className={styles.frame}>
          <div className={styles.header}>
            <div>
              <p className="meta">{chapter.time} — {chapter.title}</p>
              <h2 className={styles.heading}>
                {chapter.headingLead} <em>{chapter.headingTurn}</em>
              </h2>
            </div>

            <div className={styles.controls}>
              <div className={styles.tabs} role="tablist" aria-label="Filter new releases">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setHoveredSlug(null);
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <label className="sr-only" htmlFor="shop-window-sort">
                Sort pieces
              </label>
              <select
                id="shop-window-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'az')}
                className={styles.sortSelect}
              >
                <option value="newest">Sort: Newest</option>
                <option value="az">Sort: A – Z</option>
              </select>
            </div>
          </div>

          <div className={styles.body}>
            <div className={styles.featureCard}>
              <div key={featured.slug} className={styles.featureSwap}>
                <ProductCard
                  product={featured}
                  sizesHint="(max-width: 1023px) 100vw, 40vw"
                />
              </div>
            </div>

            <div>
              <ul className={styles.indexList}>
                {filtered.map((product, index) => {
                  const isFeatured = product.slug === featured.slug;
                  return (
                    <li
                      key={product.slug}
                      className={`${styles.row} ${isFeatured ? styles.rowActive : ''}`}
                      onMouseEnter={() => setHoveredSlug(product.slug)}
                      onFocus={() => setHoveredSlug(product.slug)}
                    >
                      <span className={`meta ${styles.rowIndex}`}>
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <Link href={`/product/${product.slug}`} className={styles.rowNameCell}>
                        <span className={styles.rowThumb}>
                          <Image
                            src={product.colours[0].images[0]}
                            alt={product.name}
                            fill
                            sizes="60px"
                            className={styles.rowThumbImg}
                          />
                        </span>
                        <Dot size={6} className={styles.rowDot} />
                        <span className={styles.rowNameWrap}>
                          <span className={styles.rowName}>{formatProductDisplayName(product)}</span>
                          <span className={`tabular ${styles.mobilePrice}`}>
                            {formatPrice(product.price)}
                          </span>
                        </span>
                      </Link>

                    <div className={styles.rowColours} aria-label="Available colours">
                      {product.colours.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className={styles.colourSq}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>

                    <span className={`tabular ${styles.rowPrice}`}>
                      {formatPrice(product.price)}
                    </span>

                    <Button
                      variant="quickAdd"
                      className={styles.rowAdd}
                      aria-label={`Quick add ${product.name}`}
                      onClick={() => handleRowAdd(product)}
                    >
                      +
                    </Button>
                  </li>
                  );
                })}
              </ul>

              <div className={styles.footerRow}>
                <Button href="/shop/new-in" variant="secondary">
                  {chapter.cta}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
