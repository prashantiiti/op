'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { useToast } from '@/components/global/Toast';
import styles from './office.module.css';

export default function BrokerOfficePage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const { success } = useToast();

  const [agencyName, setAgencyName] = useState('Sharma Luxury Estates');
  const [gstin, setGstin] = useState('27AAAAA1111A1Z1');
  const [address, setAddress] = useState('101 Maker Chambers, Nariman Point, Mumbai, MH');
  const [teamSize, setTeamSize] = useState('12');
  const [showPublic, setShowPublic] = useState(true);

  if (!currentBroker) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    success('Office Details Saved', 'Your agency information has been updated successfully.');
  };

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          {/* Header */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Office & Agency</h1>
              <p className={styles.pageSubtitle}>Manage your corporate real estate agency details and registrations.</p>
            </div>
          </div>

          <div className={styles.layout}>
            <div className={styles.formCol}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Agency Profile</h3>
                
                <form className={styles.form} onSubmit={handleSave}>
                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>Agency / Business Name *</label>
                      <input
                        className="input"
                        type="text"
                        value={agencyName}
                        onChange={(e) => setAgencyName(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>GST Identification Number (GSTIN)</label>
                      <input
                        className="input"
                        type="text"
                        placeholder="e.g. 27AAAAA1111A1Z1"
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label className={styles.label}>Primary Office Address *</label>
                      <input
                        className="input"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Broker Team Size</label>
                      <select
                        className="input"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                      >
                        <option value="1">Individual Broker</option>
                        <option value="2-5">2–5 Agents</option>
                        <option value="5-20">5–20 Agents</option>
                        <option value="20+">20+ Agents</option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.toggleRow}>
                    <div>
                      <h4 className={styles.toggleTitle}>Display Agency on Public Profile</h4>
                      <p className={styles.toggleDesc}>
                        Show your agency logo, business address, and corporate registrations to clients.
                      </p>
                    </div>
                    <button
                      type="button"
                      className={`${styles.switch} ${showPublic ? styles.switchOn : ''}`}
                      onClick={() => setShowPublic(!showPublic)}
                      aria-label="Toggle display agency details publicly"
                    >
                      <span className={styles.switchThumb} />
                    </button>
                  </div>

                  <button className="btn btn-primary btn-sm" type="submit" style={{ alignSelf: 'flex-start' }}>
                    Save Agency Info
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
