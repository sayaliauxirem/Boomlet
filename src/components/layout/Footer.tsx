import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, Instagram, Twitter, Linkedin } from 'lucide-react';
import { LOGO_URL } from '@/constants';

export default function Footer() {
  return (
    <footer style={{ background: '#111827' }} className="text-grey-mid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <img src={LOGO_URL} alt="BoomLet" className="h-10 w-auto mb-4" />
            <p className="text-sm leading-relaxed text-grey-mid mb-4">
              India's premium hyperlocal rental & sharing platform. Rent anything, anywhere.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 flex items-center justify-center rounded-full border border-obsidian-lighter hover:border-yellow-500 hover:text-yellow-500 transition-all">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-700 text-pearl text-sm mb-4 tracking-wide uppercase">Platform</h4>
            <ul className="space-y-2 text-sm">
              {['How It Works', 'Browse Listings', 'List Your Item', 'KYC Verification'].map(l => (
                <li key={l}><Link to="/login" className="hover:text-yellow-500 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-700 text-pearl text-sm mb-4 tracking-wide uppercase">Dashboards</h4>
            <ul className="space-y-2 text-sm">
              {[['Renter', '/renter/dashboard'], ['Owner', '/owner/dashboard'], ['Delivery', '/delivery/dashboard'], ['Admin', '/admin-login']].map(([l, h]) => (
                <li key={l}><Link to={h} className="hover:text-yellow-500 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-700 text-pearl text-sm mb-4 tracking-wide uppercase">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2"><MapPin size={14} className="text-yellow-500" /> Mumbai, Maharashtra</li>
              <li className="flex items-center gap-2"><Mail size={14} className="text-yellow-500" /> hello@boomlet.in</li>
              <li className="flex items-center gap-2"><Phone size={14} className="text-yellow-500" /> +91 98765 43210</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-obsidian-lighter pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>© 2025 BoomLet. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-yellow-500 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-yellow-500 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
