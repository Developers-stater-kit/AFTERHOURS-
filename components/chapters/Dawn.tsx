'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SITE_CONTENT } from '@/utils/data-content';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import styles from './Dawn.module.css';

export function Dawn() {
  const chapter = SITE_CONTENT.chapters[5];
  const { brand } = SITE_CONTENT;
  const { announce } = useStore();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      const msg = chapter.newsletterError ?? 'Enter a valid email address.';
      setError(msg);
      setSuccess(null);
      announce(msg);
      return;
    }
    const okMsg = chapter.newsletterSuccess ?? '✓ On The Late List.';
    setError(null);
    setSuccess(okMsg);
    announce(okMsg);
  };

  return (
    <section id="dawn" data-chapter="dawn" className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.photoCol}>
            <div className={styles.photoWrap}>
              <Image
                src={chapter.image ?? '/plates/temp-dawn-0600.jpg'}
                alt="06:00 Dawn chapter frame"
                fill
                sizes="(max-width: 599px) 100vw, 50vw"
                className={styles.photoImg}
              />
            </div>
          </div>

          <div className={styles.storyCol}>
            <p className="meta">
              {chapter.time} — {chapter.title}
            </p>
            <h2 className={styles.heading}>
              {chapter.headingLead} <em>{chapter.headingTurn}</em>
            </h2>
            <p className={styles.storyBody}>{brand.brandStory}</p>

            <ul className={styles.principles}>
              {brand.principles.map((p) => (
                <li key={p.index} className={styles.principleRow}>
                  <span className="meta">{p.index}</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>

            <figure className={styles.founderFrame} aria-label="Founder portrait placeholder">
              <span className={`meta ${styles.founderCorner}`}>06:00 — FOUNDER FRAME</span>
              <figcaption className="meta">{brand.founderFrameLabel}</figcaption>
            </figure>
          </div>

          <aside className={styles.newsletterCol} aria-label="The Late List newsletter">
            <p className="meta">Newsletter</p>
            <h3 className={styles.nlTitle}>{chapter.newsletterTitle}</h3>
            <p className={styles.nlSub}>{chapter.newsletterSub}</p>

            <form className={styles.nlForm} onSubmit={handleSubmit} noValidate>
              <Field
                label="Email"
                type="email"
                placeholder={chapter.newsletterPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
                success={success}
              />
              <Button type="submit" variant="dark" fullWidth>
                {chapter.newsletterCta}
              </Button>
            </form>
          </aside>
        </div>
      </div>
    </section>
  );
}
