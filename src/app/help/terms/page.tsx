import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#0A0E0D', padding: '120px 24px 80px 24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <nav style={{ fontSize: '13px', color: '#7C8D89' }}>
          <Link href="/help" style={{ color: '#4CC98A' }}>← Help Desk</Link>
        </nav>

        <h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 500, color: '#F7F5F0', letterSpacing: '-0.02em' }}>
          Terms & Conditions
        </h1>
        
        <p style={{ fontSize: '13px', fontFamily: 'monospace', color: '#7C8D89' }}>
          LAST UPDATED: JULY 17, 2026
        </p>

        <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />

        <div style={{ color: '#9AA3A0', fontSize: '14.5px', lineHeight: 1.75, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p>
            By accessing AAVAS real estate platform, you agree to comply with and be bound by the following terms of use. Please review them carefully before scheduling site visits.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>1. Professional Broker Services</h3>
          <p>
            AAVAS facilitates connections between luxury homebuyers and verified RERA-compliant broker partners. AAVAS does not operate as a real estate agent and is not responsible for transactions or negotiations agreed with brokers.
          </p>

          <h3 style={{ color: '#F7F5F0', fontSize: '18px', fontWeight: 500, marginTop: '12px' }}>2. Fair Representation</h3>
          <p>
            Brokers agree to maintain accurate specifications, floor plans, and pricing for all listings. Buyers agree to use scheduled appointments and virtual tours solely for legitimate purchasing inquiries.
          </p>
        </div>
      </div>
    </div>
  );
}
