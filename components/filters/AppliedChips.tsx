'use client';

import React from 'react';
import styles from './Filters.module.css';

type AppliedChipsProps = {
  colours: string[];
  sizes: string[];
  subCategory: string;
  onRemoveColour: (c: string) => void;
  onRemoveSize: (s: string) => void;
  onResetSub: () => void;
  onClearAll: () => void;
};

export function AppliedChips({
  colours,
  sizes,
  subCategory,
  onRemoveColour,
  onRemoveSize,
  onResetSub,
  onClearAll,
}: AppliedChipsProps) {
  const hasAny = colours.length > 0 || sizes.length > 0 || subCategory !== 'All';
  if (!hasAny) return null;

  return (
    <div className={styles.chipsRow} aria-label="Active filters">
      {subCategory !== 'All' && (
        <button type="button" className={`meta ${styles.appliedChip}`} onClick={onResetSub}>
          <span>{subCategory}</span>
          <span aria-hidden="true">✕</span>
        </button>
      )}
      {colours.map((c) => (
        <button
          key={c}
          type="button"
          className={`meta ${styles.appliedChip}`}
          onClick={() => onRemoveColour(c)}
        >
          <span>{c}</span>
          <span aria-hidden="true">✕</span>
        </button>
      ))}
      {sizes.map((s) => (
        <button
          key={s}
          type="button"
          className={`meta ${styles.appliedChip}`}
          onClick={() => onRemoveSize(s)}
        >
          <span>Size {s}</span>
          <span aria-hidden="true">✕</span>
        </button>
      ))}
      <button type="button" className={`meta ${styles.clearLink}`} onClick={onClearAll}>
        Clear all
      </button>
    </div>
  );
}
