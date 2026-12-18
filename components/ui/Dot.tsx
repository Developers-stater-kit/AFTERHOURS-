import React from 'react';

type DotProps = {
  size?: number;
  className?: string;
};

export function Dot({ size = 8, className = '' }: DotProps) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{
        display: 'inline-block',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: '50%',
        backgroundColor: 'var(--red)',
        flexShrink: 0,
      }}
    />
  );
}
