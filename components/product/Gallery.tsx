'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';

type GalleryProps = {
  images: string[];
  productName: string;
};

export function Gallery({ images, productName }: GalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
  }, [images]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const activeSrc = images[activeIdx] ?? images[0];

  return (
    <>
      <div className={styles.thumbCol} aria-label="Product thumbnails">
        {images.map((src, idx) => (
          <button
            key={`${src}-${idx}`}
            type="button"
            aria-label={`View angle ${idx + 1}`}
            aria-pressed={idx === activeIdx}
            className={`${styles.thumbBtn} ${idx === activeIdx ? styles.thumbBtnActive : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            <Image src={src} alt={`${productName} angle ${idx + 1}`} fill sizes="84px" className={styles.img} />
          </button>
        ))}
      </div>

      <div className={styles.mainImgWrap}>
        <Image
          src={activeSrc}
          alt={productName}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 600px"
          className={styles.img}
        />
        <button type="button" className={`meta ${styles.zoomBtn}`} onClick={() => setZoomOpen(true)}>
          Zoom +
        </button>
      </div>

      <div className={styles.mobileGallery}>
        <div
          className={styles.mobileTrack}
          onScroll={(e) => {
            const el = e.currentTarget;
            const slideW = el.clientWidth - 20;
            if (slideW > 0) {
              setActiveIdx(Math.min(images.length - 1, Math.round(el.scrollLeft / slideW)));
            }
          }}
        >
          {images.map((src, idx) => (
            <div key={`${src}-${idx}`} className={styles.mobileSlide}>
              <Image
                src={src}
                alt={`${productName} view ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="95vw"
                className={styles.img}
              />
            </div>
          ))}
        </div>
        <div className={styles.mobileLines} aria-hidden="true">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`${styles.mobileLine} ${idx === activeIdx ? styles.mobileLineActive : ''}`}
            />
          ))}
        </div>
      </div>

      {zoomOpen && (
        <div
          className={styles.zoomModal}
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoomOpen(false)}
        >
          <div className={styles.zoomFrame} onClick={(e) => e.stopPropagation()}>
            <Image src={activeSrc} alt={productName} fill sizes="760px" className={styles.img} />
            <button
              type="button"
              className={`meta ${styles.zoomBtn}`}
              onClick={() => setZoomOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
