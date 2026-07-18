'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { useRouter } from 'next/navigation';

export function DemoSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const { loginAsBroker, loginAsUser, logout, userRole } = useAppStore();
  const router = useRouter();

  if (process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_SHOW_DEMO) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: '12px'
    }}>
      {isOpen && (
        <div style={{
          background: '#12171A',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
          animation: 'riseIn 0.3s ease'
        }}>
          <h4 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#7C8D89', marginBottom: '4px' }}>Demo Controls</h4>
          
          <button
            onClick={() => { loginAsBroker(); router.push('/broker/analytics'); setIsOpen(false); }}
            style={{
              padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(76, 201, 138, 0.2)',
              background: userRole === 'broker' ? 'rgba(76, 201, 138, 0.1)' : 'transparent',
              color: '#4CC98A', fontSize: '13px', cursor: 'pointer', textAlign: 'left'
            }}
          >
            Switch to Broker
          </button>

          <button
            onClick={() => { loginAsUser(); router.push('/user/dashboard'); setIsOpen(false); }}
            style={{
              padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(232, 184, 92, 0.2)',
              background: userRole === 'user' ? 'rgba(232, 184, 92, 0.1)' : 'transparent',
              color: '#E8B85C', fontSize: '13px', cursor: 'pointer', textAlign: 'left'
            }}
          >
            Switch to User
          </button>

          <button
            onClick={() => { logout(); router.push('/login'); setIsOpen(false); }}
            style={{
              padding: '8px 12px', borderRadius: '8px', border: '1px solid rgba(226, 86, 79, 0.2)',
              background: 'transparent', color: '#E2564F', fontSize: '13px', cursor: 'pointer', textAlign: 'left'
            }}
          >
            Logout to Guest
          </button>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '48px', height: '48px', borderRadius: '50%',
          background: 'linear-gradient(135deg, #4CC98A, #1F7A6C)',
          color: '#0A0E0D', border: 'none',
          boxShadow: '0 8px 16px rgba(76, 201, 138, 0.25)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: '20px', transition: 'transform 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? '✕' : '⚡'}
      </button>
    </div>
  );
}
