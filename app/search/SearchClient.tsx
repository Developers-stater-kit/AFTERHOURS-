'use client';

import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS } from '@/utils/data-content';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import styles from './Search.module.css';

export function SearchClient() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [sort, setSort] = useState<'newest' | 'az'>('newest');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = !q
      ? PRODUCTS
      : PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.colours.some((c) => c.name.toLowerCase().includes(q))
        );
    if (sort === 'az') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [query, sort]);

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>
            Search <em>results</em>
          </h1>
          <p className="meta" style={{ color: 'var(--ash)' }}>
            {results.length} {results.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        <div className={styles.bar}>
          <label htmlFor="search-page-input" className="sr-only">
            Search pieces
          </label>
          <input
            id="search-page-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces, categories, colours…"
            className={styles.searchInput}
          />

          <label htmlFor="search-page-sort" className="sr-only">
            Sort results
          </label>
          <select
            id="search-page-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value as 'newest' | 'az')}
            className={`meta ${styles.sortSelect}`}
          >
            <option value="newest">Sort: Newest</option>
            <option value="az">Sort: A – Z</option>
          </select>
        </div>

        {results.length === 0 ? (
          <div className={styles.empty}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 'var(--d3)' }}>
              Nothing for &ldquo;{query}&rdquo; — <em>yet.</em>
            </p>
            <div>
              <Button href="/shop/new-in" variant="primary">
                Shop new in
              </Button>
            </div>
          </div>
        ) : (
          <div className={styles.grid}>
            {results.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
