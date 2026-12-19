'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { loadGsapCore } from '@/lib/gsap';

export function PageTransition() {
  const pathname = usePathname();
  const { transition, clearPageTransition } = useStore();
  const reduced = useReducedMotion();
  const bandRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!transition.active) return;

    if (reduced) {
      clearPageTransition();
      return;
    }

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 600;
    if (isMobile) {
      const t = window.setTimeout(clearPageTransition, 420);
      return () => window.clearTimeout(t);
    }

    let active = true;
    loadGsapCore().then((gsap) => {
      if (!active || !bandRef.current) {
        clearPageTransition();
        return;
      }
      gsap.fromTo(
        bandRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.35,
          ease: 'power3.inOut',
          onComplete: () => {
            if (!bandRef.current) return;
            gsap.to(bandRef.current, {
              clipPath: 'inset(0 0 0 100%)',
              duration: 0.35,
              ease: 'power3.inOut',
              onComplete: clearPageTransition,
            });
          },
        }
      );
    });

    return () => {
      active = false;
    };
  }, [pathname, transition.active, reduced, clearPageTransition]);

  if (!transition.active || reduced) return null;

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        pointerEvents: 'none',
        backgroundColor: 'var(--charcoal)',
        color: 'var(--bone)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: 'var(--margin)',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--serif)',
          fontSize: 'var(--pdp-title)',
          lineHeight: 0.9,
          textAlign: 'center',
        }}
      >
        {transition.title}
      </span>
    </div>
  );
}
