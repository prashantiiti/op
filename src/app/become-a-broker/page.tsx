'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import styles from './become.module.css';

const perks = [
  { title: 'Qualified Leads Only', desc: 'Every enquiry comes from a verified, registered user. No spam, no tyre-kickers.' },
  { title: 'Premium Exposure', desc: "Your listings appear on India's most curated real estate platform." },
  { title: 'Verification Badge', desc: 'Stand out with an AAVAS-verified status that builds instant buyer trust.' },
  { title: 'Analytics Dashboard', desc: 'Track views, enquiries, and lead quality in real time via your broker portal.' },
];

const states = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu & Kashmir',
  'Ladakh',
  'Chandigarh',
  'Puducherry',
];

export default function BecomeBrokerPage() {

    const [selectedState, setSelectedState] = useState('');
    const [stateSearch, setStateSearch] = useState('');
    const [openStates, setOpenStates] = useState(false);

    const filteredStates = useMemo(() => {
      return states.filter((s) =>
        s.toLowerCase().includes(stateSearch.toLowerCase())
      );
    }, [stateSearch]);

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className="container">
          <p className="text-eyebrow" style={{ marginBottom: 20, display: 'block' }}>For Professionals</p>
          <h1 className={`text-display-lg ${styles.title}`}>
            Partner With <span className="text-gradient">AAVAS</span>
          </h1>
          <p className={styles.desc}>
            Join India&apos;s most premium broker network. List curated properties,
            receive qualified leads, and build your reputation on a platform that respects your work.
          </p>
        </div>
      </div>

      

      <div className="section">
        <div className="container">
          <div className={styles.formWrap}>
            <div className={styles.formLeft}>
              <h2 className={`text-display-md ${styles.formTitle}`}>
                Apply to <span className="text-gradient">Join</span>
              </h2>
              <p className={styles.formDesc}>
                Fill out the form and our team will review your application within 48 hours.
                All applicants are manually reviewed.
              </p>
              <div className={styles.requirements}>
                <div className={styles.reqTitle}>Requirements</div>
                {['RERA Registration', 'Government-issued ID', '2+ years in real estate', 'References from past clients'].map(r => (
                  <div key={r} className={styles.reqItem}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="#4CC98A" strokeWidth="2" width="14" height="14">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {r}
                  </div>
                ))}
              </div>
            </div>

            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.formRow2}>
                <input className="input" type="text" placeholder="Full name" aria-label="Name" required />
                <input className="input" type="tel" placeholder="Phone number" aria-label="Phone" required />
              </div>
              <input className="input" type="email" placeholder="Email address" aria-label="Email" required />
              <input className="input" type="text" placeholder="RERA registration number" aria-label="RERA" required />
              <div className={styles.formRow2}>
                <div className={styles.stateDropdown}>
                  <button
                    type="button"
                    className={styles.stateButton}
                    onClick={() => setOpenStates(!openStates)}
                  >
                    {selectedState || 'Select State'}
                    <span>▾</span>
                  </button>

                  {openStates && (
                    <div className={styles.stateMenu}>
                      <input
                        className={styles.stateSearch}
                        placeholder="Search state..."
                        value={stateSearch}
                        onChange={(e) => setStateSearch(e.target.value)}
                      />

                      <div className={styles.stateList}>
                        {filteredStates.map((state) => (
                          <button
                            key={state}
                            type="button"
                            className={styles.stateItem}
                            onClick={() => {
                              setSelectedState(state);
                              setStateSearch('');
                              setOpenStates(false);
                            }}
                          >
                            {state}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <input
                    type="hidden"
                    name="state"
                    value={selectedState}
                    required
                  />
                </div>

                <input
                  className="input"
                  type="text"
                  placeholder="City / Cities you operate in"
                  aria-label="Cities"
                  required
                />
              </div>
              <textarea
                className="input"
                placeholder="Tell us about your experience and the kind of properties you deal with…"
                aria-label="Experience"
                rows={4}
                style={{ resize: 'vertical' }}
              />
              <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
                Submit Application
              </button>
              <p style={{ fontSize: 12, color: '#7C8D89', textAlign: 'center', lineHeight: 1.5 }}>
                By submitting, you agree to our{' '}
                <Link href="/help/terms" style={{ color: '#9AA3A0', textDecoration: 'underline' }}>Terms</Link> and{' '}
                <Link href="/help/privacy" style={{ color: '#9AA3A0', textDecoration: 'underline' }}>Privacy Policy</Link>.
              </p>
            </form>
          </div>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className={styles.perksGrid}>
            {perks.map((p) => (
              <div key={p.title} className={styles.perkCard}>
                <div className={styles.perkDot} aria-hidden="true" />
                <h3 className={styles.perkTitle}>{p.title}</h3>
                <p className={styles.perkDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
