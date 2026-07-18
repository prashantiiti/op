'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/global/Toast';
import styles from './edit-profile.module.css';

export default function EditProfilePage() {
  const router = useRouter();
  const currentUser = useAppStore((state) => state.currentUser);
  const updateUserProfile = useAppStore((state) => state.updateUserProfile);
  const { success } = useToast();

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [city, setCity] = useState(currentUser?.city || '');
  const [state, setState] = useState(currentUser?.state || '');
  const [about, setAbout] = useState(currentUser?.about || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name,
      email,
      phone,
      city,
      state,
      about,
    });
    success('Profile Updated', 'Your profile details have been saved successfully.');
    router.push('/user/profile');
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Edit Profile</h1>
        <button className="btn btn-ghost btn-sm" onClick={() => router.push('/user/profile')}>
          Cancel
        </button>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formCard}>
          <h3 className={styles.formSectionTitle}>Personal Information</h3>
          
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label}>Full Name</label>
              <input
                className="input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Phone Number</label>
              <input
                className="input"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label}>Email Address</label>
              <input
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className={styles.formRowNested}>
              <div className={styles.field}>
                <label className={styles.label}>City</label>
                <input
                  className="input"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>State</label>
                <input
                  className="input"
                  type="text"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>About / Short Bio</label>
            <textarea
              className={`${styles.textarea} input`}
              rows={4}
              value={about}
              placeholder="Tell brokers about your search criteria, timeline, and preference."
              onChange={(e) => setAbout(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.actions}>
          <button className="btn btn-primary btn-md" type="submit">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
