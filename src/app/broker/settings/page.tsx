'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { useToast } from '@/components/global/Toast';
import styles from './settings.module.css';

export default function BrokerSettingsPage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const { success, error: toastError } = useToast();

  const [leadAlerts, setLeadAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  if (!currentBroker) return null;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toastError('Mismatch', 'New passwords do not match.');
      return;
    }
    success('Password Updated', 'Your security password has been changed.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleToggle = (key: 'leadAlerts' | 'whatsappAlerts') => {
    if (key === 'leadAlerts') {
      setLeadAlerts(!leadAlerts);
    } else {
      setWhatsappAlerts(!whatsappAlerts);
    }
    success('Preference Updated', 'Your notification schedule has been saved.');
  };

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          {/* Header */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Broker Settings</h1>
              <p className={styles.pageSubtitle}>Configure your professional profile security and lead notifications.</p>
            </div>
          </div>

          <div className={styles.layout}>
            {/* Left side: Notifications */}
            <div className={styles.pane}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Lead Notification Preferences</h3>
                
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Email Lead Inquiries</h4>
                    <p className={styles.toggleDesc}>
                      Receive instantaneous email updates whenever a buyer schedules a property visit or virtual advisory.
                    </p>
                  </div>
                  <button
                    className={`${styles.switch} ${leadAlerts ? styles.switchOn : ''}`}
                    onClick={() => handleToggle('leadAlerts')}
                    aria-label="Toggle email lead alerts"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>

                <div className={styles.toggleRow} style={{ marginTop: 20, paddingTop: 20, borderTop: '1px solid var(--border-hairline)' }}>
                  <div>
                    <h4 className={styles.toggleTitle}>WhatsApp Lead Inquiries</h4>
                    <p className={styles.toggleDesc}>
                      Receive instantaneous WhatsApp ping alerts whenever a buyer requests property schedules.
                    </p>
                  </div>
                  <button
                    className={`${styles.switch} ${whatsappAlerts ? styles.switchOn : ''}`}
                    onClick={() => handleToggle('whatsappAlerts')}
                    aria-label="Toggle WhatsApp lead alerts"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right side: Security password update */}
            <div className={styles.pane}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Update Security Password</h3>
                
                <form className={styles.form} onSubmit={handlePasswordSubmit}>
                  <div className={styles.field}>
                    <label className={styles.label}>Current Password</label>
                    <input
                      className="input"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>New Password</label>
                      <input
                        className="input"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Confirm Password</label>
                      <input
                        className="input"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button className="btn btn-ghost btn-sm" type="submit" style={{ alignSelf: 'flex-start' }}>
                    Save Password
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
