'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/global/Toast';
import { Modal } from '@/components/global/Modal';
import styles from './settings.module.css';

type SettingTab = 'general' | 'security' | 'privacy' | 'appearance' | 'language' | 'delete';

export default function UserSettingsPage() {
  const router = useRouter();
  const settings = useAppStore((state) => state.settings);
  const updateSettings = useAppStore((state) => state.updateSettings);
  const deleteAccount = useAppStore((state) => state.deleteAccount);
  const { success, error: toastError } = useToast();

  const [activeTab, setActiveTab] = useState<SettingTab>('general');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Security tab states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Handle live theme and grain changes in DOM
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.documentElement.style.setProperty('--grain-intensity', String(settings.grainIntensity));
    
    // Custom cursor class toggle on document body
    if (settings.customCursor) {
      document.body.classList.remove('no-custom-cursor');
    } else {
      document.body.classList.add('no-custom-cursor');
    }
  }, [settings.theme, settings.grainIntensity, settings.customCursor]);

  const handleToggle = (key: keyof typeof settings) => {
    const newVal = !settings[key];
    updateSettings({ [key]: newVal });
    success('Setting Saved', 'Your preference has been updated.');
  };

  const handleSelectChange = (key: keyof typeof settings, val: string | number) => {
    updateSettings({ [key]: val });
    success('Setting Saved', `Updated to ${val}.`);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toastError('Password Mismatch', 'New passwords do not match.');
      return;
    }
    success('Password Changed', 'Your security password has been updated.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleDeleteConfirm = () => {
    deleteAccount();
    success('Account Deleted', 'Your AAVAS profile has been successfully deleted.');
    router.push('/');
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Configure your account, appearance, and privacy preferences</p>
      </div>

      <div className={styles.layout}>
        {/* Sidebar Tabs */}
        <aside className={styles.settingsNav} aria-label="Settings sub-categories">
          {[
            { id: 'general', label: 'General Settings' },
            { id: 'security', label: 'Security' },
            { id: 'privacy', label: 'Privacy' },
            { id: 'appearance', label: 'Appearance' },
            { id: 'language', label: 'Language' },
            { id: 'delete', label: 'Delete Account' },
          ].map((tab) => (
            <button
              key={tab.id}
              className={`${styles.navBtn} ${activeTab === tab.id ? styles.navBtnActive : ''} ${
                tab.id === 'delete' ? styles.dangerNavBtn : ''
              }`}
              onClick={() => setActiveTab(tab.id as SettingTab)}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Content Pane */}
        <div className={styles.settingsPane}>
          {/* GENERAL */}
          {activeTab === 'general' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle}>General Account Settings</h3>
              <div className={styles.card}>
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Email Notifications</h4>
                    <p className={styles.toggleDesc}>Receive scheduled visit updates, newsletters, and advisor matches via email.</p>
                  </div>
                  <button
                    className={`${styles.switch} ${settings.emailNotifications ? styles.switchOn : ''}`}
                    onClick={() => handleToggle('emailNotifications')}
                    aria-label="Toggle email notifications"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle}>Security Settings</h3>
              
              <div className={styles.card}>
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Two-Factor Authentication (2FA)</h4>
                    <p className={styles.toggleDesc}>Add an extra layer of security by requiring a mobile OTP code at login.</p>
                  </div>
                  <button
                    className={`${styles.switch} ${settings.twoFactorAuth ? styles.switchOn : ''}`}
                    onClick={() => handleToggle('twoFactorAuth')}
                    aria-label="Toggle two-factor authentication"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>
              </div>

              <div className={styles.card} style={{ marginTop: 20 }}>
                <h4 className={styles.cardSubTitle} style={{ marginBottom: 16 }}>Update Password</h4>
                <form className={styles.form} onSubmit={handlePasswordChange}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Current Password</label>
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
                      <label className={styles.fieldLabel}>New Password</label>
                      <input
                        className="input"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Confirm New Password</label>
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
          )}

          {/* PRIVACY */}
          {activeTab === 'privacy' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle}>Privacy Settings</h3>
              <div className={styles.card}>
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Public Profile Visibility</h4>
                    <p className={styles.toggleDesc}>Allow matching brokers to view your saved properties preferences and short bio to recommend tailored listings.</p>
                  </div>
                  <button
                    className={`${styles.switch} ${settings.profileVisibility === 'public' ? styles.switchOn : ''}`}
                    onClick={() => handleSelectChange('profileVisibility', settings.profileVisibility === 'public' ? 'private' : 'public')}
                    aria-label="Toggle profile visibility"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* APPEARANCE */}
          {activeTab === 'appearance' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle}>Appearance & Customization</h3>
              
              <div className={styles.card}>
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Theme Mode</h4>
                    <p className={styles.toggleDesc}>Choose between dark void black or light bone white modes.</p>
                  </div>
                  <div className={styles.themeToggleGroup}>
                    {(['dark', 'light'] as const).map((t) => (
                      <button
                        key={t}
                        className={`${styles.themeOption} ${settings.theme === t ? styles.themeOptionActive : ''}`}
                        onClick={() => handleSelectChange('theme', t)}
                        aria-label={`Select ${t} theme`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.card} style={{ marginTop: 20 }}>
                <div className={styles.toggleRow}>
                  <div>
                    <h4 className={styles.toggleTitle}>Custom Cursor Rings</h4>
                    <p className={styles.toggleDesc}>Toggle custom floating hover ring overlays for pointer interfaces.</p>
                  </div>
                  <button
                    className={`${styles.switch} ${settings.customCursor ? styles.switchOn : ''}`}
                    onClick={() => handleToggle('customCursor')}
                    aria-label="Toggle custom cursor"
                  >
                    <span className={styles.switchThumb} />
                  </button>
                </div>
              </div>

              <div className={styles.card} style={{ marginTop: 20 }}>
                <div className={styles.sliderHeader}>
                  <h4 className={styles.toggleTitle}>Grain Overlay Opacity</h4>
                  <span className={styles.sliderValue}>{settings.grainIntensity * 10}%</span>
                </div>
                <p className={styles.toggleDesc} style={{ marginBottom: 14 }}>
                  Adjust the intensity of the static film grain aesthetic texture overlay.
                </p>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  className={styles.slider}
                  value={settings.grainIntensity}
                  onChange={(e) => handleSelectChange('grainIntensity', parseInt(e.target.value))}
                  aria-label="Grain intensity slider"
                />
              </div>
            </div>
          )}

          {/* LANGUAGE */}
          {activeTab === 'language' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle}>Preferred Language</h3>
              <div className={styles.card}>
                <p className={styles.toggleDesc} style={{ marginBottom: 14 }}>
                  Select the primary language for local translations and currency formats.
                </p>
                <select
                  className={styles.select}
                  value={settings.language}
                  onChange={(e) => handleSelectChange('language', e.target.value)}
                  aria-label="Select language"
                >
                  {['English', 'Hindi (हिन्दी)', 'Marathi (मराठी)', 'Tamil (தமிழ்)', 'Telugu (తెలుగు)', 'Kannada (ಕನ್ನಡ)'].map(
                    (lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>
          )}

          {/* DELETE */}
          {activeTab === 'delete' && (
            <div className={styles.paneSection}>
              <h3 className={styles.sectionTitle} style={{ color: 'var(--danger)' }}>
                Danger Zone
              </h3>
              <div className={styles.card} style={{ border: '1px solid rgba(226, 86, 79, 0.3)' }}>
                <h4 className={styles.toggleTitle} style={{ color: 'var(--bone-white)' }}>
                  Delete Account permanently
                </h4>
                <p className={styles.toggleDesc} style={{ margin: '8px 0 20px 0', lineHeight: 1.6 }}>
                  Once deleted, your account will be permanently erased. All your saved properties, scheduled visits, and notifications history will be deleted instantly. This action is irreversible.
                </p>
                <button className="btn btn-primary btn-sm" style={{ background: 'var(--danger)', color: 'white' }} onClick={() => setShowDeleteModal(true)}>
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Account confirmation modal */}
      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete Profile?">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p style={{ lineHeight: 1.6 }}>
            Are you absolutely sure you want to delete your profile? You will lose access to all saved favorites and booking calendars.
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </button>
            <button
              className="btn btn-sm"
              style={{ background: 'var(--danger)', color: 'white' }}
              onClick={handleDeleteConfirm}
            >
              Delete Permanently
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
