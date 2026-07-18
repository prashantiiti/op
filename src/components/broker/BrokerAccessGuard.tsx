import Link from 'next/link';
import styles from './BrokerAccessGuard.module.css';

interface BrokerAccessGuardProps {
  state: 'not-broker' | 'pending' | 'verified';
  children: React.ReactNode;
}

export function BrokerAccessGuard({ state, children }: BrokerAccessGuardProps) {
  if (state === 'verified') {
    return <>{children}</>;
  }

  if (state === 'pending') {
    return (
      <div className={styles.gatePage}>
        <div className={styles.gateCard}>
          <div className={styles.pendingOrb} aria-hidden="true" />
          <div className={styles.iconWrap}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className={styles.eyebrow}>Verification Status</p>
          <h1 className={styles.gateTitle}>Your Application is Under Review</h1>
          <p className={styles.gateDesc}>
            Our team is verifying your documents and credentials. This typically takes{' '}
            <strong>24–48 hours</strong>. You&apos;ll receive an email once your broker account is activated.
          </p>
          <div className={styles.statusRow}>
            <span className={styles.statusDot} />
            <span className={styles.statusLabel}>Pending verification</span>
          </div>
          <Link href="/" className="btn btn-ghost btn-sm">
            Back to Homepage
          </Link>
        </div>
      </div>
    );
  }

  // not-broker
  return (
    <div className={styles.gatePage}>
      <div className={styles.gateCard}>
        <div className={styles.gateOrb} aria-hidden="true" />
        <div className={styles.iconWrap}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
            <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        </div>
        <p className={styles.eyebrow}>Broker Access Required</p>
        <h1 className={styles.gateTitle}>
          Become an <span className="text-gradient">AAVAS</span> Broker
        </h1>
        <p className={styles.gateDesc}>
          This area is exclusively for verified AAVAS brokers. Apply now to list premium properties,
          receive qualified leads, and grow your real estate business on India&apos;s most curated platform.
        </p>
        <div className={styles.ctaRow}>
          <Link href="/become-a-broker" className="btn btn-primary">
            Apply to Become a Broker
          </Link>
          <Link href="/" className="btn btn-ghost">
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
