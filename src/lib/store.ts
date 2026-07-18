'use client';

import { create } from 'zustand';
import type { BrokerUser, Property } from '@/types/broker';
import { ALL_PROPERTIES, ALL_BROKERS, MOCK_CURRENT_BROKER } from './mockData';

// User Profile for buyers
export interface UserProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatarUrl?: string;
  city: string;
  state: string;
  about?: string;
  memberSince: string;
}

// Scheduled visit details
export interface VisitRequest {
  id: string;
  propertyId: string;
  propertyName: string;
  propertyCity: string;
  date: string;
  time: string;
  mode: 'in-person' | 'virtual';
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  brokerId: string;
  brokerName: string;
  clientName: string;
  clientPhone: string;
}

// Notification details
export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'visit' | 'lead' | 'system' | 'listing';
}

// Settings parameters
export interface UserSettings {
  theme: 'dark' | 'light';
  language: string;
  customCursor: boolean;
  grainIntensity: number; // 0 to 10
  emailNotifications: boolean;
  profileVisibility: 'public' | 'private';
  twoFactorAuth: boolean;
}

interface AppState {
  // Session details
  userRole: 'guest' | 'user' | 'broker';
  currentUser: UserProfile | null;
  currentBroker: BrokerUser | null;
  
  // Properties lists
  properties: Property[];
  brokers: BrokerUser[];
  
  // Interactions
  savedPropertyIds: string[];
  recentlyViewedIds: string[];
  comparePropertyIds: string[];
  visits: VisitRequest[];
  notifications: NotificationItem[];
  settings: UserSettings;
  searchHistory: string[];

  // Actions
  loginAsUser: () => void;
  loginAsBroker: () => void;
  logout: () => void;
  
  // Properties actions
  addProperty: (property: Omit<Property, 'views' | 'createdAt'>) => void;
  editProperty: (property: Property) => void;
  deleteProperty: (id: string) => void;
  incrementViews: (id: string) => void;
  
  // Interactions actions
  toggleSaveProperty: (id: string) => void;
  addToRecentlyViewed: (id: string) => void;
  clearRecentlyViewed: () => void;
  
  // Compare actions
  toggleCompareProperty: (id: string) => void;
  clearCompare: () => void;
  
  // Visits actions
  scheduleVisit: (visit: Omit<VisitRequest, 'id' | 'status'>) => void;
  updateVisitStatus: (id: string, status: VisitRequest['status']) => void;
  
  // Notifications actions
  addNotification: (title: string, message: string, type: NotificationItem['type']) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearAllNotifications: () => void;
  
  // Settings actions
  updateSettings: (settings: Partial<UserSettings>) => void;
  deleteAccount: () => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  updateBrokerProfile: (profile: Partial<BrokerUser>) => void;

  // Search actions
  addSearchQuery: (query: string) => void;
  clearSearchHistory: () => void;
}

const defaultSettings: UserSettings = {
  theme: 'dark',
  language: 'English',
  customCursor: true,
  grainIntensity: 4,
  emailNotifications: true,
  profileVisibility: 'public',
  twoFactorAuth: false,
};

const mockUserProfile: UserProfile = {
  id: 'user-99',
  name: 'Vikram Roy',
  email: 'vikram.roy@aavas.in',
  phone: '+91 98765 43210',
  avatarUrl: undefined,
  city: 'Mumbai',
  state: 'Maharashtra',
  about: 'Looking for a sea-facing duplex penthouse or premium villa in Mumbai or Pune.',
  memberSince: '2023-05-12',
};

const mockNotifications: NotificationItem[] = [
  {
    id: 'n-1',
    title: 'Welcome to AAVAS',
    message: 'Explore premium curated properties across India.',
    time: '2 hours ago',
    read: false,
    type: 'system',
  },
  {
    id: 'n-2',
    title: 'Visit Confirmed',
    message: 'Rahul Sharma confirmed your visit request for Worli Penthouse on 22nd July at 4:00 PM.',
    time: '1 day ago',
    read: true,
    type: 'visit',
  }
];

const mockVisits: VisitRequest[] = [
  {
    id: 'v-1',
    propertyId: 'prop-1',
    propertyName: '4 BHK Sea-View Penthouse',
    propertyCity: 'Mumbai',
    date: '2026-07-22',
    time: '16:00',
    mode: 'in-person',
    status: 'confirmed',
    brokerId: '1',
    brokerName: 'Rahul Sharma',
    clientName: 'Vikram Roy',
    clientPhone: '+91 98765 43210',
  }
];

export const useAppStore = create<AppState>((set) => ({
  // Initial states
  userRole: 'user', // Default logged-in as user for preview
  currentUser: mockUserProfile,
  currentBroker: MOCK_CURRENT_BROKER,
  properties: ALL_PROPERTIES,
  brokers: ALL_BROKERS,
  savedPropertyIds: ['prop-1', 'prop-3'],
  recentlyViewedIds: ['prop-1', 'prop-2'],
  comparePropertyIds: [],
  visits: mockVisits,
  notifications: mockNotifications,
  settings: defaultSettings,
  searchHistory: ['Worli Penthouse', 'Bungalow Malabar Hill', 'Koregaon Park Pune'],

  // Actions
  loginAsUser: () => set({ userRole: 'user', currentUser: mockUserProfile }),
  loginAsBroker: () => set({ userRole: 'broker', currentBroker: MOCK_CURRENT_BROKER }),
  logout: () => set({ userRole: 'guest', currentUser: null }),

  // Properties actions
  addProperty: (prop) => set((state) => {
    const newProp: Property = {
      ...prop,
      views: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };
    return {
      properties: [newProp, ...state.properties],
    };
  }),

  editProperty: (updatedProp) => set((state) => ({
    properties: state.properties.map((p) => p.id === updatedProp.id ? updatedProp : p),
  })),

  deleteProperty: (id) => set((state) => ({
    properties: state.properties.filter((p) => p.id !== id),
  })),

  incrementViews: (id) => set((state) => ({
    properties: state.properties.map((p) => p.id === id ? { ...p, views: p.views + 1 } : p),
  })),

  // Save actions
  toggleSaveProperty: (id) => set((state) => {
    const isSaved = state.savedPropertyIds.includes(id);
    const savedPropertyIds = isSaved
      ? state.savedPropertyIds.filter((pid) => pid !== id)
      : [...state.savedPropertyIds, id];
    return { savedPropertyIds };
  }),

  // Recently viewed
  addToRecentlyViewed: (id) => set((state) => {
    const withoutId = state.recentlyViewedIds.filter((pid) => pid !== id);
    return { recentlyViewedIds: [id, ...withoutId].slice(0, 10) };
  }),

  clearRecentlyViewed: () => set({ recentlyViewedIds: [] }),

  // Compare actions
  toggleCompareProperty: (id) => set((state) => {
    const isCompared = state.comparePropertyIds.includes(id);
    if (isCompared) {
      return { comparePropertyIds: state.comparePropertyIds.filter((pid) => pid !== id) };
    }
    if (state.comparePropertyIds.length >= 3) {
      // Limit to 3 properties max
      return {};
    }
    return { comparePropertyIds: [...state.comparePropertyIds, id] };
  }),

  clearCompare: () => set({ comparePropertyIds: [] }),

  // Visits
  scheduleVisit: (visit) => set((state) => {
    const newVisit: VisitRequest = {
      ...visit,
      id: `v-${Date.now()}`,
      status: 'pending',
    };
    return {
      visits: [newVisit, ...state.visits],
    };
  }),

  updateVisitStatus: (id, status) => set((state) => ({
    visits: state.visits.map((v) => v.id === id ? { ...v, status } : v),
  })),

  // Notifications
  addNotification: (title, message, type) => set((state) => {
    const newNotif: NotificationItem = {
      id: `n-${Date.now()}`,
      title,
      message,
      time: 'Just now',
      read: false,
      type,
    };
    return {
      notifications: [newNotif, ...state.notifications],
    };
  }),

  markNotificationAsRead: (id) => set((state) => ({
    notifications: state.notifications.map((n) => n.id === id ? { ...n, read: true } : n),
  })),

  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map((n) => ({ ...n, read: true })),
  })),

  clearAllNotifications: () => set({ notifications: [] }),

  // Settings
  updateSettings: (newSettings) => set((state) => ({
    settings: { ...state.settings, ...newSettings },
  })),

  deleteAccount: () => set({
    userRole: 'guest',
    currentUser: null,
    savedPropertyIds: [],
    recentlyViewedIds: [],
    comparePropertyIds: [],
    visits: [],
    notifications: [],
  }),

  updateUserProfile: (profile) => set((state) => ({
    currentUser: state.currentUser ? { ...state.currentUser, ...profile } : null,
  })),

  updateBrokerProfile: (profile) => set((state) => ({
    currentBroker: state.currentBroker ? { ...state.currentBroker, ...profile } : null,
  })),

  // Search
  addSearchQuery: (query) => set((state) => {
    const cleanQuery = query.trim();
    if (!cleanQuery) return {};
    const filtered = state.searchHistory.filter((q) => q.toLowerCase() !== cleanQuery.toLowerCase());
    return { searchHistory: [cleanQuery, ...filtered].slice(0, 8) };
  }),

  clearSearchHistory: () => set({ searchHistory: [] }),
}));
