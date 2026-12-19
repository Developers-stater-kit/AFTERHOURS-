'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LOOKS, SITE_CONTENT } from '@/utils/data-content';
import { loadGsap } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Button } from '@/components/ui/Button';
import styles from './Lookbook.module.css';

export function Lookbook() {
  const chapter = SITE_CONTENT.chapters[2];
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinWrapRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef<HTMLSpanElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (reduced) return;
    const isTouch =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024;
    if (isTouch || !sectionRef.current) return;

    let ctx: { revert: () => void } | null = null;
    let active = true;
    let initialized = false;

    const initScroll = () => {
      if (initialized || !active) return;
      initialized = true;

      loadGsap().then(({ gsap }) => {
        if (
          !active ||
          !pinWrapRef.current ||
          !pinRef.current ||
          !trackRef.current ||
          !viewportRef.current
        ) {
          return;
        }

        ctx = gsap.context(() => {
          const track = trackRef.current!;
          const viewport = viewportRef.current!;
          const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
          const scrollDistance = window.innerHeight * 3.5;
          let lastLookIdx = -1;

          gsap.to(track, {
            x: -maxX,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: pinWrapRef.current,
              start: 'top top',
              end: `+=${scrollDistance}`,
              pin: pinRef.current,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${Math.max(0.125, p)})`;
                }
                const lookIndex = Math.min(LOOKS.length - 1, Math.floor(p * LOOKS.length));
                if (lookIndex === lastLookIdx) return;
                lastLookIdx = lookIndex;
                const look = LOOKS[lookIndex];
                if (counterRef.current) {
                  counterRef.current.textContent = `${look.number}/${String(LOOKS.length).padStart(2, '0')}`;
                }
                if (ctaRef.current) {
                  const slug = look.productSlugs[0];
                  ctaRef.current.setAttribute('href', slug ? `/product/${slug}` : '/shop/all');
                  ctaRef.current.textContent = `${chapter.ctaPrefix} ${look.number} →`;
                }
              },
            },
          });

          const timeEls = track.querySelectorAll('[data-parallax="time"]');
          const capEls = track.querySelectorAll('[data-parallax="caption"]');

          gsap.to(timeEls, {
            x: 48,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: pinWrapRef.current,
              start: 'top top',
              end: `+=${scrollDistance}`,
              scrub: true,
            },
          });

          gsap.to(capEls, {
            x: -44,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: pinWrapRef.current,
              start: 'top top',
              end: `+=${scrollDistance}`,
              scrub: true,
            },
          });
        }, pinWrapRef);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          initScroll();
          observer.disconnect();
        }
      },
      { rootMargin: '700px 0px' }
    );
    observer.observe(sectionRef.current);

    return () => {
      active = false;
      observer.disconnect();
      ctx?.revert();
    };
  }, [reduced, chapter.ctaPrefix]);

  const handleTouchScroll = () => {
    const vp = viewportRef.current;
    if (!vp) return;
    const maxScroll = Math.max(1, vp.scrollWidth - vp.clientWidth);
    const p = Math.min(1, Math.max(0, vp.scrollLeft / maxScroll));
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.max(0.125, p)})`;
    }
    const lookIndex = Math.min(LOOKS.length - 1, Math.floor(p * LOOKS.length));
    const look = LOOKS[lookIndex];
    if (counterRef.current) {
      counterRef.current.textContent = `${look.number}/${String(LOOKS.length).padStart(2, '0')}`;
    }
    if (ctaRef.current) {
      ctaRef.current.textContent = `${chapter.ctaPrefix} ${look.number} →`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      data-chapter="lookbook"
      data-on-dark="true"
      className={styles.section}
    >
      <div ref={pinWrapRef} className={styles.pinWrap}>
        <div ref={pinRef} className={styles.pinContainer}>
        <div className="container">
          <div className={styles.header}>
            <div>
              <p className="meta" style={{ color: 'var(--smoke)' }}>
                {chapter.time} — {chapter.title}
              </p>
              <h2 className={styles.heading}>
                {chapter.headingLead} <em>{chapter.headingTurn}</em>
              </h2>
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className={styles.viewport}
          onScroll={handleTouchScroll}
          aria-label="01:15 Deep night lookbook"
        >
          <div ref={trackRef} className={styles.track}>
            {LOOKS.map((look) => (
              <article key={look.id} className={styles.slide}>
                <div className={styles.slideTop} data-parallax="time">
                  <span className={styles.bigTime}>{look.time}</span>
                  <span className={`meta ${styles.slideNumber}`}>Look {look.number}</span>
                </div>

                <Link href={`/product/${look.productSlugs[0] ?? 'late-shift-overshirt'}`} className={styles.photoBox}>
                  <Image
                    src={look.image}
                    alt={`${look.title} at ${look.time}`}
                    fill
                    sizes="(max-width: 599px) 85vw, 34vw"
                    className={styles.photoImg}
                  />
                </Link>

                <div className={`meta ${styles.caption}`} data-parallax="caption">
                  <span>{look.location}</span>
                  <span>{look.productSlugs.length} pieces</span>
                </div>
              </article>
            ))}

            <div className={styles.contactSheet} aria-label="Contact sheet of all 8 looks">
              <p className="meta" style={{ color: 'var(--smoke)' }}>
                Contact Sheet — 22:30 to 05:30
              </p>
              <div className={styles.sheetGrid}>
                {LOOKS.map((look) => (
                  <Link
                    key={look.id}
                    href={`/product/${look.productSlugs[0] ?? 'late-shift-overshirt'}`}
                  >
                    <div className={styles.sheetThumb}>
                      <Image
                        src={look.image}
                        alt={look.title}
                        fill
                        sizes="180px"
                        className={styles.photoImg}
                      />
                    </div>
                    <p className={`meta ${styles.sheetCaption}`}>
                      {look.number} · {look.time}
                    </p>
                  </Link>
                ))}
              </div>
              <Button href="/shop/all" variant="onDarkOutline">
                Shop full collection →
              </Button>
            </div>
          </div>
        </div>

        <div className="container">
          <div className={styles.bottomBar}>
            <div className={styles.progressWrap}>
              <span ref={counterRef} className={`time-stamp ${styles.counter}`}>
                01/08
              </span>
              <div className={styles.progressTrack} aria-hidden="true">
                <div ref={progressRef} className={styles.progressFill} />
              </div>
            </div>

            <Link
              ref={ctaRef}
              href={`/product/${LOOKS[0].productSlugs[0]}`}
              className="meta"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                minHeight: '44px',
                paddingInline: '20px',
                border: '1px solid var(--bone)',
                color: 'var(--bone)',
                whiteSpace: 'nowrap',
              }}
            >
              {chapter.ctaPrefix} 01 →
            </Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
