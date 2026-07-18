'use client';
import { useState, useMemo, useRef, useCallback } from 'react';
import Link from 'next/link';
import styles from './brokers.module.css';

// ─── Backend-ready interfaces (easy to swap with Supabase later) ────────────
export interface Broker {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  specialty: string;
  listings: number;
  rating: number;
  reviews: number;
  experience: string;
  languages: string[];
  initials: string;
}

export interface CityCard {
  name: string;
  state: string;
  brokerCount: number;
  gradient: string;
}

export interface RegistrationForm {
  name: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  rera: string;
  experience: string;
  specialty: string;
}

// ─── Mock data (modular — swap with API call later) ─────────────────────────
const stateData: Record<string, string[]> = {
  Maharashtra:   ['Mumbai', 'Pune', 'Nagpur'],
  Karnataka:     ['Bengaluru', 'Mysuru'],
  'Delhi NCR':   ['New Delhi', 'Gurugram', 'Noida'],
  'Tamil Nadu':  ['Chennai', 'Coimbatore'],
  Telangana:     ['Hyderabad', 'Warangal'],
  Rajasthan:     ['Jaipur', 'Udaipur'],
  Gujarat:       ['Ahmedabad', 'Surat'],
  'West Bengal': ['Kolkata'],
};

const allBrokers: Broker[] = [
  { id:'1', slug:'rahul-mehta',    name:'Rahul Mehta',    city:'Mumbai',    state:'Maharashtra',   specialty:'Luxury Residential',      listings:48, rating:4.9, reviews:96,  experience:'12 yrs', languages:['English','Hindi','Marathi'],  initials:'RM' },
  { id:'2', slug:'priya-sharma',   name:'Priya Sharma',   city:'Bengaluru', state:'Karnataka',     specialty:'Premium Apartments',      listings:36, rating:4.8, reviews:72,  experience:'8 yrs',  languages:['English','Kannada','Hindi'],  initials:'PS' },
  { id:'3', slug:'arjun-nair',     name:'Arjun Nair',     city:'Gurugram',  state:'Delhi NCR',     specialty:'Villas & Estates',        listings:52, rating:4.9, reviews:108, experience:'15 yrs', languages:['English','Hindi','Malayalam'], initials:'AN' },
  { id:'4', slug:'divya-kapoor',   name:'Divya Kapoor',   city:'Hyderabad', state:'Telangana',     specialty:'Penthouses',              listings:29, rating:4.7, reviews:58,  experience:'6 yrs',  languages:['English','Telugu','Hindi'],   initials:'DK' },
  { id:'5', slug:'sanjay-reddy',   name:'Sanjay Reddy',   city:'Chennai',   state:'Tamil Nadu',    specialty:'Sea-facing Homes',        listings:41, rating:4.8, reviews:83,  experience:'10 yrs', languages:['English','Tamil','Telugu'],   initials:'SR' },
  { id:'6', slug:'meera-joshi',    name:'Meera Joshi',    city:'Pune',      state:'Maharashtra',   specialty:'Gated Communities',       listings:33, rating:4.7, reviews:64,  experience:'7 yrs',  languages:['English','Hindi','Marathi'],  initials:'MJ' },
  { id:'7', slug:'vikram-bose',    name:'Vikram Bose',    city:'Kolkata',   state:'West Bengal',   specialty:'Heritage Properties',     listings:27, rating:4.8, reviews:54,  experience:'9 yrs',  languages:['English','Bengali','Hindi'],  initials:'VB' },
  { id:'8', slug:'anjali-patel',   name:'Anjali Patel',   city:'Ahmedabad', state:'Gujarat',       specialty:'Commercial & Residential',listings:38, rating:4.6, reviews:77,  experience:'11 yrs', languages:['English','Gujarati','Hindi'], initials:'AP' },
  { id:'9', slug:'karan-singh',    name:'Karan Singh',    city:'Jaipur',    state:'Rajasthan',     specialty:'Luxury Bungalows',        listings:22, rating:4.7, reviews:45,  experience:'5 yrs',  languages:['English','Hindi','Rajasthani'], initials:'KS' },
  { id:'10',slug:'neha-gupta',     name:'Neha Gupta',     city:'Noida',     state:'Delhi NCR',     specialty:'High-rise Apartments',    listings:31, rating:4.6, reviews:62,  experience:'7 yrs',  languages:['English','Hindi'],            initials:'NG' },
  { id:'11',slug:'ravi-kumar',     name:'Ravi Kumar',     city:'Mumbai',    state:'Maharashtra',   specialty:'Sea-view Properties',     listings:44, rating:4.8, reviews:88,  experience:'13 yrs', languages:['English','Hindi','Marathi'],  initials:'RK' },
  { id:'12',slug:'sunita-rao',     name:'Sunita Rao',     city:'Bengaluru', state:'Karnataka',     specialty:'Tech Corridor Homes',     listings:28, rating:4.7, reviews:56,  experience:'6 yrs',  languages:['English','Kannada','Telugu'],  initials:'SR' },
];

const popularCities: CityCard[] = [
  { name:'Mumbai',    state:'Maharashtra', brokerCount:3, gradient:'linear-gradient(135deg,#1a3a2a,#0e1a15)' },
  { name:'Delhi',     state:'Delhi NCR',   brokerCount:2, gradient:'linear-gradient(135deg,#2a1a3a,#180e1e)' },
  { name:'Bengaluru', state:'Karnataka',   brokerCount:2, gradient:'linear-gradient(135deg,#1a2a3a,#0e1419)' },
  { name:'Hyderabad', state:'Telangana',   brokerCount:1, gradient:'linear-gradient(135deg,#3a2a1a,#1a130e)' },
  { name:'Pune',      state:'Maharashtra', brokerCount:1, gradient:'linear-gradient(135deg,#1a3a3a,#0e1a1a)' },
  { name:'Ahmedabad', state:'Gujarat',     brokerCount:1, gradient:'linear-gradient(135deg,#2a1a1a,#160e0e)' },
  { name:'Chennai',   state:'Tamil Nadu',  brokerCount:1, gradient:'linear-gradient(135deg,#3a3a1a,#1a1a0e)' },
  { name:'Kolkata',   state:'West Bengal', brokerCount:1, gradient:'linear-gradient(135deg,#1a2a1a,#0e150e)' },
  { name:'Jaipur',    state:'Rajasthan',   brokerCount:1, gradient:'linear-gradient(135deg,#3a2a1a,#1e150e)' },
];

// ─── Filtering logic (modular, backend-ready) ────────────────────────────────
function filterBrokers(brokers: Broker[], state: string, city: string): Broker[] {
  return brokers.filter((b) => {
    if (state && b.state !== state) return false;
    if (city && b.city !== city) return false;
    return true;
  });
}

const topBrokers = [...allBrokers].sort((a, b) => b.listings - a.listings).slice(0, 6);

// ─── Location helpers (GPS auto-detect → state/city match) ──────────────────
function findStateForCity(cityName: string): string | null {
  const lower = cityName.toLowerCase();
  for (const [state, cities] of Object.entries(stateData)) {
    if (cities.some(c => c.toLowerCase() === lower)) return state;
  }
  return null;
}

// Fallback mapping for when reverse-geocoding returns a state/region name
// that doesn't exactly match one of our city-level keys (e.g. Delhi/NCR area)
const stateAliasMap: Record<string, string> = {
  'delhi': 'Delhi NCR',
  'nct of delhi': 'Delhi NCR',
  'national capital territory of delhi': 'Delhi NCR',
  'haryana': 'Delhi NCR',
  'uttar pradesh': 'Delhi NCR',
  'maharashtra': 'Maharashtra',
  'karnataka': 'Karnataka',
  'tamil nadu': 'Tamil Nadu',
  'telangana': 'Telangana',
  'rajasthan': 'Rajasthan',
  'gujarat': 'Gujarat',
  'west bengal': 'West Bengal',
};

// ─── Sub-components ──────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className={styles.stars}>
      {[1,2,3,4,5].map(i => (
        <svg key={i} viewBox="0 0 24 24" width="12" height="12" fill={i <= Math.round(rating) ? '#F5A623' : 'none'} stroke="#F5A623" strokeWidth="1.5">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
      <span className={styles.ratingNum}>{rating}</span>
    </div>
  );
}

function VerifiedBadge() {
  return (
    <div className={styles.badge}>
      <svg viewBox="0 0 24 24" fill="none" stroke="#4CC98A" strokeWidth="2.5" width="10" height="10">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      Verified
    </div>
  );
}

function BrokerCard({ broker, onContact }: { broker: Broker; onContact?: () => void }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.avatarWrap}>
          <div className={styles.avatar}>{broker.initials}</div>
          <div className={styles.avatarGlow} />
        </div>
        <VerifiedBadge />
      </div>

      <div className={styles.cardBody}>
        <div className={styles.name}>{broker.name}</div>
        <div className={styles.location}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="12" height="12">
            <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          {broker.city}, {broker.state}
        </div>
        <div className={styles.specialty}>{broker.specialty}</div>

        <div className={styles.tags}>
          <span className={styles.tag}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="11" height="11">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {broker.experience}
          </span>
          {broker.languages.slice(0, 2).map(l => (
            <span key={l} className={styles.tag}>{l}</span>
          ))}
          {broker.languages.length > 2 && <span className={styles.tag}>+{broker.languages.length - 2}</span>}
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statVal}>{broker.listings}</span>
          <span className={styles.statLbl}>Listings</span>
        </div>
        <div className={styles.stat}>
          <StarRating rating={broker.rating} />
          <span className={styles.statLbl}>Rating</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statVal}>{broker.reviews}</span>
          <span className={styles.statLbl}>Reviews</span>
        </div>
      </div>

      <div className={styles.cardActions}>
        <Link href={`/brokers/${broker.slug}`} className={styles.viewBtn}>View Profile</Link>
        <button className={styles.contactBtn} onClick={onContact}>Contact Broker</button>
      </div>
    </div>
  );
}

function TopBrokerCard({ broker, rank }: { broker: Broker; rank: number }) {
  const isTop = rank === 1;
  return (
    <Link href={`/brokers/${broker.slug}`} className={`${styles.topCard} ${isTop ? styles.topCardFirst : ''}`}>
      {isTop && <div className={styles.topRibbon}>Top Performer</div>}
      <div className={styles.topCardHead}>
        <div className={styles.topRankBadge}>🏆 #{rank}</div>
        <VerifiedBadge />
      </div>
      <div className={styles.topAvatarWrap}>
        <div className={styles.topAvatar}>{broker.initials}</div>
      </div>
      <div className={styles.topInfo}>
        <div className={styles.name}>{broker.name}</div>
        <div className={styles.location}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="11" height="11">
            <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
          {broker.city}, {broker.state}
        </div>
        <div className={styles.specialty}>{broker.specialty}</div>
        <div className={styles.tags} style={{marginTop:8}}>
          <span className={styles.tag}>{broker.experience}</span>
        </div>
      </div>
      <div className={styles.topStats}>
        <div className={styles.topStat}>
          <span className={styles.statVal}>{broker.listings}</span>
          <span className={styles.statLbl}>Listings</span>
        </div>
        <div className={styles.topStat}>
          <span className={styles.statVal}>{broker.rating}</span>
          <span className={styles.statLbl}>Rating</span>
        </div>
        <div className={styles.topStat}>
          <span className={styles.statVal}>{broker.reviews}</span>
          <span className={styles.statLbl}>Reviews</span>
        </div>
      </div>
      <div className={styles.topCardActions}>
        <span className={styles.viewBtn}>View Profile</span>
        <span className={styles.contactBtn}>Contact</span>
      </div>
    </Link>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeletonHead}>
        <div className={`${styles.skeletonCircle} ${styles.shimmer}`} />
        <div className={`${styles.skeletonBadge} ${styles.shimmer}`} />
      </div>
      <div className={`${styles.skeletonLine} ${styles.skeletonLineLg} ${styles.shimmer}`} />
      <div className={`${styles.skeletonLine} ${styles.shimmer}`} />
      <div className={`${styles.skeletonLine} ${styles.skeletonLineSm} ${styles.shimmer}`} />
      <div className={styles.skeletonStats}>
        {[1,2,3].map(i => <div key={i} className={`${styles.skeletonStat} ${styles.shimmer}`} />)}
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function BrokersPage() {
  const [searchState, setSearchState] = useState('');
  const [searchCity, setSearchCity]   = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading]     = useState(false);
  const [showForm, setShowForm]       = useState(false);
  const [submitted, setSubmitted]     = useState(false);
  const [formData, setFormData]       = useState<RegistrationForm>({
    name:'', email:'', phone:'', city:'', state:'', rera:'', experience:'', specialty:''
  });

  // ── Location detection state ──
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  const resultsRef = useRef<HTMLDivElement>(null);

  const cities = searchState ? stateData[searchState] || [] : [];

  const handleStateChange = (s: string) => {
    setSearchState(s);
    setSearchCity('');
  };

  // Shared transition used by manual search, city clicks, and GPS detection
  const runSearchTransition = useCallback(() => {
    setIsLoading(true);
    setHasSearched(false);
    setTimeout(() => {
      setIsLoading(false);
      setHasSearched(true);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }, 800);
  }, []);

  const handleSearch = useCallback(() => {
    if (!searchState) return;
    runSearchTransition();
  }, [searchState, runSearchTransition]);

  const handleCityClick = (city: CityCard) => {
    // Find the matching state key
    const stateKey = Object.keys(stateData).find(s => stateData[s].includes(city.name)) || city.state;
    setSearchState(stateKey);
    setSearchCity(city.name);
    runSearchTransition();
  };

  // ── GPS auto-detect: ask permission, reverse-geocode, auto-select state/city ──
  const detectLocation = useCallback(() => {
    setLocationError('');

    if (!('geolocation' in navigator)) {
      setLocationError("Location isn't supported by your browser.");
      return;
    }

    setIsDetectingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
            { headers: { 'Accept-Language': 'en' } }
          );
          const data = await res.json();
          const address = data.address || {};
          const detectedCity: string =
            address.city || address.town || address.county || address.suburb || '';
          const detectedState: string = (address.state || '').toLowerCase();

          let matchedState = detectedCity ? findStateForCity(detectedCity) : null;
          let matchedCity = '';

          if (matchedState) {
            matchedCity =
              stateData[matchedState].find(
                c => c.toLowerCase() === detectedCity.toLowerCase()
              ) || '';
          } else if (stateAliasMap[detectedState]) {
            matchedState = stateAliasMap[detectedState];
          }

          setIsDetectingLocation(false);

          if (matchedState) {
            setSearchState(matchedState);
            setSearchCity(matchedCity);
            runSearchTransition();
          } else {
            setLocationError(
              `We don't have brokers listed in ${detectedCity || 'your area'} yet — try selecting manually.`
            );
          }
        } catch {
          setIsDetectingLocation(false);
          setLocationError("Couldn't determine your location. Please select manually.");
        }
      },
      (error) => {
        setIsDetectingLocation(false);
        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? 'Location permission denied. Please select manually.'
            : "Couldn't access your location. Please select manually."
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  }, [runSearchTransition]);

  const clearSearch = () => {
    setSearchState('');
    setSearchCity('');
    setHasSearched(false);
    setLocationError('');
  };

  const filteredBrokers = useMemo(
    () => filterBrokers(allBrokers, searchState, searchCity),
    [searchState, searchCity]
  );

  const handleFormChange = (field: keyof RegistrationForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const locationLabel = searchCity
    ? `${searchCity}, ${searchState}`
    : searchState;

  return (
    <div className={styles.page}>

      {/* ── 1. Hero ── */}
      <div className={styles.hero}>
        <div className="container">
          <p className="text-eyebrow" style={{ marginBottom:12, display:'block' }}>Verified Professionals</p>
          <h1 className={`text-display-lg ${styles.heroTitle}`}>
            Find a <span className="text-gradient">Broker</span>
          </h1>
          <p className={styles.heroDesc}>
            Connect with RERA-registered, verified real estate brokers across India.
            Every broker is personally vetted and rated by real clients.
          </p>
        </div>
      </div>

      {/* ── 2. Search Section (always visible) ── */}
      <div className={styles.searchSection}>
        <div className="container">
          <div className={styles.searchCard}>
            <div className={styles.searchHeader}>
              <p className={styles.searchEyebrow} style={{ marginBottom: 0 }}>Search Brokers</p>
              <button
                type="button"
                className={styles.locationBtn}
                onClick={detectLocation}
                disabled={isDetectingLocation}
              >
                {isDetectingLocation ? (
                  <>
                    <span className={styles.locationSpinner} />
                    Detecting…
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                      <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    Use My Location
                  </>
                )}
              </button>
            </div>

            {locationError && <p className={styles.locationErrorMsg}>{locationError}</p>}

            <div className={styles.searchRow}>
              {/* State */}
              <div className={styles.searchField}>
                <label className={styles.searchLabel} htmlFor="search-state">State</label>
                <div className={styles.selectWrap}>
                  <svg className={styles.selectIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                    <path d="M12 2C8 2 5 5.5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.5-3-7-7-7z"/>
                    <circle cx="12" cy="9" r="2.5"/>
                  </svg>
                  <select
                    id="search-state"
                    className={styles.searchSelect}
                    value={searchState}
                    onChange={e => handleStateChange(e.target.value)}
                  >
                    <option value="">Select State</option>
                    {Object.keys(stateData).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className={styles.searchDivider} aria-hidden="true" />

              {/* City */}
              <div className={styles.searchField}>
                <label className={styles.searchLabel} htmlFor="search-city">
                  City <span className={styles.optional}>(optional)</span>
                </label>
                <div className={styles.selectWrap}>
                  <svg className={styles.selectIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
                    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
                  </svg>
                  <select
                    id="search-city"
                    className={styles.searchSelect}
                    value={searchCity}
                    onChange={e => setSearchCity(e.target.value)}
                    disabled={!searchState}
                  >
                    <option value="">Any City</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <button
                className={styles.searchBtn}
                onClick={handleSearch}
                disabled={!searchState || isLoading}
                id="search-brokers-btn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                Search Brokers
              </button>
            </div>

            {/* Active filters */}
            {hasSearched && (
              <div className={styles.activeFilters}>
                <span className={styles.filterChip}>
                  📍 {locationLabel}
                  <button onClick={clearSearch} className={styles.chipClose} aria-label="Clear">✕</button>
                </span>
                <button className={styles.searchAgainBtn} onClick={clearSearch}>Search Again</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 3. Top Brokers (always visible) ── */}
      <div className={`section ${styles.topSection}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="text-eyebrow" style={{ display:'block', marginBottom:12 }}>Our Broker Network</p>
            <h2 className={`text-display-lg ${styles.sectionTitle}`}>
              Top Brokers <span className="text-gradient">Across India</span>
            </h2>
            <p className={styles.sectionDesc}>
              Ranked by highest listings — India&apos;s most active real estate professionals.
            </p>
          </div>
          <div className={styles.topGrid}>
            {topBrokers.map((b, i) => (
              <TopBrokerCard key={b.id} broker={b} rank={i + 1} />
            ))}
          </div>
        </div>
      </div>

      {/* ── 4. Popular Cities ── */}
      <div className={`section ${styles.citiesSection}`}>
        <div className="container">
          <div className={styles.sectionHead}>
            <p className="text-eyebrow" style={{ display:'block', marginBottom:12 }}>Browse by Location</p>
            <h2 className={`text-display-lg ${styles.sectionTitle}`}>
              Find Brokers by <span className="text-gradient">Popular City</span>
            </h2>
          </div>
          <div className={styles.citiesGrid}>
            {popularCities.map(city => (
              <button
                key={city.name}
                className={styles.cityCard}
                style={{ background: city.gradient }}
                onClick={() => handleCityClick(city)}
              >
                <div className={styles.cityGlow} />
                <div className={styles.cityContent}>
                  <div className={styles.cityName}>{city.name}</div>
                  <div className={styles.cityCount}>{city.brokerCount} broker{city.brokerCount !== 1 ? 's' : ''}</div>
                </div>
                <div className={styles.cityArrow}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── 5. Search Results (only after search) ── */}
      <div ref={resultsRef} className={styles.resultsAnchor} />
      {(isLoading || hasSearched) && (
        <div className={`section ${styles.resultsSection}`} id="search-results">
          <div className="container">
            {isLoading ? (
              <>
                <div className={styles.resultsHeader}>
                  <div className={`${styles.skeletonLine} ${styles.skeletonLineLg} ${styles.shimmer}`} style={{width:240,height:28,borderRadius:8}} />
                </div>
                <div className={styles.grid}>
                  {[1,2,3,4,5,6].map(i => <SkeletonCard key={i} />)}
                </div>
              </>
            ) : (
              <>
                <div className={styles.resultsHeader}>
                  <h2 className={`text-display-md ${styles.sectionTitle}`}>
                    {filteredBrokers.length} Verified Broker{filteredBrokers.length !== 1 ? 's' : ''} in{' '}
                    <span className="text-gradient">{locationLabel}</span>
                  </h2>
                  <button className={styles.clearBtn} onClick={clearSearch}>
                    ✕ Clear Filters
                  </button>
                </div>

                {filteredBrokers.length === 0 ? (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>⊘</div>
                    <p className={styles.emptyMsg}>No verified brokers found in this location.</p>
                    <p className={styles.emptyHint}>Be the first to serve this area!</p>
                    <button className="btn btn-primary" style={{marginTop:8}} onClick={() => setShowForm(true)}>
                      Become the First Broker
                    </button>
                  </div>
                ) : (
                  <div className={`${styles.grid} ${styles.gridFadeIn}`}>
                    {filteredBrokers.map(b => (
                      <BrokerCard key={b.id} broker={b} onContact={() => setShowForm(true)} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* ── 6. Become a Broker CTA ── */}
      <div className={`section ${styles.ctaSection}`}>
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaGlow} />
            <div className={styles.ctaLeft}>
              <p className="text-eyebrow" style={{ display:'block', marginBottom:12 }}>For Professionals</p>
              <h2 className={`text-display-lg ${styles.sectionTitle}`}>
                Join the AAVAS <span className="text-gradient">Broker Network</span>
              </h2>
              <p className={styles.sectionDesc}>
                Reach serious buyers, not tyre-kickers. Get verified, get listed, get leads from India&apos;s premium real estate platform.
              </p>
              <div className={styles.ctaStats}>
                {[['2,400+','Properties Listed'],['38','Cities Covered'],['180+','Avg. Monthly Leads'],['99%','Broker Satisfaction']].map(([v,l]) => (
                  <div key={l} className={styles.ctaStat}>
                    <span className={styles.ctaStatVal}>{v}</span>
                    <span className={styles.ctaStatLbl}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.ctaRight}>
              <button className={`btn btn-primary ${styles.becomeBtn}`} onClick={() => setShowForm(true)}>
                Become a Broker Partner
              </button>
              <Link href="/" className="btn btn-ghost" style={{marginTop:12}}>← Back to Home</Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── 7. Registration Modal ── */}
      {showForm && (
        <div className={styles.modalOverlay} onClick={() => setShowForm(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            <button className={styles.modalClose} onClick={() => setShowForm(false)} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            {submitted ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <h2 className={styles.successTitle}>Application Received!</h2>
                <p className={styles.successMsg}>
                  Thank you for applying to join the AAVAS broker network. Our team will review your application and reach out within 48 hours.
                </p>
                <button className="btn btn-primary" onClick={() => { setShowForm(false); setSubmitted(false); }}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <div className={styles.modalHeader}>
                  <p className="text-eyebrow" style={{ display:'block', marginBottom:8 }}>For Professionals</p>
                  <h2 className={styles.modalTitle}>Register as a Broker</h2>
                  <p className={styles.modalDesc}>
                    Join India&apos;s most premium real estate network. Get verified, get listed, get leads.
                  </p>
                </div>
                <form className={styles.form} onSubmit={handleFormSubmit}>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Full Name *</label>
                      <input className={styles.formInput} type="text" placeholder="Your full name" value={formData.name} onChange={e => handleFormChange('name', e.target.value)} required />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Phone Number *</label>
                      <input className={styles.formInput} type="tel" placeholder="+91 XXXXX XXXXX" value={formData.phone} onChange={e => handleFormChange('phone', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Email Address *</label>
                      <input className={styles.formInput} type="email" placeholder="you@example.com" value={formData.email} onChange={e => handleFormChange('email', e.target.value)} required />
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>RERA Registration *</label>
                      <input className={styles.formInput} type="text" placeholder="e.g. MH/REA/00001" value={formData.rera} onChange={e => handleFormChange('rera', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>State *</label>
                      <select className={styles.formInput} value={formData.state} onChange={e => handleFormChange('state', e.target.value)} required>
                        <option value="">Select State</option>
                        {Object.keys(stateData).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>City *</label>
                      <input className={styles.formInput} type="text" placeholder="Your primary city" value={formData.city} onChange={e => handleFormChange('city', e.target.value)} required />
                    </div>
                  </div>
                  <div className={styles.formRow}>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Experience</label>
                      <select className={styles.formInput} value={formData.experience} onChange={e => handleFormChange('experience', e.target.value)}>
                        <option value="">Select experience</option>
                        <option value="0-2">0–2 years</option>
                        <option value="2-5">2–5 years</option>
                        <option value="5-10">5–10 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                    <div className={styles.formField}>
                      <label className={styles.formLabel}>Specialty</label>
                      <input className={styles.formInput} type="text" placeholder="e.g. Luxury Villas, Penthouses" value={formData.specialty} onChange={e => handleFormChange('specialty', e.target.value)} />
                    </div>
                  </div>
                  <button className={`btn btn-primary ${styles.formSubmit}`} type="submit">
                    Submit Application
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
