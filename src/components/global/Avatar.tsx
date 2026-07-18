'use client';
import React from 'react';
import styles from './Avatar.module.css';

interface AvatarProps {
  src?: string;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'none';
  onClick?: () => void;
  className?: string;
}

export function Avatar({
  src,
  name,
  size = 'md',
  status = 'none',
  onClick,
  className = '',
}: AvatarProps) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join('');

  const sizeClass = styles[size] || styles.md;
  const statusClass = status !== 'none' ? `${styles.statusDot} ${styles[status]}` : '';

  return (
    <div
      className={`${styles.avatarContainer} ${sizeClass} ${onClick ? styles.clickable : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} className={styles.avatarImg} />
      ) : (
        <div className={styles.avatarInitials}>{initials}</div>
      )}
      
      {status !== 'none' && <span className={statusClass} />}
    </div>
  );
}
