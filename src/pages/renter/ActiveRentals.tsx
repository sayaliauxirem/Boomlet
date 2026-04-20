import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Package, AlertTriangle } from 'lucide-react';

const ACTIVE = [
  { id: 'a1', title: 'Canon EOS R6 Camera Kit', location: 'HSR Layout, Bangalore', startDate: '2025-04-14', endDate: '2025-04-20', amount: 7200, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=120&h=80&fit=crop', deliveryStatus: 'in_transit' },
  { id: 'a2', title: 'Royal Enfield Classic 350', location: 'Bandra, Mumbai', startDate: '2025-04-16', endDate: '2025-04-18', amount: 1600, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=80&fit=crop', deliveryStatus: 'delivered' },
];

function getDaysLeft(endDate: string) {
  const diff = new Date(endDate).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

const STATUS_STEPS = ['pending', 'picked_up', 'in_transit', 'delivered'];

export default function ActiveRentals() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick(p => p + 1), 60000); return () => clearInterval(t); }, []);

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl mb-1">Active Rentals</h2>
        <p className="text-grey-dark text-sm font-body">Track your ongoing rentals and delivery status.</p>
      </div>

      {ACTIVE.map(rental => {
        const daysLeft = getDaysLeft(rental.endDate);
        const stepIdx = STATUS_STEPS.indexOf(rental.deliveryStatus);
        const urgent = daysLeft <= 1;

        return (
          <div key={rental.id} className="dashboard-card space-y-4">
            <div className="flex items-start gap-4">
              <img src={rental.image} alt={rental.title}
                className="w-24 h-16 object-cover shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }} />
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-700 text-obsidian text-sm mb-1">{rental.title}</h3>
                <p className="text-grey-dark text-xs flex items-center gap-1 mb-2">
                  <MapPin size={10} /> {rental.location}
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                  <div className={`flex items-center gap-1.5 px-2 py-1 text-xs font-heading font-700
                    ${urgent ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}
                    style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
                    {urgent && <AlertTriangle size={11} />}
                    <Clock size={11} />
                    {daysLeft === 0 ? 'Due Today!' : `${daysLeft} days left`}
                  </div>
                  <span className="font-price font-600 text-obsidian text-sm">₹{rental.amount.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Delivery Progress */}
            <div>
              <p className="text-xs text-grey-dark font-body mb-3">Delivery Status</p>
              <div className="flex items-center gap-0">
                {STATUS_STEPS.map((step, i) => (
                  <React.Fragment key={step}>
                    <div className={`flex flex-col items-center gap-1 flex-1`}>
                      <div className={`w-7 h-7 flex items-center justify-center text-xs font-heading font-700 transition-all
                        ${i <= stepIdx ? 'bg-green text-white' : 'bg-grey-light text-grey-dark'}`}
                        style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                        {i < stepIdx ? '✓' : i + 1}
                      </div>
                      <p className="text-xs text-grey-dark text-center capitalize" style={{ fontSize: 10 }}>
                        {step.replace('_', ' ')}
                      </p>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div className={`h-0.5 flex-1 mb-5 transition-colors ${i < stepIdx ? 'bg-green' : 'bg-grey-light'}`} />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
