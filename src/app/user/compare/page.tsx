'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { PremiumEmptyState } from '@/components/global/EmptyState';
import { formatPrice } from '@/lib/mockData';
import styles from './compare.module.css';

export default function ComparePage() {
  const router = useRouter();
  const comparePropertyIds = useAppStore((state) => state.comparePropertyIds);
  const properties = useAppStore((state) => state.properties);
  const toggleCompareProperty = useAppStore((state) => state.toggleCompareProperty);
  const clearCompare = useAppStore((state) => state.clearCompare);

  const compareListings = properties.filter((p) => comparePropertyIds.includes(p.id));

  const handleRemove = (id: string) => {
    toggleCompareProperty(id);
  };

  if (compareListings.length < 2) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Compare Properties</h1>
        <p className={styles.subtitle}>Select at least two properties from your saved listings to compare.</p>
        <div style={{ marginTop: 24 }}>
          <PremiumEmptyState
            title="Comparison requires at least 2 properties"
            description="Go to your Saved Properties and check the select buttons to choose up to 3 listings to compare side-by-side."
            actionLabel="View Saved Properties"
            onActionClick={() => router.push('/user/saved-properties')}
          />
        </div>
      </div>
    );
  }

  // Get all unique amenities across compared listings to build compare rows
  const allAmenities = Array.from(
    new Set(compareListings.flatMap((p) => p.amenities))
  );

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Compare Properties</h1>
          <p className={styles.subtitle}>Side-by-side comparison of your selected luxury homes</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={clearCompare}>
          Clear All
        </button>
      </div>

      {/* Comparison Grid */}
      <div className={styles.compareWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.stickyColumn} style={{ width: '20%' }}>Specs</th>
              {compareListings.map((p) => (
                <th key={p.id} className={styles.colHeader} style={{ width: `${80 / compareListings.length}%` }}>
                  <div className={styles.colHeaderWrap}>
                    <button className={styles.removeBtn} onClick={() => handleRemove(p.id)} title="Remove from compare">
                      ✕ Remove
                    </button>
                    <div
                      className={styles.colThumb}
                      style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                    />
                    <div className={styles.colPropInfo}>
                      <h4 className={styles.colPropTitle}>{p.title}</h4>
                      <span className={styles.colPropCity}>{p.city}</span>
                    </div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* Price */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Price</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue} style={{ color: 'var(--signature-green)', fontWeight: 600 }}>
                  {formatPrice(p.price, p.listingType)}
                </td>
              ))}
            </tr>

            {/* Type */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Property Type</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.type}</td>
              ))}
            </tr>

            {/* BHK */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Bedrooms (BHK)</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.bedrooms} BHK</td>
              ))}
            </tr>

            {/* Area */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Super Area</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.areaSqft.toLocaleString()} sq.ft</td>
              ))}
            </tr>

            {/* Address */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Address</td>
              {compareListings.map((p) => (
                <td key={p.id} className={`${styles.specValue} ${styles.textMuted}`}>{p.address}</td>
              ))}
            </tr>

            {/* Facing */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Facing</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.facing}</td>
              ))}
            </tr>

            {/* Furnished */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Furnished State</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.furnished}</td>
              ))}
            </tr>

            {/* Age */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Property Age</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>{p.ageOfProperty}</td>
              ))}
            </tr>

            {/* Amenities Heading */}
            <tr className={styles.groupHeaderRow}>
              <td colSpan={compareListings.length + 1} className={styles.groupHeaderCell}>
                Amenities Breakdown
              </td>
            </tr>

            {/* Amenities List */}
            {allAmenities.map((amenity) => (
              <tr key={amenity} className={styles.specRow}>
                <td className={`${styles.specLabel} ${styles.stickyColumn}`}>{amenity}</td>
                {compareListings.map((p) => {
                  const hasAmenity = p.amenities.includes(amenity);
                  return (
                    <td key={p.id} className={styles.specValue}>
                      {hasAmenity ? (
                        <span className={styles.checkIcon} title="Included">✓</span>
                      ) : (
                        <span className={styles.crossIcon} title="Not included">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}

            {/* Actions Footer */}
            <tr className={styles.specRow}>
              <td className={`${styles.specLabel} ${styles.stickyColumn}`}>Actions</td>
              {compareListings.map((p) => (
                <td key={p.id} className={styles.specValue}>
                  <Link href={`/properties/${p.id}`} className="btn btn-primary btn-sm" style={{ width: '100%' }}>
                    View Listing
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
