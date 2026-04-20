import React, { useState } from 'react';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';
import { showToast } from '@/components/features/Toast';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    showToast('Successfully subscribed to BoomLet updates!', 'success');
    setEmail('');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="py-16 bg-obsidian relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-20 -bottom-20 w-80 h-80 opacity-5 rounded-full"
          style={{ background: '#22C55E', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-12 h-12 mx-auto flex items-center justify-center mb-4"
          style={{ background: '#FACC15', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
          <Mail size={22} className="text-obsidian" />
        </div>
        <h2 className="font-heading font-800 text-pearl text-2xl mb-2">
          Stay Ahead of the{' '}
          <span style={{ color: '#FACC15' }}>BoomLet</span>
        </h2>
        <p className="text-grey-mid font-body text-sm mb-8">
          Get weekly deals, new listings, and platform updates. No spam. Unsubscribe anytime.
        </p>

        {submitted ? (
          <div className="flex items-center justify-center gap-3 text-green font-heading font-600">
            <CheckCircle size={22} /> You're subscribed! Welcome to BoomLet.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-stretch gap-0 max-w-md mx-auto">
            <div className="flex items-center gap-2 flex-1 bg-obsidian-light border border-obsidian-lighter px-4 py-3">
              <Mail size={14} className="text-grey-dark shrink-0" />
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent text-pearl text-sm outline-none font-body placeholder:text-grey-dark" />
            </div>
            <button type="submit"
              className="flex items-center gap-2 px-5 py-3 bg-yellow-500 text-obsidian font-heading font-700 text-sm hover:bg-yellow-400 active:scale-95 transition-all shrink-0"
              style={{ clipPath: 'polygon(10px 0, 100% 0, 100% 100%, 0 100%, 0 10px)' }}>
              Subscribe <ArrowRight size={14} />
            </button>
          </form>
        )}

        <p className="text-grey-dark text-xs mt-4">Join 10,000+ subscribers. Read our <a href="#" className="text-yellow-500 hover:underline">Privacy Policy</a>.</p>
      </div>
    </section>
  );
}
