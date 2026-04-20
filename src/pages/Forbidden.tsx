import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldX, Home } from 'lucide-react';
import { LOGO_URL } from '@/constants';
import { getUserRole } from '@/hooks/useAuth';

export default function Forbidden() {
  const role = getUserRole();
  const dashPath = role === 'owner' ? '/owner/dashboard' : role === 'delivery' ? '/delivery/dashboard' : '/renter/dashboard';

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <img src={LOGO_URL} alt="BoomLet" className="h-10 w-auto mx-auto mb-8" />
        <div className="w-20 h-20 mx-auto flex items-center justify-center mb-6"
          style={{ background: 'rgba(239,68,68,0.1)', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
          <ShieldX size={36} className="text-red-500" />
        </div>
        <h2 className="font-heading font-800 text-pearl text-2xl mb-2">Access Denied</h2>
        <p className="text-grey-mid font-body text-sm mb-8">You don't have permission to view this page. Please use your designated dashboard.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {role && <Link to={dashPath} className="btn-primary"><Home size={16} /> My Dashboard</Link>}
          <Link to="/" className="btn-secondary">Go Home</Link>
        </div>
      </div>
    </div>
  );
}
