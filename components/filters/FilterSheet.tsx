'use client';

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { type SortOption } from './FilterPanel';
import styles from './Filters.module.css';

type FilterSheetProps = {
  open: boolean;
  availableColours: { name: string; hex: string }[];
  availableSizes: string[];
  selectedColours: string[];
  selectedSizes: string[];
  sort: SortOption;
  resultCount: number;
  onToggleColour: (colour: string) => void;
  onToggleSize: (size: string) => void;
  onChangeSort: (sort: SortOption) => void;
  onClearAll: () => void;
  onClose: () => void;
};

export function FilterSheet({
  open,
  availableColours,
  availableSizes,
  selectedColours,
  selectedSizes,
  sort,
  resultCount,
  onToggleColour,
  onToggleSize,
  onChangeSort,
  onClearAll,
  onClose,
}: FilterSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.sheetBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Filter and sort"
      onClick={onClose}
    >
      <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <div className={styles.sheetHead}>
          <span className="meta">Filter &amp; Sort</span>
          <button type="button" className="meta" onClick={onClose} style={{ minHeight: '44px' }}>
            Close
          </button>
        </div>

        <div className={styles.sheetBody}>
          <div>
            <p className={`meta ${styles.groupLabel}`}>Colour</p>
            <div className={styles.colourList}>
              {availableColours.map((col) => {
                const active = selectedColours.includes(col.name);
                return (
                  <button
                    key={col.name}
                    type="button"
                    aria-pressed={active}
                    className={`${styles.colourBtn} ${active ? styles.colourBtnSelected : ''}`}
                    onClick={() => onToggleColour(col.name)}
                  >
                    <span className={styles.swatch} style={{ backgroundColor: col.hex }} />
                    <span className="meta">{col.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className={`meta ${styles.groupLabel}`}>Size</p>
            <div className={styles.sizeList}>
              {availableSizes.map((sz) => {
                const active = selectedSizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    aria-pressed={active}
                    className={`${styles.sizeChip} ${active ? styles.sizeChipActive : ''}`}
                    onClick={() => onToggleSize(sz)}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className={`meta ${styles.groupLabel}`}>Sort</p>
            <div className={styles.radioList}>
              {[
                { id: 'newest', label: 'Newest' },
                { id: 'price-asc', label: 'Price: Low → High' },
                { id: 'price-desc', label: 'Price: High → Low' },
              ].map((opt) => {
                const active = sort === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={styles.radioLabel}
                    onClick={() => onChangeSort(opt.id as SortOption)}
                  >
                    <span className={`${styles.radioBox} ${active ? styles.radioBoxActive : ''}`}>
                      {active ? '✓' : ''}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.sheetFoot}>
          <Button variant="secondary" onClick={onClearAll}>
            Clear all
          </Button>
          <Button variant="primary" onClick={onClose}>
            Show {resultCount}
          </Button>
        </div>
      </div>
    </div>
  );
}
