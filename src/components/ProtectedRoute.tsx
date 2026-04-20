import React from 'react';
import { Navigate } from 'react-router-dom';
import { getUserRole } from '@/hooks/useAuth';
import type { UserRole } from '@/types';

interface Props {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

export default function ProtectedRoute({ children, allowedRoles }: Props) {
  const role = getUserRole() as UserRole | null;
  if (!role) return <Navigate to="/login" replace />;
  if (!allowedRoles.includes(role)) return <Navigate to="/403" replace />;
  return <>{children}</>;
}
