'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type CartItem } from '@/lib/cart';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import styles from './CartDrawer.module.css';

type CartLineProps = {
  item: CartItem;
  isNewest: boolean;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onNavigate: () => void;
};

export function CartLine({
  item,
  isNewest,
  onUpdateQty,
  onRemove,
  onNavigate,
}: CartLineProps) {
  return (
    <li className={`${styles.line} ${isNewest ? styles.lineNewest : ''}`}>
      <Link href={`/product/${item.slug}`} onClick={onNavigate} className={styles.thumb}>
        <Image src={item.image} alt={item.name} fill sizes="84px" className={styles.img} />
      </Link>

      <div className={styles.lineMain}>
        <div>
          <div className={styles.lineTop}>
            <Link href={`/product/${item.slug}`} onClick={onNavigate} className={styles.lineName}>
              {formatProductDisplayName({ name: item.name, isSample: item.isSample })}
            </Link>
            <span className="tabular">{formatPrice(item.price)}</span>
          </div>
          <p className={`meta ${styles.lineMeta}`}>
            {item.colour} · {item.size}
          </p>
        </div>

        <div className={styles.lineControls}>
          <div className={styles.stepper} aria-label={`Quantity for ${item.name}`}>
            <button
              type="button"
              className={styles.stepBtn}
              aria-label={`Decrease quantity of ${item.name}`}
              onClick={() => onUpdateQty(item.id, -1)}
            >
              −
            </button>
            <span className={styles.stepQty}>{item.quantity}</span>
            <button
              type="button"
              className={styles.stepBtn}
              aria-label={`Increase quantity of ${item.name}`}
              onClick={() => onUpdateQty(item.id, 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className={`meta ${styles.removeBtn}`}
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
