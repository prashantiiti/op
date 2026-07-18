'use client';
import React, { useState, useEffect, useRef } from 'react';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onFilterClick?: () => void;
  className?: string;
}

export function SearchBox({
  placeholder = 'Search properties by location, type, or budget...',
  onSearch,
  onFilterClick,
  className = '',
}: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const popular = ['Sea view Worli', 'Penthouse Bandra', 'Koregaon Park Pune', 'Estate Whitefield'];

  useEffect(() => {
    // Read search history from localStorage client-side
    const saved = localStorage.getItem('aavas-search-history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowHistory(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    onSearch(trimmed);
    
    // Update history
    const filtered = history.filter((h) => h.toLowerCase() !== trimmed.toLowerCase());
    const updated = [trimmed, ...filtered].slice(0, 5);
    setHistory(updated);
    localStorage.setItem('aavas-search-history', JSON.stringify(updated));
    setShowHistory(false);
  };

  const handleSuggestionClick = (val: string) => {
    setQuery(val);
    onSearch(val);
    setShowHistory(false);
  };

  const clearHistory = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory([]);
    localStorage.removeItem('aavas-search-history');
  };

  return (
    <div className={`${styles.container} ${className}`} ref={containerRef}>
      <form className={styles.searchBar} onSubmit={handleSearchSubmit}>
        <div className={styles.searchIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        
        <input
          className={styles.input}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowHistory(true)}
          aria-label="Search"
        />

        <div className={styles.actions}>
          {query && (
            <button
              className={styles.clearBtn}
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search input"
            >
              ✕
            </button>
          )}

          {onFilterClick && (
            <button
              className={styles.filterBtn}
              type="button"
              onClick={onFilterClick}
              title="Open filters"
              aria-label="Open filters"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              Filters
            </button>
          )}
        </div>
      </form>

      {showHistory && (
        <div className={styles.suggestionsDropdown}>
          {history.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <span className={styles.sectionTitle}>Recent Searches</span>
                <button className={styles.clearHistBtn} onClick={clearHistory}>
                  Clear History
                </button>
              </div>
              <div className={styles.list}>
                {history.map((h, i) => (
                  <button
                    key={`hist-${i}`}
                    type="button"
                    className={styles.suggestionItem}
                    onClick={() => handleSuggestionClick(h)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12" className={styles.timeIcon}>
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    {h}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionTitle}>Popular Suggestions</span>
            </div>
            <div className={styles.chipsRow}>
              {popular.map((p, i) => (
                <button
                  key={`pop-${i}`}
                  type="button"
                  className={styles.popularChip}
                  onClick={() => handleSuggestionClick(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
