import React from 'react';
import { Shield } from 'lucide-react';
import { TRUST_PARTNERS } from '@/constants';

export default function TrustBar() {
  return (
    <section className="bg-grey-light border-y border-grey-light py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-6 justify-between">
          <div className="flex items-center gap-2 text-grey-dark text-sm font-body shrink-0">
            <Shield size={16} className="text-green" />
            <span className="font-600">Insured by trusted partners:</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {TRUST_PARTNERS.map(p => (
              <span key={p} className="text-obsidian font-heading font-600 text-sm opacity-60 hover:opacity-100 transition-opacity cursor-default">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
