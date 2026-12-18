'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type Product } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Dot } from '@/components/ui/Dot';
import { Button } from '@/components/ui/Button';
import styles from './ProductCard.module.css';

type ProductCardProps = {
  product: Product;
  sizesHint?: string;
  priority?: boolean;
};

export function ProductCard({
  product,
  sizesHint = '(max-width: 599px) 50vw, (max-width: 1023px) 33vw, 25vw',
  priority = false,
}: ProductCardProps) {
  const router = useRouter();
  const { addToCart, triggerPageTransition } = useStore();
  const [colourIdx, setColourIdx] = useState(0);
  const [touchTrayOpen, setTouchTrayOpen] = useState(false);
  const mediaRef = useRef<HTMLDivElement | null>(null);

  const activeColour = product.colours[colourIdx] ?? product.colours[0];
  const stillSrc = activeColour.images[0];
  const onBodySrc = activeColour.images[1] ?? stillSrc;

  const isSizeAvailable = (size: string) => {
    const match = product.variants.find(
      (v) => v.colour === activeColour.name && v.size === size
    );
    return match ? match.available !== false : true;
  };

  const handleQuickSize = (size: string) => {
    addToCart({
      slug: product.slug,
      name: product.name,
      isSample: product.isSample,
      colour: activeColour.name,
      colourHex: activeColour.hex,
      size,
      price: product.price,
      image: stillSrc,
    });
    setTouchTrayOpen(false);
  };

  const handleTouchPlus = () => {
    if (product.sizes.length === 1) {
      handleQuickSize(product.sizes[0]);
      return;
    }
    setTouchTrayOpen((prev) => !prev);
  };

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const rect = mediaRef.current?.getBoundingClientRect() ?? null;
    triggerPageTransition(product.name, stillSrc, rect);
    router.push(`/product/${product.slug}`);
  };

  return (
    <article className={styles.card}>
      <div ref={mediaRef} className={styles.mediaBox}>
        <Link
          href={`/product/${product.slug}`}
          onClick={handleNavigate}
          className={styles.imgLink}
          aria-label={formatProductDisplayName(product)}
        >
          <Image
            src={stillSrc}
            alt={product.name}
            fill
            sizes={sizesHint}
            priority={priority}
            className={styles.stillImg}
          />
          <div className={styles.onBodyWrap} aria-hidden="true">
            <Image
              src={onBodySrc}
              alt=""
              fill
              sizes={sizesHint}
              className={styles.onBodyImg}
            />
          </div>
        </Link>

        <div className={`${styles.sizeTray} ${touchTrayOpen ? styles.sizeTrayOpen : ''}`}>
          <div className={styles.sizeRow}>
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                disabled={!isSizeAvailable(size)}
                className={styles.sizeChip}
                onClick={() => handleQuickSize(size)}
                aria-label={`Add ${product.name} size ${size}`}
              >
                {size}
              </button>
            ))}
          </div>
          <span className={styles.trayLabel}>ADD</span>
        </div>

        <Button
          variant="quickAdd"
          className={styles.touchAdd}
          aria-label={`Quick add ${product.name}`}
          onClick={handleTouchPlus}
        >
          +
        </Button>
      </div>

      <div className={styles.cardInfo}>
        <div className={styles.rowTop}>
          <Link
            href={`/product/${product.slug}`}
            onClick={handleNavigate}
            className={styles.name}
          >
            <Dot size={6} className={styles.hoverDot} />
            <span>{formatProductDisplayName(product)}</span>
          </Link>
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>

        <div className={styles.rowBottom}>
          <span className={`meta ${styles.metaText}`}>
            {product.category} · {activeColour.name}
          </span>
          <div className={styles.swatches} role="group" aria-label={`Colours for ${product.name}`}>
            {product.colours.map((col, idx) => (
              <button
                key={col.name}
                type="button"
                aria-label={`${col.name}`}
                aria-pressed={idx === colourIdx}
                className={`${styles.swatch} ${idx === colourIdx ? styles.swatchActive : ''}`}
                style={{ backgroundColor: col.hex }}
                onClick={() => setColourIdx(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
