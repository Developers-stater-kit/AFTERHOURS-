'use client';

import { useEffect } from 'react';
import { TIME_MAP } from '@/utils/data-content';
import { useStore } from '@/context/StoreContext';

export function ChapterObserver() {
  const { setActiveChapter } = useStore();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    if (sections.length === 0) return;

    const updateActive = () => {
      const mid = window.innerHeight * 0.5;
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          const id = sec.dataset.chapter;
          const match = TIME_MAP.chapters.find((c) => c.id === id);
          if (match) setActiveChapter(match);
          break;
        }
      }
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, [setActiveChapter]);

  return null;
}
