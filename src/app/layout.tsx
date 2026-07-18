import type { Metadata } from 'next';
import './globals.css';
import { AppLoader } from '@/components/loader/AppLoader';
import LayoutWrapper from '@/components/layout/LayoutWrapper';
import { CursorFX } from '@/components/motion/CursorFX';
import { LenisProvider } from '@/components/motion/LenisProvider';
import { ToastProvider } from '@/components/global/Toast';
import { CommandPalette } from '@/components/global/CommandPalette';
import { DemoSwitcher } from '@/components/global/DemoSwitcher';

export const metadata: Metadata = {
  title: {
    default: 'AAVAS — Find Your Perfect Home',
    template: '%s | AAVAS',
  },
  description:
    'A curated collection of exceptional homes across India. AAVAS connects you with verified brokers and premium properties — real estate, reconsidered.',
  keywords: ['real estate india', 'luxury homes', 'premium properties', 'verified brokers', 'AAVAS'],
  openGraph: {
    type: 'website',
    siteName: 'AAVAS',
    title: 'AAVAS — Find Your Perfect Home',
    description: 'A curated collection of exceptional homes across India.',
  },
  metadataBase: new URL('https://aavas.in'),
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <AppLoader />
        <CursorFX />
        <LenisProvider>
          <ToastProvider>
            <LayoutWrapper>
              {children}
            </LayoutWrapper>
            <DemoSwitcher />
            <CommandPalette />
          </ToastProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
