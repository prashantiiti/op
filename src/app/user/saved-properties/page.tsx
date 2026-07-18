'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { PremiumEmptyState } from '@/components/global/EmptyState';
import { useToast } from '@/components/global/Toast';
import { formatPrice } from '@/lib/mockData';
import styles from './saved-properties.module.css';

export default function SavedPropertiesPage() {
  const router = useRouter();
  const savedPropertyIds = useAppStore((state) => state.savedPropertyIds);
  const comparePropertyIds = useAppStore((state) => state.comparePropertyIds);
  const properties = useAppStore((state) => state.properties);
  const toggleSaveProperty = useAppStore((state) => state.toggleSaveProperty);
  const toggleCompareProperty = useAppStore((state) => state.toggleCompareProperty);
  const clearCompare = useAppStore((state) => state.clearCompare);

  const { success, warning } = useToast();

  const savedListings = properties.filter((p) => savedPropertyIds.includes(p.id));

  const handleUnsave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveProperty(id);
    success('Property Removed', 'Removed from saved properties.');
  };

  const handleCompareToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isAlreadySelected = comparePropertyIds.includes(id);
    if (!isAlreadySelected && comparePropertyIds.length >= 3) {
      warning('Comparison Limit', 'You can compare a maximum of 3 properties at a time.');
      return;
    }
    toggleCompareProperty(id);
  };

  const startCompare = () => {
    if (comparePropertyIds.length < 2) {
      warning('Select Properties', 'Please select at least 2 properties to compare.');
      return;
    }
    router.push('/user/compare');
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Saved Properties</h1>
          <p className={styles.subtitle}>
            {savedListings.length} favorite listing{savedListings.length === 1 ? '' : 's'} saved
          </p>
        </div>

        {savedListings.length > 0 && (
          <div className={styles.compareActions}>
            {comparePropertyIds.length > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={clearCompare}>
                Clear Selections
              </button>
            )}
            <button
              className={`btn btn-primary btn-sm ${comparePropertyIds.length < 2 ? styles.disabledBtn : ''}`}
              onClick={startCompare}
              disabled={comparePropertyIds.length < 2}
            >
              Compare selected ({comparePropertyIds.length}/3)
            </button>
          </div>
        )}
      </div>

      {savedListings.length === 0 ? (
        <PremiumEmptyState
          title="No saved properties yet"
          description="Click the heart icon on any luxury listing across the site to add it to your favorites."
          actionLabel="Browse Listings"
          onActionClick={() => router.push('/properties')}
        />
      ) : (
        <div className={styles.grid}>
          {savedListings.map((p) => {
            const isSelectedForCompare = comparePropertyIds.includes(p.id);
            
            return (
              <div key={p.id} className={styles.card}>
                {/* Image background */}
                <div
                  className={styles.cardImg}
                  style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                >
                  <div className={styles.imgOverlay} />
                  
                  {/* Select for compare overlay checkbox */}
                  <button
                    className={`${styles.checkbox} ${isSelectedForCompare ? styles.checked : ''}`}
                    onClick={(e) => handleCompareToggle(p.id, e)}
                    aria-label={`Select ${p.title} for comparison`}
                    title="Select to compare"
                  >
                    {isSelectedForCompare ? '✓' : ''}
                  </button>

                  <button
                    className={styles.heartBtn}
                    onClick={(e) => handleUnsave(p.id, e)}
                    title="Remove from favorites"
                    aria-label="Remove from favorites"
                  >
                    ♥
                  </button>

                  <div className={styles.tagRow}>
                    <span className={styles.tagType}>{p.type}</span>
                    <span className={styles.tagListing}>{p.listingType === 'Sell' ? 'For Sale' : 'For Rent'}</span>
                  </div>
                </div>

                {/* Body */}
                <div className={styles.cardBody}>
                  <div className={styles.cityRow}>
                    <span className={styles.city}>{p.city} · {p.area}</span>
                  </div>
                  <h4 className={styles.cardTitle}>{p.title}</h4>
                  <div className={styles.price}>{formatPrice(p.price, p.listingType)}</div>
                  <div className={styles.metaRow}>
                    <span>{p.bedrooms} BHK</span>
                    <span className={styles.dot} />
                    <span>{p.areaSqft.toLocaleString()} sq.ft</span>
                  </div>
                  
                  <div className={styles.cardFooter}>
                    <Link href={`/properties/${p.id}`} className="btn btn-ghost btn-sm" style={{ width: '100%' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
