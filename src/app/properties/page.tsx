'use client';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import styles from './properties.module.css';

const stateData: Record<string, Record<string, string[]>> = {
  Maharashtra: {
    Mumbai: ['Worli', 'Bandra', 'Juhu', 'Malabar Hill', 'Powai', 'Andheri', 'Dadar'],
    Pune: ['Koregaon Park', 'Wakad', 'Baner', 'Kothrud', 'Kalyani Nagar'],
    Nagpur: ['Dharampeth', 'Civil Lines', 'Sadar'],
  },
  Karnataka: {
    Bengaluru: ['Whitefield', 'Koramangala', 'Indiranagar', 'HSR Layout', 'Jayanagar'],
    Mysuru: ['Jayalakshmipuram', 'Kuvempunagar', 'Vijayanagar'],
  },
  'Delhi NCR': {
    'New Delhi': ['Lutyens Delhi', 'Vasant Vihar', 'Greater Kailash', 'Dwarka'],
    Gurugram: ['DLF Phase 1', 'Sector 42', 'Golf Course Road', 'Sohna Road'],
    Noida: ['Sector 18', 'Sector 62', 'Expressway'],
  },
  'Tamil Nadu': {
    Chennai: ['Boat Club Road', 'Adyar', 'Anna Nagar', 'Nungambakkam', 'Mylapore'],
    Coimbatore: ['RS Puram', 'Peelamedu', 'Saibaba Colony'],
  },
  Telangana: {
    Hyderabad: ['Jubilee Hills', 'Banjara Hills', 'Madhapur', 'Gachibowli', 'Kondapur'],
    Warangal: ['Hanamkonda', 'Kazipet'],
  },
  Rajasthan: {
    Jaipur: ['C-Scheme', 'Malviya Nagar', 'Vaishali Nagar', 'Mansarovar'],
    Udaipur: ['Fatehsagar', 'Sukhadia Circle', 'Hiran Magri'],
  },
  Gujarat: {
    Ahmedabad: ['Prahladnagar', 'Bodakdev', 'Satellite', 'Vastrapur'],
    Surat: ['Vesu', 'Adajan', 'Althan'],
  },
  'West Bengal': {
    Kolkata: ['Park Street', 'Ballygunge', 'Salt Lake', 'New Town', 'Alipore'],
  },
};

const featuredProperties = [
  { title: '4 BHK Sea-View Penthouse', location: 'Worli, Mumbai', state: 'Maharashtra', city: 'Mumbai', area: 'Worli', type: 'Penthouse', status: 'Ready', listingType: 'Sell', broker: 'Rahul Mehta', bhk: 4, sqft: '4,200 sqft', gradient: 'linear-gradient(135deg, #1a3a2a 0%, #0e1a15 100%)' },
  { title: '3 BHK Premium Villa', location: 'Whitefield, Bengaluru', state: 'Karnataka', city: 'Bengaluru', area: 'Whitefield', type: 'Villa', status: 'Ready', listingType: 'Sell', broker: 'Priya Sharma', bhk: 3, sqft: '3,800 sqft', gradient: 'linear-gradient(135deg, #1a2a3a 0%, #0e1419 100%)' },
  { title: '5 BHK Golf Estate', location: 'DLF Golf Links, Gurugram', state: 'Delhi NCR', city: 'Gurugram', area: 'Golf Course Road', type: 'Estate', status: 'Under Construction', listingType: 'Sell', broker: 'Arjun Nair', bhk: 5, sqft: '6,100 sqft', gradient: 'linear-gradient(135deg, #2a1a3a 0%, #180e1e 100%)' },
  { title: '3 BHK Sky Apartment', location: 'Jubilee Hills, Hyderabad', state: 'Telangana', city: 'Hyderabad', area: 'Jubilee Hills', type: 'Apartment', status: 'Ready', listingType: 'Rent', broker: 'Divya Kapoor', bhk: 3, sqft: '2,600 sqft', gradient: 'linear-gradient(135deg, #3a2a1a 0%, #1a130e 100%)' },
  { title: '4 BHK Marina Residence', location: 'Boat Club Road, Chennai', state: 'Tamil Nadu', city: 'Chennai', area: 'Boat Club Road', type: 'Apartment', status: 'Ready', listingType: 'Rent', broker: 'Sanjay Reddy', bhk: 4, sqft: '3,200 sqft', gradient: 'linear-gradient(135deg, #1a3a3a 0%, #0e1a1a 100%)' },
  { title: '6 BHK Heritage Bungalow', location: 'Malabar Hill, Mumbai', state: 'Maharashtra', city: 'Mumbai', area: 'Malabar Hill', type: 'Estate', status: 'Ready', listingType: 'Sell', broker: 'Rahul Mehta', bhk: 6, sqft: '8,400 sqft', gradient: 'linear-gradient(135deg, #2a3a1a 0%, #141a0e 100%)' },
  { title: '2 BHK Luxury Apartment', location: 'Koramangala, Bengaluru', state: 'Karnataka', city: 'Bengaluru', area: 'Koramangala', type: 'Apartment', status: 'Ready', listingType: 'Rent', broker: 'Priya Sharma', bhk: 2, sqft: '1,800 sqft', gradient: 'linear-gradient(135deg, #1a2a2a 0%, #0e1515 100%)' },
  { title: '4 BHK C-Scheme Bungalow', location: 'C-Scheme, Jaipur', state: 'Rajasthan', city: 'Jaipur', area: 'C-Scheme', type: 'Villa', status: 'Ready', listingType: 'Sell', broker: 'Meera Joshi', bhk: 4, sqft: '4,800 sqft', gradient: 'linear-gradient(135deg, #3a2a1a 0%, #1e150e 100%)' },
  { title: '3 BHK Satellite Heights', location: 'Satellite, Ahmedabad', state: 'Gujarat', city: 'Ahmedabad', area: 'Satellite', type: 'Apartment', status: 'Ready', listingType: 'Rent', broker: 'Anjali Patel', bhk: 3, sqft: '2,200 sqft', gradient: 'linear-gradient(135deg, #2a1a1a 0%, #160e0e 100%)' },
];

export default function PropertiesPage() {
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [listingType, setListingType] = useState<'All' | 'Sell' | 'Rent'>('All');

  const states = Object.keys(stateData);
  const cities = selectedState ? Object.keys(stateData[selectedState]) : [];
  const areas = selectedState && selectedCity ? stateData[selectedState][selectedCity] || [] : [];

  const handleStateChange = (s: string) => {
    setSelectedState(s);
    setSelectedCity('');
    setSelectedArea('');
  };
  const handleCityChange = (c: string) => {
    setSelectedCity(c);
    setSelectedArea('');
  };

  const filtered = useMemo(() => {
    return featuredProperties.filter((p) => {
      if (selectedState && p.state !== selectedState) return false;
      if (selectedCity && p.city !== selectedCity) return false;
      if (selectedArea && p.area !== selectedArea) return false;
      if (listingType !== 'All' && p.listingType !== listingType) return false;
      return true;
    });
  }, [selectedState, selectedCity, selectedArea, listingType]);

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.hero}>
        <div className="container">
          <p className="text-eyebrow" style={{ marginBottom: 20, display: 'block' }}>All of India</p>
          <h1 className={`text-display-lg ${styles.title}`}>
            Explore <span className="text-gradient">Properties</span>
          </h1>
          <p className={styles.desc}>
            Filter by location and listing type to discover your perfect property.
          </p>

          {/* Filters */}
          <div className={styles.filtersWrap}>
            {/* Sell / Rent Toggle */}
            <div className={styles.toggleGroup}>
              {(['All', 'Sell', 'Rent'] as const).map((t) => (
                <button
                  key={t}
                  className={`${styles.toggleBtn} ${listingType === t ? styles.toggleActive : ''}`}
                  onClick={() => setListingType(t)}
                >
                  {t === 'All' ? 'All Listings' : t === 'Sell' ? 'For Sale' : 'For Rent'}
                </button>
              ))}
            </div>

            {/* Dropdowns */}
            <div className={styles.dropdownRow}>
              <div className={styles.dropdownWrap}>
                <label className={styles.dropdownLabel}>State</label>
                <select
                  className={styles.dropdown}
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  aria-label="Select state"
                >
                  <option value="">Any State</option>
                  {states.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className={styles.dropdownWrap}>
                <label className={styles.dropdownLabel}>City <span className={styles.optional}>(optional)</span></label>
                <select
                  className={styles.dropdown}
                  value={selectedCity}
                  onChange={(e) => handleCityChange(e.target.value)}
                  disabled={!selectedState}
                  aria-label="Select city"
                >
                  <option value="">Any City</option>
                  {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className={styles.dropdownWrap}>
                <label className={styles.dropdownLabel}>Area <span className={styles.optional}>(optional)</span></label>
                <select
                  className={styles.dropdown}
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  disabled={!selectedCity}
                  aria-label="Select area"
                >
                  <option value="">Any Area</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className={`section ${styles.grid}`}>
        <div className="container">
          <div className={styles.gridHeader}>
            <h2 className={`text-display-md ${styles.gridTitle}`}>Featured Properties</h2>
            <span className={styles.resultCount}>{filtered.length} propert{filtered.length === 1 ? 'y' : 'ies'} found</span>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>⊘</div>
              <p className={styles.emptyMsg}>No properties match your filters.</p>
              <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedState(''); setSelectedCity(''); setSelectedArea(''); setListingType('All'); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className={styles.propGrid}>
              {filtered.map((p, idx) => (
                <Link href={`/properties/prop-${idx + 1}`} key={p.title} className={styles.propCard}>
                  <div className={styles.propImage} style={{ background: p.gradient }} aria-hidden="true">
                    <div className={styles.propImageOverlay} />
                    <div className={styles.propBadges}>
                      <span className={`tag ${p.status === 'Ready' ? 'tag-green' : 'tag-mist'}`}>{p.status}</span>
                      <span className={`tag ${p.listingType === 'Sell' ? styles.tagSell : styles.tagRent}`}>
                        {p.listingType === 'Sell' ? 'For Sale' : 'For Rent'}
                      </span>
                    </div>
                  </div>
                  <div className={styles.propBody}>
                    <div className={styles.propType}>{p.type} · {p.sqft}</div>
                    <div className={styles.propTitle}>{p.title}</div>
                    <div className={styles.propLocation}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
                        <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                      {p.location}
                    </div>
                    <div className={styles.propFooter}>
                      <div className={styles.propBroker}>
                        <div className={styles.propBrokerAvatar}>{p.broker[0]}</div>
                        {p.broker}
                      </div>
                      <div className={styles.propBhk}>{p.bhk} BHK</div>
                    </div>
                    <div className={styles.propCta}>
                      <button className="btn btn-ghost btn-sm" onClick={(e) => e.preventDefault()}>View Details</button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
