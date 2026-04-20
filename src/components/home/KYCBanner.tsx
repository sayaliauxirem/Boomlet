import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, ArrowRight } from 'lucide-react';

export default function KYCBanner() {
  return (
    <section className="py-12 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-64 opacity-5 rounded-full"
          style={{ background: '#FACC15', filter: 'blur(60px)' }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 flex items-center justify-center shrink-0"
              style={{ background: '#FACC15', clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)' }}>
              <ShieldCheck size={28} className="text-obsidian" />
            </div>
            <div>
              <h2 className="font-heading font-800 text-pearl text-xl mb-1">
                Get KYC Verified in{' '}
                <span style={{ color: '#FACC15' }}>Under 2 Minutes</span>
              </h2>
              <p className="text-grey-mid text-sm font-body">
                Verified users get priority listings, higher trust scores, and access to premium items. One-time process.
              </p>
              <div className="flex items-center gap-4 mt-3">
                {['Aadhaar Card', 'Selfie Verification', 'Instant Approval'].map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-xs text-grey-mid">
                    <div className="w-1.5 h-1.5 bg-green rounded-full" />
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <div className="flex items-center gap-1 text-grey-mid text-sm">
              <Clock size={14} className="text-yellow-500" />
              <span>~2 min</span>
            </div>
            <Link to="/signup"
              className="btn-primary whitespace-nowrap">
              Verify Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
