'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { SITE_CONTENT } from '@/utils/data-content';
import { loadGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Button } from '@/components/ui/Button';
import { SplitWord } from './SplitWord';
import styles from './HeroDusk.module.css';

export function HeroDusk() {
  const chapter = SITE_CONTENT.chapters[0];
  const { brand } = SITE_CONTENT;
  const reduced = useReducedMotion();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const afterRef = useRef<HTMLSpanElement | null>(null);
  const hoursCharcoalRef = useRef<HTMLSpanElement | null>(null);
  const hoursBoneRef = useRef<HTMLSpanElement | null>(null);
  const hoursMobileRef = useRef<HTMLSpanElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    let ctx: { revert: () => void } | null = null;
    let active = true;

    loadGsap().then(({ gsap }) => {
      if (!active || !stageRef.current) return;
      const isMobile = window.innerWidth < 600;
      const dur = isMobile ? 0.98 : 1.4;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        if (photoRef.current) {
          tl.fromTo(
            photoRef.current,
            { clipPath: 'inset(100% 0 0 0)' },
            { clipPath: 'inset(0% 0 0 0)', duration: dur }
          );
        }

        if (afterRef.current && !isMobile) {
          tl.fromTo(
            afterRef.current,
            { yPercent: 105 },
            { yPercent: 0, duration: dur * 0.72 },
            0.12
          );
        }

        if (!isMobile && hoursCharcoalRef.current && hoursBoneRef.current) {
          tl.fromTo(
            [hoursCharcoalRef.current, hoursBoneRef.current],
            { x: -160 },
            { x: 0, duration: dur * 0.85 },
            0.24
          );
        } else if (isMobile && hoursMobileRef.current) {
          tl.fromTo(
            hoursMobileRef.current,
            { yPercent: 105 },
            { yPercent: 0, duration: dur * 0.75 },
            0.24
          );
        }

        if (ctaRef.current) {
          tl.fromTo(
            ctaRef.current,
            { y: 12 },
            { y: 0, duration: 0.6 },
            0.55
          );
        }
      }, stageRef);
    });

    return () => {
      active = false;
      ctx?.revert();
    };
  }, [reduced]);

  return (
    <section id="dusk" data-chapter="dusk" className={styles.section}>
      <div className="container">
        <div ref={stageRef} className={styles.stage}>
          <div ref={photoRef} className={styles.photoCol}>
            <Image
              src={chapter.heroImage ?? '/plates/temp-hero-dusk.jpg'}
              alt="AFTERHOURS 22:00 Dusk hero look"
              fill
              priority
              sizes="(max-width: 599px) 100vw, 50vw"
              className={styles.heroImg}
            />
          </div>

          <div className={styles.wordmarkOverlay}>
            <h1 className="sr-only">
              {brand.name} — {chapter.eyebrow}
            </h1>

            <div className={styles.afterLine} aria-hidden="true">
              <span ref={afterRef} className={styles.afterText}>
                {brand.wordmarkLeft}
              </span>
            </div>

            <div className={styles.hoursSplitDesktop} aria-hidden="true">
              <SplitWord
                text={brand.wordmarkRight}
                italic
                photoRef={photoRef}
                stageRef={stageRef}
                className={styles.hoursSplitPos}
                charcoalRef={hoursCharcoalRef}
                boneRef={hoursBoneRef}
              />
            </div>

            <div className={styles.afterSplitMobile} aria-hidden="true">
              <SplitWord
                text={brand.wordmarkLeft}
                photoRef={photoRef}
                stageRef={stageRef}
                className={styles.afterMobilePos}
                wordClassName={styles.afterMobileWord}
              />
            </div>
          </div>

          <div className={styles.hoursMobile} aria-hidden="true">
            <span ref={hoursMobileRef} className={styles.hoursMobileText}>
              {brand.wordmarkRight}
            </span>
          </div>

          <div className={styles.metaCol}>
            <div className={styles.metaGroup}>
              <p className={styles.timeLarge}>{chapter.time}</p>
              <p className={styles.chapterSub}>{chapter.eyebrow}</p>
              <p className={`meta ${styles.lookRef}`}>{chapter.lookRef}</p>
            </div>

            <div ref={ctaRef} className={styles.shopCtaDesktop}>
              <Button href="/shop/new-in" variant="primary" fullWidth>
                {chapter.cta}
              </Button>
            </div>
          </div>
        </div>

        <div className={styles.ctaMobile}>
          <Button href="/shop/new-in" variant="primary" fullWidth>
            {chapter.cta}
          </Button>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.bottomLeft}>
            <p className="meta">
              {brand.collection} — {brand.season}
            </p>
            <p className={styles.subtitle}>
              {chapter.subtitlePrefix} <em>{chapter.subtitleTurn}</em>
            </p>
          </div>
          <p className={`meta ${styles.scrollCue}`}>{chapter.scrollCue}</p>
        </div>

        <div className={styles.statement}>
          <p className={styles.statementText}>
            {chapter.statementLead}{' '}
            <span className={styles.inlineImgWrap}>
              <Image
                src={chapter.statementImage ?? '/plates/temp-statement-inline.jpg'}
                alt="Garment cuff detail"
                fill
                sizes="160px"
                className={styles.inlineImg}
              />
            </span>{' '}
            {chapter.statementMid}{' '}
            <span className={styles.redWord}>{chapter.statementRed}</span>{' '}
            {chapter.statementAfter} <em>{chapter.statementTurn}</em>
          </p>
          <p className={`meta ${styles.brandLine}`}>{brand.brandLine}</p>
        </div>
      </div>
    </section>
  );
}
