'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SITE_CONTENT } from '@/utils/data-content';
import { loadGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Button } from '@/components/ui/Button';
import { KineticText } from '@/components/ui/KineticText';
import styles from './Sodium.module.css';

export function Sodium() {
  const chapter = SITE_CONTENT.chapters[4];
  const reduced = useReducedMotion();
  const [filmOpen, setFilmOpen] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const clipRef = useRef<HTMLDivElement | null>(null);
  const scaleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reduced || !sectionRef.current) return;
    let ctx: { revert: () => void } | null = null;
    let active = true;
    let initialized = false;

    const init = () => {
      if (initialized || !active) return;
      initialized = true;

      loadGsap().then(({ gsap }) => {
        if (!active || !sectionRef.current || !clipRef.current || !scaleRef.current) return;
        const isMobile = window.innerWidth < 600;

        ctx = gsap.context(() => {
          gsap.fromTo(
            clipRef.current,
            { clipPath: 'inset(50% 0 50% 0)' },
            {
              clipPath: 'inset(0% 0 0% 0)',
              duration: 1.1,
              ease: 'power4.inOut',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 85%',
                end: 'bottom 15%',
                toggleActions: 'play reset play reset',
              },
            }
          );

          if (isMobile) {
            gsap.fromTo(
              scaleRef.current,
              { scale: 1.06 },
              {
                scale: 1,
                duration: 1.1,
                ease: 'power2.out',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top 85%',
                  end: 'bottom 15%',
                  toggleActions: 'play reset play reset',
                },
              }
            );
          } else {
            gsap.fromTo(
              scaleRef.current,
              { scale: 1.12 },
              {
                scale: 1,
                ease: 'none',
                force3D: true,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: true,
                },
              }
            );
          }
        }, sectionRef);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          init();
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(sectionRef.current);

    return () => {
      active = false;
      observer.disconnect();
      ctx?.revert();
    };
  }, [reduced]);

  useEffect(() => {
    if (!filmOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilmOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filmOpen]);

  return (
    <section
      ref={sectionRef}
      id="sodium"
      data-chapter="sodium"
      data-on-dark="true"
      className={styles.section}
    >
      <div className={styles.mediaStage} aria-hidden="true">
        <div className={styles.slitLine} />
        <div ref={clipRef} className={styles.photoClip}>
          <div ref={scaleRef} className={styles.photoScale}>
            <Image
              src={chapter.image ?? '/plates/temp-sodium-0440.jpg'}
              alt="04:40 Sodium campaign still"
              fill
              sizes="100vw"
              className={styles.photoImg}
            />
          </div>
        </div>
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.metaRow}>
          <span className="time-stamp">{chapter.time} — {chapter.title}</span>
          <span className="meta">{chapter.caption}</span>
        </div>

        <div className={styles.headingMask}>
          <KineticText
            as="h2"
            className={styles.heading}
            staggerMs={60}
            segments={[
              { text: chapter.headingLead ?? 'Until the lights' },
              { text: chapter.headingTurn ?? 'come on.', italic: true, red: true, slit: true },
            ]}
          />
        </div>

        <div className={styles.actions}>
          <Button variant="onDarkOutline" onClick={() => setFilmOpen(true)}>
            {chapter.cta}
          </Button>
        </div>
      </div>

      {filmOpen && (
        <div
          className={styles.filmModal}
          role="dialog"
          aria-modal="true"
          aria-label="Campaign film preview"
          onClick={() => setFilmOpen(false)}
        >
          <div className={styles.filmCard} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="meta">04:40 — SODIUM FILM</span>
              <Button variant="onDark" onClick={() => setFilmOpen(false)}>
                Close
              </Button>
            </div>
            <div className={styles.filmSlate}>
              <span className="time-stamp">04:40</span>
              <p className="meta" style={{ color: 'var(--smoke)' }}>
                {chapter.caption} — [CAMPAIGN FILM REEL]
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
