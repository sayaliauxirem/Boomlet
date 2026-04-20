import React from 'react';
import { Smartphone, QrCode, Star } from 'lucide-react';
import { ICON_URL } from '@/constants';

export default function AppDownload() {
  return (
    <section className="py-16 bg-pearl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-yellow-500 font-heading font-600 text-sm tracking-widest uppercase mb-2">Mobile App</p>
            <h2 className="section-title mb-4">Rent On-The-Go with the BoomLet App</h2>
            <p className="section-subtitle mb-6">
              Browse, book, track deliveries, and manage listings from your phone. Available on iOS and Android.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['Instant Notifications', 'Live Tracking', 'In-App Chat', 'Digital Receipts'].map(f => (
                <div key={f} className="flex items-center gap-2 bg-grey-light px-3 py-2 text-xs font-body text-obsidian"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                  <div className="w-1.5 h-1.5 bg-green rounded-full" /> {f}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-2">
                <a href="#" className="flex items-center gap-3 bg-obsidian text-pearl px-4 py-3 hover:bg-obsidian-light transition-colors"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
                  <Smartphone size={18} className="text-yellow-500" />
                  <div>
                    <p className="text-xs text-grey-mid">Download on</p>
                    <p className="font-heading font-700 text-sm">App Store</p>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-3 bg-obsidian text-pearl px-4 py-3 hover:bg-obsidian-light transition-colors"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
                  <Smartphone size={18} className="text-green" />
                  <div>
                    <p className="text-xs text-grey-mid">Get it on</p>
                    <p className="font-heading font-700 text-sm">Google Play</p>
                  </div>
                </a>
              </div>

              {/* QR Code placeholder */}
              <div className="flex flex-col items-center gap-2 p-4 border-2 border-dashed border-grey-light"
                style={{ clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)' }}>
                <QrCode size={64} className="text-obsidian" />
                <p className="text-xs text-grey-dark font-body">Scan to download</p>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-56">
              <div className="bg-obsidian rounded-[32px] p-3 shadow-float-lg border-2 border-obsidian-lighter">
                <div className="bg-grey-light rounded-[24px] overflow-hidden" style={{ height: 420 }}>
                  {/* Mock App UI */}
                  <div className="bg-obsidian p-4 flex items-center gap-3">
                    <img src={ICON_URL} alt="" className="w-6 h-6" />
                    <span className="font-heading font-700 text-pearl text-sm">BoomLet</span>
                  </div>
                  <div className="p-3 space-y-2">
                    {[
                      { img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=80&fit=crop', title: 'Canon EOS R6', price: '₹1,200/d' },
                      { img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=80&fit=crop', title: 'Royal Enfield', price: '₹800/d' },
                    ].map((item, i) => (
                      <div key={i} className="bg-white rounded-lg overflow-hidden shadow-sm flex">
                        <img src={item.img} alt="" className="w-16 h-14 object-cover" />
                        <div className="p-2">
                          <p className="text-xs font-heading font-600 text-obsidian">{item.title}</p>
                          <p className="text-xs font-price text-yellow-500 mt-1">{item.price}</p>
                        </div>
                      </div>
                    ))}
                    <div className="bg-yellow-500 rounded-lg p-3 flex items-center justify-center">
                      <p className="font-heading font-700 text-obsidian text-xs">Browse All Listings</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
