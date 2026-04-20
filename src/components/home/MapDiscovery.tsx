import React, { useState } from 'react';
import { MapPin, Search, Navigation } from 'lucide-react';
import { MOCK_LISTINGS } from '@/constants';

const PINS = [
  { id: 1, x: 30, y: 40, title: 'Canon R6 Camera', price: 1200, active: false },
  { id: 2, x: 55, y: 25, title: 'Royal Enfield', price: 800, active: false },
  { id: 3, x: 70, y: 60, title: 'DJI Drone', price: 2000, active: false },
  { id: 4, x: 20, y: 70, title: 'Designer Lehenga', price: 3500, active: false },
  { id: 5, x: 45, y: 55, title: 'GoPro Hero 11', price: 600, active: false },
];

export default function MapDiscovery() {
  const [hoveredPin, setHoveredPin] = useState<number | null>(null);

  return (
    <section className="py-16 bg-grey-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left */}
          <div className="lg:w-1/3 shrink-0">
            <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Hyperlocal Discovery</p>
            <h2 className="section-title mb-4">Find Items Near You</h2>
            <p className="section-subtitle mb-6">Real-time map showing verified listings in your neighbourhood. Every yellow pin is an opportunity.</p>

            <div className="flex items-center gap-2 bg-white px-3 py-2.5 border border-grey-light shadow-card mb-6"
              style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
              <Navigation size={14} className="text-yellow-500" />
              <input placeholder="Enter your city or area..." className="flex-1 text-sm text-obsidian outline-none font-body" />
            </div>

            <ul className="space-y-2">
              {MOCK_LISTINGS.map(l => (
                <li key={l.id}
                  onMouseEnter={() => setHoveredPin(Number(l.id))}
                  onMouseLeave={() => setHoveredPin(null)}
                  className={`flex items-center gap-3 p-3 bg-white cursor-pointer transition-all border-l-4
                    ${hoveredPin === Number(l.id) ? 'border-yellow-500 shadow-yellow scale-[1.01]' : 'border-transparent shadow-card'}`}
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
                  <MapPin size={14} className={hoveredPin === Number(l.id) ? 'text-yellow-500' : 'text-grey-dark'} />
                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-600 text-obsidian text-xs truncate">{l.title}</p>
                    <p className="text-grey-dark text-xs">{l.location}</p>
                  </div>
                  <p className="font-price font-600 text-obsidian text-sm shrink-0">₹{l.pricePerDay}/d</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Dark Map Mockup */}
          <div className="lg:flex-1 relative h-80 lg:h-[450px] overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>

            {/* Grid lines */}
            {[...Array(8)].map((_, i) => (
              <React.Fragment key={i}>
                <div className="absolute w-full opacity-10" style={{ top: `${(i + 1) * 11}%`, height: 1, background: '#22C55E' }} />
                <div className="absolute h-full opacity-10" style={{ left: `${(i + 1) * 11}%`, width: 1, background: '#22C55E' }} />
              </React.Fragment>
            ))}

            {/* Roads */}
            <div className="absolute opacity-20" style={{ top: '40%', left: 0, right: 0, height: 3, background: '#FACC15' }} />
            <div className="absolute opacity-20" style={{ left: '35%', top: 0, bottom: 0, width: 3, background: '#FACC15' }} />
            <div className="absolute opacity-10" style={{ top: '65%', left: 0, right: 0, height: 2, background: '#ffffff' }} />

            {/* Map Pins */}
            {PINS.map(pin => (
              <div key={pin.id}
                className="absolute cursor-pointer"
                style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: 'translate(-50%, -100%)' }}
                onMouseEnter={() => setHoveredPin(pin.id)}
                onMouseLeave={() => setHoveredPin(null)}>
                {/* Pulse ring */}
                <div className={`absolute -inset-3 rounded-full transition-all duration-300
                  ${hoveredPin === pin.id ? 'opacity-100 scale-150' : 'opacity-0 scale-100'}`}
                  style={{ background: 'rgba(250,204,21,0.2)' }} />
                <div className={`relative flex flex-col items-center map-pin-pulse`}>
                  <div className={`w-6 h-6 flex items-center justify-center shadow-yellow transition-all
                    ${hoveredPin === pin.id ? 'scale-125' : 'scale-100'}`}
                    style={{ background: '#FACC15', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                    <MapPin size={12} className="text-obsidian" />
                  </div>
                  <div className="w-1 h-2 bg-yellow-500" />
                </div>
                {/* Tooltip */}
                {hoveredPin === pin.id && (
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-obsidian text-pearl text-xs px-2 py-1.5 whitespace-nowrap z-10 shadow-float"
                    style={{ clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 0 100%)' }}>
                    <p className="font-600 mb-0.5">{pin.title}</p>
                    <p className="font-price text-yellow-500">₹{pin.price}/day</p>
                  </div>
                )}
              </div>
            ))}

            {/* Map watermark */}
            <div className="absolute bottom-4 right-4 text-xs text-white/20 font-heading">BoomLet Map • Dark Mode</div>
          </div>
        </div>
      </div>
    </section>
  );
}
