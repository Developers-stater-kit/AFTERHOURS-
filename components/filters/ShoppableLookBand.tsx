'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { getProductBySlug, type Look } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import styles from './ShoppableLookBand.module.css';

export function ShoppableLookBand({ look }: { look: Look }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const hotspot = look.hotspots[activeIdx] ?? look.hotspots[0];
  const product = hotspot ? getProductBySlug(hotspot.productSlug) : undefined;

  return (
    <section className={styles.band} data-on-dark="true" aria-label={`${look.title} shoppable frame`}>
      <div className={styles.mediaWrap}>
        <Image src={look.image} alt={look.title} fill sizes="(max-width: 1023px) 100vw, 60vw" className={styles.img} />
        {look.hotspots.map((hs, idx) => (
          <button
            key={hs.id}
            type="button"
            className={`${styles.hotspot} ${idx === activeIdx ? styles.hotspotActive : ''}`}
            style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
            aria-label={`Inspect piece ${hs.number} in ${look.title}`}
            aria-pressed={idx === activeIdx}
            onClick={() => setActiveIdx(idx)}
          >
            {hs.number}
          </button>
        ))}
      </div>

      <div className={styles.infoCol}>
        <div>
          <p className="time-stamp">
            {look.time} — {look.title}
          </p>
          <p className="meta" style={{ color: 'var(--smoke)', marginTop: '6px' }}>
            {look.location}
          </p>
        </div>

        {product && (
          <div className={styles.popover}>
            <div className={styles.popThumb}>
              <Image
                src={product.colours[0].images[0]}
                alt={product.name}
                fill
                sizes="72px"
                className={styles.img}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p className={styles.popTitle}>{formatProductDisplayName(product)}</p>
              <p className="tabular" style={{ fontSize: '14px', color: 'var(--smoke)' }}>
                {formatPrice(product.price)}
              </p>
              <div>
                <Button href={`/product/${product.slug}`} variant="onDark">
                  View piece →
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
