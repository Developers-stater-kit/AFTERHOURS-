'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SITE_CONTENT } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import styles from './Checkout.module.css';

export default function CheckoutPage() {
  const { items, subtotalLabel, clearCart, announce } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!name.trim() || !validEmail) {
      const msg = 'Enter your name and a valid email address.';
      setError(msg);
      announce(msg);
      return;
    }
    setError(null);
    clearCart();
    setSubmitted(true);
    announce('Demo order recorded');
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.banner}>
          <span className="meta">{SITE_CONTENT.brand.demoNotice}</span>
          <span className="meta" style={{ color: 'var(--ash)' }}>
            23:45 — SHOP WINDOW
          </span>
        </div>

        <h1 className={styles.title}>
          Demo <em>checkout</em>
        </h1>

        {submitted ? (
          <div className={styles.confirmed}>
            <p className="meta">✓ Demo order recorded</p>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'var(--d3)', lineHeight: 0.95 }}>
              Thank you, <em>{name}.</em>
            </h2>
            <p style={{ color: 'var(--graphite)' }}>
              {SITE_CONTENT.brand.demoNotice}. A real payment form is intentionally omitted in this template.
            </p>
            <div>
              <Button href="/shop/new-in" variant="primary">
                Return to shop
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--s-24)' }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 'var(--d3)' }}>
              Nothing in the bag — <em>yet.</em>
            </p>
            <div>
              <Button href="/shop/new-in" variant="primary">
                Shop new in
              </Button>
            </div>
          </div>
        ) : (
          <div className={styles.layout}>
            <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
              <p className="meta" style={{ color: 'var(--ash)' }}>
                Contact (Demo only — no payment fields)
              </p>

              <Field
                label="Full name"
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <Field
                label="Email"
                type="email"
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
              />

              <Button type="submit" variant="primary" fullWidth>
                Place demo order
              </Button>
            </form>

            <aside className={styles.summary} aria-label="Bag summary">
              <p className="meta">Order summary</p>
              <ul>
                {items.map((item) => (
                  <li key={item.id} className={styles.bagRow}>
                    <div className={styles.thumb}>
                      <Image src={item.image} alt={item.name} fill sizes="60px" className={styles.img} />
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '14px' }}>
                        {formatProductDisplayName({ name: item.name, isSample: item.isSample })}
                      </p>
                      <p className="meta" style={{ color: 'var(--ash)' }}>
                        {item.colour} · {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="tabular" style={{ fontWeight: 600 }}>
                      {formatPrice(item.price)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className={styles.rowTotal}>
                <span className="meta">Subtotal</span>
                <span className="tabular" style={{ fontWeight: 600 }}>
                  {subtotalLabel}
                </span>
              </div>

              <div className={styles.rowTotal}>
                <span className="meta">Shipping</span>
                <span className="meta" style={{ color: 'var(--ash)' }}>
                  {SITE_CONTENT.placeholders.calculatedAtCheckout}
                </span>
              </div>

              <p className="meta" style={{ color: 'var(--ash)', paddingTop: '8px' }}>
                {SITE_CONTENT.brand.demoNotice}
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
