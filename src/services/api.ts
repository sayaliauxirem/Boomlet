// Services layer — structured for easy Node.js/Supabase swap-in
import { MOCK_LISTINGS, MOCK_USERS } from '@/constants';
import type { User, Listing, Booking, DeliveryJob } from '@/types';

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms));

// AUTH
export async function loginUser(email: string, password: string): Promise<User | null> {
  await delay();
  const users = JSON.parse(localStorage.getItem('boomlet_users') || JSON.stringify(MOCK_USERS));
  return users.find((u: User) => u.email === email) || null;
}

export async function registerUser(data: Partial<User> & { password: string }): Promise<User> {
  await delay();
  const users = JSON.parse(localStorage.getItem('boomlet_users') || JSON.stringify(MOCK_USERS));
  const newUser: User = {
    id: Math.random().toString(36).substr(2, 9),
    name: data.name!,
    email: data.email!,
    role: data.role!,
    kycStatus: 'pending',
    walletBalance: 0,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  localStorage.setItem('boomlet_users', JSON.stringify(users));
  return newUser;
}

// LISTINGS
export async function getListings(category?: string): Promise<Listing[]> {
  await delay();
  const listings = JSON.parse(localStorage.getItem('boomlet_listings') || JSON.stringify(MOCK_LISTINGS));
  if (category) return listings.filter((l: Listing) => l.category === category);
  return listings;
}

export async function createListing(data: Partial<Listing>): Promise<Listing> {
  await delay();
  const listings = JSON.parse(localStorage.getItem('boomlet_listings') || JSON.stringify(MOCK_LISTINGS));
  const listing: Listing = {
    id: Math.random().toString(36).substr(2, 9),
    ownerId: data.ownerId!,
    title: data.title!,
    category: data.category!,
    pricePerDay: data.pricePerDay!,
    location: data.location!,
    images: data.images || ['https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop'],
    description: data.description || '',
    isAvailable: true,
    isVerified: false,
    rating: 0,
    reviewCount: 0,
    tags: data.tags || [],
  };
  listings.push(listing);
  localStorage.setItem('boomlet_listings', JSON.stringify(listings));
  return listing;
}

export async function updateListing(id: string, data: Partial<Listing>): Promise<Listing> {
  await delay();
  const listings = JSON.parse(localStorage.getItem('boomlet_listings') || JSON.stringify(MOCK_LISTINGS));
  const idx = listings.findIndex((l: Listing) => l.id === id);
  if (idx !== -1) listings[idx] = { ...listings[idx], ...data };
  localStorage.setItem('boomlet_listings', JSON.stringify(listings));
  return listings[idx];
}

export async function deleteListing(id: string): Promise<void> {
  await delay();
  const listings = JSON.parse(localStorage.getItem('boomlet_listings') || JSON.stringify(MOCK_LISTINGS));
  localStorage.setItem('boomlet_listings', JSON.stringify(listings.filter((l: Listing) => l.id !== id)));
}

// BOOKINGS
export async function getBookings(userId: string): Promise<Booking[]> {
  await delay();
  const all = JSON.parse(localStorage.getItem('boomlet_bookings') || '[]');
  return all.filter((b: Booking) => b.renterId === userId);
}

export async function createBooking(data: Partial<Booking>): Promise<Booking> {
  await delay();
  const all = JSON.parse(localStorage.getItem('boomlet_bookings') || '[]');
  const booking: Booking = {
    id: Math.random().toString(36).substr(2, 9),
    renterId: data.renterId!,
    listingId: data.listingId!,
    listingTitle: data.listingTitle!,
    startDate: data.startDate!,
    endDate: data.endDate!,
    totalAmount: data.totalAmount!,
    status: 'active',
    deliveryStatus: 'pending',
  };
  all.push(booking);
  localStorage.setItem('boomlet_bookings', JSON.stringify(all));
  return booking;
}

// USERS (admin)
export async function getAllUsers(): Promise<User[]> {
  await delay();
  return JSON.parse(localStorage.getItem('boomlet_users') || JSON.stringify(MOCK_USERS));
}

export async function updateUserKYC(userId: string, status: 'verified' | 'rejected'): Promise<void> {
  await delay();
  const users = JSON.parse(localStorage.getItem('boomlet_users') || JSON.stringify(MOCK_USERS));
  const idx = users.findIndex((u: User) => u.id === userId);
  if (idx !== -1) users[idx].kycStatus = status;
  localStorage.setItem('boomlet_users', JSON.stringify(users));
}

// DELIVERY JOBS
export async function getDeliveryJobs(): Promise<DeliveryJob[]> {
  await delay();
  const stored = localStorage.getItem('boomlet_jobs');
  if (stored) return JSON.parse(stored);
  const defaults: DeliveryJob[] = [
    { id: 'j1', bookingId: 'b1', pickupAddress: 'HSR Layout, Bangalore', dropAddress: 'Koramangala, Bangalore', distance: '4.2 km', earnings: 150, status: 'open', createdAt: new Date().toISOString() },
    { id: 'j2', bookingId: 'b2', pickupAddress: 'Bandra, Mumbai', dropAddress: 'Andheri, Mumbai', distance: '7.8 km', earnings: 280, status: 'open', createdAt: new Date().toISOString() },
  ];
  localStorage.setItem('boomlet_jobs', JSON.stringify(defaults));
  return defaults;
}
