'use client';

import React, { useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import styles from './TiltCard3D.module.css';

type TiltCard3DProps = {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  hoverScale?: number;
};

export function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
  hoverScale = 1.06,
}: TiltCard3DProps) {
  const reduced = useReducedMotion();
  const cardRef = useRef<HTMLSpanElement | null>(null);
  const [active, setActive] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (reduced) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2);
    const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2);

    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    el.style.setProperty('--tilt-scale', String(hoverScale));
    el.style.setProperty('--sheen-op', '1');
    if (!active) setActive(true);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--tilt-scale', '1');
      el.style.setProperty('--sheen-op', '0');
    }
    setActive(false);
  };

  return (
    <span className={`${styles.perspective} ${className}`}>
      <span
        ref={cardRef}
        className={`${styles.card} ${active ? styles.cardActive : ''}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <span className={styles.inner}>{children}</span>
        <span className={styles.sheen} aria-hidden="true" />
      </span>
    </span>
  );
}
