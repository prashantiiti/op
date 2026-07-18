'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { Tabs } from '@/components/global/Tabs';
import { VisitCard } from '@/components/global/VisitCard';
import { PremiumEmptyState } from '@/components/global/EmptyState';
import { useToast } from '@/components/global/Toast';
import type { VisitRequest } from '@/lib/store';
import styles from './visits.module.css';

export default function UserVisitsPage() {
  const router = useRouter();
  const visits = useAppStore((state) => state.visits);
  const updateVisitStatus = useAppStore((state) => state.updateVisitStatus);
  const { success } = useToast();

  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

  const filteredVisits = visits.filter((v) => {
    if (activeTab === 'all') return true;
    return v.status === activeTab;
  });

  const handleStatusChange = (id: string, status: VisitRequest['status']) => {
    updateVisitStatus(id, status);
    if (status === 'cancelled') {
      success('Visit Cancelled', 'Your appointment request has been cancelled.');
    }
  };

  const tabsConfig = [
    { id: 'all', label: 'All Visits', count: visits.length },
    { id: 'pending', label: 'Pending', count: visits.filter((v) => v.status === 'pending').length },
    { id: 'confirmed', label: 'Confirmed', count: visits.filter((v) => v.status === 'confirmed').length },
    { id: 'completed', label: 'Completed', count: visits.filter((v) => v.status === 'completed').length },
    { id: 'cancelled', label: 'Cancelled', count: visits.filter((v) => v.status === 'cancelled').length },
  ];

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>My Visits</h1>
        <p className={styles.subtitle}>Track your upcoming home visits and virtual property advisories</p>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabsConfig}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as typeof activeTab)}
        className={styles.tabs}
      />

      {/* List */}
      {filteredVisits.length === 0 ? (
        <PremiumEmptyState
          title={`No ${activeTab !== 'all' ? activeTab : ''} visits found`}
          description={
            activeTab === 'all'
              ? 'You have not scheduled any visits yet. Visit any listing to request a physical tour or virtual meeting.'
              : `You don't have any appointments currently marked as ${activeTab}.`
          }
          actionLabel="Browse Properties"
          onActionClick={() => router.push('/properties')}
        />
      ) : (
        <div className={styles.grid}>
          {filteredVisits.map((v) => (
            <VisitCard
              key={v.id}
              visit={v}
              role="user"
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}
