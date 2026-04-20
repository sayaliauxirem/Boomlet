import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, ChevronRight } from 'lucide-react';
import { ICON_URL } from '@/constants';
import PolygonalModal from '@/components/features/PolygonalModal';
import type { User } from '@/types';

interface NavItem { label: string; path: string; Icon: React.ElementType; }

interface Props {
  navItems: NavItem[];
  user: User | null;
  collapsed?: boolean;
}

export default function DashboardSidebar({ navItems, user, collapsed = false }: Props) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = React.useState(false);

  const handleLogout = () => {
    localStorage.removeItem('boomlet_current_user');
    localStorage.removeItem('boomlet_user_role');
    navigate('/');
  };

  return (
    <>
      <aside className={`fixed left-0 top-0 h-screen flex flex-col z-30 transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`}
        style={{ background: '#111827', borderRight: '1px solid #1f2937' }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-obsidian-lighter shrink-0">
          <img src={ICON_URL} alt="BoomLet" className="w-8 h-8 shrink-0" />
          {!collapsed && <span className="font-heading font-800 text-pearl text-lg tracking-tight">BoomLet</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 overflow-y-auto space-y-1">
          {navItems.map(({ label, path, Icon }) => {
            const active = location.pathname === path;
            return (
              <Link key={path} to={path}
                className={`flex items-center gap-3 px-3 py-3 text-sm font-body rounded-lg transition-all duration-200
                  ${active ? 'bg-yellow-500 text-obsidian font-600' : 'text-grey-mid hover:bg-obsidian-light hover:text-pearl'}`}
                style={active ? { clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' } : undefined}>
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span>{label}</span>}
                {!collapsed && active && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="border-t border-obsidian-lighter px-3 py-4 shrink-0">
          {!collapsed && user && (
            <div className="flex items-center gap-3 mb-3 px-1">
              <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-obsidian font-heading font-700 text-sm shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-pearl text-xs font-600 truncate">{user.name}</p>
                <p className="text-grey-dark text-xs capitalize">{user.role}</p>
              </div>
            </div>
          )}
          <button onClick={() => setShowLogout(true)}
            className="flex items-center gap-3 w-full px-3 py-2 text-sm text-grey-mid hover:text-red-400 hover:bg-obsidian-light rounded-lg transition-all">
            <LogOut size={16} className="shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <PolygonalModal isOpen={showLogout} title="Confirm Logout" onClose={() => setShowLogout(false)}
        onConfirm={handleLogout} confirmLabel="Logout" confirmVariant="danger">
        <p className="text-grey-dark text-sm">Are you sure you want to log out of your BoomLet account?</p>
      </PolygonalModal>
    </>
  );
}
