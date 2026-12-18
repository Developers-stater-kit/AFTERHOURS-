import React from 'react';
import styles from './Tag.module.css';

type TagProps = {
  children: React.ReactNode;
  onDark?: boolean;
  className?: string;
};

export function Tag({ children, onDark = false, className = '' }: TagProps) {
  return (
    <span className={`${styles.tag} ${onDark ? styles.onDark : ''} ${className}`}>
      {children}
    </span>
  );
}
