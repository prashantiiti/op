import React from 'react';
import Link from 'next/link';

export default function CookiesPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#0A0E0D', padding: '120px 24px 80px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <nav style={{ fontSize: '13px', color: '#7C8D89' }}>
          <Link href="/help" style={{ color: '#4CC98A' }}>← Help Desk</Link>
        </nav>

        <h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 500, color: '#F7F5F0', letterSpacing: '-0.02em' }}>
          Cookie Policy
        </h1>
        
        <p style={{ fontSize: '13px', fontFamily: 'monospace', color: '#7C8D89' }}>
          LAST UPDATED: JULY 17, 2026
        </p>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

        <div style={{ color: '#9AA3A0', fontSize: '14.5px', lineHeight: 1.75, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p>
            We use cookies to tailor and enrich your browsing sessions on the AAVAS luxury platform. This policy explains what cookies are and how we deploy them.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>1. What Are Cookies?</h3>
          <p>
            Cookies are simple text fragments stored on your device that record preferences (such as light vs. dark theme or grain overlay sliders) to maintain seamless continuity across page loads.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>2. Managing Cookies</h3>
          <p>
            Most modern web browsers allow you to decline cookies via settings. However, doing so may disable automatic saving of search history or preferred dashboard layouts.
          </p>
        </div>
      </div>
    </div>
  );
}
