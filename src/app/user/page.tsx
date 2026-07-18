'use client';
import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { StatCard } from '@/components/global/StatCard';
import { Avatar } from '@/components/global/Avatar';
import { VisitCard } from '@/components/global/VisitCard';
import { useToast } from '@/components/global/Toast';
import styles from './dashboard.module.css';

export default function UserDashboard() {
  const currentUser = useAppStore((state) => state.currentUser);
  const savedPropertyIds = useAppStore((state) => state.savedPropertyIds);
  const recentlyViewedIds = useAppStore((state) => state.recentlyViewedIds);
  const properties = useAppStore((state) => state.properties);
  const visits = useAppStore((state) => state.visits);
  const notifications = useAppStore((state) => state.notifications);
  const updateVisitStatus = useAppStore((state) => state.updateVisitStatus);
  const toggleSaveProperty = useAppStore((state) => state.toggleSaveProperty);

  const { success } = useToast();

  const savedListings = properties.filter((p) => savedPropertyIds.includes(p.id));
  const recentListings = properties.filter((p) => recentlyViewedIds.includes(p.id));
  const upcomingVisits = visits.filter((v) => v.status === 'pending' || v.status === 'confirmed').slice(0, 2);
  const unreadNotifs = notifications.filter((n) => !n.read);

  const handleCancelVisit = (id: string, status: 'pending' | 'confirmed' | 'completed' | 'cancelled') => {
    updateVisitStatus(id, status as any);
    success('Visit Cancelled', 'Your visit request has been successfully cancelled.');
  };

  const handleUnsave = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    toggleSaveProperty(id);
    success('Property Removed', 'Removed from saved properties.');
  };

  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.welcomeHero}>
        <div className={styles.welcomeText}>
          <p className="text-eyebrow" style={{ marginBottom: 8, display: 'block' }}>Buyer Account</p>
          <h1 className={styles.title}>Welcome back, {currentUser?.name.split(' ')[0]}</h1>
          <p className={styles.subtitle}>Manage your saved luxury homes, visit requests, and contact advisors.</p>
        </div>
        <div className={styles.profileBadge}>
          <Avatar src={currentUser?.avatarUrl} name={currentUser?.name || 'User'} size="lg" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        <StatCard
          label="Saved Homes"
          value={savedPropertyIds.length}
          change="Favorites"
          changeMuted
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          }
        />
        <StatCard
          label="Scheduled Visits"
          value={visits.length}
          change={`${visits.filter((v) => v.status === 'confirmed').length} Confirmed`}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
            </svg>
          }
        />
        <StatCard
          label="Alerts Center"
          value={unreadNotifs.length}
          change={unreadNotifs.length > 0 ? `${unreadNotifs.length} new updates` : 'All caught up'}
          changeMuted={unreadNotifs.length === 0}
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          }
        />
      </div>

      {/* Two column grid for agenda + favorites */}
      <div className={styles.layoutCols}>
        {/* Left Column: Agenda & Recent activity */}
        <div className={styles.leftCol}>
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Upcoming Visits</h2>
              <Link href="/user/visits" className={styles.sectionLink}>View All</Link>
            </div>
            <div className={styles.listContainer}>
              {upcomingVisits.length === 0 ? (
                <div className={styles.emptyStateCard}>
                  <p className={styles.emptyMsg}>No upcoming visit appointments scheduled.</p>
                  <Link href="/properties" className="btn btn-ghost btn-sm">Explore Homes</Link>
                </div>
              ) : (
                upcomingVisits.map((v) => (
                  <VisitCard
                    key={v.id}
                    visit={v}
                    role="user"
                    onStatusChange={handleCancelVisit}
                  />
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Favorites preview */}
        <div className={styles.rightCol}>
          <section className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 className={styles.sectionTitle}>Favorite Listings</h2>
              <Link href="/user/saved-properties" className={styles.sectionLink}>Manage</Link>
            </div>
            <div className={styles.favoritesList}>
              {savedListings.length === 0 ? (
                <div className={styles.emptyStateCard}>
                  <p className={styles.emptyMsg}>Saved properties will appear here.</p>
                </div>
              ) : (
                savedListings.slice(0, 3).map((p) => (
                  <Link href={`/properties/${p.id}`} key={p.id} className={styles.favRow}>
                    <div
                      className={styles.favThumb}
                      style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                    />
                    <div className={styles.favInfo}>
                      <div className={styles.favTitle}>{p.title}</div>
                      <div className={styles.favMeta}>{p.bedrooms} BHK · {p.city}</div>
                    </div>
                    <button
                      className={styles.unsaveBtn}
                      onClick={(e) => handleUnsave(p.id, e)}
                      title="Remove from saved"
                      aria-label="Remove from saved"
                    >
                      ✕
                    </button>
                  </Link>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom section: Recently viewed */}
      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Recently Viewed Homes</h2>
          {recentListings.length > 0 && (
            <Link href="/user/recently-viewed" className={styles.sectionLink}>History</Link>
          )}
        </div>
        
        {recentListings.length === 0 ? (
          <div className={styles.emptyStateCard}>
            <p className={styles.emptyMsg}>You haven&apos;t viewed any property details pages yet.</p>
          </div>
        ) : (
          <div className={styles.recentGrid}>
            {recentListings.slice(0, 4).map((p) => (
              <Link href={`/properties/${p.id}`} key={p.id} className={styles.recentCard}>
                <div
                  className={styles.recentCardImg}
                  style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                />
                <div className={styles.recentCardBody}>
                  <h4 className={styles.recentCardTitle}>{p.title}</h4>
                  <span className={styles.recentCardMeta}>{p.bedrooms} BHK · {p.type} · {p.city}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
