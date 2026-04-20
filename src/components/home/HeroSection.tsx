import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Play } from 'lucide-react';

const ROTATING_WORDS = ['Vehicles', 'Gadgets', 'Fashion', 'Real Estate', 'Tools'];

export default function HeroSection() {
  const [wordIdx, setWordIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % ROTATING_WORDS.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden poly-bg-anim pt-16">
      {/* Polygonal decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 opacity-10"
          style={{ background: '#FACC15', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
        <div className="absolute bottom-20 -left-16 w-64 h-64 opacity-5"
          style={{ background: '#FACC15', clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />
        <div className="absolute top-1/3 right-1/4 w-32 h-32 opacity-10"
          style={{ background: '#22C55E', clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
        {/* Grid lines */}
        {[...Array(8)].map((_, i) => (
          <div key={i} className="absolute w-px opacity-5"
            style={{ left: `${(i + 1) * 12.5}%`, top: 0, bottom: 0, background: '#FACC15' }} />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-heading font-600 tracking-widest uppercase mb-6"
              style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
              <div className="w-2 h-2 bg-green rounded-full animate-pulse" />
              India's #1 Hyperlocal Rental Platform
            </div>

            <h1 className="font-heading font-900 text-pearl leading-tight mb-2" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
              Rent Anything,
            </h1>
            <h1 className="font-heading font-900 leading-tight mb-2" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: '#FACC15' }}>
              Anywhere.
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="font-heading font-600 text-grey-mid text-xl">Discover</span>
              <span className="font-heading font-800 text-xl text-pearl transition-all duration-500"
                style={{ minWidth: 120 }}>
                {ROTATING_WORDS[wordIdx]}
              </span>
            </div>

            <p className="text-grey-mid font-body text-base leading-relaxed max-w-md mb-8">
              Connect with owners in your neighbourhood. Rent premium items at a fraction of the purchase price — verified, insured, and delivered to your door.
            </p>

            {/* Search Bar */}
            <div className="flex items-stretch gap-0 mb-8 max-w-lg">
              <div className="flex items-center gap-2 flex-1 bg-pearl px-4 py-3 border-2 border-yellow-500"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 10px 100%, 0 calc(100% - 10px))' }}>
                <MapPin size={16} className="text-grey-dark shrink-0" />
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search items near you..."
                  className="flex-1 text-sm text-obsidian outline-none bg-transparent font-body" />
              </div>
              <Link to="/login"
                className="flex items-center gap-2 px-5 py-3 bg-yellow-500 text-obsidian font-heading font-700 text-sm hover:bg-yellow-400 active:scale-95 transition-all"
                style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)' }}>
                <Search size={16} /> Search
              </Link>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/signup" className="btn-primary">
                Start Renting Free <ArrowRight size={16} />
              </Link>
              <Link to="/signup?role=owner" className="btn-outline">
                List Your Item
              </Link>
            </div>

            {/* Mini stats */}
            <div className="flex items-center gap-8">
              {[['10K+', 'Users'], ['5K+', 'Items'], ['50+', 'Cities']].map(([v, l]) => (
                <div key={l}>
                  <p className="font-heading font-800 text-yellow-500 text-xl">{v}</p>
                  <p className="text-grey-mid text-xs font-body">{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — floating cards */}
          <div className="relative hidden lg:block h-[480px]">
            {/* Main card */}
            <div className="absolute top-8 left-8 right-0 bg-white shadow-float-lg p-5 animate-float"
              style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>
              <div className="flex items-start gap-4">
                <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=120&h=90&fit=crop"
                  alt="Camera" className="w-24 h-20 object-cover"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }} />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-heading font-700 text-obsidian text-sm">Canon EOS R6 Kit</h3>
                    <span className="badge-verified text-xs">Verified</span>
                  </div>
                  <p className="text-grey-dark text-xs mb-2 flex items-center gap-1">
                    <MapPin size={10} /> HSR Layout, Bangalore
                  </p>
                  <p className="font-price font-600 text-obsidian text-lg">₹1,200<span className="text-xs text-grey-dark font-body">/day</span></p>
                </div>
              </div>
            </div>

            {/* Second card */}
            <div className="absolute bottom-12 right-0 left-16 bg-obsidian p-4 shadow-float"
              style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)' }}>
              <div className="flex items-center gap-3">
                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=80&h=60&fit=crop"
                  alt="Bike" className="w-16 h-12 object-cover rounded" />
                <div>
                  <p className="font-heading font-600 text-pearl text-sm">Royal Enfield Classic 350</p>
                  <p className="text-grey-mid text-xs mb-1">Bandra, Mumbai</p>
                  <p className="font-price font-600 text-yellow-500">₹800<span className="text-grey-mid text-xs font-body">/day</span></p>
                </div>
              </div>
            </div>

            {/* Active users bubble */}
            <div className="absolute top-6 right-4 bg-green text-white px-3 py-2 text-xs font-heading font-600 shadow-float"
              style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                240 Active Now
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom polygon clip */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-pearl"
        style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 0 100%)' }} />
    </section>
  );
}
