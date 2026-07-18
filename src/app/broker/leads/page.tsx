'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { useToast } from '@/components/global/Toast';
import { Tabs } from '@/components/global/Tabs';
import { formatMemberSince } from '@/lib/mockData';
import styles from './leads.module.css';

export default function BrokerLeadsPage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const userRole = useAppStore((state) => state.userRole);
  
  // Schedule visit requests from store
  const visits = useAppStore((state) => state.visits);
  const updateVisitStatus = useAppStore((state) => state.updateVisitStatus);
  const addNotification = useAppStore((state) => state.addNotification);

  const { success } = useToast();
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

  if (!currentBroker) return null;

  // Filter visits for current broker only
  const brokerLeads = visits.filter((v) => v.brokerId === currentBroker.id);

  const filteredLeads = brokerLeads.filter((lead) => {
    if (activeTab === 'all') return true;
    return lead.status === activeTab;
  });

  const handleAction = (id: string, status: typeof activeTab) => {
    if (status === 'all') return;
    updateVisitStatus(id, status);
    
    const lead = visits.find((v) => v.id === id);
    if (!lead) return;

    if (status === 'confirmed') {
      success('Lead Confirmed', `Visit request for ${lead.propertyName} has been confirmed.`);
      addNotification(
        'Visit Confirmed',
        `${currentBroker.name} has confirmed your visit on ${lead.date} at ${lead.time}.`,
        'visit'
      );
    } else if (status === 'cancelled') {
      success('Lead Declined', `Visit request has been declined.`);
      addNotification(
        'Visit Declined',
        `${currentBroker.name} has declined your visit request for ${lead.propertyName}.`,
        'visit'
      );
    } else if (status === 'completed') {
      success('Lead Closed', `Visit marked as completed successfully.`);
      addNotification(
        'Visit Completed',
        `Your visit for ${lead.propertyName} was marked as completed.`,
        'visit'
      );
    }
  };

  const tabsConfig = [
    { id: 'all', label: 'All Leads', count: brokerLeads.length },
    { id: 'pending', label: 'New/Pending', count: brokerLeads.filter((l) => l.status === 'pending').length },
    { id: 'confirmed', label: 'Contacted/Confirmed', count: brokerLeads.filter((l) => l.status === 'confirmed').length },
    { id: 'completed', label: 'Closed/Completed', count: brokerLeads.filter((l) => l.status === 'completed').length },
    { id: 'cancelled', label: 'Declined/Cancelled', count: brokerLeads.filter((l) => l.status === 'cancelled').length },
  ];

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          {/* Header */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Leads Center</h1>
              <p className={styles.pageSubtitle}>
                Manage your client tour requests and virtual consultations
              </p>
            </div>
          </div>

          {/* Tabs */}
          <Tabs
            tabs={tabsConfig}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as typeof activeTab)}
            className={styles.tabs}
          />

          {/* Leads Rows list */}
          {filteredLeads.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>⊘</div>
              <p className={styles.emptyTitle}>No leads found</p>
              <p className={styles.emptyDesc}>There are no inquiries matching this status.</p>
            </div>
          ) : (
            <div className={styles.list}>
              {filteredLeads.map((lead) => (
                <div key={lead.id} className={styles.row}>
                  <div className={styles.rowLeft}>
                    <div className={styles.clientAvatar}>
                      {lead.clientName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div className={styles.clientDetails}>
                      <h4 className={styles.clientName}>{lead.clientName}</h4>
                      <span className={styles.clientPhone}>{lead.clientPhone}</span>
                      <div className={styles.propertyLine}>
                        Interested in: <strong className={styles.propName}>{lead.propertyName}</strong> ({lead.propertyCity})
                      </div>
                    </div>
                  </div>

                  <div className={styles.rowMeta}>
                    <div className={styles.dateTime}>
                      <span>📅 {lead.date}</span>
                      <span>⏰ {lead.time} hrs</span>
                      <span className={styles.mode}>{lead.mode} meeting</span>
                    </div>
                    <span className={`${styles.statusBadge} ${styles[lead.status]}`}>
                      {lead.status}
                    </span>
                  </div>

                  <div className={styles.rowActions}>
                    {lead.status === 'pending' && (
                      <>
                        <button
                          className={styles.acceptBtn}
                          onClick={() => handleAction(lead.id, 'confirmed')}
                        >
                          Confirm
                        </button>
                        <button
                          className={styles.declineBtn}
                          onClick={() => handleAction(lead.id, 'cancelled')}
                        >
                          Decline
                        </button>
                      </>
                    )}
                    {lead.status === 'confirmed' && (
                      <button
                        className={styles.acceptBtn}
                        onClick={() => handleAction(lead.id, 'completed')}
                      >
                        Mark Completed
                      </button>
                    )}
                    {(lead.status === 'completed' || lead.status === 'cancelled') && (
                      <span className={styles.resolvedText}>Resolved</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
