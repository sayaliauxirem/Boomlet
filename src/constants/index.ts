export const LOGO_URL = 'https://cdn-ai.onspace.ai/onspace/project/uploads/mjARevAc9UADoRyPfCJeSX/pasted-image-1776502557555-0.png';
export const ICON_URL = 'https://cdn-ai.onspace.ai/onspace/project/uploads/SN6HZpfhCzU2NzPHgTwm5i/pasted-image-1776502587454-1.png';

export const CATEGORIES = [
  { id: 'vehicles', label: 'Vehicles', icon: 'Car', color: '#FACC15' },
  { id: 'tech', label: 'Tech & Gadgets', icon: 'Laptop', color: '#22C55E' },
  { id: 'fashion', label: 'Fashion', icon: 'Shirt', color: '#FACC15' },
  { id: 'realestate', label: 'Real Estate', icon: 'Building2', color: '#22C55E' },
  { id: 'tools', label: 'Tools', icon: 'Wrench', color: '#FACC15' },
  { id: 'sports', label: 'Sports', icon: 'Dumbbell', color: '#22C55E' },
];

export const PLATFORM_STATS = [
  { label: 'Active Users', value: '10,000+', prefix: '' },
  { label: 'Items Listed', value: '5,000+', prefix: '' },
  { label: 'Avg Monthly Earn', value: '₹20,000', prefix: '' },
  { label: 'Cities Covered', value: '50+', prefix: '' },
];

export const TRUST_PARTNERS = [
  'HDFC Ergo', 'Bajaj Allianz', 'New India Assurance', 'Digit Insurance', 'Acko', 'ICICI Lombard',
];

export const MOCK_LISTINGS = [
  { id: '1', ownerId: 'o1', title: 'Canon EOS R6 Camera Kit', category: 'tech', pricePerDay: 1200, location: 'Bangalore, HSR Layout', images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop'], description: 'Professional DSLR with 2 lenses.', isAvailable: true, isVerified: true, rating: 4.9, reviewCount: 48, tags: ['camera', 'photography'] },
  { id: '2', ownerId: 'o2', title: 'Royal Enfield Classic 350', category: 'vehicles', pricePerDay: 800, location: 'Mumbai, Bandra', images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'], description: 'Well-maintained bike.', isAvailable: true, isVerified: true, rating: 4.7, reviewCount: 32, tags: ['bike', 'travel'] },
  { id: '3', ownerId: 'o3', title: 'DJI Mini 3 Pro Drone', category: 'tech', pricePerDay: 2000, location: 'Delhi, Connaught Place', images: ['https://images.unsplash.com/photo-1579829366248-204fe8413f31?w=400&h=300&fit=crop'], description: '4K drone with obstacle avoidance.', isAvailable: false, isVerified: true, rating: 4.8, reviewCount: 21, tags: ['drone', 'aerial'] },
  { id: '4', ownerId: 'o4', title: 'Designer Lehenga (Bridal)', category: 'fashion', pricePerDay: 3500, location: 'Jaipur, Vaishali Nagar', images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=300&fit=crop'], description: 'Premium bridal wear.', isAvailable: true, isVerified: true, rating: 4.6, reviewCount: 15, tags: ['wedding', 'fashion'] },
];

export const MOCK_USERS = [
  { id: 'u1', name: 'Rahul Sharma', email: 'rahul@email.com', role: 'renter', kycStatus: 'verified', walletBalance: 5000, createdAt: '2024-01-15' },
  { id: 'u2', name: 'Priya Patel', email: 'priya@email.com', role: 'owner', kycStatus: 'verified', walletBalance: 45000, createdAt: '2024-02-10' },
  { id: 'u3', name: 'Amit Kumar', email: 'amit@email.com', role: 'delivery', kycStatus: 'pending', walletBalance: 8500, createdAt: '2024-03-01' },
  { id: 'u4', name: 'Sneha Reddy', email: 'sneha@email.com', role: 'renter', kycStatus: 'pending', walletBalance: 2000, createdAt: '2024-03-20' },
];

export const EARNINGS_DATA = [
  { month: 'Jan', earnings: 12000, bookings: 8 },
  { month: 'Feb', earnings: 18000, bookings: 12 },
  { month: 'Mar', earnings: 22000, bookings: 15 },
  { month: 'Apr', earnings: 16000, bookings: 11 },
  { month: 'May', earnings: 28000, bookings: 20 },
  { month: 'Jun', earnings: 35000, bookings: 26 },
];
