import React from 'react';
import { Link } from 'react-router-dom';
import { Users, IndianRupee, Package, ShieldCheck, ArrowRight } from 'lucide-react';

const STATS = [
  { label: 'Total Users', value: '10,247', Icon: Users, color: '#FACC15' },
  { label: 'Platform Revenue', value: '₹1,31,000', Icon: IndianRupee, color: '#22C55E' },
  { label: 'Active Listings', value: '5,183', Icon: Package, color: '#FACC15' },
  { label: 'KYC Pending', value: '142', Icon: ShieldCheck, color: '#22C55E' },
];

export default function AdminOverview() {
  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Admin Overview</h2>
        <p className="text-grey-dark text-sm font-body">BoomLet platform health at a glance.</p>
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
        {[['User Control', '/admin/dashboard/users', 'Manage users, verify KYC, ban accounts'],
          ['Revenue Tracker', '/admin/dashboard/revenue', 'Track 10% platform commission & earnings']].map(([label, path, desc]) => (
          <Link key={label as string} to={path as string}
            className="dashboard-card hover:shadow-float hover:-translate-y-0.5 transition-all flex items-center justify-between group">
            <div>
              <h3 className="font-heading font-700 text-obsidian text-sm mb-1">{label as string}</h3>
              <p className="text-grey-dark text-xs font-body">{desc as string}</p>
            </div>
            <ArrowRight size={16} className="text-grey-dark group-hover:text-yellow-500 transition-colors shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}
