'use client';

import React, { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/Button';
import styles from './Pdp.module.css';

type StickyBarProps = {
  mainButtonRef: React.RefObject<HTMLDivElement | null>;
  productName: string;
  price: number | null;
  selectedSize: string | null;
  onOpenSizeSheet: () => void;
  onAdd: () => void;
};

export function StickyBar({
  mainButtonRef,
  productName,
  price,
  selectedSize,
  onOpenSizeSheet,
  onAdd,
}: StickyBarProps) {
  const [btnPassed, setBtnPassed] = useState(false);
  const [footerShown, setFooterShown] = useState(false);

  useEffect(() => {
    const btnEl = mainButtonRef.current;
    const footerEl = document.getElementById('footer');
    if (!btnEl) return;

    const btnObserver = new IntersectionObserver(
      ([entry]) => {
        setBtnPassed(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    btnObserver.observe(btnEl);

    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        ([entry]) => setFooterShown(entry.isIntersecting),
        { threshold: 0 }
      );
      footerObserver.observe(footerEl);
    }

    return () => {
      btnObserver.disconnect();
      footerObserver?.disconnect();
    };
  }, [mainButtonRef]);

  if (!btnPassed || footerShown) return null;

  return (
    <div className={styles.stickyBar} role="region" aria-label="Quick purchase bar">
      <div style={{ minWidth: 0 }}>
        <p style={{ fontWeight: 600, fontSize: '14px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {productName}
        </p>
        <p className="tabular" style={{ fontSize: '13px', color: 'var(--graphite)' }}>
          {formatPrice(price)} {selectedSize ? `· ${selectedSize}` : ''}
        </p>
      </div>

      {selectedSize ? (
        <Button variant="primary" onClick={onAdd}>
          Add
        </Button>
      ) : (
        <Button variant="dark" onClick={onOpenSizeSheet}>
          Size
        </Button>
      )}
    </div>
  );
}
