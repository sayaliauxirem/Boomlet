import React from 'react';
import { Search, ShieldCheck, Package, ArrowRight } from 'lucide-react';

const STEPS = [
  { Icon: Search, step: '01', title: 'Find & Discover', desc: 'Search for items near you. Filter by category, price, and location. Browse verified listings.', color: '#FACC15' },
  { Icon: ShieldCheck, step: '02', title: 'Book & Pay Securely', desc: 'Pick your dates, complete KYC in 2 minutes, and pay securely. Insured by top partners.', color: '#22C55E' },
  { Icon: Package, step: '03', title: 'Receive & Return', desc: 'Get it delivered or pick up locally. Return when done. Leave a review.', color: '#FACC15' },
];

export default function HowItWorks() {
  return (
    <section className="py-16 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Simple Process</p>
          <h2 className="section-title">How BoomLet Works</h2>
          <p className="section-subtitle mt-3 max-w-xl mx-auto">From discovery to delivery in three effortless steps.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-14 left-[22%] right-[22%] h-0.5 bg-gradient-to-r from-yellow-500 via-green to-yellow-500 opacity-30" />

          {STEPS.map(({ Icon, step, title, desc, color }, i) => (
            <div key={i} className="relative flex flex-col items-start p-6 bg-white shadow-card hover:shadow-float transition-all duration-200 hover:-translate-y-1"
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
              {/* Step badge */}
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-obsidian flex items-center justify-center font-heading font-800 text-xs text-grey-mid"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                {step}
              </div>

              <div className="w-14 h-14 flex items-center justify-center mb-4 shadow-card"
                style={{ background: color, clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
                <Icon size={24} className="text-obsidian" />
              </div>

              <h3 className="font-heading font-700 text-obsidian text-base mb-2">{title}</h3>
              <p className="font-body text-grey-dark text-sm leading-relaxed">{desc}</p>

              {i < 2 && (
                <div className="md:hidden mt-4 self-end">
                  <ArrowRight size={20} className="text-yellow-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
