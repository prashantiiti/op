'use client';
import React from 'react';
import styles from './Skeleton.module.css';

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  variant?: 'rect' | 'circle' | 'text';
  style?: React.CSSProperties;
}

export function Skeleton({
  className = '',
  width,
  height,
  variant = 'rect',
  style,
}: SkeletonProps) {
  const variantClass = styles[variant] || styles.rect;

  return (
    <div
      className={`${styles.shimmer} ${variantClass} ${className}`}
      style={{ width, height, ...style }}
      aria-hidden="true"
    />
  );
}

// Reusable card skeleton
export function SkeletonCard() {
  return (
    <div className={styles.cardSkeleton}>
      <Skeleton height="200px" className={styles.cardImg} />
      <div className={styles.cardBody}>
        <Skeleton height="14px" width="40%" />
        <Skeleton height="18px" width="80%" style={{ marginTop: 8 }} />
        <Skeleton height="14px" width="60%" style={{ marginTop: 8 }} />
        <div className={styles.cardFooter}>
          <Skeleton variant="circle" width="24px" height="24px" />
          <Skeleton height="14px" width="30%" />
        </div>
      </div>
    </div>
  );
}

// Reusable text block skeleton
export function SkeletonTextLines({ lines = 3 }: { lines?: number }) {
  return (
    <div className={styles.textLines}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height="14px"
          width={i === lines - 1 ? '60%' : '100%'}
          variant="text"
        />
      ))}
    </div>
  );
}
