import React, { Suspense, lazy, useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Toast, { useToastListener } from '@/components/features/Toast';

// Lazy-loaded pages
const Home = lazy(() => import('@/pages/Home'));
const Signup = lazy(() => import('@/pages/Signup'));
const Login = lazy(() => import('@/pages/Login'));
const AdminLogin = lazy(() => import('@/pages/AdminLogin'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Forbidden = lazy(() => import('@/pages/Forbidden'));

// Renter
const RenterDashboard = lazy(() => import('@/pages/renter/RenterDashboard'));

// Owner
const OwnerDashboard = lazy(() => import('@/pages/owner/OwnerDashboard'));

// Delivery
const DeliveryDashboard = lazy(() => import('@/pages/delivery/DeliveryDashboard'));

// Admin
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));

import ProtectedRoute from '@/components/ProtectedRoute';

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-3 border-yellow-500 border-t-transparent rounded-full animate-spin"
          style={{ borderWidth: 3 }} />
        <p className="text-grey-mid font-body text-sm">Loading BoomLet...</p>
      </div>
    </div>
  );
}

function ToastManager() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'warning' | 'error' }[]>([]);

  const handler = useCallback((t: { id: number; message: string; type: 'success' | 'warning' | 'error' }) => {
    setToasts(prev => [...prev, t]);
  }, []);

  useToastListener(handler);

  return (
    <>
      {toasts.map(t => (
        <Toast key={t.id} message={t.message} type={t.type}
          onClose={() => setToasts(prev => prev.filter(x => x.id !== t.id))} />
      ))}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastManager />
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          <Route path="/renter/dashboard/*" element={
            <ProtectedRoute allowedRoles={['renter']}>
              <RenterDashboard />
            </ProtectedRoute>
          } />

          <Route path="/owner/dashboard/*" element={
            <ProtectedRoute allowedRoles={['owner']}>
              <OwnerDashboard />
            </ProtectedRoute>
          } />

          <Route path="/delivery/dashboard/*" element={
            <ProtectedRoute allowedRoles={['delivery']}>
              <DeliveryDashboard />
            </ProtectedRoute>
          } />

          <Route path="/admin/dashboard/*" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="/403" element={<Forbidden />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
