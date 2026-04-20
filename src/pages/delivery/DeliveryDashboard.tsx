import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, Zap, Navigation } from 'lucide-react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardHeader from '@/components/layout/DashboardHeader';
import { getCurrentUser } from '@/hooks/useAuth';
import JobPool from './JobPool';
import CurrentTrip from './CurrentTrip';
import DeliveryOverview from './DeliveryOverview';

const NAV = [
  { label: 'Overview', path: '/delivery/dashboard', Icon: LayoutDashboard },
  { label: 'Job Pool', path: '/delivery/dashboard/jobs', Icon: Zap },
  { label: 'Current Trip', path: '/delivery/dashboard/trip', Icon: Navigation },
];

export default function DeliveryDashboard() {
  const user = getCurrentUser();
  return (
    <div className="flex min-h-screen bg-grey-light">
      <DashboardSidebar navItems={NAV} user={user} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <DashboardHeader title="Delivery Dashboard" user={user} sidebarWidth={256} />
        <main className="flex-1 pt-16 overflow-y-auto">
          <div className="p-6">
            <Routes>
              <Route index element={<DeliveryOverview />} />
              <Route path="jobs" element={<JobPool />} />
              <Route path="trip" element={<CurrentTrip />} />
              <Route path="*" element={<Navigate to="/delivery/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
