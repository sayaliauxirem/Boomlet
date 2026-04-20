import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Eye, EyeOff, UserCheck, Home, Truck } from 'lucide-react';
import { loginUser } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import { LOGO_URL, MOCK_USERS } from '@/constants';
import Toast, { useToastListener } from '@/components/features/Toast';
import type { User } from '@/types';

function ToastHost() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'warning' | 'error' }[]>([]);
  const handler = useCallback((t: { id: number; message: string; type: 'success' | 'warning' | 'error' }) => {
    setToasts(prev => [...prev, t]);
  }, []);
  useToastListener(handler);
  return <>{toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} onClose={() => setToasts(p => p.filter(x => x.id !== t.id))} />)}</>;
}

export default function Login() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const doLogin = (user: User) => {
    localStorage.setItem('boomlet_current_user', JSON.stringify(user));
    localStorage.setItem('boomlet_user_role', user.role);
    showToast(`Welcome back, ${user.name}!`, 'success');
    setTimeout(() => {
      if (user.role === 'owner') navigate('/owner/dashboard');
      else if (user.role === 'delivery') navigate('/delivery/dashboard');
      else if (user.role === 'admin') navigate('/admin/dashboard');
      else navigate('/renter/dashboard');
    }, 1200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await loginUser(form.email, form.password);
      if (user) doLogin(user);
      else showToast('Invalid credentials. Try a demo account below.', 'warning');
    } finally {
      setLoading(false);
    }
  };

  const DEMO_ACCOUNTS = [
    { Icon: UserCheck, label: 'Renter Demo', user: MOCK_USERS[0] },
    { Icon: Home, label: 'Owner Demo', user: MOCK_USERS[1] },
    { Icon: Truck, label: 'Delivery Demo', user: MOCK_USERS[2] },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-grey-light p-4">
      <ToastHost />
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <Link to="/"><img src={LOGO_URL} alt="BoomLet" className="h-10 w-auto" /></Link>
        </div>

        <div className="bg-white shadow-float p-8"
          style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>
          <h1 className="font-heading font-800 text-obsidian text-2xl mb-1">Welcome Back</h1>
          <p className="text-grey-dark text-sm font-body mb-6">Sign in to your BoomLet account.</p>

          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            {[
              { name: 'email', label: 'Email Address', Icon: Mail, type: 'email', placeholder: 'you@email.com' },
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
                <input name="password" type={showPw ? 'text' : 'password'} placeholder="Your password"
                  value={form.password} onChange={handleChange}
                  className="flex-1 text-sm text-obsidian outline-none bg-transparent font-body" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="text-grey-dark hover:text-obsidian">
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60">
              {loading ? 'Signing in...' : 'Sign In'} <ArrowRight size={16} />
            </button>
          </form>

          {/* Demo accounts */}
          <div className="border-t border-grey-light pt-5">
            <p className="text-xs text-grey-dark font-body mb-3 text-center">Quick Demo Access:</p>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map(({ Icon, label, user }) => (
                <button key={label} onClick={() => doLogin(user as User)}
                  className="flex flex-col items-center gap-1.5 p-2.5 border border-grey-light hover:border-yellow-500 hover:bg-yellow-500/5 transition-all text-center"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
                  <Icon size={16} className="text-obsidian" />
                  <span className="text-xs font-heading font-600 text-obsidian">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center mt-5 space-y-2">
            <p className="text-xs text-grey-dark font-body">
              No account?{' '}
              <Link to="/signup" className="text-obsidian font-600 hover:text-yellow-500 transition-colors">Sign up free</Link>
            </p>
            <p className="text-xs text-grey-dark font-body">
              Admin?{' '}
              <Link to="/admin-login" className="text-grey-dark hover:text-yellow-500 transition-colors">Admin Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
