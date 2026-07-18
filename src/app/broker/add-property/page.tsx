'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './add-property.module.css';
import { BrokerSidebar } from '@/components/broker/BrokerSidebar';
import { BrokerAccessGuard } from '@/components/broker/BrokerAccessGuard';
import { MOCK_CURRENT_BROKER, MOCK_BROKER_STATE } from '@/lib/mockData';
import { useAppStore } from '@/lib/store';

const BROKER_STATE = MOCK_BROKER_STATE;

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Penthouse', 'Estate', 'Plot', 'Studio', 'Farmhouse'];
const FACING_OPTIONS = ['North', 'South', 'East', 'West', 'North-East', 'North-West', 'South-East', 'South-West'];
const AGE_OPTIONS = ['New / Under Construction', '0–2 years', '3–5 years', '6–10 years', '11–20 years', '20+ years'];
const FURNISHED_OPTIONS = ['Furnished', 'Semi-Furnished', 'Unfurnished'];
const AMENITY_OPTIONS = [
  'Gym', 'Swimming Pool', 'Lift', 'Garden', 'Power Backup',
  'Security', 'CCTV', 'Clubhouse', 'Concierge', 'Spa', 'Play Area', 'Jogging Track',
];

const stateData: Record<string, string[]> = {
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur'],
  Karnataka: ['Bengaluru', 'Mysuru'],
  'Delhi NCR': ['New Delhi', 'Gurugram', 'Noida'],
  'Tamil Nadu': ['Chennai', 'Coimbatore'],
  Telangana: ['Hyderabad', 'Warangal'],
  Rajasthan: ['Jaipur', 'Udaipur'],
  Gujarat: ['Ahmedabad', 'Surat'],
  'West Bengal': ['Kolkata'],
};

interface FormState {
  title: string;
  description: string;
  type: string;
  listingType: 'Sell' | 'Rent';
  furnished: string;
  state: string;
  city: string;
  area: string;
  address: string;
  pinCode: string;
  price: string;
  negotiable: boolean;
  bedrooms: string;
  bathrooms: string;
  balconies: string;
  parking: string;
  areaSqft: string;
  floor: string;
  totalFloors: string;
  facing: string;
  ageOfProperty: string;
  amenities: string[];
}

const initialForm: FormState = {
  title: '', description: '', type: 'Apartment', listingType: 'Sell', furnished: 'Semi-Furnished',
  state: '', city: '', area: '', address: '', pinCode: '',
  price: '', negotiable: false,
  bedrooms: '', bathrooms: '', balconies: '', parking: '',
  areaSqft: '', floor: '', totalFloors: '', facing: '', ageOfProperty: '',
  amenities: [],
};

export default function AddPropertyPage() {
  const router = useRouter();
  const addProperty = useAppStore((state) => state.addProperty);
  const currentBroker = useAppStore((state) => state.currentBroker);
  const broker = currentBroker || MOCK_CURRENT_BROKER;
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const cities = form.state ? stateData[form.state] || [] : [];

  const set = (field: keyof FormState, value: string | boolean | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    set('amenities',
      form.amenities.includes(amenity)
        ? form.amenities.filter((a) => a !== amenity)
        : [...form.amenities, amenity]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const newId = `prop-${Date.now()}`;
    const payload = {
      id: newId,
      brokerId: currentBroker?.id || '1',
      brokerSlug: currentBroker?.slug || 'rahul-sharma',
      title: form.title,
      description: form.description,
      type: form.type as any,
      listingType: form.listingType,
      furnished: form.furnished as any,
      state: form.state,
      city: form.city,
      area: form.area,
      address: form.address,
      pinCode: form.pinCode,
      price: Number(form.price) || 0,
      negotiable: form.negotiable,
      bedrooms: Number(form.bedrooms) || 0,
      bathrooms: Number(form.bathrooms) || 0,
      balconies: Number(form.balconies) || 0,
      parking: Number(form.parking) || 0,
      areaSqft: Number(form.areaSqft) || 0,
      floor: Number(form.floor) || 0,
      totalFloors: Number(form.totalFloors) || 0,
      facing: form.facing,
      ageOfProperty: form.ageOfProperty,
      amenities: form.amenities,
      active: true,
    };

    addProperty(payload);

    await new Promise((r) => setTimeout(r, 1200)); // simulate network
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <BrokerAccessGuard state={BROKER_STATE}>
        <div className={styles.shell}>
          <BrokerSidebar broker={broker} />
          <main className={styles.main}>
            <div className={styles.successWrap}>
              <div className={styles.successIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className={styles.successTitle}>Property Listed!</h2>
              <p className={styles.successDesc}>
                Your property is now live on AAVAS and visible to all buyers.
              </p>
              <div className={styles.successActions}>
                <button className="btn btn-primary" onClick={() => router.push('/broker/my-properties')}>
                  View My Properties
                </button>
                <button className="btn btn-ghost" onClick={() => { setForm(initialForm); setSubmitted(false); }}>
                  Add Another
                </button>
              </div>
            </div>
          </main>
        </div>
      </BrokerAccessGuard>
    );
  }

  return (
    <BrokerAccessGuard state={BROKER_STATE}>
      <div className={styles.shell}>
        <BrokerSidebar broker={broker} />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <div>
              <h1 className={styles.pageTitle}>Add Property</h1>
              <p className={styles.pageSubtitle}>
                Fill in the details below. Your listing goes live instantly once submitted.
              </p>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {/* ── Section 1: Basic Information ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>01</span> Basic Information
              </h2>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="prop-title">Property Title *</label>
                <input id="prop-title" className="input" type="text"
                  placeholder="e.g. 4 BHK Sea-View Penthouse in Worli"
                  value={form.title} onChange={(e) => set('title', e.target.value)} required />
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="prop-desc">Description *</label>
                <textarea id="prop-desc" className="input" rows={5}
                  placeholder="Describe the property — highlights, features, nearby landmarks…"
                  value={form.description} onChange={(e) => set('description', e.target.value)} required />
              </div>

              <div className={styles.row3}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-type">Property Type *</label>
                  <select id="prop-type" className="input" value={form.type} onChange={(e) => set('type', e.target.value)}>
                    {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Listing Type *</label>
                  <div className={styles.togglePills}>
                    {(['Sell', 'Rent'] as const).map((t) => (
                      <button key={t} type="button"
                        className={`${styles.pill} ${form.listingType === t ? styles.pillActive : ''}`}
                        onClick={() => set('listingType', t)}>
                        {t === 'Sell' ? 'For Sale' : 'For Rent'}
                      </button>
                    ))}
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-furnished">Furnished Status *</label>
                  <select id="prop-furnished" className="input" value={form.furnished} onChange={(e) => set('furnished', e.target.value)}>
                    {FURNISHED_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* ── Section 2: Location ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>02</span> Location
              </h2>

              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-state">State *</label>
                  <select id="prop-state" className="input" value={form.state}
                    onChange={(e) => { set('state', e.target.value); set('city', ''); }} required>
                    <option value="">Select State</option>
                    {Object.keys(stateData).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-city">City *</label>
                  <select id="prop-city" className="input" value={form.city}
                    onChange={(e) => set('city', e.target.value)} disabled={!form.state} required>
                    <option value="">Select City</option>
                    {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-area">Area / Locality *</label>
                  <input id="prop-area" className="input" type="text"
                    placeholder="e.g. Worli Sea Face"
                    value={form.area} onChange={(e) => set('area', e.target.value)} required />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-pin">PIN Code *</label>
                  <input id="prop-pin" className="input" type="text"
                    placeholder="6-digit PIN"
                    value={form.pinCode} onChange={(e) => set('pinCode', e.target.value)}
                    maxLength={6} required />
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="prop-addr">Full Address *</label>
                <input id="prop-addr" className="input" type="text"
                  placeholder="Building / Society, Street, Landmark"
                  value={form.address} onChange={(e) => set('address', e.target.value)} required />
              </div>
            </div>

            {/* ── Section 3: Pricing ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>03</span> Pricing
              </h2>

              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-price">
                    {form.listingType === 'Rent' ? 'Monthly Rent (₹) *' : 'Approximate Price (₹) *'}
                  </label>
                  <input id="prop-price" className="input" type="number"
                    placeholder={form.listingType === 'Rent' ? 'e.g. 150000' : 'e.g. 28500000'}
                    value={form.price} onChange={(e) => set('price', e.target.value)}
                    min="0" required />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Negotiable</label>
                  <div className={styles.toggleWrap}>
                    <button
                      type="button"
                      className={`${styles.toggle} ${form.negotiable ? styles.toggleOn : ''}`}
                      onClick={() => set('negotiable', !form.negotiable)}
                      aria-pressed={form.negotiable}>
                      <span className={styles.toggleThumb} />
                    </button>
                    <span className={styles.toggleLabel}>{form.negotiable ? 'Price is negotiable' : 'Fixed price'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Section 4: Property Details ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>04</span> Property Details
              </h2>

              <div className={styles.detailGrid}>
                {[
                  { id: 'prop-beds', label: 'Bedrooms *', field: 'bedrooms' as const, placeholder: 'e.g. 3' },
                  { id: 'prop-baths', label: 'Bathrooms *', field: 'bathrooms' as const, placeholder: 'e.g. 3' },
                  { id: 'prop-balc', label: 'Balconies', field: 'balconies' as const, placeholder: 'e.g. 2' },
                  { id: 'prop-park', label: 'Parking', field: 'parking' as const, placeholder: 'e.g. 2' },
                  { id: 'prop-sqft', label: 'Area (sq.ft) *', field: 'areaSqft' as const, placeholder: 'e.g. 2400' },
                  { id: 'prop-floor', label: 'Floor', field: 'floor' as const, placeholder: 'e.g. 12' },
                  { id: 'prop-tfloor', label: 'Total Floors', field: 'totalFloors' as const, placeholder: 'e.g. 25' },
                ].map(({ id, label, field, placeholder }) => (
                  <div key={id} className={styles.field}>
                    <label className={styles.label} htmlFor={id}>{label}</label>
                    <input id={id} className="input" type="number" placeholder={placeholder}
                      value={form[field] as string}
                      onChange={(e) => set(field, e.target.value)} min="0" />
                  </div>
                ))}

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-facing">Facing</label>
                  <select id="prop-facing" className="input" value={form.facing} onChange={(e) => set('facing', e.target.value)}>
                    <option value="">Select</option>
                    {FACING_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-age">Age of Property</label>
                  <select id="prop-age" className="input" value={form.ageOfProperty} onChange={(e) => set('ageOfProperty', e.target.value)}>
                    <option value="">Select</option>
                    {AGE_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* ── Section 5: Amenities ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>05</span> Amenities
              </h2>
              <div className={styles.amenityGrid}>
                {AMENITY_OPTIONS.map((a) => (
                  <button key={a} type="button"
                    className={`${styles.amenityChip} ${form.amenities.includes(a) ? styles.amenityActive : ''}`}
                    onClick={() => toggleAmenity(a)}>
                    {form.amenities.includes(a) && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    )}
                    {a}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Section 6: Media ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>06</span> Media
              </h2>

              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-cover">Cover Image *</label>
                  <label htmlFor="prop-cover" className={styles.uploadZone}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span>Upload Cover Image</span>
                    <span className={styles.uploadHint}>JPG, PNG up to 10MB</span>
                    <input
                      id="prop-images"
                      type="file"
                      accept="image/*"
                      multiple
                      className={styles.hiddenInput}
                      onChange={(e) => {
                        const files = e.target.files;

                        if (files && files.length > 7) {
                          alert("You can upload a maximum of 8 images.");
                          e.target.value = "";
                          return;
                        }

                        // TODO: Handle uploaded images here later
                      }}
                    />
                  </label>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="prop-images">Additional Photos</label>
                  <label htmlFor="prop-images" className={styles.uploadZone}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                      <line x1="4" y1="22" x2="4" y2="15" />
                    </svg>
                    <span>Upload Multiple Photos</span>
                    <span className={styles.uploadHint}>Select up to 7 images</span>
                    <input id="prop-images" type="file" accept="image/*" multiple className={styles.hiddenInput} />
                  </label>
                </div>
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="prop-video">Video Link (optional)</label>
                <input id="prop-video" className="input" type="url"
                  placeholder="https://youtube.com/... or drive link" />
              </div>
            </div>

            {/* ── Broker info (auto-filled, read-only) ── */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>07</span> Listed By
              </h2>
              <div className={styles.brokerPreview}>
                <div className={styles.brokerPreviewAvatar}>
                  {broker.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)}
                </div>
                <div className={styles.brokerPreviewInfo}>
                  <div className={styles.brokerPreviewName}>{broker.name}</div>
                  <div className={styles.brokerPreviewId}>{broker.brokerId}</div>
                  <div className={styles.brokerPreviewContact}>{broker.phone} · {broker.city}</div>
                </div>
                <div className={styles.brokerPreviewBadge}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="11" height="11">
                    <path d="M9 12l2 2 4-4M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Auto-filled from your profile
                </div>
              </div>
            </div>

            <div className={styles.submitRow}>
              <p className={styles.submitNote}>
                By submitting, your property will be <strong>immediately live</strong> on AAVAS — no review needed.
              </p>
              <button className={`btn btn-primary ${styles.submitBtn}`} type="submit" disabled={submitting}>
                {submitting ? 'Publishing…' : 'Publish Property'}
              </button>
            </div>
          </form>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
