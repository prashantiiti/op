import React from 'react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#0A0E0D', padding: '120px 24px 80px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <nav style={{ fontSize: '13px', color: '#7C8D89' }}>
          <Link href="/help" style={{ color: '#4CC98A' }}>← Help Desk</Link>
        </nav>

        <h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 500, color: '#F7F5F0', letterSpacing: '-0.02em' }}>
          Privacy Policy
        </h1>
        
        <p style={{ fontSize: '13px', fontFamily: 'monospace', color: '#7C8D89' }}>
          LAST UPDATED: JULY 17, 2026
        </p>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

        <div style={{ color: '#9AA3A0', fontSize: '14.5px', lineHeight: 1.75, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p>
            At AAVAS, we value the trust you place in us when sharing your personal information. This Privacy Policy details how we collect, safeguard, and utilize data across our luxury real estate portal, buyer settings panels, and advisor match algorithms.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>1. Information We Collect</h3>
          <p>
            We collect information provided directly by you when editing your member profile, submitting broker advisors enquiry forms, or scheduling home site visits. This data includes your name, phone number, email address, preferred cities, and budget specs.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>2. Data Safety & Security</h3>
          <p>
            We enforce strict technical protocols to secure your account profile from unauthorized intrusion. If you toggle the Two-Factor Authentication (2FA) switch in Settings, security codes will be validated during OTP sessions.
          </p>
        </div>
      </div>
    </div>
  );
}
