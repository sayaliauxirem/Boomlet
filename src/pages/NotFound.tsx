import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { LOGO_URL } from '@/constants';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <img src={LOGO_URL} alt="BoomLet" className="h-10 w-auto mx-auto mb-8" />
        <div className="font-heading font-900 text-yellow-500 mb-4"
          style={{ fontSize: 'clamp(4rem, 20vw, 8rem)', lineHeight: 1 }}>404</div>
        <h2 className="font-heading font-700 text-pearl text-xl mb-2">Page Not Found</h2>
        <p className="text-grey-mid font-body text-sm mb-8">This listing has expired or been removed. Let's get you back on track.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="btn-primary"><Home size={16} /> Go Home</Link>
          <button onClick={() => window.history.back()} className="btn-secondary"><ArrowLeft size={16} /> Go Back</button>
        </div>
      </div>
    </div>
  );
}
