'use client';
import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import styles from './edit-property.module.css';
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

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function EditPropertyPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();

  const properties = useAppStore((state) => state.properties);
  const editProperty = useAppStore((state) => state.editProperty);
  const currentBroker = useAppStore((state) => state.currentBroker);

  const property = properties.find((p) => p.id === id);

  const [form, setForm] = useState({
    title: property?.title ?? '',
    description: property?.description ?? '',
    type: property?.type ?? 'Apartment',
    listingType: property?.listingType ?? 'Sell',
    furnished: property?.furnished ?? 'Semi-Furnished',
    state: property?.state ?? '',
    city: property?.city ?? '',
    area: property?.area ?? '',
    address: property?.address ?? '',
    pinCode: property?.pinCode ?? '',
    price: property ? String(property.price) : '',
    negotiable: property?.negotiable ?? false,
    bedrooms: property ? String(property.bedrooms) : '',
    bathrooms: property ? String(property.bathrooms) : '',
    balconies: property ? String(property.balconies) : '',
    parking: property ? String(property.parking) : '',
    areaSqft: property ? String(property.areaSqft) : '',
    floor: property ? String(property.floor) : '',
    totalFloors: property ? String(property.totalFloors) : '',
    facing: property?.facing ?? '',
    ageOfProperty: property?.ageOfProperty ?? '',
    amenities: property?.amenities ?? [],
  });

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const cities = form.state ? stateData[form.state] || [] : [];

  const set = (field: string, value: string | boolean | string[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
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
    if (!property) return;
    setSaving(true);

    const updatedProp = {
      ...property,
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
    };

    editProperty(updatedProp);

    await new Promise((r) => setTimeout(r, 900));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!property) {
    return (
      <BrokerAccessGuard state={BROKER_STATE}>
        <div className={styles.shell}>
          <BrokerSidebar broker={currentBroker || MOCK_CURRENT_BROKER} />
          <main className={styles.main}>
            <div className={styles.notFound}>
              <p>Property not found.</p>
              <button className="btn btn-ghost btn-sm" onClick={() => router.back()}>← Go Back</button>
            </div>
          </main>
        </div>
      </BrokerAccessGuard>
    );
  }

  return (
    <BrokerAccessGuard state={BROKER_STATE}>
      <div className={styles.shell}>
        <BrokerSidebar broker={currentBroker || MOCK_CURRENT_BROKER} />

        <main className={styles.main}>
          <div className={styles.topBar}>
            <div>
              <button className={styles.backBtn} onClick={() => router.back()}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
                My Properties
              </button>
              <h1 className={styles.pageTitle}>Edit Property</h1>
              <p className={styles.pageSubtitle}>{property.title}</p>
            </div>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {/* Basic Info */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>01</span> Basic Information
              </h2>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="edit-title">Property Title *</label>
                <input id="edit-title" className="input" type="text"
                  value={form.title} onChange={(e) => set('title', e.target.value)} required />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="edit-desc">Description *</label>
                <textarea id="edit-desc" className="input" rows={5}
                  value={form.description} onChange={(e) => set('description', e.target.value)} required />
              </div>
              <div className={styles.row3}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-type">Property Type</label>
                  <select id="edit-type" className="input" value={form.type} onChange={(e) => set('type', e.target.value)}>
                    {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Listing Type</label>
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
                  <label className={styles.label} htmlFor="edit-furnished">Furnished</label>
                  <select id="edit-furnished" className="input" value={form.furnished} onChange={(e) => set('furnished', e.target.value)}>
                    {FURNISHED_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}><span className={styles.sectionNum}>02</span> Location</h2>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-state">State</label>
                  <select id="edit-state" className="input" value={form.state}
                    onChange={(e) => { set('state', e.target.value); set('city', ''); }}>
                    <option value="">Select State</option>
                    {Object.keys(stateData).map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-city">City</label>
                  <select id="edit-city" className="input" value={form.city}
                    onChange={(e) => set('city', e.target.value)} disabled={!form.state}>
                    <option value="">Select City</option>
                    {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-area">Area</label>
                  <input id="edit-area" className="input" type="text" value={form.area} onChange={(e) => set('area', e.target.value)} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-pin">PIN Code</label>
                  <input id="edit-pin" className="input" type="text" value={form.pinCode} onChange={(e) => set('pinCode', e.target.value)} maxLength={6} />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="edit-addr">Full Address</label>
                <input id="edit-addr" className="input" type="text" value={form.address} onChange={(e) => set('address', e.target.value)} />
              </div>
            </div>

            {/* Pricing */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}><span className={styles.sectionNum}>03</span> Pricing</h2>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-price">Price (₹)</label>
                  <input id="edit-price" className="input" type="number" value={form.price} onChange={(e) => set('price', e.target.value)} min="0" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Negotiable</label>
                  <div className={styles.toggleWrap}>
                    <button type="button" className={`${styles.toggle} ${form.negotiable ? styles.toggleOn : ''}`}
                      onClick={() => set('negotiable', !form.negotiable)}>
                      <span className={styles.toggleThumb} />
                    </button>
                    <span className={styles.toggleLabel}>{form.negotiable ? 'Negotiable' : 'Fixed'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}><span className={styles.sectionNum}>04</span> Property Details</h2>
              <div className={styles.detailGrid}>
                {([
                  ['edit-beds', 'Bedrooms', 'bedrooms'],
                  ['edit-baths', 'Bathrooms', 'bathrooms'],
                  ['edit-balc', 'Balconies', 'balconies'],
                  ['edit-park', 'Parking', 'parking'],
                  ['edit-sqft', 'Area (sq.ft)', 'areaSqft'],
                  ['edit-floor', 'Floor', 'floor'],
                  ['edit-tfloor', 'Total Floors', 'totalFloors'],
                ] as [string, string, string][]).map(([id, label, field]) => (
                  <div key={id} className={styles.field}>
                    <label className={styles.label} htmlFor={id}>{label}</label>
                    <input id={id} className="input" type="number"
                      value={form[field as keyof typeof form] as string}
                      onChange={(e) => set(field, e.target.value)} min="0" />
                  </div>
                ))}
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-facing">Facing</label>
                  <select id="edit-facing" className="input" value={form.facing} onChange={(e) => set('facing', e.target.value)}>
                    <option value="">Select</option>
                    {FACING_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="edit-age">Age</label>
                  <select id="edit-age" className="input" value={form.ageOfProperty} onChange={(e) => set('ageOfProperty', e.target.value)}>
                    <option value="">Select</option>
                    {AGE_OPTIONS.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}><span className={styles.sectionNum}>05</span> Amenities</h2>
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

            <div className={styles.submitRow}>
              {saved && (
                <span className={styles.savedMsg}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="15" height="15">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Changes saved — listing is live
                </span>
              )}
              <div className={styles.submitBtns}>
                <button className="btn btn-ghost" type="button" onClick={() => router.back()}>
                  Cancel
                </button>
                <button className="btn btn-primary" type="submit" disabled={saving}>
                  {saving ? 'Saving…' : 'Save Changes'}
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </BrokerAccessGuard>
  );
}
