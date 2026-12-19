import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONTENT } from '@/utils/data-content';
import { Dot } from '@/components/ui/Dot';
import { KineticText } from '@/components/ui/KineticText';
import styles from './StillHour.module.css';

export function StillHour() {
  const chapter = SITE_CONTENT.chapters[3];

  return (
    <section
      id="still-hour"
      data-chapter="still-hour"
      data-on-dark="true"
      className={styles.section}
    >
      <div className="container">
        <div className={styles.inner}>
          <p className="meta" style={{ color: 'var(--smoke)' }}>
            {chapter.time} — {chapter.title}
          </p>

          <div className={styles.photoWrap}>
            <Image
              src={chapter.image ?? '/plates/temp-still-hour.jpg'}
              alt="Single incandescent bulb at 03:00"
              fill
              sizes="(max-width: 599px) 280px, 320px"
              className={styles.photo}
            />
          </div>

          <KineticText
            as="h2"
            className={styles.line}
            staggerMs={65}
            segments={[{ text: chapter.line ?? 'Nothing open. Everything worn.', italic: true }]}
          />

          <nav aria-label="Quiet categories">
            <ul className={styles.links}>
              {chapter.categories?.map((cat) => (
                <li key={cat.label}>
                  <Link href={cat.href} className={`meta ${styles.catLink}`}>
                    {cat.hasDot && <Dot size={6} />}
                    <span>{cat.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
