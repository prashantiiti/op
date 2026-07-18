'use client';
import { useState } from 'react';
import styles from './profile.module.css';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { MOCK_CURRENT_BROKER, MOCK_BROKER_STATE, formatMemberSince } from '@/lib/mockData';
import { useAppStore } from '@/lib/store';
import type { BrokerUser } from '@/types/broker';

const BROKER_STATE = MOCK_BROKER_STATE;

export default function BrokerProfilePage() {
  const currentBroker = useAppStore((state) => state.currentBroker);
  const updateBrokerProfile = useAppStore((state) => state.updateBrokerProfile);
  
  const broker = currentBroker || MOCK_CURRENT_BROKER;

  const [form, setForm] = useState<Partial<BrokerUser>>({
    name: broker.name,
    phone: broker.phone,
    whatsapp: broker.whatsapp,
    email: broker.email,
    showEmail: broker.showEmail,
    city: broker.city,
    state: broker.state,
    about: broker.about,
  });
  const [saved, setSaved] = useState(false);

  const initials = broker.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleChange = (field: keyof BrokerUser, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateBrokerProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <BrokerAccessGuard state={BROKER_STATE}>
      <div className={styles.shell}>
        <BrokerSidebar broker={broker} />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>My Profile</h1>
              <p className={styles.pageSubtitle}>
                This information appears on your public profile and property listings.
              </p>
            </div>
          </div>

          <div className={styles.layout}>
            {/* Left: Profile preview */}
            <div className={styles.previewCol}>
              <div className={styles.previewCard}>
                <div className={styles.previewAvatarWrap}>
                  {broker.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={broker.photoUrl} alt={broker.name} className={styles.previewAvatar} />
                  ) : (
                    <div className={styles.previewAvatarInitials}>{initials}</div>
                  )}
                  <button className={styles.uploadPhotoBtn} type="button" aria-label="Upload photo">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>
                </div>

                <div className={styles.previewVerified}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
                    <path d="M9 12l2 2 4-4M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Verified Broker
                </div>

                <h2 className={styles.previewName}>{form.name || broker.name}</h2>
                <p className={styles.previewBrokerId}>{broker.brokerId}</p>

                <div className={styles.previewMeta}>
                  <div className={styles.previewMetaItem}>
                    <span className={styles.previewMetaLabel}>City</span>
                    <span className={styles.previewMetaVal}>{form.city || '—'}</span>
                  </div>
                  <div className={styles.previewMetaItem}>
                    <span className={styles.previewMetaLabel}>State</span>
                    <span className={styles.previewMetaVal}>{form.state || '—'}</span>
                  </div>
                  <div className={styles.previewMetaItem}>
                    <span className={styles.previewMetaLabel}>Member Since</span>
                    <span className={styles.previewMetaVal}>{formatMemberSince(broker.memberSince)}</span>
                  </div>
                </div>

                <div className={styles.previewStats}>
                  <div className={styles.previewStat}>
                    <div className={styles.previewStatVal}>{broker.totalListings}</div>
                    <div className={styles.previewStatLabel}>Listings</div>
                  </div>
                  <div className={styles.previewStat}>
                    <div className={styles.previewStatVal}>{broker.activeListings}</div>
                    <div className={styles.previewStatLabel}>Active</div>
                  </div>
                  <div className={styles.previewStat}>
                    <div className={styles.previewStatVal}>{(broker.profileViews / 1000).toFixed(1)}K</div>
                    <div className={styles.previewStatLabel}>Views</div>
                  </div>
                </div>
              </div>

              {/* Share link card */}
              <div className={styles.shareCard}>
                <div className={styles.shareCardLabel}>Your Share Page</div>
                <div className={styles.shareUrl}>
                  aavas.in/broker/{broker.slug}/share
                </div>
                <p className={styles.shareDesc}>
                  Send this link to buyers — they&apos;ll see only your profile and listings.
                </p>
                <button
                  className="btn btn-outline btn-sm"
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(
                      `${typeof window !== 'undefined' ? window.location.origin : 'https://aavas.in'}/broker/${broker.slug}/share`
                    );
                  }}
                >
                  Copy Share Link
                </button>
              </div>
            </div>

            {/* Right: Edit form */}
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>Basic Information</h3>
                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-name">Full Name</label>
                    <input
                      id="broker-name"
                      className="input"
                      type="text"
                      value={form.name || ''}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-id-display">Broker ID</label>
                    <input
                      id="broker-id-display"
                      className={`input ${styles.readOnly}`}
                      type="text"
                      value={broker.brokerId}
                      readOnly
                      tabIndex={-1}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>Contact Details</h3>
                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-phone">Phone Number</label>
                    <input
                      id="broker-phone"
                      className="input"
                      type="tel"
                      value={form.phone || ''}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-wa">WhatsApp Number</label>
                    <input
                      id="broker-wa"
                      className="input"
                      type="tel"
                      value={form.whatsapp || ''}
                      onChange={(e) => handleChange('whatsapp', e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-email">Email Address</label>
                    <input
                      id="broker-email"
                      className="input"
                      type="email"
                      value={form.email || ''}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-show-email">Show Email Publicly</label>
                    <div className={styles.toggleWrap}>
                      <button
                        id="broker-show-email"
                        type="button"
                        className={`${styles.toggle} ${form.showEmail ? styles.toggleOn : ''}`}
                        onClick={() => handleChange('showEmail', !form.showEmail)}
                        aria-pressed={form.showEmail}
                      >
                        <span className={styles.toggleThumb} />
                      </button>
                      <span className={styles.toggleLabel}>
                        {form.showEmail ? 'Visible to buyers' : 'Hidden from public'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>Location</h3>
                <div className={styles.fieldGrid}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-city">City</label>
                    <input
                      id="broker-city"
                      className="input"
                      type="text"
                      value={form.city || ''}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="Primary city"
                      required
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="broker-state">State</label>
                    <input
                      id="broker-state"
                      className="input"
                      type="text"
                      value={form.state || ''}
                      onChange={(e) => handleChange('state', e.target.value)}
                      placeholder="State"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className={styles.formSection}>
                <h3 className={styles.formSectionTitle}>About You</h3>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="broker-about">Bio</label>
                  <textarea
                    id="broker-about"
                    className="input"
                    rows={5}
                    value={form.about || ''}
                    onChange={(e) => handleChange('about', e.target.value)}
                    placeholder="Tell buyers about your expertise, specialties, and experience…"
                  />
                </div>
              </div>

              <div className={styles.formActions}>
                {saved && (
                  <span className={styles.savedMsg}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Profile saved
                  </span>
                )}
                <button className="btn btn-primary" type="submit">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
