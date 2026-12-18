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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => {
      const btnEl = mainButtonRef.current;
      const footerEl = document.getElementById('footer');
      if (!btnEl) return;
      const btnRect = btnEl.getBoundingClientRect();
      const footerRect = footerEl?.getBoundingClientRect();
      const btnOffScreen = btnRect.bottom < 0;
      const footerVisible = footerRect ? footerRect.top < window.innerHeight : false;
      setVisible(btnOffScreen && !footerVisible);
    };

    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, [mainButtonRef]);

  if (!visible) return null;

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
