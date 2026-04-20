import React, { useState } from 'react';
import { Download, Star, Search, FileText } from 'lucide-react';
import { showToast } from '@/components/features/Toast';
import { formatPrice } from '@/lib/utils';

const HISTORY = [
  { id: 'B001', title: 'Canon EOS R6 Camera Kit', category: 'Tech', startDate: '2025-03-10', endDate: '2025-03-13', amount: 3600, status: 'completed', rating: 5 },
  { id: 'B002', title: 'Royal Enfield Classic 350', category: 'Vehicles', startDate: '2025-03-01', endDate: '2025-03-03', amount: 1600, status: 'completed', rating: 4 },
  { id: 'B003', title: 'DJI Mini 3 Pro Drone', category: 'Tech', startDate: '2025-02-20', endDate: '2025-02-22', amount: 4000, status: 'completed', rating: 5 },
  { id: 'B004', title: 'Designer Lehenga', category: 'Fashion', startDate: '2025-02-10', endDate: '2025-02-11', amount: 3500, status: 'cancelled', rating: 0 },
  { id: 'B005', title: 'GoPro Hero 11', category: 'Tech', startDate: '2025-01-15', endDate: '2025-01-18', amount: 1800, status: 'completed', rating: 4 },
];

export default function BookingHistory() {
  const [search, setSearch] = useState('');
  const filtered = HISTORY.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));
  const total = HISTORY.filter(b => b.status === 'completed').reduce((a, b) => a + b.amount, 0);

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-700 text-obsidian text-xl">Booking History</h2>
          <p className="text-grey-dark text-sm font-body">Total spent: <span className="font-price font-600 text-obsidian">₹{formatPrice(total)}</span></p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-grey-light px-3 py-2 focus-within:border-yellow-500 transition-colors"
          style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
          <Search size={13} className="text-grey-dark" />
          <input placeholder="Search bookings..." value={search} onChange={e => setSearch(e.target.value)}
            className="text-sm text-obsidian outline-none font-body w-40" />
        </div>
      </div>

      <div className="dashboard-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-obsidian">
              <tr>
                {['Booking ID', 'Item', 'Category', 'Dates', 'Amount', 'Status', 'Rating', 'Receipt'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-heading font-600 text-grey-mid whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-light">
              {filtered.map(b => (
                <tr key={b.id} className="hover:bg-grey-light/50 transition-colors">
                  <td className="px-4 py-3 font-price text-xs text-grey-dark">#{b.id}</td>
                  <td className="px-4 py-3 font-body font-500 text-obsidian text-xs max-w-[140px] truncate">{b.title}</td>
                  <td className="px-4 py-3 text-xs text-grey-dark">{b.category}</td>
                  <td className="px-4 py-3 text-xs text-grey-dark whitespace-nowrap">
                    {b.startDate} → {b.endDate}
                  </td>
                  <td className="px-4 py-3 font-price font-600 text-obsidian text-xs">₹{formatPrice(b.amount)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block text-xs font-heading font-600 px-2 py-0.5
                      ${b.status === 'completed' ? 'bg-green/10 text-green' : 'bg-red-500/10 text-red-500'}`}
                      style={{ clipPath: 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)' }}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {b.rating > 0 && (
                      <div className="flex items-center gap-0.5">
                        {[...Array(b.rating)].map((_, i) => <Star key={i} size={11} className="text-yellow-500 fill-yellow-500" />)}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => showToast(`Receipt for ${b.title} downloaded!`, 'success')}
                      className="flex items-center gap-1 text-xs text-grey-dark hover:text-yellow-500 transition-colors">
                      <Download size={13} /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
