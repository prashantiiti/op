'use client';
import React from 'react';
import Link from 'next/link';
import styles from './VisitCard.module.css';
import { Badge } from './Badge';
import type { VisitRequest } from '@/lib/store';

interface VisitCardProps {
  visit: VisitRequest;
  role: 'user' | 'broker';
  onStatusChange?: (id: string, status: VisitRequest['status']) => void;
  className?: string;
}

export function VisitCard({
  visit,
  role,
  onStatusChange,
  className = '',
}: VisitCardProps) {
  const getStatusVariant = (status: VisitRequest['status']) => {
    switch (status) {
      case 'confirmed':
        return 'green';
      case 'pending':
        return 'warning';
      case 'completed':
        return 'outline';
      case 'cancelled':
        return 'danger';
      default:
        return 'mist';
    }
  };

  const handleCancel = () => {
    if (onStatusChange) onStatusChange(visit.id, 'cancelled');
  };

  const handleConfirm = () => {
    if (onStatusChange) onStatusChange(visit.id, 'confirmed');
  };

  const handleComplete = () => {
    if (onStatusChange) onStatusChange(visit.id, 'completed');
  };

  return (
    <div className={`${styles.card} ${styles[visit.status]} ${className}`}>
      <div className={styles.header}>
        <div className={styles.propTitleRow}>
          <Link href={`/properties/${visit.propertyId}`} className={styles.propLink}>
            {visit.propertyName}
          </Link>
          <span className={styles.city}>{visit.propertyCity}</span>
        </div>
        <Badge variant={getStatusVariant(visit.status)} size="sm">
          {visit.status}
        </Badge>
      </div>

      <div className={styles.detailsGrid}>
        <div className={styles.detailItem}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>
            {new Date(visit.date).toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </span>
        </div>

        <div className={styles.detailItem}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span>{visit.time} hrs</span>
        </div>

        <div className={styles.detailItem}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
          </svg>
          <span style={{ textTransform: 'capitalize' }}>{visit.mode} meeting</span>
        </div>

        <div className={styles.detailItem}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>
            {role === 'user' ? `Broker: ${visit.brokerName}` : `Client: ${visit.clientName}`}
          </span>
        </div>
      </div>

      {/* Action buttons based on status & role */}
      {visit.status !== 'completed' && visit.status !== 'cancelled' && onStatusChange && (
        <div className={styles.actions}>
          {role === 'user' ? (
            <button className={styles.cancelBtn} onClick={handleCancel}>
              Cancel Visit
            </button>
          ) : (
            <>
              {visit.status === 'pending' && (
                <button className={styles.confirmBtn} onClick={handleConfirm}>
                  Confirm Visit
                </button>
              )}
              {visit.status === 'confirmed' && (
                <button className={styles.confirmBtn} onClick={handleComplete}>
                  Mark Completed
                </button>
              )}
              <button className={styles.cancelBtn} onClick={handleCancel}>
                Decline
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
