import { useState, useEffect } from 'react';
import type { User } from '@/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('boomlet_current_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { setUser(null); }
    }
    setLoading(false);
  }, []);

  const login = (userData: User) => {
    localStorage.setItem('boomlet_current_user', JSON.stringify(userData));
    localStorage.setItem('boomlet_user_role', userData.role);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('boomlet_current_user');
    localStorage.removeItem('boomlet_user_role');
    setUser(null);
  };

  return { user, loading, login, logout };
}

export function getCurrentUser(): User | null {
  const stored = localStorage.getItem('boomlet_current_user');
  if (!stored) return null;
  try { return JSON.parse(stored); } catch { return null; }
}

export function getUserRole(): string | null {
  return localStorage.getItem('boomlet_user_role');
}
