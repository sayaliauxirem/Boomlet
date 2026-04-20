import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Star, CheckCircle, IndianRupee } from 'lucide-react';
import { getListings } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import type { Listing } from '@/types';

const CATS = ['All', 'vehicles', 'tech', 'fashion', 'realestate', 'tools', 'sports'];

export default function Marketplace() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [filtered, setFiltered] = useState<Listing[]>([]);
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getListings().then(data => { setListings(data); setFiltered(data); setLoading(false); });
  }, []);

  useEffect(() => {
    let data = cat === 'All' ? listings : listings.filter(l => l.category === cat);
    if (search) data = data.filter(l => l.title.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase()));
    setFiltered(data);
  }, [cat, search, listings]);

  const handleBook = (listing: Listing) => {
    if (!listing.isAvailable) { showToast('This item is currently reserved.', 'warning'); return; }
    showToast(`Booking request sent for "${listing.title}"!`, 'success');
  };

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 flex-1 bg-white border border-grey-light px-3 py-2.5 focus-within:border-yellow-500 transition-colors"
          style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
          <Search size={14} className="text-grey-dark shrink-0" />
          <input placeholder="Search items, locations..." value={search} onChange={e => setSearch(e.target.value)}
            className="flex-1 text-sm text-obsidian outline-none font-body" />
        </div>
        <button className="flex items-center gap-2 btn-secondary text-sm px-4 py-2.5">
          <Filter size={14} /> Filters
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)}
            className={`shrink-0 px-3 py-1.5 text-xs font-heading font-600 transition-all
              ${cat === c ? 'bg-yellow-500 text-obsidian' : 'bg-white border border-grey-light text-grey-dark hover:border-yellow-500'}`}
            style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
            {c === 'All' ? 'All' : c.charAt(0).toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white h-64 animate-pulse"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-grey-dark font-body">
          <Search size={40} className="mx-auto mb-3 opacity-30" />
          <p>No listings found. Try a different search or category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(listing => (
            <div key={listing.id} className="bg-white shadow-card hover:shadow-float hover:-translate-y-0.5 transition-all overflow-hidden"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
              <div className="relative h-40 overflow-hidden">
                <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
                {!listing.isAvailable && (
                  <div className="absolute inset-0 bg-obsidian/60 flex items-center justify-center">
                    <span className="text-yellow-500 font-heading font-700 text-xs tracking-widest">RESERVED</span>
                  </div>
                )}
                {listing.isVerified && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-green text-white text-xs px-2 py-0.5 font-600">
                    <CheckCircle size={10} /> Verified
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-heading font-700 text-obsidian text-sm mb-1 truncate">{listing.title}</h3>
                <p className="text-grey-dark text-xs flex items-center gap-1 mb-3">
                  <MapPin size={10} /> {listing.location}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <p className="font-price font-600 text-obsidian">₹{listing.pricePerDay.toLocaleString('en-IN')}<span className="text-xs text-grey-dark font-body">/day</span></p>
                  <div className="flex items-center gap-1 text-xs text-grey-dark">
                    <Star size={11} className="text-yellow-500 fill-yellow-500" /> {listing.rating}
                  </div>
                </div>
                <button onClick={() => handleBook(listing)}
                  className={`w-full text-xs py-2 font-heading font-700 transition-all active:scale-95
                    ${listing.isAvailable ? 'bg-yellow-500 text-obsidian hover:bg-yellow-400' : 'bg-grey-light text-grey-dark cursor-not-allowed'}`}
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                  {listing.isAvailable ? 'Book Now' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
