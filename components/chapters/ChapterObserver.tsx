'use client';

import { useEffect } from 'react';
import { TIME_MAP } from '@/utils/data-content';
import { useStore } from '@/context/StoreContext';

export function ChapterObserver() {
  const { setActiveChapter } = useStore();

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.chapter;
            const match = TIME_MAP.chapters.find((c) => c.id === id);
            if (match) setActiveChapter(match);
          }
        }
      },
      { rootMargin: '-49% 0px -49% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [setActiveChapter]);

  return null;
}
