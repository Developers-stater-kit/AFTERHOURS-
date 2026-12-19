'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { SITE_CONTENT, TIME_MAP } from '@/utils/data-content';
import { Dot } from '@/components/ui/Dot';
import { ChapterClock } from './ChapterClock';
import styles from './NavBar.module.css';

export function NavBar() {
  const pathname = usePathname();
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const {
    totalCount,
    menuOpen,
    searchOpen,
    cartOpen,
    activeChapter,
    setMenuOpen,
    setSearchOpen,
    setCartOpen,
  } = useStore();

  const isHome = pathname === '/';
  const displayChapter = isHome ? activeChapter : TIME_MAP.shopClock;
  const themeClass =
    displayChapter.theme === 'ink'
      ? styles.ink
      : displayChapter.theme === 'charcoal'
      ? styles.dark
      : '';

  return (
    <header
      className={`${styles.bar} ${themeClass}`}
      data-on-dark={displayChapter.theme !== 'bone' ? 'true' : undefined}
    >
      <div className={styles.inner}>
        <div className={styles.left}>
          <Link href="/" className={styles.logo}>
            {SITE_CONTENT.brand.name}
          </Link>
          <ChapterClock
            label={displayChapter.label}
            prefix={menuOpen ? 'You are in:' : undefined}
          />
        </div>

        <div className={styles.right}>
          <nav aria-label="Primary">
            <ul className={styles.navList}>
              {SITE_CONTENT.nav.links.map((item) => {
                const isActive =
                  item.action === 'search'
                    ? pathname === '/search' || searchOpen
                    : pathname === item.href;

                if (item.action === 'search') {
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        className={styles.navLink}
                        aria-expanded={searchOpen}
                        onClick={() => setSearchOpen(!searchOpen)}
                      >
                        {isActive && <Dot size={6} />}
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                }

                return (
                  <li key={item.label}>
                    <Link href={item.href} className={styles.navLink}>
                      {isActive && <Dot size={6} />}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.bagBtn}
            aria-expanded={cartOpen}
            aria-label={`Open bag, ${totalCount} items`}
            onClick={() => setCartOpen(true)}
          >
            <span>{SITE_CONTENT.nav.bagLabel}</span>
            <span className={styles.bagCount}>{totalCount}</span>
          </button>

          <button
            type="button"
            className={styles.mobileBag}
            aria-expanded={cartOpen}
            aria-label={`Open bag, ${totalCount} items`}
            onClick={() => setCartOpen(true)}
          >
            {totalCount}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuHandle}
            aria-expanded={menuOpen}
            aria-controls="shutter-menu"
            onMouseEnter={() => void import('@/components/nav/ShutterMenu')}
            onFocus={() => void import('@/components/nav/ShutterMenu')}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? SITE_CONTENT.nav.closeButton : SITE_CONTENT.nav.menuButton}
          </button>
        </div>
      </div>
    </header>
  );
}
