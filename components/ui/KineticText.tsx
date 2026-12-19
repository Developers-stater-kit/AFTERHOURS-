'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './KineticText.module.css';

type KineticSegment = {
  text: string;
  italic?: boolean;
  red?: boolean;
  slit?: boolean;
  noSpace?: boolean;
  inlineSlot?: React.ReactNode;
};

type KineticTextProps = {
  segments: KineticSegment[];
  className?: string;
  as?: 'h2' | 'div' | 'p';
  staggerMs?: number;
};

export function KineticText({
  segments,
  className = '',
  as: Tag = 'div',
  staggerMs = 45,
}: KineticTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let wordCounter = 0;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement & HTMLHeadingElement & HTMLParagraphElement>}
      className={`${visible ? styles.visible : ''} ${className}`}
    >
      {segments.map((seg, sIdx) => {
        if (seg.inlineSlot) {
          return (
            <React.Fragment key={`slot-${sIdx}`}>
              {seg.inlineSlot}
              {seg.noSpace ? '' : ' '}
            </React.Fragment>
          );
        }

        if (seg.slit) {
          const delay = wordCounter * staggerMs + 120;
          wordCounter += 1;
          return (
            <React.Fragment key={`slit-${sIdx}`}>
              <span
                className={styles.slitItalic}
                style={{
                  color: seg.red ? 'var(--red)' : undefined,
                  transitionDelay: `${delay}ms`,
                }}
              >
                {seg.text}
              </span>
              {seg.noSpace ? '' : ' '}
            </React.Fragment>
          );
        }

        const words = seg.text.split(' ').filter(Boolean);
        return words.map((word, wIdx) => {
          const delay = wordCounter * staggerMs;
          wordCounter += 1;
          const isLastWord = wIdx === words.length - 1;
          const inner = (
            <span
              className={styles.word}
              style={{
                transitionDelay: `${delay}ms`,
                fontStyle: seg.italic ? 'italic' : undefined,
                color: seg.red ? 'var(--red)' : undefined,
              }}
            >
              {word}
            </span>
          );
          return (
            <React.Fragment key={`${sIdx}-${wIdx}`}>
              <span className={styles.mask}>{inner}</span>
              {isLastWord && seg.noSpace ? '' : ' '}
            </React.Fragment>
          );
        });
      })}
    </Tag>
  );
}
