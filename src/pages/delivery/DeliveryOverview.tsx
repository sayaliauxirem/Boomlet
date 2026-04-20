import React from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Package, MapPin, Zap, ArrowRight } from 'lucide-react';
import { getCurrentUser } from '@/hooks/useAuth';

const STATS = [
  { label: "Today's Earnings", value: '₹680', Icon: IndianRupee, color: '#FACC15' },
  { label: 'Deliveries Done', value: '47', Icon: Package, color: '#22C55E' },
  { label: 'KM Covered', value: '312', Icon: MapPin, color: '#FACC15' },
  { label: 'Open Jobs', value: '2', Icon: Zap, color: '#22C55E' },
];

export default function DeliveryOverview() {
  const user = getCurrentUser();
  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Hey, {user?.name?.split(' ')[0]}!</h2>
        <p className="text-grey-dark text-sm font-body">2 new jobs available near you. Start earning now.</p>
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
      <div className="bg-yellow-500 p-5 flex items-center justify-between"
        style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
        <div>
          <p className="font-heading font-800 text-obsidian text-base">New Job Alert!</p>
          <p className="text-obsidian/70 text-xs font-body">Koramangala → Indiranagar · 3.2km · ₹120</p>
        </div>
        <Link to="/delivery/dashboard/jobs" className="btn-secondary text-sm">View Jobs <ArrowRight size={14} /></Link>
      </div>
    </div>
  );
}
