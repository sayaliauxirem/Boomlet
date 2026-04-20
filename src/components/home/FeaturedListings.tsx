import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, CheckCircle, IndianRupee } from 'lucide-react';
import { MOCK_LISTINGS } from '@/constants';

export default function FeaturedListings() {
  return (
    <section className="py-16 bg-grey-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Top Picks Near You</p>
            <h2 className="section-title">Featured Listings</h2>
          </div>
          <Link to="/login" className="btn-secondary text-xs px-4 py-2 hidden sm:flex">View All</Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_LISTINGS.map((listing, i) => (
            <Link key={listing.id} to="/login"
              className="group bg-white shadow-card hover:shadow-float-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
              {/* Image */}
              <div className="relative overflow-hidden h-44">
                <img src={listing.images[0]} alt={listing.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                {!listing.isAvailable && (
                  <div className="absolute inset-0 bg-obsidian/70 flex items-center justify-center">
                    <span className="font-heading font-700 text-yellow-500 text-xs tracking-widest uppercase">Reserved</span>
                  </div>
                )}
                {listing.isVerified && (
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-green text-white text-xs px-2 py-0.5 font-heading font-600">
                    <CheckCircle size={10} /> Verified
                  </div>
                )}
                <div className="absolute top-2 right-2 bg-obsidian/80 text-pearl text-xs px-2 py-0.5 font-price font-600">
                  {listing.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-heading font-700 text-obsidian text-sm mb-1 truncate">{listing.title}</h3>
                <p className="text-grey-dark text-xs flex items-center gap-1 mb-3">
                  <MapPin size={10} /> {listing.location}
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-price font-600 text-obsidian text-base">
                    ₹{listing.pricePerDay.toLocaleString('en-IN')}
                    <span className="text-grey-dark text-xs font-body font-400">/day</span>
                  </p>
                  <div className="flex items-center gap-1 text-xs text-grey-dark">
                    <Star size={11} className="text-yellow-500 fill-yellow-500" />
                    {listing.rating} ({listing.reviewCount})
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex sm:hidden justify-center mt-6">
          <Link to="/login" className="btn-secondary text-sm">View All Listings</Link>
        </div>
      </div>
    </section>
  );
}
