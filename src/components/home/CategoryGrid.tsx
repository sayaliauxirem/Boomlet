import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Laptop, Shirt, Building2, Wrench, Dumbbell } from 'lucide-react';

const ICONS: Record<string, React.ElementType> = { Car, Laptop, Shirt, Building2, Wrench, Dumbbell };

const CATEGORIES = [
  { id: 'vehicles', label: 'Vehicles', Icon: 'Car', desc: '2W, 4W & More' },
  { id: 'tech', label: 'Tech & Gadgets', Icon: 'Laptop', desc: 'Cameras, Drones' },
  { id: 'fashion', label: 'Fashion', Icon: 'Shirt', desc: 'Designer Wear' },
  { id: 'realestate', label: 'Real Estate', Icon: 'Building2', desc: 'Spaces & Rooms' },
  { id: 'tools', label: 'Tools', Icon: 'Wrench', desc: 'Power & Hand Tools' },
  { id: 'sports', label: 'Sports', Icon: 'Dumbbell', desc: 'Equipment' },
];

export default function CategoryGrid() {
  return (
    <section className="py-16 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">What Can You Rent?</p>
          <h2 className="section-title">Browse by Category</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(({ id, label, Icon: iconName, desc }, i) => {
            const Icon = ICONS[iconName];
            const isAlt = i % 2 === 1;
            return (
              <Link key={id} to="/login"
                className={`group flex flex-col items-center gap-3 p-5 transition-all duration-200 hover:shadow-float hover:-translate-y-1 cursor-pointer
                  ${isAlt ? 'bg-obsidian text-pearl' : 'bg-grey-light text-obsidian hover:bg-obsidian hover:text-pearl'}`}
                style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)' }}>
                <div className={`w-12 h-12 flex items-center justify-center transition-all
                  ${isAlt ? 'bg-yellow-500/20 text-yellow-500 group-hover:bg-yellow-500 group-hover:text-obsidian' : 'bg-obsidian/10 group-hover:bg-yellow-500 group-hover:text-obsidian'}`}
                  style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                  <Icon size={22} />
                </div>
                <div className="text-center">
                  <p className="font-heading font-700 text-xs">{label}</p>
                  <p className="text-xs opacity-60 mt-0.5">{desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
