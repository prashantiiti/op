'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import styles from './CommandPalette.module.css';
import { useAppStore } from '@/lib/store';

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  
  const properties = useAppStore((state) => state.properties);
  const userRole = useAppStore((state) => state.userRole);
  const loginAsUser = useAppStore((state) => state.loginAsUser);
  const loginAsBroker = useAppStore((state) => state.loginAsBroker);
  const logout = useAppStore((state) => state.logout);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Key event listeners for opening command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Autofocus input
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSearch('');
      setActiveIndex(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  // Command items definition
  const navigationItems = [
    { label: 'Navigate to Home', category: 'Pages', action: () => router.push('/') },
    { label: 'Navigate to Properties', category: 'Pages', action: () => router.push('/properties') },
    { label: 'Navigate to Broker Directory', category: 'Pages', action: () => router.push('/brokers') },
    { label: 'Navigate to About', category: 'Pages', action: () => router.push('/about') },
    { label: 'Navigate to Help & FAQs', category: 'Pages', action: () => router.push('/help') },
    { label: 'Navigate to User Dashboard', category: 'Buyer Portal', action: () => router.push('/user') },
    { label: 'Navigate to Broker Dashboard', category: 'Broker Portal', action: () => router.push('/broker') },
  ];

  const roleItems = [
    { label: `Switch session to: Buyer User (Currently: ${userRole})`, category: 'Simulation', action: () => loginAsUser() },
    { label: `Switch session to: Broker Rahul (Currently: ${userRole})`, category: 'Simulation', action: () => loginAsBroker() },
    { label: `Log out (Switch to Guest session)`, category: 'Simulation', action: () => logout() },
  ];

  const propertyItems = properties.map((p) => ({
    label: `View property: ${p.title} (${p.city})`,
    category: 'Properties',
    action: () => router.push(`/properties/${p.id}`),
  }));

  const allItems = [...roleItems, ...navigationItems, ...propertyItems];

  const filteredItems = allItems.filter((item) =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  // Navigate lists with arrow keys
  useEffect(() => {
    const handleListNavigation = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[activeIndex]) {
          filteredItems[activeIndex].action();
          setIsOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleListNavigation);
    return () => window.removeEventListener('keydown', handleListNavigation);
  }, [isOpen, filteredItems, activeIndex]);

  // Scroll active item into view
  useEffect(() => {
    if (!listRef.current) return;
    const activeEl = listRef.current.children[activeIndex] as HTMLElement;
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex]);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={() => setIsOpen(false)}>
      <div className={styles.palette} onClick={(e) => e.stopPropagation()}>
        {/* Search Input */}
        <div className={styles.searchBar}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            className={styles.input}
            type="text"
            placeholder="Type a command or search properties..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setActiveIndex(0);
            }}
          />
          <kbd className={styles.escKey}>ESC</kbd>
        </div>

        {/* Results List */}
        <div className={styles.results} ref={listRef}>
          {filteredItems.length === 0 ? (
            <div className={styles.emptyState}>No commands matching your query.</div>
          ) : (
            filteredItems.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={idx}
                  className={`${styles.item} ${isSelected ? styles.selected : ''}`}
                  onClick={() => {
                    item.action();
                    setIsOpen(false);
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                >
                  <div className={styles.itemMain}>
                    <span className={styles.categoryLabel}>{item.category}</span>
                    <span className={styles.itemLabel}>{item.label}</span>
                  </div>
                  {isSelected && <span className={styles.enterKey}>↵ Enter</span>}
                </button>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className={styles.footer}>
          <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate, <kbd>↵</kbd> to select, <kbd>ESC</kbd> to close.</span>
        </div>
      </div>
    </div>
  );
}
