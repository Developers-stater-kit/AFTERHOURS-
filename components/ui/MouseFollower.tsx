'use client';

import React, { useEffect, useRef } from 'react';
import styles from './MouseFollower.module.css';

export function MouseFollower() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || isReduced) return;

    const el = rootRef.current;
    if (!el) return;

    let targetX = -100;
    let targetY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;
    let running = false;

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;
      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`;

      if (Math.abs(targetX - curX) > 0.2 || Math.abs(targetY - curY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.classList.add(styles.visible);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, [role="button"], [role="tab"]')
      );
      const isDark = Boolean(target?.closest('[data-on-dark="true"]'));

      el.classList.toggle(styles.active, isInteractive);
      el.classList.toggle(styles.dark, isDark);

      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onLeave = () => el.classList.remove(styles.visible);
    const onDown = () => el.classList.add(styles.pressed);
    const onUp = () => el.classList.remove(styles.pressed);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div ref={rootRef} className={styles.cursor} aria-hidden="true">
      <span className={styles.ring} />
      <span className={styles.dot} />
    </div>
  );
}
