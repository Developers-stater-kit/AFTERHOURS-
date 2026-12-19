'use client';

import React, { useId } from 'react';
import styles from './Field.module.css';

type FieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  label: string;
  error?: string | null;
  success?: string | null;
  onDark?: boolean;
};

export function Field({
  label,
  error,
  success,
  onDark = false,
  className = '',
  ...rest
}: FieldProps) {
  const id = useId();
  const msgId = `${id}-msg`;

  return (
    <div className={`${styles.field} ${onDark ? styles.onDark : ''} ${className}`}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error || success ? msgId : undefined}
        {...rest}
      />
      {error && (
        <p id={msgId} className={styles.errorMsg} role="alert">
          {error}
        </p>
      )}
      {!error && success && (
        <p id={msgId} className={styles.successMsg} role="status">
          {success}
        </p>
      )}
    </div>
  );
}
