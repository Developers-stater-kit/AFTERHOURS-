'use client';

import React, { useState } from 'react';
import { SITE_CONTENT, type ProductColour, type Variant } from '@/utils/data-content';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import styles from './Pdp.module.css';

export function ColourSelector({
  colours,
  selectedColour,
  onSelect,
}: {
  colours: ProductColour[];
  selectedColour: ProductColour;
  onSelect: (c: ProductColour) => void;
}) {
  return (
    <div>
      <p className="meta">COLOUR — {selectedColour.name}</p>
      <div className={styles.colourSwatches} role="radiogroup" aria-label="Select colour">
        {colours.map((col) => {
          const active = col.name === selectedColour.name;
          return (
            <button
              key={col.name}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={col.name}
              className={`${styles.colourSq} ${active ? styles.colourSqActive : ''}`}
              style={{ backgroundColor: col.hex }}
              onClick={() => onSelect(col)}
            />
          );
        })}
      </div>
    </div>
  );
}

export function SizeSelector({
  sizes,
  variants,
  selectedColourName,
  selectedSize,
  onSelect,
  onOpenGuide,
}: {
  sizes: string[];
  variants: Variant[];
  selectedColourName: string;
  selectedSize: string | null;
  onSelect: (size: string) => void;
  onOpenGuide: () => void;
}) {
  const [unavailClicked, setUnavailClicked] = useState<string | null>(null);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifySent, setNotifySent] = useState(false);

  const getAvailability = (sz: string): boolean | null => {
    const match = variants.find((v) => v.colour === selectedColourName && v.size === sz);
    return match ? match.available : true;
  };

  const handleSizeClick = (sz: string) => {
    const avail = getAvailability(sz);
    if (avail === false) {
      setUnavailClicked(sz);
      setNotifySent(false);
      return;
    }
    setUnavailClicked(null);
    onSelect(sz);
  };

  return (
    <div>
      <div className={styles.sizeHeader}>
        <span className="meta">Size</span>
        <button
          type="button"
          className="meta"
          style={{ textDecoration: 'underline', minHeight: '32px' }}
          onClick={onOpenGuide}
        >
          Size guide
        </button>
      </div>

      <div className={styles.sizeChips} role="radiogroup" aria-label="Select size">
        {sizes.map((sz) => {
          const avail = getAvailability(sz);
          const isUnavail = avail === false;
          const isSelected = selectedSize === sz && !isUnavail;
          return (
            <button
              key={sz}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={isUnavail ? `${sz} unavailable` : sz}
              className={`${styles.sizeChip} ${isSelected ? styles.sizeChipSelected : ''} ${
                isUnavail ? styles.sizeChipUnavail : ''
              }`}
              onClick={() => handleSizeClick(sz)}
            >
              {sz}
            </button>
          );
        })}
      </div>

      {selectedSize && getAvailability(selectedSize) === null && (
        <p className="meta" style={{ color: 'var(--ash)', marginTop: '8px' }}>
          {SITE_CONTENT.placeholders.stockStatus}
        </p>
      )}

      {unavailClicked && (
        <div className={styles.notifyBox}>
          <p style={{ fontSize: '14px', fontWeight: 500 }}>
            {unavailClicked} is unavailable in {selectedColourName}.
          </p>
          {notifySent ? (
            <p className="meta">✓ Restock alert saved for {unavailClicked}</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (notifyEmail.includes('@')) setNotifySent(true);
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
            >
              <Field
                label="Notify me"
                type="email"
                placeholder="you@domain.com"
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
              />
              <Button type="submit" variant="dark">
                {SITE_CONTENT.placeholders.confirm}
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export function Quantity({
  value,
  onChange,
}: {
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className={styles.qtyBox} aria-label="Quantity">
      <button
        type="button"
        className={styles.qtyBtn}
        aria-label="Decrease quantity"
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <span className={styles.qtyVal}>{value}</span>
      <button
        type="button"
        className={styles.qtyBtn}
        aria-label="Increase quantity"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}

export function SizeSheet({
  open,
  sizes,
  variants,
  selectedColourName,
  selectedSize,
  onSelect,
  onClose,
}: {
  open: boolean;
  sizes: string[];
  variants: Variant[];
  selectedColourName: string;
  selectedSize: string | null;
  onSelect: (size: string) => void;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className={styles.sheetBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Select a size"
      onClick={onClose}
    >
      <div className={styles.sheet} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span className="meta">Select size — {selectedColourName}</span>
          <button type="button" className="meta" onClick={onClose} style={{ minHeight: '44px' }}>
            Close
          </button>
        </div>
        {sizes.map((sz) => {
          const match = variants.find((v) => v.colour === selectedColourName && v.size === sz);
          const unavail = match?.available === false;
          const selected = selectedSize === sz;
          return (
            <button
              key={sz}
              type="button"
              className={`${styles.sheetRow} ${selected ? styles.sheetRowSelected : ''} ${
                unavail ? styles.sheetRowUnavail : ''
              }`}
              onClick={() => {
                if (!unavail) {
                  onSelect(sz);
                  onClose();
                }
              }}
            >
              <span style={{ fontWeight: 600 }}>{sz}</span>
              <span className="meta">{unavail ? 'Notify me' : selected ? 'Selected' : 'Select'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
