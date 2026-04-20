import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, List, TrendingUp, Archive } from 'lucide-react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardHeader from '@/components/layout/DashboardHeader';
import { getCurrentUser } from '@/hooks/useAuth';
import ListingManager from './ListingManager';
import Earnings from './Earnings';
import Inventory from './Inventory';
import OwnerOverview from './OwnerOverview';

const NAV = [
  { label: 'Overview', path: '/owner/dashboard', Icon: LayoutDashboard },
  { label: 'My Listings', path: '/owner/dashboard/listings', Icon: List },
  { label: 'Earnings', path: '/owner/dashboard/earnings', Icon: TrendingUp },
  { label: 'Inventory', path: '/owner/dashboard/inventory', Icon: Archive },
];

export default function OwnerDashboard() {
  const user = getCurrentUser();

  return (
    <div className="flex min-h-screen bg-grey-light">
      <DashboardSidebar navItems={NAV} user={user} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <DashboardHeader title="Owner Dashboard" user={user} sidebarWidth={256} />
        <main className="flex-1 pt-16 overflow-y-auto">
          <div className="p-6">
            <Routes>
              <Route index element={<OwnerOverview />} />
              <Route path="listings" element={<ListingManager />} />
              <Route path="earnings" element={<Earnings />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="*" element={<Navigate to="/owner/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
