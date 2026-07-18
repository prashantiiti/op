'use client';
import React from 'react';
import Link from 'next/link';
import { useAppStore } from '@/lib/store';
import { Avatar } from '@/components/global/Avatar';
import { formatMemberSince } from '@/lib/mockData';
import styles from './profile.module.css';

export default function UserProfilePage() {
  const currentUser = useAppStore((state) => state.currentUser);
  const savedPropertyIds = useAppStore((state) => state.savedPropertyIds);
  const visits = useAppStore((state) => state.visits);

  if (!currentUser) return null;

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>My Profile</h1>
        <Link href="/user/profile/edit" className="btn btn-ghost btn-sm">
          Edit Profile
        </Link>
      </div>

      <div className={styles.layout}>
        {/* Profile Card Main */}
        <div className={styles.profileCard}>
          <div className={styles.avatarWrap}>
            <Avatar src={currentUser.avatarUrl} name={currentUser.name} size="xl" />
          </div>
          <h2 className={styles.name}>{currentUser.name}</h2>
          <span className={styles.membershipTag}>AAVAS Elite Member</span>
          <p className={styles.bio}>{currentUser.about || 'No bio provided yet.'}</p>
          
          <div className={styles.metaInfo}>
            <div className={styles.metaItem}>
              <span className={styles.label}>Member Since</span>
              <span className={styles.val}>{formatMemberSince(currentUser.memberSince)}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.label}>Location</span>
              <span className={styles.val}>{currentUser.city}, {currentUser.state}</span>
            </div>
          </div>
        </div>

        {/* Details and Stats */}
        <div className={styles.detailsCol}>
          <div className={styles.detailsCard}>
            <h3 className={styles.cardTitle}>Account Details</h3>
            <div className={styles.detailsGrid}>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Email Address</span>
                <span className={styles.detailValue}>{currentUser.email}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Phone Number</span>
                <span className={styles.detailValue}>{currentUser.phone}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Preferred City</span>
                <span className={styles.detailValue}>{currentUser.city}</span>
              </div>
              <div className={styles.detailRow}>
                <span className={styles.detailLabel}>Preferred State</span>
                <span className={styles.detailValue}>{currentUser.state}</span>
              </div>
            </div>
          </div>

          <div className={styles.statsRow}>
            <div className={styles.statBox}>
              <span className={styles.statVal}>{savedPropertyIds.length}</span>
              <span className={styles.statLabel}>Saved Homes</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statVal}>{visits.length}</span>
              <span className={styles.statLabel}>Scheduled Visits</span>
            </div>
            <div className={styles.statBox}>
              <span className={styles.statVal}>
                {visits.filter((v) => v.status === 'completed').length}
              </span>
              <span className={styles.statLabel}>Visits Attended</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
