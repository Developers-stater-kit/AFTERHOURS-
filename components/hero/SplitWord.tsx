'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './SplitWord.module.css';

type SplitWordProps = {
  text: string;
  italic?: boolean;
  className?: string;
  photoRef: React.RefObject<HTMLElement | null>;
  stageRef: React.RefObject<HTMLElement | null>;
  wordClassName?: string;
  charcoalRef?: React.RefObject<HTMLSpanElement | null>;
  boneRef?: React.RefObject<HTMLSpanElement | null>;
  boneMaskRef?: React.RefObject<HTMLDivElement | null>;
};

export function SplitWord({
  text,
  italic = false,
  className = '',
  photoRef,
  stageRef,
  wordClassName = '',
  charcoalRef,
  boneRef,
  boneMaskRef,
}: SplitWordProps) {
  const localStageAnchor = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState({ left: 0, top: 0, width: 0, height: 0, stageW: 0, stageH: 0 });

  useEffect(() => {
    const update = () => {
      const anchor = localStageAnchor.current ?? stageRef.current;
      const photo = photoRef.current;
      if (!anchor || !photo) return;
      const aRect = anchor.getBoundingClientRect();
      const pRect = photo.getBoundingClientRect();
      setBox({
        left: pRect.left - aRect.left,
        top: pRect.top - aRect.top,
        width: pRect.width,
        height: pRect.height,
        stageW: aRect.width,
        stageH: aRect.height,
      });
    };

    update();
    const ro = new ResizeObserver(update);
    if (localStageAnchor.current) ro.observe(localStageAnchor.current);
    if (stageRef.current) ro.observe(stageRef.current);
    if (photoRef.current) ro.observe(photoRef.current);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [photoRef, stageRef]);

  const wordClasses = `${styles.word} ${italic ? styles.italic : ''} ${wordClassName}`;

  return (
    <div ref={localStageAnchor} className={`${styles.wrapper} ${className}`}>
      <div className={styles.charcoalLayer}>
        <span ref={charcoalRef} className={wordClasses}>
          {text}
        </span>
      </div>

      <div
        ref={boneMaskRef}
        aria-hidden="true"
        className={styles.boneMask}
        style={{
          left: `${box.left}px`,
          top: `${box.top}px`,
          width: `${box.width}px`,
          height: `${box.height}px`,
        }}
      >
        <div
          className={styles.boneInner}
          style={{
            width: `${box.stageW}px`,
            height: `${box.stageH}px`,
            transform: `translate3d(${-box.left}px, ${-box.top}px, 0)`,
          }}
        >
          <span ref={boneRef} className={wordClasses}>
            {text}
          </span>
        </div>
      </div>
    </div>
  );
}
