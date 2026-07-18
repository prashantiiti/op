import Link from 'next/link';
import styles from './BrokerProfileCard.module.css';
import type { BrokerUser } from '@/types/broker';
import { formatMemberSince } from '@/lib/mockData';

interface BrokerProfileCardProps {
  broker: BrokerUser;
  /** If true, shows the full-size card (for property detail pages). Default is compact. */
  variant?: 'compact' | 'full';
}

export function BrokerProfileCard({ broker, variant = 'compact' }: BrokerProfileCardProps) {
  const initials = broker.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className={`${styles.card} ${variant === 'full' ? styles.cardFull : ''}`}>
      <div className={styles.topRow}>
        {/* Avatar */}
        <div className={styles.avatarWrap}>
          {broker.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={broker.photoUrl} alt={broker.name} className={styles.avatar} />
          ) : (
            <div className={styles.avatarInitials}>{initials}</div>
          )}
          <span className={styles.verifiedRing} title="AAVAS Verified Broker" />
        </div>

        {/* Name + badge */}
        <div className={styles.nameBlock}>
          <div className={styles.verifiedBadge}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="11" height="11">
              <path d="M9 12l2 2 4-4M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verified Broker
          </div>
          <h3 className={styles.name}>{broker.name}</h3>
          <p className={styles.brokerId}>{broker.brokerId}</p>
        </div>
      </div>

      {/* Contact details */}
      <div className={styles.contacts}>
        <a href={`tel:${broker.phone}`} className={styles.contactRow}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.69a16 16 0 006.22 6.22l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.03z" />
          </svg>
          <span>{broker.phone}</span>
        </a>

        <a
          href={`https://wa.me/${broker.whatsapp.replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.contactRow} ${styles.whatsappRow}`}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span>WhatsApp</span>
        </a>

        {broker.showEmail && broker.email && (
          <a href={`mailto:${broker.email}`} className={styles.contactRow}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>{broker.email}</span>
          </a>
        )}

        <div className={styles.contactRow}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
            <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          <span>{broker.city}, {broker.state}</span>
        </div>
      </div>

      {variant === 'full' && broker.about && (
        <p className={styles.about}>{broker.about}</p>
      )}

      <Link href={`/broker/${broker.slug}`} className={`btn btn-outline btn-sm ${styles.profileBtn}`}>
        View Broker Profile
      </Link>
    </div>
  );
}
