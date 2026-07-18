'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function ServerErrorPage() {
  const router = useRouter();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0E0D',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
        <span style={{
          fontFamily: 'monospace',
          fontSize: '11px',
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: '#E2564F',
          background: 'rgba(226, 86, 79, 0.08)',
          border: '1px solid rgba(226, 86, 79, 0.2)',
          padding: '4px 12px',
          borderRadius: '99px'
        }}>
          Error 500 · Server Breakdown
        </span>

        <h1 style={{
          fontSize: 'clamp(24px, 4vw, 32px)',
          fontWeight: 500,
          color: '#F7F5F0',
          letterSpacing: '-0.02em',
          lineHeight: 1.2
        }}>
          Internal Server Error
        </h1>

        <p style={{ fontSize: '14.5px', color: '#9AA3A0', lineHeight: 1.6 }}>
          The AAVAS engine encountered an unexpected anomaly while compiling page dependencies. We are actively resolving it.
        </p>

        <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
          <button className="btn btn-primary btn-sm" onClick={() => window.location.reload()}>
            Retry Compilation
          </button>
          <button className="btn btn-ghost btn-sm" onClick={() => router.push('/')}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
