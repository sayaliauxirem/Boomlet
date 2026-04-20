import React from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Package, History, Star, ArrowRight, ShoppingBag } from 'lucide-react';
import { getCurrentUser } from '@/hooks/useAuth';
import { formatPrice } from '@/lib/utils';

const STATS = [
  { label: 'Total Spent', value: '₹14,200', Icon: IndianRupee, color: '#FACC15' },
  { label: 'Active Rentals', value: '2', Icon: Package, color: '#22C55E' },
  { label: 'Completed', value: '8', Icon: History, color: '#FACC15' },
  { label: 'Avg Rating Given', value: '4.8', Icon: Star, color: '#22C55E' },
];

const RECENT = [
  { title: 'Canon EOS R6 Camera', date: 'Apr 14 – Apr 17', amount: 3600, status: 'active' },
  { title: 'Royal Enfield Classic 350', date: 'Apr 1 – Apr 3', amount: 1600, status: 'completed' },
  { title: 'DJI Mini 3 Pro Drone', date: 'Mar 20 – Mar 22', amount: 4000, status: 'completed' },
];

export default function Overview() {
  const user = getCurrentUser();

  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Good morning, {user?.name?.split(' ')[0]}!</h2>
        <p className="text-grey-dark text-sm font-body">Here's your rental activity at a glance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, value, Icon, color }) => (
          <div key={label} className="stat-card">
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 flex items-center justify-center"
                style={{ background: `${color}20`, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                <Icon size={18} style={{ color }} />
              </div>
            </div>
            <p className="font-price font-600 text-pearl text-2xl mb-1">{value}</p>
            <p className="text-grey-mid text-xs font-body">{label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="dashboard-card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-700 text-obsidian text-base">Recent Activity</h3>
          <Link to="/renter/dashboard/history"
            className="text-xs text-yellow-500 font-heading font-600 flex items-center gap-1 hover:gap-2 transition-all">
            View All <ArrowRight size={12} />
          </Link>
        </div>
        <div className="space-y-3">
          {RECENT.map((r, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-grey-light last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-grey-light flex items-center justify-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
                  <ShoppingBag size={14} className="text-grey-dark" />
                </div>
                <div>
                  <p className="font-body font-500 text-obsidian text-sm">{r.title}</p>
                  <p className="text-grey-dark text-xs">{r.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-price font-600 text-obsidian text-sm">₹{formatPrice(r.amount)}</p>
                <span className={`text-xs font-heading font-600 ${r.status === 'active' ? 'text-green' : 'text-grey-dark'}`}>
                  {r.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-obsidian p-6 flex items-center justify-between"
        style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
        <div>
          <h3 className="font-heading font-700 text-pearl text-base mb-1">Ready to rent something new?</h3>
          <p className="text-grey-mid text-xs font-body">Browse 5,000+ verified listings near you.</p>
        </div>
        <Link to="/renter/dashboard/marketplace" className="btn-primary text-sm">
          Browse <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
