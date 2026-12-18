'use client';

import React from 'react';
import styles from './ChapterClock.module.css';

type ChapterClockProps = {
  label: string;
  prefix?: string;
};

export function ChapterClock({ label, prefix }: ChapterClockProps) {
  return (
    <div className={styles.clock} aria-live="off">
      {prefix && <span className="meta">{prefix}</span>}
      <span key={label} className={`${styles.digits} ${styles.roll}`}>
        {label}
      </span>
    </div>
  );
}
