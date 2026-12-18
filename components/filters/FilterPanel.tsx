'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import styles from './Filters.module.css';

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

type FilterPanelProps = {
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

export function FilterPanel({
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
}: FilterPanelProps) {
  return (
    <div className={styles.panel} role="region" aria-label="Filter and sort options">
      <div className="container">
        <div className={styles.panelGrid}>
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
            <div className={styles.radioList} role="radiogroup" aria-label="Sort products">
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
                    role="radio"
                    aria-checked={active}
                    className={styles.radioLabel}
                    onClick={() => onChangeSort(opt.id as SortOption)}
                  >
                    <span className={`${styles.radioBox} ${active ? styles.radioBoxActive : ''}`}>
                      {active ? '✓' : ''}
                    </span>
                    <span style={{ fontSize: '14px' }}>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.panelActions}>
          <button type="button" className={`meta ${styles.clearLink}`} onClick={onClearAll}>
            Clear all
          </button>
          <Button variant="dark" onClick={onClose}>
            Show {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </Button>
        </div>
      </div>
    </div>
  );
}
