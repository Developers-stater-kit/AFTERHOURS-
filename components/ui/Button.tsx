'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'dark'
  | 'onDark'
  | 'onDarkOutline'
  | 'text'
  | 'quickAdd';

type BaseProps = {
  variant?: ButtonVariant;
  fullWidth?: boolean;
  added?: boolean;
  loading?: boolean;
  className?: string;
  children?: React.ReactNode;
};

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export function Button({
  variant = 'primary',
  fullWidth = false,
  added = false,
  loading = false,
  className = '',
  children,
  href,
  ...rest
}: ButtonAsButton | ButtonAsLink) {
  const variantClass =
    variant === 'text'
      ? styles.textLink
      : variant === 'quickAdd'
      ? styles.quickAdd
      : `${styles.btn} ${styles[variant]}`;

  const classes = [
    variantClass,
    fullWidth ? styles.full : '',
    added ? styles.added : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = loading ? 'ADDING…' : added ? 'ADDED ✓' : children;

  if (href) {
    return (
      <Link href={href} className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={(rest as React.ButtonHTMLAttributes<HTMLButtonElement>).type ?? 'button'}
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
