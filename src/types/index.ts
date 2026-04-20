export type UserRole = 'renter' | 'owner' | 'delivery' | 'admin';
export type KYCStatus = 'pending' | 'verified' | 'rejected';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  kycStatus: KYCStatus;
  avatar?: string;
  phone?: string;
  walletBalance?: number;
  createdAt: string;
}

export interface Listing {
  id: string;
  ownerId: string;
  title: string;
  category: string;
  pricePerDay: number;
  pricePerHour?: number;
  location: string;
  images: string[];
  description: string;
  isAvailable: boolean;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
}

export interface Booking {
  id: string;
  renterId: string;
  listingId: string;
  listingTitle: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  status: 'active' | 'completed' | 'cancelled';
  deliveryStatus?: 'pending' | 'picked_up' | 'in_transit' | 'delivered';
}

export interface DeliveryJob {
  id: string;
  bookingId: string;
  pickupAddress: string;
  dropAddress: string;
  distance: string;
  earnings: number;
  status: 'open' | 'accepted' | 'picked_up' | 'delivered';
  createdAt: string;
}

export interface EarningsData {
  month: string;
  earnings: number;
  bookings: number;
}
