'use client';
import React from 'react';
import styles from './NotificationCard.module.css';
import type { NotificationItem } from '@/lib/store';

interface NotificationCardProps {
  notification: NotificationItem;
  onRead?: (id: string) => void;
  onDelete?: (id: string) => void;
  className?: string;
}

export function NotificationCard({
  notification,
  onRead,
  onDelete,
  className = '',
}: NotificationCardProps) {
  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'visit':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        );
      case 'lead':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 00-3-3.87" />
            <path d="M16 3.13a4 4 0 010 7.75" />
          </svg>
        );
      case 'listing':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
            <path d="M9 21V12h6v9" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`${styles.card} ${!notification.read ? styles.unread : ''} ${className}`}
      onClick={() => !notification.read && onRead && onRead(notification.id)}
    >
      <div className={`${styles.iconWrap} ${styles[notification.type]}`}>
        {getIcon(notification.type)}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <h4 className={styles.title}>{notification.title}</h4>
          <span className={styles.time}>{notification.time}</span>
        </div>
        <p className={styles.message}>{notification.message}</p>
      </div>

      <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
        {!notification.read && onRead && (
          <button
            className={styles.actionBtn}
            onClick={() => onRead(notification.id)}
            title="Mark as read"
            aria-label="Mark as read"
          >
            ●
          </button>
        )}
        {onDelete && (
          <button
            className={styles.deleteBtn}
            onClick={() => onDelete(notification.id)}
            title="Delete notification"
            aria-label="Delete notification"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
