import React from 'react';
import Link from 'next/link';
import { SITE_CONTENT } from '@/utils/data-content';
import styles from './Footer.module.css';

export function Footer() {
  const { columns, legal } = SITE_CONTENT.footer;

  return (
    <footer id="footer" className={styles.footer} data-on-dark="true">
      <div className="container">
        <div className={styles.columns}>
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className={`meta ${styles.colTitle}`}>{col.title}</h2>
              <ul className={styles.linkList}>
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.wordmarkWrap}>
          <p className={styles.giantWordmark} aria-label={SITE_CONTENT.brand.name}>
            After
            <br className={styles.mobileBreak} />
            <em>hours</em>
            <span className={styles.reg}>®</span>
          </p>
        </div>

        <div className={`meta ${styles.legalRow}`}>
          {legal.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
