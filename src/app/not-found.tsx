import Link from 'next/link';
import { AavasMark } from '@/components/icons/AavasMark';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '24px',
      background: '#0A0E0D',
      gap: '32px',
    }}>
      <AavasMark width={60} height={72} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '11px',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: '#7C8D89',
        }}>
          404 — Not Found
        </p>
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 64px)',
          fontWeight: 500,
          color: '#F7F5F0',
          letterSpacing: '-0.02em',
          lineHeight: 1.05,
        }}>
          This home doesn&apos;t exist yet.
        </h1>
        <p style={{ fontSize: '16px', color: '#9AA3A0', maxWidth: '400px', lineHeight: 1.65 }}>
          The page you&apos;re looking for may have moved or been removed. Let&apos;s get you somewhere meaningful.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="btn btn-primary">Back to Home</Link>
        <Link href="/properties" className="btn btn-ghost">Browse Properties</Link>
      </div>
    </div>
  );
}
