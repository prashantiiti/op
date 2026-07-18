'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isBrokerRoute = pathname.startsWith('/broker');
  const isUserRoute = pathname.startsWith('/user');

  return (
    <>
      {!isBrokerRoute && !isUserRoute && <Navbar />}
      <main>{children}</main>
      {!isBrokerRoute && !isUserRoute && <Footer />}
    </>
  );
}