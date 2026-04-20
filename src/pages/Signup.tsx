import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { User, Mail, Lock, Phone, UserCheck, Truck, Home, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { registerUser } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import { LOGO_URL } from '@/constants';
import type { UserRole } from '@/types';
import Toast, { useToastListener } from '@/components/features/Toast';
import { useCallback } from 'react';

const ROLES: { value: UserRole; label: string; Icon: React.ElementType; desc: string }[] = [
  { value: 'renter', label: 'Renter', Icon: UserCheck, desc: 'Browse & rent items' },
  { value: 'owner', label: 'Owner', Icon: Home, desc: 'List & earn from items' },
  { value: 'delivery', label: 'Delivery', Icon: Truck, desc: 'Deliver & earn per trip' },
];

function ToastHost() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'warning' | 'error' }[]>([]);
  const handler = useCallback((t: { id: number; message: string; type: 'success' | 'warning' | 'error' }) => {
    setToasts(prev => [...prev, t]);
  }, []);
  useToastListener(handler);
  return <>{toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} onClose={() => setToasts(p => p.filter(x => x.id !== t.id))} />)}</>;
}

export default function Signup() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>((params.get('role') as UserRole) || 'renter');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return;
    setLoading(true);
    try {
      const user = await registerUser({ ...form, role });
      localStorage.setItem('boomlet_current_user', JSON.stringify(user));
      localStorage.setItem('boomlet_user_role', role);
      showToast(`Welcome to BoomLet, ${user.name}!`, 'success');
      setTimeout(() => {
        if (role === 'owner') navigate('/owner/dashboard');
        else if (role === 'delivery') navigate('/delivery/dashboard');
        else navigate('/renter/dashboard');
      }, 1200);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-grey-light">
      <ToastHost />
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-obsidian flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 opacity-5"
            style={{ background: '#FACC15', clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
          <div className="absolute bottom-20 -left-10 w-60 h-60 opacity-5"
            style={{ background: '#22C55E', clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)' }} />
        </div>
        <Link to="/"><img src={LOGO_URL} alt="BoomLet" className="h-10 w-auto" /></Link>
        <div>
          <h2 className="font-heading font-800 text-pearl text-3xl leading-tight mb-4">
            Join India's #1<br />
            <span style={{ color: '#FACC15' }}>Rental Platform</span>
          </h2>
          <p className="text-grey-mid font-body text-sm leading-relaxed mb-8">
            List your items, earn passively. Or rent premium gear without buying. 50+ cities, 10,000+ users.
          </p>
          <div className="space-y-3">
            {['Verified & Insured listings', 'Earn ₹20K/month as an owner', 'KYC in under 2 minutes'].map(s => (
              <div key={s} className="flex items-center gap-3 text-sm text-grey-mid">
                <div className="w-5 h-5 bg-green rounded-full flex items-center justify-center shrink-0">
                  <ArrowRight size={10} className="text-white" />
                </div>
                {s}
              </div>
            ))}
          </div>
        </div>
        <p className="text-grey-dark text-xs">© 2025 BoomLet. All rights reserved.</p>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-6 flex justify-center">
            <Link to="/"><img src={LOGO_URL} alt="BoomLet" className="h-9 w-auto" /></Link>
          </div>

          <div className="bg-white shadow-card p-8"
            style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>
            <h1 className="font-heading font-800 text-obsidian text-2xl mb-1">Create Account</h1>
            <p className="text-grey-dark text-sm font-body mb-6">Choose your role and get started for free.</p>

            {/* Role Selector */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {ROLES.map(({ value, label, Icon, desc }) => (
                <button key={value} type="button" onClick={() => setRole(value)}
                  className={`flex flex-col items-center gap-2 p-3 border-2 text-center transition-all duration-150
                    ${role === value ? 'border-yellow-500 bg-yellow-500/5' : 'border-grey-light hover:border-grey-mid'}`}
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                  <Icon size={20} className={role === value ? 'text-yellow-500' : 'text-grey-dark'} />
                  <div>
                    <p className={`font-heading font-700 text-xs ${role === value ? 'text-obsidian' : 'text-grey-dark'}`}>{label}</p>
                    <p className="text-grey-dark text-xs hidden sm:block">{desc}</p>
                  </div>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', label: 'Full Name', Icon: User, type: 'text', placeholder: 'Rahul Sharma' },
                { name: 'email', label: 'Email Address', Icon: Mail, type: 'email', placeholder: 'rahul@email.com' },
                { name: 'phone', label: 'Phone (optional)', Icon: Phone, type: 'tel', placeholder: '+91 98765 43210' },
              ].map(({ name, label, Icon, type, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs font-heading font-600 text-obsidian mb-1.5">{label}</label>
                  <div className="flex items-center gap-2 border border-grey-light px-3 py-2.5 focus-within:border-yellow-500 transition-colors bg-grey-light/30">
                    <Icon size={14} className="text-grey-dark shrink-0" />
                    <input name={name} type={type} placeholder={placeholder} value={form[name as keyof typeof form]}
                      onChange={handleChange}
                      className="flex-1 text-sm text-obsidian outline-none bg-transparent font-body" />
                  </div>
                </div>
              ))}

              <div>
                <label className="block text-xs font-heading font-600 text-obsidian mb-1.5">Password</label>
                <div className="flex items-center gap-2 border border-grey-light px-3 py-2.5 focus-within:border-yellow-500 transition-colors bg-grey-light/30">
                  <Lock size={14} className="text-grey-dark shrink-0" />
                  <input name="password" type={showPw ? 'text' : 'password'} placeholder="Min. 8 characters"
                    value={form.password} onChange={handleChange}
                    className="flex-1 text-sm text-obsidian outline-none bg-transparent font-body" />
                  <button type="button" onClick={() => setShowPw(!showPw)} className="text-grey-dark hover:text-obsidian">
                    {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <button type="submit" disabled={loading}
                className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
                {loading ? 'Creating account...' : 'Create Account'} <ArrowRight size={16} />
              </button>
            </form>

            <p className="text-center text-xs text-grey-dark mt-5 font-body">
              Already have an account?{' '}
              <Link to="/login" className="text-obsidian font-600 hover:text-yellow-500 transition-colors">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
