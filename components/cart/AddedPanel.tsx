'use client';

import React from 'react';
import Image from 'next/image';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import styles from './CartDrawer.module.css';

export function AddedPanel() {
  const { addedItem, dismissAddedPanel, setCartOpen } = useStore();
  if (!addedItem) return null;

  return (
    <aside className={styles.addedPanel} aria-label="Added to bag confirmation">
      <div className={styles.addedTop}>
        <span className="meta">Added to bag ✓</span>
        <button type="button" className="meta" onClick={dismissAddedPanel} aria-label="Dismiss">
          ✕
        </button>
      </div>

      <div className={styles.addedRow}>
        <div className={styles.addedThumb}>
          <Image src={addedItem.image} alt={addedItem.name} fill sizes="56px" className={styles.img} />
        </div>
        <div>
          <p style={{ fontWeight: 600, fontSize: '14px' }}>
            {formatProductDisplayName({ name: addedItem.name, isSample: addedItem.isSample })}
          </p>
          <p className="meta" style={{ color: 'var(--ash)', marginTop: '4px' }}>
            {addedItem.colour} · {addedItem.size} · Qty {addedItem.quantity}
          </p>
          <p className="tabular" style={{ fontSize: '14px', fontWeight: 600, marginTop: '4px' }}>
            {formatPrice(addedItem.price)}
          </p>
        </div>
      </div>

      <div className={styles.addedActions}>
        <Button
          variant="secondary"
          onClick={() => {
            dismissAddedPanel();
            setCartOpen(true);
          }}
        >
          View bag
        </Button>
        <Button href="/checkout" variant="primary" onClick={dismissAddedPanel}>
          Checkout
        </Button>
      </div>
    </aside>
  );
}
