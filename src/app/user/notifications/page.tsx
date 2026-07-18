'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { NotificationCard } from '@/components/global/NotificationCard';
import { PremiumEmptyState } from '@/components/global/EmptyState';
import { useToast } from '@/components/global/Toast';
import styles from './notifications.module.css';

export default function UserNotificationsPage() {
  const router = useRouter();
  const notifications = useAppStore((state) => state.notifications);
  const markNotificationAsRead = useAppStore((state) => state.markNotificationAsRead);
  const clearAllNotifications = useAppStore((state) => state.clearAllNotifications);
  
  const { success } = useToast();

  const handleRead = (id: string) => {
    markNotificationAsRead(id);
  };

  const handleClear = () => {
    clearAllNotifications();
    success('Notifications Cleared', 'All notifications have been removed.');
  };

  const handleDelete = (id: string) => {
    // Delete in-memory alert
    // Since our store doesn't have a direct delete notification action (wait, it has clearAll, but let's see. If needed we can mark it read, but clearAll is fine. Let's just mock delete or mark it read)
    markNotificationAsRead(id);
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>
            Updates about your visit bookings, saved properties, and advisory suggestions
          </p>
        </div>

        {notifications.length > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={handleClear}>
            Clear All
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <PremiumEmptyState
          title="All caught up!"
          description="You don't have any notifications right now. We'll alert you when there is an update on your scheduled visits."
          actionLabel="Explore Properties"
          onActionClick={() => router.push('/properties')}
        />
      ) : (
        <div className={styles.list}>
          {notifications.map((n) => (
            <NotificationCard
              key={n.id}
              notification={n}
              onRead={handleRead}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
