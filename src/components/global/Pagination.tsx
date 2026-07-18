'use client';
import React from 'react';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <nav className={`${styles.pagination} ${className}`} aria-label="Pagination Navigation">
      <button
        className={`${styles.navBtn} ${currentPage === 1 ? styles.disabled : ''}`}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Go to previous page"
      >
        ← Prev
      </button>

      <div className={styles.pagesList}>
        {pages.map((p) => {
          const isCurrent = p === currentPage;
          return (
            <button
              key={p}
              className={`${styles.pageBtn} ${isCurrent ? styles.active : ''}`}
              onClick={() => onPageChange(p)}
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={`Go to page ${p}`}
            >
              {p}
            </button>
          );
        })}
      </div>

      <button
        className={`${styles.navBtn} ${currentPage === totalPages ? styles.disabled : ''}`}
        onClick={() => currentPage < totalPages && onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Go to next page"
      >
        Next →
      </button>
    </nav>
  );
}
