import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LayoutDashboard, Users, TrendingUp } from 'lucide-react';
import DashboardSidebar from '@/components/layout/DashboardSidebar';
import DashboardHeader from '@/components/layout/DashboardHeader';
import { getCurrentUser } from '@/hooks/useAuth';
import UserControl from './UserControl';
import RevenueTracker from './RevenueTracker';
import AdminOverview from './AdminOverview';

const NAV = [
  { label: 'Overview', path: '/admin/dashboard', Icon: LayoutDashboard },
  { label: 'User Control', path: '/admin/dashboard/users', Icon: Users },
  { label: 'Revenue Tracker', path: '/admin/dashboard/revenue', Icon: TrendingUp },
];

export default function AdminDashboard() {
  const user = getCurrentUser();
  return (
    <div className="flex min-h-screen bg-grey-light">
      <DashboardSidebar navItems={NAV} user={user} />
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <DashboardHeader title="Admin Panel" user={user} sidebarWidth={256} />
        <main className="flex-1 pt-16 overflow-y-auto">
          <div className="p-6">
            <Routes>
              <Route index element={<AdminOverview />} />
              <Route path="users" element={<UserControl />} />
              <Route path="revenue" element={<RevenueTracker />} />
              <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}
