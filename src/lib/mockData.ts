// ─── AAVAS Mock Data ─────────────────────────────────────────────────────────
// TODO: Replace each export with a real API/DB call when backend is ready.
// All data shapes match the types in src/types/broker.ts exactly.

import type { BrokerUser, Property } from '@/types/broker';

// ── Current authenticated broker (mock) ──────────────────────────────────────
// TODO: Replace with useSession() or Auth context from your auth provider.
export const MOCK_CURRENT_BROKER: BrokerUser = {
  id: '1',
  brokerId: 'AAVAS-BR-000127',
  slug: 'rahul-sharma',
  name: 'Rahul Sharma',
  phone: '+91 98200 12345',
  whatsapp: '+91 98200 12345',
  email: 'rahul.sharma@example.com',
  showEmail: true,
  city: 'Mumbai',
  state: 'Maharashtra',
  about:
    "India's top-rated luxury real estate broker with over 12 years of experience. I specialise in sea-facing penthouses, heritage bungalows and ultra-premium residential estates across Mumbai and Pune. Every deal I close is built on trust, transparency and an unmatched knowledge of the market.",
  photoUrl: undefined, // TODO: replace with actual URL
  memberSince: '2022-03-15',
  broker: true,
  verified: true,
  totalListings: 12,
  activeListings: 9,
  profileViews: 2340,
};

// Switch this to demo different access states:
// 'not-broker' | 'pending' | 'verified'
export const MOCK_BROKER_STATE: 'not-broker' | 'pending' | 'verified' = 'verified';

// ── All brokers (for public directory) ───────────────────────────────────────
// TODO: Replace with GET /api/brokers
export const ALL_BROKERS: BrokerUser[] = [
  MOCK_CURRENT_BROKER,
  {
    id: '2', brokerId: 'AAVAS-BR-000089', slug: 'priya-sharma',
    name: 'Priya Sharma', phone: '+91 99001 23456', whatsapp: '+91 99001 23456',
    email: 'priya.sharma@example.com', showEmail: true,
    city: 'Bengaluru', state: 'Karnataka',
    about: 'Premium apartment specialist in Bengaluru with 8 years of market expertise.',
    memberSince: '2022-08-10', broker: true, verified: true,
    totalListings: 36, activeListings: 28, profileViews: 1820,
  },
  {
    id: '3', brokerId: 'AAVAS-BR-000042', slug: 'arjun-nair',
    name: 'Arjun Nair', phone: '+91 97000 34567', whatsapp: '+91 97000 34567',
    email: undefined, showEmail: false,
    city: 'Gurugram', state: 'Delhi NCR',
    about: 'Villas & estates expert across Delhi NCR. 15 years in luxury residential.',
    memberSince: '2021-11-20', broker: true, verified: true,
    totalListings: 52, activeListings: 40, profileViews: 3100,
  },
];

// ── All properties ────────────────────────────────────────────────────────────
// TODO: Replace with GET /api/properties
export const ALL_PROPERTIES: Property[] = [
  {
    id: 'prop-1', brokerId: '1', brokerSlug: 'rahul-sharma',
    title: '4 BHK Sea-View Penthouse', description:
      'An extraordinary sky residence perched above the Arabian Sea. Floor-to-ceiling glass, private infinity pool terrace, and a chef\'s kitchen — every detail crafted for the exceptional buyer.',
    type: 'Penthouse', listingType: 'Sell', furnished: 'Furnished',
    state: 'Maharashtra', city: 'Mumbai', area: 'Worli',
    address: 'Tower A, One Worli, Worli Sea Face, Mumbai',
    pinCode: '400018', price: 28500000, negotiable: true,
    bedrooms: 4, bathrooms: 5, balconies: 3, parking: 3,
    areaSqft: 4200, floor: 42, totalFloors: 45,
    facing: 'West (Sea-facing)', ageOfProperty: 'New',
    amenities: ['Swimming Pool', 'Gym', 'Lift', 'Security', 'Power Backup', 'Garden', 'Concierge', 'Spa'],
    views: 842, active: true, createdAt: '2024-11-10',
    gradient: 'linear-gradient(135deg, #1a3a2a 0%, #0e1a15 100%)',
  },
  {
    id: 'prop-2', brokerId: '1', brokerSlug: 'rahul-sharma',
    title: '6 BHK Heritage Bungalow', description:
      'A rare heritage bungalow on Malabar Hill with original art-deco architecture and private lush garden. Restored to modern luxury while retaining its historic soul.',
    type: 'Villa', listingType: 'Sell', furnished: 'Semi-Furnished',
    state: 'Maharashtra', city: 'Mumbai', area: 'Malabar Hill',
    address: '14 Ridge Road, Malabar Hill, Mumbai',
    pinCode: '400006', price: 85000000, negotiable: false,
    bedrooms: 6, bathrooms: 7, balconies: 4, parking: 5,
    areaSqft: 8400, floor: 0, totalFloors: 2,
    facing: 'North-East', ageOfProperty: '80+ years (Restored)',
    amenities: ['Garden', 'Security', 'Power Backup', 'Staff Quarters'],
    views: 1203, active: true, createdAt: '2024-10-05',
    gradient: 'linear-gradient(135deg, #2a3a1a 0%, #141a0e 100%)',
  },
  {
    id: 'prop-3', brokerId: '1', brokerSlug: 'rahul-sharma',
    title: '3 BHK Koregaon Park Villa', description:
      'Elegant 3 BHK villa in the most coveted address in Pune. Private pool, landscaped gardens, and a location minutes from the best restaurants and schools.',
    type: 'Villa', listingType: 'Rent', furnished: 'Furnished',
    state: 'Maharashtra', city: 'Pune', area: 'Koregaon Park',
    address: 'Lane 5, Koregaon Park, Pune',
    pinCode: '411001', price: 150000, negotiable: true,
    bedrooms: 3, bathrooms: 4, balconies: 2, parking: 2,
    areaSqft: 3800, floor: 0, totalFloors: 2,
    facing: 'South', ageOfProperty: '5 years',
    amenities: ['Swimming Pool', 'Garden', 'Security', 'Power Backup', 'Gym'],
    views: 467, active: true, createdAt: '2025-01-20',
    gradient: 'linear-gradient(135deg, #2a1a3a 0%, #180e1e 100%)',
  },
  {
    id: 'prop-4', brokerId: '1', brokerSlug: 'rahul-sharma',
    title: '2 BHK Powai Lake View', description:
      'Serene lake-facing apartment in Powai with panoramic water views from every room. Modern interiors, premium finishes, excellent connectivity.',
    type: 'Apartment', listingType: 'Rent', furnished: 'Semi-Furnished',
    state: 'Maharashtra', city: 'Mumbai', area: 'Powai',
    address: 'Hiranandani Gardens, Powai, Mumbai',
    pinCode: '400076', price: 85000, negotiable: false,
    bedrooms: 2, bathrooms: 2, balconies: 1, parking: 1,
    areaSqft: 1650, floor: 14, totalFloors: 25,
    facing: 'East (Lake-facing)', ageOfProperty: '8 years',
    amenities: ['Gym', 'Swimming Pool', 'Lift', 'Security', 'Power Backup'],
    views: 310, active: false, createdAt: '2025-02-01',
    gradient: 'linear-gradient(135deg, #1a2a3a 0%, #0e1419 100%)',
  },
  {
    id: 'prop-5', brokerId: '2', brokerSlug: 'priya-sharma',
    title: '3 BHK Whitefield Premium', description:
      'A sophisticated 3 BHK in the heart of Whitefield tech corridor. Smart home automation, private terrace, and world-class amenities.',
    type: 'Apartment', listingType: 'Sell', furnished: 'Furnished',
    state: 'Karnataka', city: 'Bengaluru', area: 'Whitefield',
    address: 'Prestige Smart City, Whitefield, Bengaluru',
    pinCode: '560066', price: 9500000, negotiable: true,
    bedrooms: 3, bathrooms: 3, balconies: 2, parking: 2,
    areaSqft: 2200, floor: 8, totalFloors: 18,
    facing: 'North', ageOfProperty: '2 years',
    amenities: ['Gym', 'Swimming Pool', 'Lift', 'Garden', 'Security', 'Power Backup', 'Clubhouse'],
    views: 589, active: true, createdAt: '2025-01-05',
    gradient: 'linear-gradient(135deg, #1a3a3a 0%, #0e1a1a 100%)',
  },
  {
    id: 'prop-6', brokerId: '3', brokerSlug: 'arjun-nair',
    title: '5 BHK DLF Golf Estate', description:
      'An iconic estate on Golf Course Road with stunning fairway views. Six-car basement, private cinema, and resort-grade landscaping.',
    type: 'Estate', listingType: 'Sell', furnished: 'Furnished',
    state: 'Delhi NCR', city: 'Gurugram', area: 'Golf Course Road',
    address: 'DLF Golf Links, Sector 42, Gurugram',
    pinCode: '122009', price: 120000000, negotiable: false,
    bedrooms: 5, bathrooms: 6, balconies: 4, parking: 6,
    areaSqft: 9200, floor: 0, totalFloors: 3,
    facing: 'South (Golf Course-facing)', ageOfProperty: '3 years',
    amenities: ['Swimming Pool', 'Gym', 'Garden', 'Security', 'Power Backup', 'Lift', 'CCTV', 'Concierge'],
    views: 1450, active: true, createdAt: '2024-09-15',
    gradient: 'linear-gradient(135deg, #3a1a2a 0%, #1e0e16 100%)',
  },
];

// Helpers
export function getBrokerBySlug(slug: string): BrokerUser | undefined {
  return ALL_BROKERS.find((b) => b.slug === slug);
}

export function getPropertiesByBroker(brokerId: string): Property[] {
  return ALL_PROPERTIES.filter((p) => p.brokerId === brokerId);
}

export function getPropertyById(id: string): Property | undefined {
  return ALL_PROPERTIES.find((p) => p.id === id);
}

export function formatBrokerId(brokerId: string): string {
  return brokerId; // already formatted as AAVAS-BR-000127
}

export function formatPrice(price: number, listingType: 'Sell' | 'Rent'): string {
  if (listingType === 'Rent') {
    return `₹${(price / 1000).toFixed(0)}K/mo`;
  }
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }
  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatMemberSince(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}
