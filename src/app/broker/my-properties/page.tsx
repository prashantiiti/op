'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './my-properties.module.css';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { MOCK_CURRENT_BROKER, MOCK_BROKER_STATE, formatPrice } from '@/lib/mockData';
import { useAppStore } from '@/lib/store';
import type { Property } from '@/types/broker';

const BROKER_STATE = MOCK_BROKER_STATE;

export default function MyPropertiesPage() {
  const storeProperties = useAppStore((state) => state.properties);
  const deleteProperty = useAppStore((state) => state.deleteProperty);
  const editProperty = useAppStore((state) => state.editProperty);
  const currentBroker = useAppStore((state) => state.currentBroker);

  const broker = currentBroker || MOCK_CURRENT_BROKER;
  const brokerProperties = storeProperties.filter((p) => p.brokerId === broker.id);

  const [filter, setFilter] = useState<'All' | 'Active' | 'Inactive'>('All');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = brokerProperties.filter((p) => {
    if (filter === 'Active') return p.active;
    if (filter === 'Inactive') return !p.active;
    return true;
  });

  const toggleActive = (id: string) => {
    const prop = brokerProperties.find((p) => p.id === id);
    if (!prop) return;
    editProperty({ ...prop, active: !prop.active });
  };

  const confirmDelete = (id: string) => setDeleteId(id);

  const handleDelete = () => {
    if (!deleteId) return;
    deleteProperty(deleteId);
    setDeleteId(null);
  };

  return (
    <BrokerAccessGuard state={BROKER_STATE}>
      <div className={styles.shell}>
        <BrokerSidebar broker={broker} />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>My Properties</h1>
              <p className={styles.pageSubtitle}>
                {brokerProperties.length} total · {brokerProperties.filter((p) => p.active).length} active
              </p>
            </div>
            <Link href="/broker/add-property" className="btn btn-primary btn-sm">
              + Add Property
            </Link>
          </div>

          {/* Filter tabs */}
          <div className={styles.filterRow}>
            {(['All', 'Active', 'Inactive'] as const).map((f) => (
              <button
                key={f}
                className={`${styles.filterTab} ${filter === f ? styles.filterTabActive : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className={styles.filterCount}>
                  {f === 'All' ? brokerProperties.length
                    : f === 'Active' ? brokerProperties.filter((p) => p.active).length
                    : brokerProperties.filter((p) => !p.active).length}
                </span>
              </button>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
                  <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
                  <path d="M9 21V12h6v9" />
                </svg>
              </div>
              <p className={styles.emptyTitle}>No properties here</p>
              <p className={styles.emptyDesc}>
                {filter === 'All' ? 'Add your first property to get started.' : `No ${filter.toLowerCase()} listings.`}
              </p>
              {filter === 'All' && (
                <Link href="/broker/add-property" className="btn btn-primary btn-sm">
                  Add Property
                </Link>
              )}
            </div>
          )}

          {/* Property cards */}
          {filtered.length > 0 && (
            <div className={styles.grid}>
              {filtered.map((prop) => (
                <div key={prop.id} className={`${styles.card} ${!prop.active ? styles.cardInactive : ''}`}>
                  {/* Image / Gradient */}
                  <div
                    className={styles.cardImage}
                    style={{ background: prop.gradient || 'linear-gradient(135deg, #1a3a2a 0%, #0e1a15 100%)' }}
                  >
                    <div className={styles.cardBadges}>
                      <span className={`tag ${prop.listingType === 'Sell' ? styles.tagSell : styles.tagRent}`}>
                        {prop.listingType === 'Sell' ? 'For Sale' : 'For Rent'}
                      </span>
                      {!prop.active && (
                        <span className={`tag ${styles.tagInactive}`}>Inactive</span>
                      )}
                    </div>
                    <div className={styles.cardViews}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      {prop.views.toLocaleString()}
                    </div>
                  </div>

                  {/* Card body */}
                  <div className={styles.cardBody}>
                    <div className={styles.cardMeta}>
                      <span className={styles.cardType}>{prop.type}</span>
                      <span className={styles.cardCity}>{prop.city}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{prop.title}</h3>
                    <p className={styles.cardPrice}>{formatPrice(prop.price, prop.listingType)}</p>
                    <p className={styles.cardDetails}>
                      {prop.bedrooms} BHK · {prop.areaSqft.toLocaleString()} sq.ft · Floor {prop.floor}
                    </p>

                    {/* Actions */}
                    <div className={styles.cardActions}>
                      {/* Active toggle */}
                      <button
                        className={`${styles.toggleBtn} ${prop.active ? styles.toggleBtnOn : ''}`}
                        onClick={() => toggleActive(prop.id)}
                        aria-label={prop.active ? 'Deactivate listing' : 'Activate listing'}
                        title={prop.active ? 'Click to deactivate' : 'Click to activate'}
                      >
                        <span className={styles.toggleBtnThumb} />
                        <span className={styles.toggleBtnLabel}>
                          {prop.active ? 'Active' : 'Inactive'}
                        </span>
                      </button>

                      <div className={styles.cardBtns}>
                        <Link
                          href={`/broker/edit-property/${prop.id}`}
                          className={styles.editBtn}
                          aria-label="Edit property"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                          Edit
                        </Link>
                        <button
                          className={styles.deleteBtn}
                          onClick={() => confirmDelete(prop.id)}
                          aria-label="Delete property"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                            <path d="M10 11v6M14 11v6" />
                            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Delete confirmation modal */}
        {deleteId && (
          <div className={styles.modalOverlay} onClick={() => setDeleteId(null)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <div className={styles.modalIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="24" height="24">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </div>
              <h3 className={styles.modalTitle}>Delete Property?</h3>
              <p className={styles.modalDesc}>This action cannot be undone. The listing will be permanently removed.</p>
              <div className={styles.modalActions}>
                <button className="btn btn-ghost btn-sm" onClick={() => setDeleteId(null)}>Cancel</button>
                <button className={`btn btn-sm ${styles.confirmDeleteBtn}`} onClick={handleDelete}>
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </BrokerAccessGuard>
  );
}
