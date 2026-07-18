'use client';
import React, { useState, useEffect } from 'react';
import styles from './FloatingActionButton.module.css';

interface FABProps {
  icon?: React.ReactNode;
  onClick?: () => void;
  title?: string;
  showScrollTop?: boolean;
}

export function FloatingActionButton({
  icon,
  onClick,
  title = 'Support Center',
  showScrollTop = true,
}: FABProps) {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    if (!showScrollTop) return;
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [showScrollTop]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className={styles.container}>
      {showTopBtn && showScrollTop && (
        <button
          className={styles.scrollBtn}
          onClick={scrollToTop}
          title="Scroll to Top"
          aria-label="Scroll to Top"
        >
          ▲
        </button>
      )}

      <button
        className={styles.fab}
        onClick={onClick}
        title={title}
        aria-label={title}
      >
        {icon || (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="22" height="22">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
      </button>
    </div>
  );
}
export { FloatingActionButton as FAB };
