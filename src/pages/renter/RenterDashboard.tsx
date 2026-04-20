import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, Package, History } from 'lucide-react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardHeader from '@/components/layout/DashboardHeader';
import { getCurrentUser } from '@/hooks/useAuth';
import Overview from './Overview';
import Marketplace from './Marketplace';
import ActiveRentals from './ActiveRentals';
import BookingHistory from './BookingHistory';

const NAV = [
  { label: 'Overview', path: '/renter/dashboard', Icon: LayoutDashboard },
  { label: 'Marketplace', path: '/renter/dashboard/marketplace', Icon: ShoppingBag },
  { label: 'Active Rentals', path: '/renter/dashboard/active', Icon: Package },
  { label: 'Booking History', path: '/renter/dashboard/history', Icon: History },
];

const PAGE_TITLES: Record<string, string> = {
  '/renter/dashboard': 'Overview',
  '/renter/dashboard/marketplace': 'Marketplace',
  '/renter/dashboard/active': 'Active Rentals',
  '/renter/dashboard/history': 'Booking History',
};

export default function RenterDashboard() {
  const user = getCurrentUser();
  const [path] = useState(window.location.pathname);

  return (
    <div className="flex min-h-screen bg-grey-light">
      <DashboardSidebar navItems={NAV} user={user} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <DashboardHeader title={PAGE_TITLES[window.location.pathname] || 'Dashboard'} user={user} sidebarWidth={256} />
        <main className="flex-1 pt-16 overflow-y-auto">
          <div className="p-6">
            <Routes>
              <Route index element={<Overview />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="active" element={<ActiveRentals />} />
              <Route path="history" element={<BookingHistory />} />
              <Route path="*" element={<Navigate to="/renter/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
