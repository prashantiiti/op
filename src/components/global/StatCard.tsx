'use client';
import React from 'react';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeMuted?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export function StatCard({
  label,
  value,
  change,
  changeMuted = false,
  icon,
  className = '',
}: StatCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.topRow}>
        <span className={styles.label}>{label}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.value}>{value}</div>
      {change && (
        <div className={`${styles.change} ${changeMuted ? styles.muted : styles.highlight}`}>
          {change}
        </div>
      )}
    </div>
  );
}
