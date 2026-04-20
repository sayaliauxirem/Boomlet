import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, MapPin, LogIn, UserPlus, LayoutDashboard, LogOut } from 'lucide-react';
import { LOGO_URL } from '@/constants';
import { getCurrentUser, getUserRole } from '@/hooks/useAuth';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const user = getCurrentUser();
  const role = getUserRole();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const dashboardPath = role === 'owner' ? '/owner/dashboard'
    : role === 'delivery' ? '/delivery/dashboard'
    : role === 'admin' ? '/admin/dashboard'
    : '/renter/dashboard';

  const handleLogout = () => {
    localStorage.removeItem('boomlet_current_user');
    localStorage.removeItem('boomlet_user_role');
    navigate('/');
    setOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'shadow-float-lg' : ''}`}
      style={{ background: '#111827' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={LOGO_URL} alt="BoomLet" className="h-9 w-auto" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-grey-mid hover:text-yellow-500 text-sm font-body font-500 transition-colors">Home</Link>
            <Link to="/login" className="text-grey-mid hover:text-yellow-500 text-sm font-body font-500 transition-colors flex items-center gap-1">
              <MapPin size={14} /> Browse
            </Link>
            <Link to="/login" className="text-grey-mid hover:text-yellow-500 text-sm font-body font-500 transition-colors">How It Works</Link>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <button onClick={() => navigate(dashboardPath)}
                  className="flex items-center gap-2 text-sm text-grey-mid hover:text-yellow-500 transition-colors">
                  <LayoutDashboard size={15} /> Dashboard
                </button>
                <button onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-grey-mid hover:text-red-400 transition-colors">
                  <LogOut size={15} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login"
                  className="flex items-center gap-2 text-grey-mid hover:text-yellow-500 text-sm font-body transition-colors">
                  <LogIn size={15} /> Login
                </Link>
                <Link to="/signup"
                  className="btn-primary text-sm px-4 py-2">
                  <UserPlus size={15} /> Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="md:hidden text-grey-mid hover:text-yellow-500 p-2">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu - Glassmorphism */}
      {open && (
        <div className="md:hidden glass-dark border-t border-white/10 px-4 py-4 flex flex-col gap-3">
          <Link to="/" onClick={() => setOpen(false)} className="text-grey-mid hover:text-yellow-500 text-sm py-2">Home</Link>
          <Link to="/login" onClick={() => setOpen(false)} className="text-grey-mid hover:text-yellow-500 text-sm py-2">Browse Listings</Link>
          {user ? (
            <>
              <button onClick={() => { navigate(dashboardPath); setOpen(false); }}
                className="text-left text-grey-mid hover:text-yellow-500 text-sm py-2">Dashboard</button>
              <button onClick={handleLogout} className="text-left text-red-400 text-sm py-2">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary text-sm text-center">Login</Link>
              <Link to="/signup" onClick={() => setOpen(false)} className="btn-primary text-sm text-center">Sign Up Free</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
