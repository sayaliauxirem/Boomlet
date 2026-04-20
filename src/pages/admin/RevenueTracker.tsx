import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { EARNINGS_DATA } from '@/constants';
import { IndianRupee, TrendingUp, Percent, Package } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

const COMMISSION_RATE = 0.1;
const commissionData = EARNINGS_DATA.map(d => ({
  ...d,
  commission: Math.round(d.earnings * COMMISSION_RATE),
}));

const totalGMV = commissionData.reduce((a, d) => a + d.earnings, 0);
const totalCommission = Math.round(totalGMV * COMMISSION_RATE);

const BIG_STATS = [
  { label: 'Gross GMV', value: `₹${formatPrice(totalGMV)}`, Icon: TrendingUp, color: '#FACC15' },
  { label: 'Platform Revenue (10%)', value: `₹${formatPrice(totalCommission)}`, Icon: IndianRupee, color: '#22C55E' },
  { label: 'Commission Rate', value: '10%', Icon: Percent, color: '#FACC15' },
  { label: 'Total Transactions', value: '92', Icon: Package, color: '#22C55E' },
];

export default function RevenueTracker() {
  return (
    <div className="space-y-6 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Revenue Tracker</h2>
        <p className="text-grey-dark text-sm font-body">Platform earns 10% commission on every completed transaction.</p>
      </div>

      {/* Big numeric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {BIG_STATS.map(({ label, value, Icon, color }) => (
          <div key={label} className="bg-obsidian p-6 relative overflow-hidden"
            style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)' }}>
            <div className="absolute -right-4 -bottom-4 opacity-5">
              <Icon size={72} style={{ color }} />
            </div>
            <div className="w-8 h-8 flex items-center justify-center mb-3"
              style={{ background: `${color}20`, clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <Icon size={16} style={{ color }} />
            </div>
            <p className="font-price font-600 text-pearl text-xl mb-1">{value}</p>
            <p className="text-grey-mid text-xs font-body">{label}</p>
          </div>
        ))}
      </div>

      {/* Bar Chart */}
      <div className="dashboard-card">
        <h3 className="font-heading font-700 text-obsidian text-sm mb-5">Monthly GMV vs Commission (₹)</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={commissionData} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: 'Inter', fill: '#9ca3af' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#9ca3af' }} axisLine={false} tickLine={false}
              tickFormatter={v => `₹${(v / 1000).toFixed(0)}K`} />
            <Tooltip
              formatter={(v: number, name: string) => [`₹${formatPrice(v)}`, name === 'earnings' ? 'GMV' : 'Commission']}
              contentStyle={{ background: '#111827', border: 'none', fontFamily: 'Inter', fontSize: 12, color: '#fff',
                clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }} />
            <Bar dataKey="earnings" fill="#FACC15" name="GMV" radius={[2, 2, 0, 0]} />
            <Bar dataKey="commission" fill="#22C55E" name="Commission" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Commission breakdown table */}
      <div className="dashboard-card overflow-hidden p-0">
        <div className="px-5 py-3 bg-obsidian">
          <h3 className="font-heading font-600 text-grey-mid text-xs">Monthly Commission Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-grey-light">
              <tr>
                {['Month', 'Bookings', 'GMV', 'Commission (10%)', 'Net to Owners'].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-xs font-heading font-600 text-obsidian">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-light">
              {commissionData.map(d => (
                <tr key={d.month} className="hover:bg-grey-light/50 transition-colors">
                  <td className="px-4 py-3 font-heading font-600 text-obsidian text-xs">{d.month} 2025</td>
                  <td className="px-4 py-3 text-xs text-grey-dark">{d.bookings}</td>
                  <td className="px-4 py-3 font-price font-600 text-obsidian text-xs">₹{formatPrice(d.earnings)}</td>
                  <td className="px-4 py-3 font-price font-600 text-green text-xs">₹{formatPrice(d.commission)}</td>
                  <td className="px-4 py-3 font-price font-600 text-obsidian text-xs">₹{formatPrice(d.earnings - d.commission)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
