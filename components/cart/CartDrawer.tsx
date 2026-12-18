'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { LOOKS, SITE_CONTENT } from '@/utils/data-content';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { CartLine } from './CartLine';
import styles from './CartDrawer.module.css';

export function CartDrawer() {
  const {
    items,
    newestLineId,
    totalCount,
    subtotalLabel,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (cartOpen) {
      window.setTimeout(() => closeRef.current?.focus(), 20);
    }
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, setCartOpen]);

  if (!cartOpen) return null;

  const teaserLook = LOOKS[0];

  return (
    <div
      className={styles.backdrop}
      onClick={() => setCartOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside
        ref={drawerRef}
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>
            Bag <em>({totalCount})</em>
          </h2>
          <button
            ref={closeRef}
            type="button"
            className={`meta ${styles.closeBtn}`}
            onClick={() => setCartOpen(false)}
          >
            Close
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyHeading}>
                Nothing in the bag — <em>yet.</em>
              </p>
              <Button href="/shop/new-in" variant="primary" fullWidth onClick={() => setCartOpen(false)}>
                Shop new in
              </Button>

              <div className={styles.teaserCard}>
                <p className="meta">
                  {teaserLook.time} · {teaserLook.title}
                </p>
                <div className={styles.teaserImgWrap}>
                  <Image
                    src={teaserLook.image}
                    alt={teaserLook.title}
                    fill
                    sizes="360px"
                    className={styles.img}
                  />
                </div>
                <Button href="/#lookbook" variant="secondary" fullWidth onClick={() => setCartOpen(false)}>
                  Explore lookbook
                </Button>
              </div>
            </div>
          ) : (
            <ul>
              {items.map((item) => (
                <CartLine
                  key={item.id}
                  item={item}
                  isNewest={item.id === newestLineId}
                  onUpdateQty={updateQuantity}
                  onRemove={removeFromCart}
                  onNavigate={() => setCartOpen(false)}
                />
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.summaryRow}>
              <span className="meta">Subtotal</span>
              <span className="tabular" style={{ fontWeight: 600 }}>
                {subtotalLabel}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className="meta">Shipping</span>
              <span className="meta" style={{ color: 'var(--ash)' }}>
                {SITE_CONTENT.placeholders.calculatedAtCheckout}
              </span>
            </div>
            <Button href="/checkout" variant="primary" fullWidth onClick={() => setCartOpen(false)}>
              Checkout
            </Button>
            <Button variant="secondary" fullWidth onClick={() => setCartOpen(false)}>
              Continue shopping
            </Button>
            <p className={`meta ${styles.demoNote}`}>{SITE_CONTENT.brand.demoNotice}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
