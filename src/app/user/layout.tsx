'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserSidebar } from '@/components/user/UserSidebar';
import { useAppStore } from '@/lib/store';
import { Skeleton } from '@/components/global/Skeleton';
import styles from './layout.module.css';

export default function UserPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const userRole = useAppStore((state) => state.userRole);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Secure portal access check
    if (userRole === 'guest') {
      router.push('/login');
    }
  }, [userRole, router]);

  if (!mounted) {
    return (
      <div className={styles.portalShell}>
        <div style={{ width: 260, height: '100vh', padding: 32 }}>
          <Skeleton height="100%" width="100%" />
        </div>
        <div className={styles.mainContent} style={{ padding: 48 }}>
          <Skeleton height="80px" width="30%" />
          <Skeleton height="400px" width="100%" style={{ marginTop: 24 }} />
        </div>
      </div>
    );
  }

  // Double security guard redirect
  if (userRole === 'guest') {
    return null;
  }

  return (
    <div className={styles.portalShell}>
      <UserSidebar />
      <main className={styles.mainContent} id="user-portal-content">
        {children}
      </main>
    </div>
  );
}
