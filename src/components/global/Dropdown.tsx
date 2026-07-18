'use client';
import React, { useState, useEffect, useRef } from 'react';
import styles from './Dropdown.module.css';

export interface DropdownOption {
  label: string;
  value: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  divider?: boolean;
  danger?: boolean;
}

interface DropdownProps {
  trigger: React.ReactNode;
  options: DropdownOption[];
  align?: 'left' | 'right';
  className?: string;
}

export function Dropdown({
  trigger,
  options,
  align = 'right',
  className = '',
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`${styles.dropdown} ${className}`} ref={dropdownRef}>
      <div
        className={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        {trigger}
      </div>

      {isOpen && (
        <div className={`${styles.menu} ${styles[align]}`}>
          <div className={styles.menuInner}>
            {options.map((opt, idx) => {
              if (opt.divider) {
                return <div key={`div-${idx}`} className={styles.divider} />;
              }

              const itemClass = `${styles.item} ${opt.danger ? styles.danger : ''}`;

              const handleItemClick = () => {
                if (opt.onClick) opt.onClick();
                setIsOpen(false);
              };

              return (
                <button
                  key={opt.value || idx}
                  className={itemClass}
                  onClick={handleItemClick}
                >
                  {opt.icon && <span className={styles.icon}>{opt.icon}</span>}
                  <span className={styles.label}>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
