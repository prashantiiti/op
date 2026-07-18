'use client';
import React from 'react';

export default function MaintenancePage() {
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
          color: '#4CC98A',
          background: 'rgba(76, 201, 138, 0.08)',
          border: '1px solid rgba(76, 201, 138, 0.2)',
          padding: '4px 12px',
          borderRadius: '99px'
        }}>
          Scheduled Maintenance · Back soon
        </span>

        <h1 style={{
          fontSize: 'clamp(24px, 4vw, 32px)',
          fontWeight: 500,
          color: '#F7F5F0',
          letterSpacing: '-0.02em',
          lineHeight: 1.2
        }}>
          Under Upgrades
        </h1>

        <p style={{ fontSize: '14.5px', color: '#9AA3A0', lineHeight: 1.6 }}>
          We are deploying a new series of luxury listing maps and security integrations. The AAVAS portal will return online shortly.
        </p>
      </div>
    </div>
  );
}
