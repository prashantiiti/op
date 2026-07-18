import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'Our Story — AAVAS',
  description: 'AAVAS was born from the belief that finding a home should feel as exceptional as the home itself. Learn about our mission, team, and values.',
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <div className="container">
          <p className="text-eyebrow" style={{ marginBottom: 20, display: 'block' }}>Our Story</p>
          <h1 className={`text-display-lg ${styles.title}`}>
            Real Estate, <span className="text-gradient">Reconsidered</span>
          </h1>
          <p className={styles.desc}>
            AAVAS was born from a simple frustration: finding a premium home in India
            shouldn&apos;t require wading through thousands of irrelevant listings,
            unverified brokers, and misleading price anchors.
          </p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className={styles.missionGrid}>
            <div className={styles.missionText}>
              <h2 className={`text-display-md ${styles.h2}`}>Our Mission</h2>
              <p className={styles.bodyText}>
                We curate. We verify. We connect. AAVAS exists to match exceptional
                people with exceptional homes — and to make every step of that journey
                feel as premium as the destination.
              </p>
              <p className={styles.bodyText}>
                Every property on AAVAS is hand-selected. Every broker is personally verified.
                And we never — ever — play pricing games. Real estate done right.
              </p>
            </div>
            <div className={styles.statsGrid}>
              {[
                { val: '2,400+', label: 'Premium Properties' },
                { val: '120+', label: 'Verified Brokers' },
                { val: '38', label: 'Cities Covered' },
                { val: '4.9★', label: 'Average Rating' },
              ].map((s) => (
                <div key={s.val} className={styles.statBox}>
                  <div className={styles.statVal}>{s.val}</div>
                  <div className={styles.statLbl}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.ctaBanner}>
        <div className="container">
          <div className={styles.ctaInner}>
            <h2 className={`text-display-md ${styles.ctaTitle}`}>
              Ready to <span className="text-gradient">Begin?</span>
            </h2>
            <p className={styles.ctaDesc}>Browse curated homes or join our broker network.</p>
            <div className={styles.ctaButtons}>
              <Link href="/properties" className="btn btn-primary">Explore Homes</Link>
              <Link href="/become-a-broker" className="btn btn-ghost">Become a Broker</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
