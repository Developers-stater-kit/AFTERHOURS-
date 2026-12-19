'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  getCategoryCount,
  getProductsByCategory,
  SITE_CONTENT,
} from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { loadGsapCore } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Dot } from '@/components/ui/Dot';
import { TiltCard3D } from '@/components/ui/TiltCard3D';
import styles from './ShutterMenu.module.css';

export function ShutterMenu() {
  const router = useRouter();
  const { menuOpen, setMenuOpen, setCartOpen, totalCount } = useStore();
  const reduced = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [isHoveringMenu, setIsHoveringMenu] = useState(false);
  const [query, setQuery] = useState('');

  const shutterRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLParagraphElement | null>(null);
  const previewRef = useRef<HTMLAnchorElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const items = SITE_CONTENT.menu.items;
  const activeItem = items[hoveredIdx] ?? items[0];

  useEffect(() => {
    if (menuOpen) {
      setMounted(true);
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!mounted) return;
    let ctx: { revert: () => void } | null = null;
    let active = true;

    if (menuOpen) {
      if (reduced) {
        if (shutterRef.current) {
          shutterRef.current.style.opacity = '1';
          shutterRef.current.style.clipPath = 'inset(0 0 0% 0)';
        }
        firstLinkRef.current?.focus();
        return;
      }

      loadGsapCore().then((gsap) => {
        if (!active || !shutterRef.current) return;
        const isMobile = window.innerWidth < 600;
        const durScale = isMobile ? 0.67 : 1;

        ctx = gsap.context(() => {
          const tl = gsap.timeline({
            onComplete: () => firstLinkRef.current?.focus(),
          });

          tl.fromTo(
            shutterRef.current,
            { clipPath: 'inset(0 0 100% 0)', y: -4 },
            {
              clipPath: 'inset(0 0 0% 0)',
              y: 0,
              duration: 0.32 * durScale,
              ease: 'power4.inOut',
            }
          );

          if (wordmarkRef.current) {
            tl.fromTo(
              wordmarkRef.current,
              { letterSpacing: '0.04em' },
              { letterSpacing: '0.28em', duration: 0.34 * durScale, ease: 'power3.out' },
              0.24 * durScale
            );
          }

          const validLinks = linkRefs.current.filter(Boolean);
          tl.fromTo(
            validLinks,
            { yPercent: 100, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.34 * durScale,
              stagger: 0.03,
              ease: 'power3.out',
            },
            0.22 * durScale
          );

          if (previewRef.current) {
            tl.fromTo(
              previewRef.current,
              { clipPath: 'inset(100% 0 0 0)' },
              { clipPath: 'inset(0% 0 0 0)', duration: 0.3 * durScale, ease: 'power3.out' },
              0.32 * durScale
            );
          }
        }, shutterRef);
      });
    } else {
      if (reduced) {
        setMounted(false);
        return;
      }
      loadGsapCore().then((gsap) => {
        if (!active || !shutterRef.current) {
          setMounted(false);
          return;
        }
        gsap.to(shutterRef.current, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.34,
          ease: 'power3.inOut',
          onComplete: () => setMounted(false),
        });
      });
    }

    return () => {
      active = false;
      ctx?.revert();
    };
  }, [menuOpen, mounted, reduced]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key === 'Tab' && shutterRef.current) {
        const focusables = shutterRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, setMenuOpen]);

  if (!mounted) return null;

  const count = getCategoryCount(activeItem.category);
  const categoryProducts = getProductsByCategory(activeItem.category);
  const featuredProduct = categoryProducts[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setMenuOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <div
      ref={shutterRef}
      id="shutter-menu"
      className={styles.shutter}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation menu"
      data-on-dark="true"
    >
      <div className={`container ${styles.inner}`}>
        <div>
          <p ref={wordmarkRef} className={styles.wordmarkTrack}>
            {SITE_CONTENT.brand.name}
          </p>

          <nav
            aria-label="Menu navigation"
            onMouseLeave={() => setIsHoveringMenu(false)}
          >
            <ul className={styles.linkList}>
              {items.map((item, idx) => {
                const isActive = idx === hoveredIdx;
                return (
                  <li key={item.index} className={styles.linkItem}>
                    <Link
                      ref={(el) => {
                        linkRefs.current[idx] = el;
                        if (idx === 0) firstLinkRef.current = el;
                      }}
                      href={item.href}
                      className={`${styles.menuLink} ${!isActive ? styles.linkDimmed : ''}`}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setIsHoveringMenu(true);
                      }}
                      onFocus={() => {
                        setHoveredIdx(idx);
                        setIsHoveringMenu(true);
                      }}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className={`meta ${styles.indexNum}`}>{item.index}</span>
                      <span className={`${styles.linkLabel} ${isActive ? styles.linkLabelActive : ''}`}>
                        {item.label}
                      </span>
                      {isActive && <Dot size={8} />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className={styles.previewCol}>
          <div className={`${styles.previewCard} ${isHoveringMenu ? styles.previewCardHovered : ''}`}>
            <Link
              href={activeItem.href}
              ref={previewRef}
              className={styles.previewFrame}
              onClick={() => setMenuOpen(false)}
            >
              <TiltCard3D className={styles.previewTilt} maxTilt={7} hoverScale={1.06}>
                <Image
                  src={activeItem.preview}
                  alt={activeItem.label}
                  fill
                  sizes="360px"
                  className={`${styles.previewImg} ${
                    activeItem.category === 'footwear' ? styles.previewImgFootwear : ''
                  }`}
                />
              </TiltCard3D>
            </Link>

            {featuredProduct && (
              <Link
                href={`/product/${featuredProduct.slug}`}
                className={styles.previewProductStrip}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.previewProductThumb}>
                  <Image
                    src={featuredProduct.colours[0].images[0]}
                    alt={featuredProduct.name}
                    fill
                    sizes="52px"
                    className={styles.previewImg}
                  />
                </span>
                <span style={{ minWidth: 0 }}>
                  <span className="meta" style={{ color: 'var(--smoke)', display: 'block' }}>
                    {activeItem.label} feature
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--bone)' }}>
                    {formatProductDisplayName(featuredProduct)}
                  </span>
                </span>
                <span className="tabular meta" style={{ color: 'var(--bone)' }}>
                  {formatPrice(featuredProduct.price)}
                </span>
              </Link>
            )}

            <Link
              href={activeItem.href}
              className={`meta ${styles.previewCaption}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>
                {activeItem.label} — {count} {count === 1 ? 'piece' : 'pieces'}
              </span>
              <span>Shop →</span>
            </Link>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <div className={`container ${styles.bottomInner}`}>
          <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
            <label htmlFor="menu-search" className="sr-only">
              Search catalogue
            </label>
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces, colours…"
              className={styles.searchInput}
            />
            <button type="submit" className="meta">
              Go →
            </button>
          </form>

          <div className={styles.bottomLinks}>
            {SITE_CONTENT.menu.footerLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`meta ${styles.bottomLink}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className={`meta ${styles.bottomLink}`}
              onClick={() => {
                setMenuOpen(false);
                setCartOpen(true);
              }}
            >
              Bag ({totalCount})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
