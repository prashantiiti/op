'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { PremiumEmptyState } from '@/components/global/EmptyState';
import { useToast } from '@/components/global/Toast';
import { formatPrice } from '@/lib/mockData';
import styles from './recently-viewed.module.css';

export default function RecentlyViewedPage() {
  const router = useRouter();
  const recentlyViewedIds = useAppStore((state) => state.recentlyViewedIds);
  const properties = useAppStore((state) => state.properties);
  const clearRecentlyViewed = useAppStore((state) => state.clearRecentlyViewed);
  
  const { success } = useToast();

  const viewedListings = properties.filter((p) => recentlyViewedIds.includes(p.id));

  const handleClear = () => {
    clearRecentlyViewed();
    success('History Cleared', 'Your recently viewed history has been wiped.');
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Recently Viewed</h1>
          <p className={styles.subtitle}>
            Your recent browsing history on AAVAS
          </p>
        </div>

        {viewedListings.length > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={handleClear}>
            Clear History
          </button>
        )}
      </div>

      {viewedListings.length === 0 ? (
        <PremiumEmptyState
          title="No history yet"
          description="Properties you inspect will show up here for quick access later."
          actionLabel="Browse Listings"
          onActionClick={() => router.push('/properties')}
        />
      ) : (
        <div className={styles.grid}>
          {viewedListings.map((p) => (
            <Link href={`/properties/${p.id}`} key={p.id} className={styles.card}>
              {/* Image fallback */}
              <div
                className={styles.cardImg}
                style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
              >
                <div className={styles.imgOverlay} />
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
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
