'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SITE_CONTENT } from '@/utils/data-content';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { KineticText } from '@/components/ui/KineticText';
import styles from './Footer.module.css';

export function Footer() {
  const { columns, legal } = SITE_CONTENT.footer;
  const dawn = SITE_CONTENT.chapters[5];
  const { announce } = useStore();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      const msg = dawn.newsletterError ?? 'Enter a valid email address.';
      setError(msg);
      setSuccess(null);
      announce(msg);
      return;
    }
    const okMsg = dawn.newsletterSuccess ?? '✓ On The Late List.';
    setError(null);
    setSuccess(okMsg);
    announce(okMsg);
  };

  return (
    <footer id="footer" className={styles.footer} data-on-dark="true">
      <div className="container">
        <div className={styles.topGrid}>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className={`meta ${styles.colTitle}`}>{col.title}</h2>
              <ul className={styles.linkList}>
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <aside id="late-list" className={styles.newsletterBox} aria-label="The Late List newsletter">
            <p className="meta" style={{ color: 'var(--smoke)' }}>
              Newsletter
            </p>
            <h3 className={styles.nlTitle}>{dawn.newsletterTitle}</h3>
            <p className={styles.nlSub}>{dawn.newsletterSub}</p>

            <form className={styles.nlForm} onSubmit={handleSubmit} noValidate>
              <Field
                label="Email"
                type="email"
                onDark
                placeholder={dawn.newsletterPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
                success={success}
              />
              <Button type="submit" variant="onDark" fullWidth>
                {dawn.newsletterCta}
              </Button>
            </form>
          </aside>
        </div>

        <div className={styles.wordmarkWrap}>
          <KineticText
            as="p"
            className={styles.giantWordmark}
            staggerMs={90}
            segments={[
              { text: 'After', noSpace: true },
              { text: '', inlineSlot: <br className={styles.mobileBreak} />, noSpace: true },
              { text: 'hours', italic: true, slit: true, noSpace: true },
              { text: '', inlineSlot: <span className={styles.reg}>®</span>, noSpace: true },
            ]}
          />
        </div>

        <div className={`meta ${styles.legalRow}`}>
          {legal.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
