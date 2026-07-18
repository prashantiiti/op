'use client';
import React, { useEffect } from 'react';
import styles from './FilterDrawer.module.css';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  onApply: () => void;
  onClear: () => void;
  title?: string;
}

export function FilterDrawer({
  isOpen,
  onClose,
  children,
  onApply,
  onClear,
  title = 'Filters',
}: FilterDrawerProps) {
  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close filters">
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div className={styles.body}>{children}</div>

        {/* Footer actions */}
        <div className={styles.footer}>
          <button className={styles.clearBtn} onClick={onClear}>
            Clear All
          </button>
          <button className={styles.applyBtn} onClick={onApply}>
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
export { FilterDrawer as Drawer };
