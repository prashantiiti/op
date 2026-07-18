'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAppStore } from '@/lib/store';
import { useToast } from '@/components/global/Toast';
import { Modal } from '@/components/global/Modal';
import { Avatar } from '@/components/global/Avatar';
import { Badge } from '@/components/global/Badge';
import { formatPrice } from '@/lib/mockData';
import styles from './property-detail.module.css';
import type { Property, BrokerUser } from '@/types/broker';

interface PropertyDetailClientProps {
  property: Property;
  broker?: BrokerUser;
}

export function PropertyDetailClient({ property, broker }: PropertyDetailClientProps) {
  const router = useRouter();
  const { success, warning } = useToast();

  // Zustand Actions
  const savedPropertyIds = useAppStore((state) => state.savedPropertyIds);
  const toggleSaveProperty = useAppStore((state) => state.toggleSaveProperty);
  const addToRecentlyViewed = useAppStore((state) => state.addToRecentlyViewed);
  const incrementViews = useAppStore((state) => state.incrementViews);
  const scheduleVisit = useAppStore((state) => state.scheduleVisit);
  const properties = useAppStore((state) => state.properties);

  const isSaved = savedPropertyIds.includes(property.id);

  // States
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [zoomScale, setZoomScale] = useState(1);

  // Booking Modal
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('11:00');
  const [bookMode, setBookMode] = useState<'in-person' | 'virtual'>('in-person');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  // Share Dialog
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  // Calculator states
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // Media Tab States
  const [activeMediaTab, setActiveMediaTab] = useState<'map' | 'street' | 'tour'>('map');
  const [mapOverlay, setMapOverlay] = useState<'all' | 'transit' | 'schools' | 'restaurants'>('all');
  
  // Street view panning angle
  const [streetAngle, setStreetAngle] = useState(0);
  const [isDraggingStreet, setIsDraggingStreet] = useState(false);
  const startDragX = React.useRef(0);

  // Tour node index
  const [tourNode, setTourNode] = useState(1);

  // Add to history and views
  useEffect(() => {
    addToRecentlyViewed(property.id);
    incrementViews(property.id);
  }, [property.id, addToRecentlyViewed, incrementViews]);

  // Handle Save
  const handleSaveToggle = () => {
    toggleSaveProperty(property.id);
    if (isSaved) {
      success('Removed from Favorites', 'Listing has been removed.');
    } else {
      success('Added to Favorites', 'Listing saved to your buyer dashboard.');
    }
  };

  // Copy listing link
  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    success('Link Copied', 'Listing URL copied to clipboard.');
    setIsShareModalOpen(false);
  };

  // Submit Visit Booking
  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookDate) {
      warning('Selection Error', 'Please select a date for the visit.');
      return;
    }
    scheduleVisit({
      propertyId: property.id,
      propertyName: property.title,
      propertyCity: property.city,
      date: bookDate,
      time: bookTime,
      mode: bookMode,
      brokerId: property.brokerId,
      brokerName: broker?.name || 'Advisor',
      clientName: clientName || 'Vikram Roy',
      clientPhone: clientPhone || '+91 98765 43210',
    });
    success('Visit Scheduled', 'Your visit request has been sent to the advisor.');
    setIsBookModalOpen(false);
  };

  // Submit Report
  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    success('Listing Reported', 'Thank you for your feedback. We will investigate this listing.');
    setIsReportModalOpen(false);
    setReportReason('');
  };

  // Mortgage Calculator Outputs
  const principal = property.price * (1 - downPaymentPct / 100);
  const monthlyRate = (interestRate / 12) / 100;
  const totalMonths = tenureYears * 12;
  const monthlyEMI = principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
  
  const totalPayment = monthlyEMI * totalMonths;
  const totalInterest = totalPayment - principal;

  // Mock Images list
  const propertyImages = property.images || [
    'linear-gradient(135deg, #1a3a2a, #0e1a15)',
    'linear-gradient(135deg, #2a3a1a, #141a0e)',
    'linear-gradient(135deg, #2a1a3a, #180e1e)',
    'linear-gradient(135deg, #1a2a3a, #0e1419)'
  ];

  // Similar properties list
  const similarProperties = properties.filter((p) => p.id !== property.id && p.city === property.city).slice(0, 3);

  // Street view dragging
  const handleStreetMouseDown = (e: React.MouseEvent) => {
    setIsDraggingStreet(true);
    startDragX.current = e.clientX;
  };

  const handleStreetMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingStreet) return;
    const deltaX = e.clientX - startDragX.current;
    setStreetAngle((prev) => (prev + deltaX * 0.5) % 360);
    startDragX.current = e.clientX;
  };

  return (
    <div className={styles.page}>
      {/* Gallery Cover */}
      <div
        className={styles.gallery}
        style={{ background: property.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
        onClick={() => setIsGalleryOpen(true)}
        title="View image gallery (click to open)"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && setIsGalleryOpen(true)}
      >
        <div className={styles.galleryOverlay} />
        <div className={styles.galleryContent}>
          <div className={styles.galleryBadges}>
            <span className={`tag tag-green`}>{property.type}</span>
            <span className={`tag ${property.listingType === 'Sell' ? styles.tagSell : styles.tagRent}`}>
              {property.listingType === 'Sell' ? 'For Sale' : 'For Rent'}
            </span>
            {property.negotiable && <span className={`tag ${styles.tagNeg}`}>Negotiable</span>}
          </div>
          <div className={styles.galleryPrice}>{formatPrice(property.price, property.listingType)}</div>
          <div className={styles.galleryHint}>Click to view all {propertyImages.length} images</div>
        </div>
      </div>

      {/* Main Grid content */}
      <div className="container">
        <div className={styles.layout}>
          {/* Main Column */}
          <div className={styles.mainCol}>
            {/* Navigation Path */}
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/properties">Properties</Link>
              <span>›</span>
              <Link href={`/properties?state=${property.state}`}>{property.state}</Link>
              <span>›</span>
              <Link href={`/properties?city=${property.city}`}>{property.city}</Link>
              <span>›</span>
              <span className={styles.breadcrumbCurrent}>{property.title}</span>
            </nav>

            <div className={styles.titleSection}>
              <h1 className={styles.title}>{property.title}</h1>
              <div className={styles.actionButtons}>
                <button
                  className={`${styles.actionBtn} ${isSaved ? styles.savedHeart : ''}`}
                  onClick={handleSaveToggle}
                  title={isSaved ? 'Remove from saved' : 'Save Property'}
                >
                  ♥ {isSaved ? 'Saved' : 'Save'}
                </button>
                <button className={styles.actionBtn} onClick={() => setIsShareModalOpen(true)}>
                  Share
                </button>
                <button className={styles.actionBtn} onClick={() => setIsReportModalOpen(true)}>
                  Report
                </button>
              </div>
            </div>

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

            {/* About */}
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>About this Property</h2>
              <p className={styles.description}>{property.description}</p>
            </section>

            <div className={styles.divider} />

            {/* Specs Grid */}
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
                  ['Age of Property', property.ageOfProperty],
                  ['Price Structure', property.negotiable ? 'Negotiable' : 'Fixed Price'],
                ].map(([label, value]) => (
                  <div key={label} className={styles.detailItem}>
                    <span className={styles.detailLabel}>{label}</span>
                    <span className={styles.detailValue}>{value}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Media Interactive Tab */}
            <div className={styles.divider} />
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Interactive Media</h2>
              
              <div className={styles.mediaTabs}>
                {(['map', 'street', 'tour'] as const).map((tab) => (
                  <button
                    key={tab}
                    className={`${styles.mediaTabBtn} ${activeMediaTab === tab ? styles.mediaTabActive : ''}`}
                    onClick={() => setActiveMediaTab(tab)}
                  >
                    {tab === 'map' ? 'Neighborhood Map' : tab === 'street' ? 'Simulated Street View' : '3D Virtual Tour'}
                  </button>
                ))}
              </div>

              {/* Media screens container */}
              <div className={styles.mediaContentBox}>
                {activeMediaTab === 'map' && (
                  <div className={styles.mapContainer}>
                    <div className={styles.mapPlaceholderCanvas}>
                      {/* Grid structure represent street map */}
                      <div className={styles.simMapGrid} />
                      <div className={styles.simMapPin} style={{ top: '45%', left: '50%' }}>
                        <div className={styles.pulsePin} />
                        <span>Listing Location</span>
                      </div>
                      
                      {/* Filter overlays on map */}
                      {mapOverlay === 'transit' || mapOverlay === 'all' ? (
                        <>
                          <div className={`${styles.poiPin} ${styles.transitPin}`} style={{ top: '25%', left: '30%' }}>🚉 Worli Station</div>
                          <div className={`${styles.poiPin} ${styles.transitPin}`} style={{ top: '80%', left: '70%' }}>🚍 Bus Hub</div>
                        </>
                      ) : null}

                      {mapOverlay === 'schools' || mapOverlay === 'all' ? (
                        <>
                          <div className={`${styles.poiPin} ${styles.schoolPin}`} style={{ top: '15%', left: '60%' }}>🎓 Royal Academy</div>
                          <div className={`${styles.poiPin} ${styles.schoolPin}`} style={{ top: '65%', left: '20%' }}>🏫 St. Xaviers</div>
                        </>
                      ) : null}

                      {mapOverlay === 'restaurants' || mapOverlay === 'all' ? (
                        <>
                          <div className={`${styles.poiPin} ${styles.foodPin}`} style={{ top: '50%', left: '75%' }}>🍽 The Gilt Room</div>
                          <div className={`${styles.poiPin} ${styles.foodPin}`} style={{ top: '75%', left: '35%' }}>☕ Artisan Cafe</div>
                        </>
                      ) : null}
                    </div>

                    <div className={styles.mapSelectorPanel}>
                      <span className={styles.poiLabel}>Transit & Infrastructure POIs</span>
                      <div className={styles.poiBtns}>
                        {(['all', 'transit', 'schools', 'restaurants'] as const).map((filter) => (
                          <button
                            key={filter}
                            className={`${styles.poiBtn} ${mapOverlay === filter ? styles.poiBtnActive : ''}`}
                            onClick={() => setMapOverlay(filter)}
                          >
                            {filter}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeMediaTab === 'street' && (
                  <div className={styles.streetViewBox}>
                    <div
                      className={styles.streetViewStage}
                      onMouseDown={handleStreetMouseDown}
                      onMouseMove={handleStreetMouseMove}
                      onMouseUp={() => setIsDraggingStreet(false)}
                      onMouseLeave={() => setIsDraggingStreet(false)}
                      style={{ cursor: isDraggingStreet ? 'grabbing' : 'grab' }}
                    >
                      {/* Panning backdrop based on dragging */}
                      <div
                        className={styles.streetBackdrop}
                        style={{
                          transform: `translateX(${-streetAngle * 2.5}px)`,
                          background: property.gradient || 'linear-gradient(90deg, #1a3a2a, #0e1a15, #1a2a3a, #1a3a2a)'
                        }}
                      />
                      <div className={styles.streetOverlayHint}>
                        ← Click and drag to pan 360° simulated viewpoint →
                      </div>
                    </div>
                  </div>
                )}

                {activeMediaTab === 'tour' && (
                  <div className={styles.tourBox}>
                    <div
                      className={styles.tourStage}
                      style={{ background: property.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                    >
                      <div className={styles.tourOverlayTitle}>
                        Interactive 3D Tour — {tourNode === 1 ? 'Entrance Foyer' : tourNode === 2 ? 'Chef\'s Kitchen' : 'Private Deck'}
                      </div>
                      
                      {/* Node hotspots */}
                      {tourNode === 1 && (
                        <button className={styles.hotspot} style={{ top: '55%', left: '60%' }} onClick={() => setTourNode(2)}>
                          Go to Kitchen ↗
                        </button>
                      )}
                      {tourNode === 2 && (
                        <>
                          <button className={styles.hotspot} style={{ top: '40%', left: '20%' }} onClick={() => setTourNode(1)}>
                            ↙ Back to Foyer
                          </button>
                          <button className={styles.hotspot} style={{ top: '60%', left: '70%' }} onClick={() => setTourNode(3)}>
                            Go to Deck ↗
                          </button>
                        </>
                      )}
                      {tourNode === 3 && (
                        <button className={styles.hotspot} style={{ top: '70%', left: '30%' }} onClick={() => setTourNode(2)}>
                          ↙ Back to Kitchen
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Mortgage Calculator */}
            <div className={styles.divider} />
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>Mortgage Calculator</h2>
              <div className={styles.calcCard}>
                <div className={styles.calcLeft}>
                  {/* Property Price readout */}
                  <div className={styles.sliderGroup}>
                    <div className={styles.sliderLabels}>
                      <span>Down Payment ({downPaymentPct}%)</span>
                      <span className={styles.valueHighlight}>{formatPrice(property.price * (downPaymentPct / 100), 'Sell')}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="80"
                      step="5"
                      className={styles.slider}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(parseInt(e.target.value))}
                    />
                  </div>

                  <div className={styles.sliderGroup}>
                    <div className={styles.sliderLabels}>
                      <span>Interest Rate</span>
                      <span className={styles.valueHighlight}>{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="15"
                      step="0.1"
                      className={styles.slider}
                      value={interestRate}
                      onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                    />
                  </div>

                  <div className={styles.sliderGroup}>
                    <div className={styles.sliderLabels}>
                      <span>Loan Tenure</span>
                      <span className={styles.valueHighlight}>{tenureYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="30"
                      step="1"
                      className={styles.slider}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(parseInt(e.target.value))}
                    />
                  </div>
                </div>

                {/* Outputs panel */}
                <div className={styles.calcRight}>
                  <div className={styles.emiBox}>
                    <span className={styles.emiLabel}>Estimated EMI / month</span>
                    <span className={styles.emiValue}>{formatPrice(monthlyEMI, 'Rent')}</span>
                  </div>
                  
                  <div className={styles.calcBreakdown}>
                    <div className={styles.breakRow}>
                      <span>Principal Amount</span>
                      <span>{formatPrice(principal, 'Sell')}</span>
                    </div>
                    <div className={styles.breakRow}>
                      <span>Total Interest Payable</span>
                      <span>{formatPrice(totalInterest, 'Sell')}</span>
                    </div>
                    <div className={styles.breakRow} style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: 10, marginTop: 4 }}>
                      <span style={{ color: 'var(--bone-white)' }}>Total Outflow</span>
                      <span style={{ color: 'var(--bone-white)' }}>{formatPrice(totalPayment, 'Sell')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Listed by section */}
            {broker && (
              <>
                <div className={styles.divider} />
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Listed By</h2>
                  <div className={styles.brokerCardLayout}>
                    <div className={styles.brokerCardAvatar}>
                      <Avatar src={broker.photoUrl} name={broker.name} size="lg" />
                    </div>
                    <div className={styles.brokerCardBody}>
                      <h4 className={styles.brokerCardName}>{broker.name}</h4>
                      <p className={styles.brokerCardAbout}>{broker.about}</p>
                      <div className={styles.brokerCardMeta}>
                        <span>Broker ID: {broker.brokerId}</span>
                        <span>·</span>
                        <span>{broker.city}</span>
                      </div>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Similar properties section */}
            {similarProperties.length > 0 && (
              <>
                <div className={styles.divider} />
                <section className={styles.section}>
                  <h2 className={styles.sectionTitle}>Similar Properties in {property.city}</h2>
                  <div className={styles.similarGrid}>
                    {similarProperties.map((p) => (
                      <Link href={`/properties/${p.id}`} key={p.id} className={styles.similarCard}>
                        <div
                          className={styles.similarCardImg}
                          style={{ background: p.gradient || 'linear-gradient(135deg, #1a3a2a, #0e1a15)' }}
                        />
                        <div className={styles.similarCardBody}>
                          <h4 className={styles.similarCardTitle}>{p.title}</h4>
                          <div className={styles.similarCardPrice}>{formatPrice(p.price, p.listingType)}</div>
                          <span className={styles.similarCardMeta}>{p.bedrooms} BHK · {p.areaSqft.toLocaleString()} sq.ft</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Sticky Sidebar */}
          <aside className={styles.sideCol}>
            <div className={styles.priceCard}>
              <div className={styles.priceEyebrow}>Asking Price</div>
              <div className={styles.priceVal}>{formatPrice(property.price, property.listingType)}</div>
              {property.negotiable && <span className={styles.priceNeg}>Price is negotiable</span>}
              <div className={styles.priceStats}>
                <span>{property.areaSqft.toLocaleString()} sq.ft</span>
                <span className={styles.priceDot} />
                <span>{property.bedrooms} BHK</span>
              </div>
            </div>

            <div className={styles.bookingCard}>
              <h3 className={styles.bookingTitle}>Interested in touring?</h3>
              <p className={styles.bookingDesc}>Schedule a virtual walk-through or in-person advisory visit with the listing partner.</p>
              <button className="btn btn-primary btn-md" style={{ width: '100%', marginTop: 8 }} onClick={() => setIsBookModalOpen(true)}>
                Schedule Visit
              </button>
            </div>

            <Link href="/properties" className={`btn btn-ghost ${styles.backBtn}`}>
              ← All Properties
            </Link>
          </aside>
        </div>
      </div>

      {/* ── lightbox Gallery Modal ── */}
      {isGalleryOpen && (
        <div className={styles.lightbox} onClick={() => setIsGalleryOpen(false)}>
          <button className={styles.lightboxClose} onClick={() => setIsGalleryOpen(false)}>✕</button>
          
          <div className={styles.lightboxStage} onClick={(e) => e.stopPropagation()}>
            <button
              className={styles.lightboxArrow}
              onClick={() => setGalleryIndex((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)}
            >
              ‹
            </button>
            
            <div
              className={styles.lightboxImageFrame}
              style={{ transform: `scale(${zoomScale})` }}
              onClick={() => setZoomScale((prev) => (prev === 1 ? 1.6 : 1))}
              title="Click to zoom in/out"
            >
              <div
                className={styles.lightboxImgPlaceholder}
                style={{ background: propertyImages[galleryIndex] }}
              />
            </div>

            <button
              className={styles.lightboxArrow}
              onClick={() => setGalleryIndex((prev) => (prev + 1) % propertyImages.length)}
            >
              ›
            </button>
          </div>

          <div className={styles.lightboxFooter}>
            <span>Image {galleryIndex + 1} of {propertyImages.length}</span>
            <span>·</span>
            <span>Click image to zoom</span>
          </div>
        </div>
      )}

      {/* ── Booking Modal ── */}
      <Modal isOpen={isBookModalOpen} onClose={() => setIsBookModalOpen(false)} title="Schedule Home Visit">
        <form onSubmit={handleBookSubmit} className={styles.modalForm}>
          <div className={styles.modalFormRow}>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>Preferred Date *</label>
              <input
                className="input"
                type="date"
                value={bookDate}
                onChange={(e) => setBookDate(e.target.value)}
                required
              />
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>Preferred Time Slot *</label>
              <select className="input" value={bookTime} onChange={(e) => setBookTime(e.target.value)}>
                <option value="10:00">10:00 AM</option>
                <option value="11:00">11:00 AM</option>
                <option value="12:00">12:00 PM</option>
                <option value="14:00">02:00 PM</option>
                <option value="15:00">03:00 PM</option>
                <option value="16:00">04:00 PM</option>
                <option value="17:00">05:00 PM</option>
              </select>
            </div>
          </div>

          <div className={styles.modalField}>
            <label className={styles.modalLabel}>Meeting Mode *</label>
            <div className={styles.modeGroup}>
              {(['in-person', 'virtual'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`${styles.modeBtn} ${bookMode === mode ? styles.modeBtnActive : ''}`}
                  onClick={() => setBookMode(mode)}
                >
                  {mode === 'in-person' ? 'Physical Visit' : 'Virtual Walkthrough'}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.modalFormRow}>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>Full Name</label>
              <input
                className="input"
                type="text"
                placeholder="Vikram Roy"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div className={styles.modalField}>
              <label className={styles.modalLabel}>Contact Phone</label>
              <input
                className="input"
                type="tel"
                placeholder="+91 98765 43210"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.modalFooterActions}>
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => setIsBookModalOpen(false)}>
              Cancel
            </button>
            <button className="btn btn-primary btn-sm" type="submit">
              Confirm Request
            </button>
          </div>
        </form>
      </Modal>

      {/* ── Share Modal ── */}
      <Modal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} title="Share Listing">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p>Spread the luxury. Copy the link below or share directly with colleagues.</p>
          <div className={styles.shareInputRow}>
            <input className="input" type="text" value={typeof window !== 'undefined' ? window.location.href : ''} readOnly />
            <button className="btn btn-primary btn-sm" onClick={copyLink}>Copy Link</button>
          </div>
        </div>
      </Modal>

      {/* ── Report Modal ── */}
      <Modal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} title="Report Listing">
        <form onSubmit={handleReportSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <p>Please specify why this listing is being flagged (e.g. incorrect price, misrepresentation, duplicate, sold).</p>
          <div className={styles.modalField}>
            <textarea
              className="input"
              rows={4}
              placeholder="Reason for report..."
              value={reportReason}
              onChange={(e) => setReportReason(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <button className="btn btn-ghost btn-sm" type="button" onClick={() => setIsReportModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" type="submit" style={{ background: 'var(--danger)', color: 'white' }}>Submit Report</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
