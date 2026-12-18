'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LOOKS, PRODUCTS } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/Button';
import styles from './SearchPanel.module.css';

const SUGGESTION_WORDS = ['Outerwear', 'Clothing', 'Footwear', 'Accessories', 'Overshirt', 'Hoodie', 'Cargo', 'Derby', 'Tote', 'Charcoal', 'Ink'];

function renderMatchedText(word: string, query: string) {
  const idx = word.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1 || !query) return word;
  const before = word.slice(0, idx);
  const match = word.slice(idx, idx + query.length);
  const after = word.slice(idx + query.length);
  return (
    <>
      {before}
      <em className={styles.sugMatch}>{match}</em>
      {after}
    </>
  );
}

export function SearchPanel() {
  const router = useRouter();
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const trimmed = query.trim();
  const activeQuery = trimmed.length >= 2 ? trimmed : '';

  const { suggestions, matchedProducts, matchedLooks } = useMemo(() => {
    if (!activeQuery) {
      return {
        suggestions: SUGGESTION_WORDS.slice(0, 5),
        matchedProducts: PRODUCTS.slice(0, 4),
        matchedLooks: LOOKS.slice(0, 2),
      };
    }
    const q = activeQuery.toLowerCase();
    const sug = SUGGESTION_WORDS.filter((w) => w.toLowerCase().includes(q)).slice(0, 5);
    const prods = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colours.some((c) => c.name.toLowerCase().includes(q))
    );
    const lookMatches = LOOKS.filter(
      (l) =>
        l.time.includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.productSlugs.some((slug) => prods.some((p) => p.slug === slug))
    ).slice(0, 4);

    return { suggestions: sug, matchedProducts: prods, matchedLooks: lookMatches };
  }, [activeQuery]);

  if (!searchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  return (
    <div
      className={styles.backdrop}
      onClick={() => setSearchOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Search catalogue"
    >
      <div
        ref={panelRef}
        className={styles.panel}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="container">
          <form className={styles.inputRow} onSubmit={handleSubmit}>
            <label htmlFor="global-search-input" className="sr-only">
              Search pieces, categories, or colours
            </label>
            <input
              ref={inputRef}
              id="global-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces…"
              className={styles.input}
            />
            <button
              type="button"
              className={`meta ${styles.closeBtn}`}
              onClick={() => setSearchOpen(false)}
            >
              Close / Esc
            </button>
          </form>

          {activeQuery && matchedProducts.length === 0 ? (
            <div className={styles.empty}>
              <p className={styles.emptyTitle}>
                Nothing for &ldquo;{activeQuery}&rdquo; — <em>yet.</em>
              </p>
              <div className={styles.chips}>
                {['Outerwear', 'Hoodie', 'Cargo', 'Derby', 'Tote'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    className={styles.chip}
                    onClick={() => setQuery(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <div>
                <Button href="/shop/new-in" variant="primary" onClick={() => setSearchOpen(false)}>
                  Shop new in
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.columns}>
                <div>
                  <p className={`meta ${styles.colHead}`}>Suggestions</p>
                  <ul className={styles.sugList}>
                    {suggestions.map((word) => (
                      <li key={word}>
                        <button
                          type="button"
                          className={styles.sugBtn}
                          onClick={() => setQuery(word)}
                        >
                          <span>{renderMatchedText(word, activeQuery)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className={`meta ${styles.colHead}`}>
                    Pieces ({matchedProducts.length})
                  </p>
                  <ul>
                    {matchedProducts.map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={`/product/${product.slug}`}
                          className={styles.pieceRow}
                          onClick={() => setSearchOpen(false)}
                        >
                          <span className={styles.pieceThumb}>
                            <Image
                              src={product.colours[0].images[0]}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className={styles.img}
                            />
                          </span>
                          <span className={styles.pieceName}>
                            {formatProductDisplayName(product)}
                          </span>
                          <span className="tabular">{formatPrice(product.price)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className={`meta ${styles.colHead}`}>Looks</p>
                  <div className={styles.looksGrid}>
                    {matchedLooks.map((look) => (
                      <Link
                        key={look.id}
                        href={`/product/${look.productSlugs[0] ?? 'late-shift-overshirt'}`}
                        onClick={() => setSearchOpen(false)}
                      >
                        <div className={styles.lookThumb}>
                          <Image
                            src={look.image}
                            alt={look.title}
                            fill
                            sizes="180px"
                            className={styles.img}
                          />
                        </div>
                        <p className={`meta ${styles.lookTime}`}>
                          {look.number} · {look.time}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {trimmed && (
                <div className={styles.allLink}>
                  <Button
                    href={`/search?q=${encodeURIComponent(trimmed)}`}
                    variant="text"
                    onClick={() => setSearchOpen(false)}
                  >
                    All results for &ldquo;{trimmed}&rdquo; →
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
