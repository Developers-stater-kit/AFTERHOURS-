'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LOOKS, SITE_CONTENT, type Product } from '@/utils/data-content';
import { formatPrice, formatProductDisplayName } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import { ProductCard } from '@/components/product/ProductCard';
import { FilterPanel, type SortOption } from '@/components/filters/FilterPanel';
import { FilterSheet } from '@/components/filters/FilterSheet';
import { AppliedChips } from '@/components/filters/AppliedChips';
import { ShoppableLookBand } from '@/components/filters/ShoppableLookBand';
import styles from './Collection.module.css';

type CollectionClientProps = {
  category: string;
  initialProducts: Product[];
};

export function CollectionClient({ category, initialProducts }: CollectionClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [selectedColours, setSelectedColours] = useState<string[]>(() => {
    const param = searchParams.get('colour');
    return param ? param.split(',').filter(Boolean) : [];
  });
  const [selectedSizes, setSelectedSizes] = useState<string[]>(() => {
    const param = searchParams.get('size');
    return param ? param.split(',').filter(Boolean) : [];
  });
  const [subCategory, setSubCategory] = useState<string>(searchParams.get('sub') ?? 'All');
  const [sort, setSort] = useState<SortOption>((searchParams.get('sort') as SortOption) ?? 'newest');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [panelOpen, setPanelOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(12);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedColours.length) params.set('colour', selectedColours.join(','));
    if (selectedSizes.length) params.set('size', selectedSizes.join(','));
    if (subCategory !== 'All') params.set('sub', subCategory);
    if (sort !== 'newest') params.set('sort', sort);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [selectedColours, selectedSizes, subCategory, sort, pathname, router]);

  const subCategories = useMemo(() => {
    const unique = Array.from(new Set(initialProducts.map((p) => p.subCategory)));
    return ['All', ...unique];
  }, [initialProducts]);

  const availableColours = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) => p.colours.forEach((c) => map.set(c.name, c.hex)));
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    initialProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [initialProducts]);

  const filtered = useMemo(() => {
    const list = initialProducts.filter((p) => {
      if (subCategory !== 'All' && p.subCategory !== subCategory) return false;
      if (selectedColours.length > 0 && !p.colours.some((c) => selectedColours.includes(c.name))) {
        return false;
      }
      if (selectedSizes.length > 0 && !p.sizes.some((s) => selectedSizes.includes(s))) {
        return false;
      }
      return true;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    }
    return list;
  }, [initialProducts, subCategory, selectedColours, selectedSizes, sort]);

  const toggleColour = (c: string) =>
    setSelectedColours((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  const clearAll = () => {
    setSelectedColours([]);
    setSelectedSizes([]);
    setSubCategory('All');
    setSort('newest');
  };

  const catInfo =
    SITE_CONTENT.categoryMeta[category as keyof typeof SITE_CONTENT.categoryMeta] ??
    SITE_CONTENT.categoryMeta.all;

  const displayed = filtered.slice(0, visibleLimit);
  const topBatch = displayed.slice(0, 3);
  const restBatch = displayed.slice(3);
  const lookForBand = LOOKS[0];

  return (
    <div className={styles.page}>
      <div className="container">
        <nav aria-label="Breadcrumb" className={`meta ${styles.breadcrumb}`}>
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{category.replace('-', ' ')}</span>
        </nav>

        <div className={styles.header}>
          <h1 className={styles.title}>
            {catInfo.lead}
            <em>{catInfo.turn}</em>
          </h1>
          <div className={styles.introCol}>
            <p style={{ color: 'var(--graphite)' }}>{catInfo.intro}</p>
            <p className="meta" style={{ color: 'var(--ash)' }}>
              {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
        </div>

        <div className={styles.filterBar}>
          <div className={styles.subTabs} role="tablist" aria-label="Subcategory filter">
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                role="tab"
                aria-selected={subCategory === sub}
                className={`meta ${styles.subTab} ${subCategory === sub ? styles.subTabActive : ''}`}
                onClick={() => setSubCategory(sub)}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className={styles.barActions}>
            <div className={styles.desktopControls}>
              <button
                type="button"
                aria-expanded={panelOpen}
                className={`meta ${styles.barBtn} ${panelOpen ? styles.barBtnActive : ''}`}
                onClick={() => setPanelOpen((v) => !v)}
              >
                Colour {selectedColours.length ? `(${selectedColours.length})` : ''}
              </button>
              <button
                type="button"
                aria-expanded={panelOpen}
                className={`meta ${styles.barBtn} ${panelOpen ? styles.barBtnActive : ''}`}
                onClick={() => setPanelOpen((v) => !v)}
              >
                Size {selectedSizes.length ? `(${selectedSizes.length})` : ''}
              </button>
              <button
                type="button"
                className={`meta ${styles.barBtn}`}
                onClick={() => setViewMode((v) => (v === 'grid' ? 'index' : 'grid'))}
              >
                {viewMode === 'grid' ? 'Index' : 'Grid'}
              </button>
            </div>

            <button
              type="button"
              className={`meta ${styles.mobileFilterBtn}`}
              onClick={() => setSheetOpen(true)}
            >
              Filter &amp; Sort
            </button>
          </div>
        </div>

        <AppliedChips
          colours={selectedColours}
          sizes={selectedSizes}
          subCategory={subCategory}
          onRemoveColour={toggleColour}
          onRemoveSize={toggleSize}
          onResetSub={() => setSubCategory('All')}
          onClearAll={clearAll}
        />
      </div>

      {panelOpen && (
        <FilterPanel
          availableColours={availableColours}
          availableSizes={availableSizes}
          selectedColours={selectedColours}
          selectedSizes={selectedSizes}
          sort={sort}
          resultCount={filtered.length}
          onToggleColour={toggleColour}
          onToggleSize={toggleSize}
          onChangeSort={setSort}
          onClearAll={clearAll}
          onClose={() => setPanelOpen(false)}
        />
      )}

      <FilterSheet
        open={sheetOpen}
        availableColours={availableColours}
        availableSizes={availableSizes}
        selectedColours={selectedColours}
        selectedSizes={selectedSizes}
        sort={sort}
        resultCount={filtered.length}
        onToggleColour={toggleColour}
        onToggleSize={toggleSize}
        onChangeSort={setSort}
        onClearAll={clearAll}
        onClose={() => setSheetOpen(false)}
      />

      <div className="container">
        {displayed.length === 0 ? (
          <div style={{ paddingBlock: 'var(--s-64)', display: 'flex', flexDirection: 'column', gap: 'var(--s-16)' }}>
            <p style={{ fontFamily: 'var(--serif)', fontSize: 'var(--d3)' }}>
              No pieces match those filters.
            </p>
            <div>
              <Button variant="secondary" onClick={clearAll}>
                Clear all filters
              </Button>
            </div>
          </div>
        ) : viewMode === 'index' ? (
          <ul className={styles.indexList}>
            {displayed.map((p) => (
              <li key={p.slug} className={styles.indexRow}>
                <Link href={`/product/${p.slug}`} style={{ position: 'relative', width: '60px', height: '75px', background: 'var(--stone)', display: 'block' }}>
                  <Image src={p.colours[0].images[0]} alt={p.name} fill sizes="60px" style={{ objectFit: 'cover' }} />
                </Link>
                <Link href={`/product/${p.slug}`} style={{ fontWeight: 600, fontSize: '18px' }}>
                  {formatProductDisplayName(p)}
                </Link>
                <span className="meta" style={{ color: 'var(--ash)' }}>{p.category}</span>
                <span className="tabular" style={{ fontWeight: 600 }}>{formatPrice(p.price)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <div className={styles.rhythmTop}>
              {topBatch.map((product, idx) => (
                <div key={product.slug} className={idx === 0 ? styles.slotLead : styles.slotQuarter}>
                  <ProductCard product={product} priority={idx === 0} />
                </div>
              ))}
            </div>

            {lookForBand && <ShoppableLookBand look={lookForBand} />}

            {restBatch.length > 0 && (
              <div className={styles.rhythmRest}>
                {restBatch.map((product) => (
                  <div key={product.slug} className={styles.slotThird}>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        <div className={styles.progressSection}>
          <p className="meta" style={{ color: 'var(--ash)' }}>
            Showing {displayed.length} of {filtered.length}
          </p>
          <div className={styles.progressLine}>
            <div
              className={styles.progressFill}
              style={{
                width: `${filtered.length ? (displayed.length / filtered.length) * 100 : 100}%`,
              }}
            />
          </div>
          {displayed.length < filtered.length && (
            <Button variant="secondary" onClick={() => setVisibleLimit((n) => n + 6)}>
              Load more
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
