// ─── AAVAS Broker & Property Types ────────────────────────────────────────────
// TODO: Replace mock data usages with real API calls when backend is ready.

export interface BrokerUser {
  id: string;
  brokerId: string;      // e.g. "AAVAS-BR-000127"
  slug: string;          // e.g. "rahul-sharma"
  name: string;
  phone: string;
  whatsapp: string;
  email?: string;
  showEmail: boolean;
  city: string;
  state: string;
  about: string;
  photoUrl?: string;
  memberSince: string;   // ISO date string
  broker: boolean;
  verified: boolean;
  totalListings: number;
  activeListings: number;
  profileViews: number;
}

export interface Property {
  id: string;
  brokerId: string;
  brokerSlug: string;
  title: string;
  description: string;
  type: 'Apartment' | 'Villa' | 'Penthouse' | 'Estate' | 'Plot' | 'Studio' | 'Farmhouse';
  listingType: 'Sell' | 'Rent';
  furnished: 'Furnished' | 'Semi-Furnished' | 'Unfurnished';
  state: string;
  city: string;
  area: string;
  address: string;
  pinCode: string;
  price: number;
  negotiable: boolean;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  parking: number;
  areaSqft: number;
  floor: number;
  totalFloors: number;
  facing: string;
  ageOfProperty: string;
  amenities: string[];
  coverImage?: string;
  images?: string[];
  video?: string;
  views: number;
  active: boolean;
  createdAt: string;     // ISO date string
  gradient?: string;     // visual fallback when no image
}

export type BrokerAccessState = 'not-broker' | 'pending' | 'verified';
