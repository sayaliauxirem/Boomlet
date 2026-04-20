import React from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Package, Star, TrendingUp, ArrowRight } from 'lucide-react';
import { getCurrentUser } from '@/hooks/useAuth';
import { formatPrice } from '@/lib/utils';

const STATS = [
  { label: 'Total Earnings', value: '₹1,31,000', Icon: IndianRupee, color: '#FACC15' },
  { label: 'Active Listings', value: '4', Icon: Package, color: '#22C55E' },
  { label: 'Avg Rating', value: '4.8', Icon: Star, color: '#FACC15' },
  { label: 'This Month', value: '₹35,000', Icon: TrendingUp, color: '#22C55E' },
];

export default function OwnerOverview() {
  const user = getCurrentUser();
  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Welcome, {user?.name?.split(' ')[0]}!</h2>
        <p className="text-grey-dark text-sm font-body">Your listings are live. Here's your performance today.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, value, Icon, color }) => (
          <div key={label} className="stat-card">
            <div className="w-9 h-9 flex items-center justify-center mb-3"
              style={{ background: `${color}20`, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <Icon size={18} style={{ color }} />
            </div>
            <p className="font-price font-600 text-pearl text-2xl mb-1">{value}</p>
            <p className="text-grey-mid text-xs font-body">{label}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="dashboard-card">
          <h3 className="font-heading font-700 text-obsidian text-sm mb-3">Quick Actions</h3>
          <div className="space-y-2">
            {[['Add New Listing', '/owner/dashboard/listings'], ['View Earnings', '/owner/dashboard/earnings'], ['Manage Inventory', '/owner/dashboard/inventory']].map(([label, path]) => (
              <Link key={label} to={path} className="flex items-center justify-between p-3 bg-grey-light hover:bg-yellow-500/10 transition-colors group"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                <span className="text-sm font-body font-500 text-obsidian">{label}</span>
                <ArrowRight size={14} className="text-grey-dark group-hover:text-yellow-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
        <div className="dashboard-card">
          <h3 className="font-heading font-700 text-obsidian text-sm mb-3">KYC Status</h3>
          <div className="flex items-center gap-3 p-3 bg-green/10 border border-green/20"
            style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
            <div className="w-3 h-3 bg-green rounded-full animate-pulse" />
            <div>
              <p className="text-green font-heading font-700 text-sm">Verified Owner</p>
              <p className="text-grey-dark text-xs font-body">Your listings appear with the Verified badge.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
