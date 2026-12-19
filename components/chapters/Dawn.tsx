'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SITE_CONTENT } from '@/utils/data-content';
import { Button } from '@/components/ui/Button';
import { Dot } from '@/components/ui/Dot';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import { KineticText } from '@/components/ui/KineticText';
import styles from './Dawn.module.css';

export function Dawn() {
  const chapter = SITE_CONTENT.chapters[5];
  const { brand } = SITE_CONTENT;
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="dawn"
      data-chapter="dawn"
      className={`${styles.section} ${visible ? styles.visible : ''}`}
    >
      <div className="container">
        <div className={styles.layout}>
          <div className={styles.photoCol}>
            <div className={styles.photoReveal}>
              <TiltCard3D className={styles.photoTilt} maxTilt={6} hoverScale={1.05}>
                <Image
                  src={chapter.image ?? '/plates/temp-dawn-0600.jpg'}
                  alt="06:00 Dawn chapter frame"
                  fill
                  sizes="(max-width: 599px) 100vw, 50vw"
                  className={styles.photoImg}
                />
              </TiltCard3D>
            </div>
          </div>

          <div className={styles.storyCol}>
            <div className={styles.storyTop}>
              <p className="meta">
                {chapter.time} — {chapter.title}
              </p>

              <KineticText
                as="h2"
                className={styles.heading}
                staggerMs={50}
                segments={[
                  { text: chapter.headingLead ?? 'An independent label,' },
                  { text: chapter.headingTurn ?? 'on purpose.', italic: true, slit: true },
                ]}
              />

              <p className={styles.storyBody}>{brand.brandStory}</p>
            </div>

            <div className={styles.principlesWrap}>
              <p className={`meta ${styles.principlesHead}`}>Brand Principles</p>
              <ul className={styles.principles}>
                {brand.principles.map((p, idx) => {
                  const isLast = idx === brand.principles.length - 1;
                  return (
                    <li
                      key={p.index}
                      className={`${styles.principleRow} ${isLast ? styles.principleRowLast : ''}`}
                    >
                      <span
                        className={styles.principleRule}
                        style={{ transitionDelay: `${idx * 110 + 140}ms` }}
                        aria-hidden="true"
                      />
                      <span className={`meta ${styles.principleIndex}`}>{p.index}</span>
                      <span className={styles.principleText}>{p.text}</span>
                      <Dot size={6} className={styles.principleDot} />
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.storyFooter}>
              <span className="meta" style={{ color: 'var(--ash)' }}>
                {brand.collection} — {brand.city}
              </span>
              <Button href="/shop/all" variant="secondary">
                Explore the collection →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
