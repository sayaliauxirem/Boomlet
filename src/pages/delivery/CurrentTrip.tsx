import React, { useState } from 'react';
import { Package, Navigation, CheckCircle, Truck, ArrowRight, MapPin, IndianRupee } from 'lucide-react';
import { showToast } from '@/components/features/Toast';

const STEPS = [
  { label: 'Picked Up', desc: 'Item collected from owner', Icon: Package },
  { label: 'In Transit', desc: 'Heading to renter', Icon: Truck },
  { label: 'Delivered', desc: 'Handover complete', Icon: CheckCircle },
];

const TRIP = {
  id: 'T-8821',
  pickup: 'HSR Layout, Bangalore',
  drop: 'Koramangala, Bangalore',
  item: 'Canon EOS R6 Camera Kit',
  distance: '4.2 km',
  earnings: 150,
};

export default function CurrentTrip() {
  const [step, setStep] = useState(0);

  const advance = () => {
    if (step >= STEPS.length - 1) return;
    const next = step + 1;
    setStep(next);
    showToast(STEPS[next].label === 'Delivered' ? 'Delivery complete! ₹150 credited.' : `Status updated: ${STEPS[next].label}`, 'success');
  };

  const isComplete = step === STEPS.length - 1;

  return (
    <div className="space-y-6 animate-slide-in-up max-w-xl">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Current Trip</h2>
        <p className="text-grey-dark text-sm font-body">Trip #{TRIP.id} · {TRIP.distance}</p>
      </div>

      {/* Trip Card */}
      <div className="dashboard-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-heading font-700 text-obsidian text-sm">{TRIP.item}</h3>
          <span className="font-price font-600 text-yellow-500 flex items-center gap-0.5">
            <IndianRupee size={13} />{TRIP.earnings}
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-grey-dark">
            <div className="w-5 h-5 bg-green flex items-center justify-center"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <MapPin size={10} className="text-white" />
            </div>
            {TRIP.pickup}
          </div>
          <div className="flex items-center gap-2 text-sm text-grey-dark">
            <div className="w-5 h-5 bg-yellow-500 flex items-center justify-center"
              style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <Navigation size={10} className="text-obsidian" />
            </div>
            {TRIP.drop}
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="dashboard-card">
        <h3 className="font-heading font-700 text-obsidian text-sm mb-6">Delivery Progress</h3>
        <div className="space-y-4">
          {STEPS.map(({ label, desc, Icon }, i) => {
            const done = i <= step;
            const current = i === step;
            return (
              <div key={i} className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-10 h-10 flex items-center justify-center shrink-0 transition-all duration-300
                  ${done ? 'bg-green text-white' : 'bg-grey-light text-grey-dark'}`}
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                  <Icon size={18} />
                </div>
                {/* Content */}
                <div className="flex-1 pb-4 border-b border-grey-light last:border-0">
                  <div className="flex items-center gap-2">
                    <p className={`font-heading font-700 text-sm ${done ? 'text-obsidian' : 'text-grey-dark'}`}>{label}</p>
                    {current && !isComplete && (
                      <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2 py-0.5 font-heading font-600">CURRENT</span>
                    )}
                    {done && i < step && <CheckCircle size={14} className="text-green" />}
                  </div>
                  <p className="text-grey-dark text-xs font-body mt-0.5">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {!isComplete ? (
          <button onClick={advance} className="btn-primary w-full justify-center mt-4">
            Mark as "{STEPS[step + 1]?.label}" <ArrowRight size={14} />
          </button>
        ) : (
          <div className="mt-4 p-4 bg-green/10 border border-green/20 text-center"
            style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
            <CheckCircle size={24} className="text-green mx-auto mb-1" />
            <p className="font-heading font-700 text-green text-sm">Trip Complete!</p>
            <p className="text-grey-dark text-xs font-body">₹{TRIP.earnings} has been credited to your wallet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
