import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from './share.module.css';
import { AavasMark } from '@/components/icons/AavasMark';
import { getBrokerBySlug, getPropertiesByBroker, formatPrice, formatMemberSince } from '@/lib/mockData';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const broker = getBrokerBySlug(slug);
  if (!broker) return { title: 'Broker Not Found' };
  return {
    title: `${broker.name} | Real Estate Broker — AAVAS`,
    description: `Browse ${broker.name}'s exclusive property listings. Verified AAVAS broker based in ${broker.city}, ${broker.state}.`,
    openGraph: {
      title: `${broker.name} — Verified Broker`,
      description: broker.about || `${broker.name} is a verified AAVAS broker in ${broker.city}.`,
      siteName: 'AAVAS',
    },
  };
}

/**
 * Personal Share Page — /broker/[slug]/share
 *
 * A focused, standalone page brokers can share directly with buyers.
 * - Shows ONLY this broker's profile + their listings
 * - Minimal navbar (just AAVAS logo — no links to other brokers)
 * - No footer distractions — just a clean "Powered by AAVAS" bar
 * - Perfect for WhatsApp / email / business card QR sharing
 */
export default async function BrokerSharePage({ params }: PageProps) {
  const { slug } = await params;

  // TODO: Replace with API call — GET /api/brokers/:slug
  const broker = getBrokerBySlug(slug);
  if (!broker) notFound();

  // TODO: Replace with API call — GET /api/brokers/:slug/properties?active=true
  const properties = getPropertiesByBroker(broker.id).filter((p) => p.active);

  const initials = broker.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className={styles.page}>
      {/* Minimal nav — AAVAS brand only, no distracting links */}
      <header className={styles.shareNav}>
        <div className={styles.shareNavLogo} aria-label="AAVAS">
          <AavasMark width={18} height={22} />
          <span>AAVAS</span>
        </div>
        <div className={styles.shareNavRight}>
          <span className={styles.shareNavLabel}>Verified Broker Network</span>
        </div>
      </header>

      {/* Hero — large, premium broker intro */}
      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true" />
        <div className={styles.heroGrain} aria-hidden="true" />
        <div className={styles.heroContent}>
          {/* Avatar */}
          <div className={styles.avatarWrap}>
            {broker.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={broker.photoUrl} alt={broker.name} className={styles.avatar} />
            ) : (
              <div className={styles.avatarInitials}>{initials}</div>
            )}
            <span className={styles.verifiedRing} />
          </div>

          {/* Verified badge */}
          <div className={styles.verifiedBadge}>
            <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
              <path d="M9 12l2 2 4-4M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            AAVAS Verified Broker
          </div>

          <h1 className={styles.heroName}>{broker.name}</h1>
          <p className={styles.heroBrokerId}>{broker.brokerId}</p>

          <div className={styles.heroMeta}>
            <span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="13" height="13">
                <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              {broker.city}, {broker.state}
            </span>
            <span className={styles.heroDot} />
            <span>Member since {formatMemberSince(broker.memberSince)}</span>
            <span className={styles.heroDot} />
            <span>{broker.activeListings} Active Listings</span>
          </div>

          {broker.about && (
            <p className={styles.heroAbout}>{broker.about}</p>
          )}

          {/* Contact CTAs */}
          <div className={styles.heroCtas}>
            <a href={`https://wa.me/${broker.whatsapp.replace(/\D/g, '')}`}
              target="_blank" rel="noopener noreferrer"
              className={`btn btn-primary ${styles.ctaBtn}`}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Me
            </a>
            <a href={`tel:${broker.phone}`} className={`btn btn-ghost ${styles.ctaBtn}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.69a16 16 0 006.22 6.22l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.03z" />
              </svg>
              Call {broker.phone}
            </a>
            {broker.showEmail && broker.email && (
              <a href={`mailto:${broker.email}`} className={`btn btn-ghost ${styles.ctaBtn}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                Email
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <span className={styles.statVal}>{broker.totalListings}</span>
          <span className={styles.statLabel}>Total Listings</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statVal}>{broker.activeListings}</span>
          <span className={styles.statLabel}>Active Now</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statVal}>{(broker.profileViews / 1000).toFixed(1)}K</span>
          <span className={styles.statLabel}>Profile Views</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <span className={styles.statVal}>{formatMemberSince(broker.memberSince)}</span>
          <span className={styles.statLabel}>Member Since</span>
        </div>
      </div>

      {/* Properties */}
      <section className={styles.listings}>
        <div className={styles.listingsHeader}>
          <h2 className={styles.listingsTitle}>
            My Current Listings
            <span className={styles.listingsCount}>{properties.length}</span>
          </h2>
          <p className={styles.listingsSubtitle}>
            Tap any property to see full details and get in touch.
          </p>
        </div>

        {properties.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No active listings at the moment. Check back soon!</p>
          </div>
        ) : (
          <div className={styles.propGrid}>
            {properties.map((prop) => (
              <Link
                href={`/broker/${slug}/property/${prop.id}`}
                key={prop.id}
                className={styles.propCard}
              >
                <div
                  className={styles.propImage}
                  style={{ background: prop.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                >
                  <div className={styles.propBadges}>
                    <span className={`tag ${prop.listingType === 'Sell' ? styles.tagSell : styles.tagRent}`}>
                      {prop.listingType === 'Sell' ? 'For Sale' : 'For Rent'}
                    </span>
                    <span className={`tag tag-green`}>{prop.type}</span>
                  </div>
                </div>
                <div className={styles.propBody}>
                  <h3 className={styles.propTitle}>{prop.title}</h3>
                  <div className={styles.propLocation}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
                      <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    {prop.area}, {prop.city}
                  </div>
                  <div className={styles.propDetails}>
                    <span>{prop.bedrooms} BHK</span>
                    <span className={styles.propDetailDot}>·</span>
                    <span>{prop.areaSqft.toLocaleString()} sq.ft</span>
                    <span className={styles.propDetailDot}>·</span>
                    <span>{prop.furnished}</span>
                  </div>
                  <div className={styles.propFooter}>
                    <span className={styles.propPrice}>{formatPrice(prop.price, prop.listingType)}</span>
                    {prop.negotiable && <span className={styles.propNeg}>Negotiable</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer — minimal, just AAVAS brand */}
      <footer className={styles.shareFooter}>
        <div className={styles.shareFooterInner}>
          <div className={styles.shareFooterLogo}>
            <AavasMark width={14} height={17} />
            <span>Powered by AAVAS</span>
          </div>
          <p className={styles.shareFooterDesc}>
            India&apos;s premium verified real estate network
          </p>
          <p className={styles.shareFooterDesc}>
            Discover more verified brokers and premium properties at{" "}
            <span className={styles.footerHighlight}>getaavas.com</span>
          </p>
          
        </div>
      </footer>
    </div>
  );
}