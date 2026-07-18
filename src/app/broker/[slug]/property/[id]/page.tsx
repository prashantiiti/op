import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import styles from '../share-property.module.css';
import {
  getBrokerBySlug,
  getPropertiesByBroker,
  formatPrice,
  formatMemberSince,
} from '@/lib/mockData';

interface PageProps {
  params: Promise<{ slug: string; id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, id } = await params;

  // TODO: Replace with API call — GET /api/brokers/slug/:slug
  const broker = getBrokerBySlug(slug);
  if (!broker) return { title: 'Property Not Found — AAVAS' };

  // TODO: Replace with API call — GET /api/brokers/:brokerId/properties
  const properties = getPropertiesByBroker(broker.id);
  const property = properties.find((p) => p.id === id);
  if (!property) return { title: 'Property Not Found — AAVAS' };

  return {
    title: `${property.title} | ${broker.name} — AAVAS`,
    description: property.description,
  };
}

export default async function BrokerSharePropertyPage({ params }: PageProps) {
  const { slug, id } = await params;

  // TODO: Replace with API call — GET /api/brokers/slug/:slug
  const broker = getBrokerBySlug(slug);
  if (!broker) notFound();

  // TODO: Replace with API call — GET /api/brokers/:brokerId/properties
  const brokerProperties = getPropertiesByBroker(broker.id);
  const property = brokerProperties.find((p) => p.id === id);

  // A property that doesn't belong to this broker must never render here.
  if (!property) notFound();

  const profileHref = `/broker/${slug}/share`;

  // "More properties by this broker" — same broker only, active listings only,
  // excluding the property currently being viewed.
 const moreProperties = brokerProperties
  .filter((p) => p.id !== property.id && p.active)
  .slice(0, 3);

  const whatsappHref = broker.whatsapp
  ? `https://wa.me/${broker.whatsapp.replace(/[^\d]/g, '')}`
  : undefined;
  const callHref = broker.phone ? `tel:${broker.phone}` : undefined;
  const emailHref = broker.email
  ? `mailto:${broker.email}`
  : undefined;

  return (
    <div className={styles.page}>
      {/* ── Minimal broker microsite header ── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>AAVAS</span>
          <span className={styles.verifiedBadge}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
              <path d="M12 2l2.4 4.8 5.3.8-3.85 3.75.9 5.28L12 14.2l-4.75 2.4.9-5.27L4.3 7.58l5.3-.78z" />
            </svg>
            Verified Broker Network
          </span>
        </div>
      </header>

      <div className={styles.body}>
        {/* Gallery / Hero */}
        <div
          className={styles.gallery}
          style={{ background: property.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
          aria-label={`${property.title} gallery`}
        >
          <div className={styles.galleryOverlay} />
          <div className={styles.galleryContent}>
            <div className={styles.galleryBadges}>
              <span className="tag tag-green">{property.type}</span>
              <span className={`tag ${property.listingType === 'Sell' ? styles.tagSell : styles.tagRent}`}>
                {property.listingType === 'Sell' ? 'For Sale' : 'For Rent'}
              </span>
              {property.negotiable && <span className={`tag ${styles.tagNeg}`}>Negotiable</span>}
            </div>
            <div className={styles.galleryPrice}>{formatPrice(property.price, property.listingType)}</div>
          </div>
        </div>

        {/* Content layout */}
        <div className="container">
          <div className={styles.layout}>
            {/* ── Left: Main content ── */}
            <div className={styles.mainCol}>
              {/* Back to broker profile (replaces marketplace breadcrumb) */}
              <Link href={profileHref} className={styles.backLink}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
                Back to Broker Profile
              </Link>

              <h1 className={styles.title}>{property.title}</h1>

              <div className={styles.locationRow}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15">
                  <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                {property.address}, {property.area}, {property.city}, {property.state} — {property.pinCode}
              </div>

              {/* Quick stats */}
              <div className={styles.quickStats}>
                <div className={styles.quickStat}>
                  <span className={styles.quickStatVal}>{property.bedrooms}</span>
                  <span className={styles.quickStatLabel}>Bedrooms</span>
                </div>
                <div className={styles.quickStat}>
                  <span className={styles.quickStatVal}>{property.bathrooms}</span>
                  <span className={styles.quickStatLabel}>Bathrooms</span>
                </div>
                <div className={styles.quickStat}>
                  <span className={styles.quickStatVal}>{property.areaSqft.toLocaleString()}</span>
                  <span className={styles.quickStatLabel}>sq.ft</span>
                </div>
                <div className={styles.quickStat}>
                  <span className={styles.quickStatVal}>{property.floor}</span>
                  <span className={styles.quickStatLabel}>Floor</span>
                </div>
              </div>

              <div className={styles.divider} />

              {/* Description */}
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>About this Property</h2>
                <p className={styles.description}>{property.description}</p>
              </section>

              <div className={styles.divider} />

              {/* Property details */}
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Property Details</h2>
                <div className={styles.detailGrid}>
                  {[
                    ['Property Type', property.type],
                    ['Listing Type', property.listingType === 'Sell' ? 'For Sale' : 'For Rent'],
                    ['Furnished', property.furnished],
                    ['Bedrooms', `${property.bedrooms} BHK`],
                    ['Bathrooms', String(property.bathrooms)],
                    ['Balconies', String(property.balconies)],
                    ['Parking', `${property.parking} spots`],
                    ['Super Area', `${property.areaSqft.toLocaleString()} sq.ft`],
                    ['Floor', `${property.floor} of ${property.totalFloors}`],
                    ['Facing', property.facing],
                    ['Age', property.ageOfProperty],
                    ['Price', formatPrice(property.price, property.listingType)],
                  ].map(([label, value]) => (
                    <div key={label} className={styles.detailItem}>
                      <span className={styles.detailLabel}>{label}</span>
                      <span className={styles.detailValue}>{value}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Amenities */}
              {property.amenities.length > 0 && (
                <>
                  <div className={styles.divider} />
                  <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Amenities</h2>
                    <div className={styles.amenityGrid}>
                      {property.amenities.map((a) => (
                        <div key={a} className={styles.amenityItem}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {a}
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}

              {/* More Properties by this broker (replaces Related Properties) */}
              {moreProperties.length > 0 && (
                <>
                  <div className={styles.divider} />
                  <section className={`${styles.section} ${styles.moreSection}`}>
                    <h2 className={styles.sectionTitle}>More Properties by {broker.name}</h2>
                    <div className={styles.moreGrid}>
                      {moreProperties.map((p) => (
                        <Link
                          key={p.id}
                          href={`/broker/${slug}/property/${p.id}`}
                          className={styles.moreCard}
                        >
                          <div
                            className={styles.moreCardImg}
                            style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                          >
                            <span className={`tag tag-green ${styles.moreCardTag}`}>{p.type}</span>
                          </div>
                          <div className={styles.moreCardBody}>
                            <span className={styles.moreCardTitle}>{p.title}</span>
                            <span className={styles.moreCardMeta}>
                              {p.bedrooms} BHK · {p.city}
                            </span>
                            <span className={styles.moreCardPrice}>
                              {formatPrice(p.price, p.listingType)}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>

            {/* ── Right: Sticky sidebar ── */}
            <aside className={styles.sideCol}>
              {/* Price card */}
              <div className={styles.priceCard}>
                <div className={styles.priceEyebrow}>Approximate Price</div>
                <div className={styles.priceVal}>{formatPrice(property.price, property.listingType)}</div>
                {property.negotiable && (
                  <span className={styles.priceNeg}>Price is negotiable</span>
                )}
                <div className={styles.priceStats}>
                  <span>{property.areaSqft.toLocaleString()} sq.ft</span>
                  <span className={styles.priceDot} />
                  <span>{property.bedrooms} BHK</span>
                  <span className={styles.priceDot} />
                  <span>Floor {property.floor}</span>
                </div>
              </div>

              {/* Premium broker contact card */}
              <div className={styles.brokerCard}>
                <div className={styles.brokerHead}>
                  <div className={styles.brokerAvatar}>
                    {broker.name
                      .split(' ')
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join('')}
                  </div>
                  <div>
                    <div className={styles.brokerName}>{broker.name}</div>
                    <div className={styles.brokerVerifiedRow}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
                        <path d="M12 2l2.4 4.8 5.3.8-3.85 3.75.9 5.28L12 14.2l-4.75 2.4.9-5.27L4.3 7.58l5.3-.78z" />
                      </svg>
                      Verified Broker
                    </div>
                  </div>
                </div>

                <div className={styles.brokerMetaGrid}>
                  <div className={styles.brokerMetaRow}>
                    <span className={styles.brokerMetaLabel}>Broker ID</span>
                    <span className={styles.brokerMetaValue}>{broker.brokerId ?? broker.id}</span>
                  </div>
                  <div className={styles.brokerMetaRow}>
                    <span className={styles.brokerMetaLabel}>Member Since</span>
                    <span className={styles.brokerMetaValue}>{formatMemberSince(broker.memberSince)}</span>
                  </div>
                </div>

                <div className={styles.brokerActions}>
                  <div className={styles.actionRow}>
                    {whatsappHref && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.btnWhatsapp}
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
                          <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.36A10 10 0 1012 2zm0 18.2a8.18 8.18 0 01-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31A8.2 8.2 0 1120.2 12 8.21 8.21 0 0112 20.2z" />
                        </svg>
                        WhatsApp
                      </a>
                    )}
                    {callHref && (
                      <a href={callHref} className={styles.btnCall}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.98.36 1.94.68 2.86a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.22-1.25a2 2 0 012.11-.45c.92.32 1.88.55 2.86.68A2 2 0 0122 16.92z" />
                        </svg>
                        Call
                      </a>
                    )}
                  </div>
                  {emailHref && (
                    <a href={emailHref} className={styles.btnEmail}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                        <path d="M4 4h16v16H4z" />
                        <path d="M22 6l-10 7L2 6" />
                      </svg>
                      Email
                    </a>
                  )}
                  <Link href={profileHref} className={styles.btnViewProfile}>
                    View Broker Profile
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* ── Minimal microsite footer ── */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerLeft}>
            <span>Powered by AAVAS</span>
            <span className={styles.footerDot} />
            <span className={styles.footerBadge}>Verified Broker Network</span>
          </div>
          <p className={styles.shareFooterDesc}>
            Discover more verified brokers and premium properties at{" "}
            <span className={styles.footerHighlight}>getaavas.com</span>
          </p>
          <Link href={profileHref} className={styles.footerBack}>
            ← Back to Broker Profile
          </Link>
        </div>
      </footer>
    </div>
  );
}
