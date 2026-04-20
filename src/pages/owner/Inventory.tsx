import React, { useState, useEffect } from 'react';
import { getListings, updateListing } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import { MapPin, Wrench, CheckCircle } from 'lucide-react';
import type { Listing } from '@/types';

export default function Inventory() {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => { getListings().then(setListings); }, []);

  const toggleAvailability = async (listing: Listing) => {
    const updated = await updateListing(listing.id, { isAvailable: !listing.isAvailable });
    setListings(p => p.map(l => l.id === listing.id ? updated : l));
    showToast(`${listing.title} marked as ${!listing.isAvailable ? 'Available' : 'Maintenance'}`, 'success');
  };

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div>
        <h2 className="font-heading font-700 text-obsidian text-xl">Inventory Manager</h2>
        <p className="text-grey-dark text-sm font-body">Toggle item availability. Set to "Maintenance" to pause new bookings.</p>
      </div>

      <div className="space-y-3">
        {listings.map(l => (
          <div key={l.id} className="dashboard-card flex items-center gap-4">
            <img src={l.images[0]} alt={l.title}
              className="w-16 h-12 object-cover shrink-0"
              style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }} />
            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-700 text-obsidian text-sm truncate">{l.title}</h3>
              <p className="text-grey-dark text-xs flex items-center gap-1">
                <MapPin size={10} /> {l.location} &nbsp;·&nbsp;
                <span className="font-price font-600">₹{l.pricePerDay.toLocaleString('en-IN')}/day</span>
              </p>
            </div>

            {/* Status indicator */}
            <div className={`flex items-center gap-1.5 px-2 py-1 text-xs font-heading font-600 shrink-0
              ${l.isAvailable ? 'bg-green/10 text-green' : 'bg-yellow-500/10 text-yellow-500'}`}
              style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
              {l.isAvailable ? <CheckCircle size={11} /> : <Wrench size={11} />}
              {l.isAvailable ? 'Available' : 'Maintenance'}
            </div>

            {/* Toggle */}
            <button onClick={() => toggleAvailability(l)}
              className={`relative w-12 h-6 rounded-full transition-all duration-300 shrink-0
                ${l.isAvailable ? 'bg-green' : 'bg-grey-mid'}`}>
              <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300
                ${l.isAvailable ? 'left-6' : 'left-0.5'}`} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
