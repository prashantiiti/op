'use client';
import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'green' | 'mist' | 'sell' | 'rent' | 'danger' | 'warning' | 'outline';
  size?: 'sm' | 'md';
  interactive?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
}

export function Badge({
  children,
  variant = 'mist',
  size = 'md',
  interactive = false,
  onRemove,
  onClick,
  className = '',
}: BadgeProps) {
  const variantClass = styles[variant] || styles.mist;
  const sizeClass = styles[size] || styles.md;
  const interactiveClass = interactive || onClick ? styles.interactive : '';

  return (
    <span
      className={`${styles.badge} ${variantClass} ${sizeClass} ${interactiveClass} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
      {onRemove && (
        <button
          className={styles.removeBtn}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Remove tag"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="10" height="10">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </span>
  );
}
export { Badge as Chip };
