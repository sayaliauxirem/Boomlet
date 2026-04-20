import React, { useEffect, useRef, useState } from 'react';
import { Users, Package, MapPin, IndianRupee } from 'lucide-react';

const STATS = [
  { Icon: Users, value: 10000, suffix: '+', label: 'Active Users', prefix: '' },
  { Icon: Package, value: 5000, suffix: '+', label: 'Items Listed', prefix: '' },
  { Icon: MapPin, value: 50, suffix: '+', label: 'Cities', prefix: '' },
  { Icon: IndianRupee, value: 20000, suffix: '', label: 'Avg Monthly Earn', prefix: '₹' },
];

function CountUp({ target, prefix, suffix }: { target: number; prefix: string; suffix: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const steps = 60;
        const inc = target / steps;
        let cur = 0;
        const t = setInterval(() => {
          cur += inc;
          if (cur >= target) { setVal(target); clearInterval(t); }
          else setVal(Math.floor(cur));
        }, 30);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-price font-600 text-yellow-500 text-3xl sm:text-4xl">
      {prefix}{val >= 1000 ? `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1)}K` : val}{suffix}
    </div>
  );
}

export default function PlatformStats() {
  return (
    <section className="py-16 bg-obsidian clip-poly-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">By The Numbers</p>
          <h2 className="font-heading font-800 text-pearl text-3xl">Platform Stats</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ Icon, value, suffix, label, prefix }, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 bg-obsidian-light border border-obsidian-lighter hover:border-yellow-500/50 transition-colors"
              style={{ clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%)' }}>
              <div className="w-12 h-12 flex items-center justify-center bg-yellow-500/10 text-yellow-500 mb-3"
                style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                <Icon size={22} />
              </div>
              <CountUp target={value} prefix={prefix} suffix={suffix} />
              <p className="text-grey-mid font-body text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
