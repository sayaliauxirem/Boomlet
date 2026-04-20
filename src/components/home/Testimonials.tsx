import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  { name: 'Rahul Mehta', city: 'Bangalore', role: 'Renter', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', rating: 5, text: "Rented a DJI drone for my friend's wedding. Perfect condition, delivered on time. Saved ₹80,000 vs buying. BoomLet is a game-changer!" },
  { name: 'Priya Nair', city: 'Mumbai', role: 'Owner', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face', rating: 5, text: "I list my Canon camera kit and DSLR equipment. Earning ₹25,000 extra every month passively. KYC was done in 2 minutes. Highly recommend!" },
  { name: 'Arjun Singh', city: 'Delhi', role: 'Renter', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', rating: 5, text: "Found a Royal Enfield for a Manali trip 2 hours before leaving. The insurance cover gave me full confidence. App experience is premium." },
  { name: 'Kavya Reddy', city: 'Hyderabad', role: 'Owner', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', rating: 5, text: "BoomLet's owner dashboard is incredible. I track my earnings, manage availability, and communicate with renters all in one place." },
];

export default function Testimonials() {
  const [cur, setCur] = useState(0);

  return (
    <section className="py-16 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Real Stories</p>
          <h2 className="section-title">What Our Community Says</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`bg-white p-6 shadow-card hover:shadow-float-lg transition-all duration-200 hover:-translate-y-0.5
              ${i === cur ? 'ring-2 ring-yellow-500' : ''}`}
              style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}
              onClick={() => setCur(i)}>
              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="font-body text-grey-dark text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="font-heading font-700 text-obsidian text-sm">{t.name}</p>
                  <p className="text-grey-dark text-xs">{t.role} · {t.city}</p>
                </div>
                <div className="ml-auto badge-verified text-xs">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
