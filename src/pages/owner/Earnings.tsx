import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { EARNINGS_DATA } from '@/constants';
import { formatPrice } from '@/lib/utils';
import { IndianRupee, TrendingUp, Calendar, Award } from 'lucide-react';

const SUMMARY = [
  { label: 'Total Earned', value: '₹1,31,000', Icon: IndianRupee, color: '#FACC15' },
  { label: 'This Month', value: '₹35,000', Icon: TrendingUp, color: '#22C55E' },
  { label: 'Total Bookings', value: '92', Icon: Calendar, color: '#FACC15' },
  { label: 'Top Month', value: 'Jun', Icon: Award, color: '#22C55E' },
];

export default function Earnings() {
  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Earnings Dashboard</h2>
        <p className="text-grey-dark text-sm font-body">Track your rental income over time.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {SUMMARY.map(({ label, value, Icon, color }) => (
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

      {/* Line Chart */}
      <div className="dashboard-card">
        <h3 className="font-heading font-700 text-obsidian text-sm mb-5">Monthly Earnings (₹)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={EARNINGS_DATA}>
            <defs>
              <linearGradient id="earningsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FACC15" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#FACC15" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#9ca3af' }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip
              formatter={(v: number) => [`₹${formatPrice(v)}`, 'Earnings']}
              contentStyle={{ background: '#111827', border: 'none', borderRadius: 0, fontFamily: 'Inter', fontSize: 12, color: '#fff',
                clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }} />
            <Area type="monotone" dataKey="earnings" stroke="#FACC15" strokeWidth={2} fill="url(#earningsGrad)" dot={{ r: 4, fill: '#FACC15' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Bookings Chart */}
      <div className="dashboard-card">
        <h3 className="font-heading font-700 text-obsidian text-sm mb-5">Monthly Bookings</h3>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={EARNINGS_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#111827', border: 'none', borderRadius: 0, fontFamily: 'Inter', fontSize: 12, color: '#fff' }} />
            <Line type="monotone" dataKey="bookings" stroke="#22C55E" strokeWidth={2} dot={{ r: 4, fill: '#22C55E' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
