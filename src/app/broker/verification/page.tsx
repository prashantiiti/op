'use client';
import React, { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { useToast } from '@/components/global/Toast';
import styles from './verification.module.css';

export default function BrokerVerificationPage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const { success } = useToast();

  const [reraNum, setReraNum] = useState('RERA-MH-2024-0988712');
  const [docFile, setDocFile] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'verified' | 'pending' | 'empty'>('verified');

  if (!currentBroker) return null;

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate upload delay
    setTimeout(() => {
      setIsSubmitting(false);
      setStatus('pending');
      success('Verification Submitted', 'Your documents have been uploaded for review. Status updated to Pending.');
    }, 1500);
  };

  return (
    <BrokerAccessGuard state="verified">
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker} />

        <main className={styles.main}>
          {/* Header */}
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Verification Portal</h1>
              <p className={styles.pageSubtitle}>Keep your broker network verification status up to date.</p>
            </div>
          </div>

          <div className={styles.layout}>
            {/* Left side: Status badge */}
            <div className={styles.statusCol}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Current Status</h3>
                
                <div className={styles.statusBox}>
                  {status === 'verified' && (
                    <>
                      <div className={`${styles.statusIcon} ${styles.verified}`}>✓</div>
                      <h4 className={styles.statusText}>Verified Advisor</h4>
                      <p className={styles.statusDesc}>
                        Your RERA registration is verified. Your listings carry the verified badge for maximum buyer trust.
                      </p>
                    </>
                  )}
                  {status === 'pending' && (
                    <>
                      <div className={`${styles.statusIcon} ${styles.pending}`}>⏱</div>
                      <h4 className={styles.statusText}>Verification Pending</h4>
                      <p className={styles.statusDesc}>
                        Your uploaded RERA certificate is being reviewed by the AAVAS compliance team. Review takes 24-48 hours.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Right side: Upload documents */}
            <div className={styles.formCol}>
              <div className={styles.card}>
                <h3 className={styles.cardTitle}>Credentials & Documents</h3>
                
                <form className={styles.form} onSubmit={handleUpload}>
                  <div className={styles.field}>
                    <label className={styles.label}>RERA Registration Number *</label>
                    <input
                      className="input"
                      type="text"
                      value={reraNum}
                      onChange={(e) => setReraNum(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label}>Upload Certificate PDF / Image *</label>
                    <div className={styles.fileDropZone}>
                      <input
                        type="file"
                        className={styles.fileInput}
                        onChange={(e) => setDocFile(e.target.value)}
                        id="rera-file-upload"
                      />
                      <div className={styles.fileDropText}>
                        <span>Drag & drop files or click to choose</span>
                        <span className={styles.fileTypes}>Supports PDF, JPG, PNG (Max 5MB)</span>
                        {docFile && <span className={styles.fileUploaded}>✓ File selected: {docFile.split('\\').pop()}</span>}
                      </div>
                    </div>
                  </div>

                  <button
                    className="btn btn-primary btn-sm"
                    type="submit"
                    disabled={isSubmitting}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    {isSubmitting ? 'Uploading...' : 'Submit Documents'}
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
