import React, { useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, Lock, Mail, ArrowRight } from 'lucide-react';
import { showToast } from '@/components/features/Toast';
import Toast, { useToastListener } from '@/components/features/Toast';
import { LOGO_URL } from '@/constants';

function ToastHost() {
  const [toasts, setToasts] = useState<{ id: number; message: string; type: 'success' | 'warning' | 'error' }[]>([]);
  const handler = useCallback((t: { id: number; message: string; type: 'success' | 'warning' | 'error' }) => {
    setToasts(prev => [...prev, t]);
  }, []);
  useToastListener(handler);
  return <>{toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} onClose={() => setToasts(p => p.filter(x => x.id !== t.id))} />)}</>;
}

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    // Admin credentials: admin@boomlet.in / admin123
    if (form.email === 'admin@boomlet.in' && form.password === 'admin123') {
      const adminUser = { id: 'admin1', name: 'Admin', email: form.email, role: 'admin' as const, kycStatus: 'verified' as const, walletBalance: 0, createdAt: new Date().toISOString() };
      localStorage.setItem('boomlet_current_user', JSON.stringify(adminUser));
      localStorage.setItem('boomlet_user_role', 'admin');
      showToast('Admin access granted.', 'success');
      setTimeout(() => navigate('/admin/dashboard'), 1200);
    } else {
      showToast('Invalid admin credentials.', 'warning');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian p-4">
      <ToastHost />
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 flex items-center justify-center mb-4"
            style={{ background: '#FACC15', clipPath: 'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%)' }}>
            <Shield size={28} className="text-obsidian" />
          </div>
          <img src={LOGO_URL} alt="BoomLet" className="h-8 w-auto mb-2" />
          <p className="text-grey-mid text-xs font-body">Restricted Admin Access</p>
        </div>

        <div className="bg-obsidian-light p-7 border border-obsidian-lighter"
          style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)' }}>
          <h1 className="font-heading font-800 text-pearl text-xl mb-5">Admin Login</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            {[
              { name: 'email', Icon: Mail, type: 'email', placeholder: 'admin@boomlet.in' },
              { name: 'password', Icon: Lock, type: 'password', placeholder: 'admin123' },
            ].map(({ name, Icon, type, placeholder }) => (
              <div key={name} className="flex items-center gap-2 border border-obsidian-lighter px-3 py-2.5 focus-within:border-yellow-500 transition-colors">
                <Icon size={14} className="text-grey-dark shrink-0" />
                <input name={name} type={type} placeholder={placeholder}
                  value={form[name as keyof typeof form]}
                  onChange={e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))}
                  className="flex-1 text-sm text-pearl outline-none bg-transparent font-body placeholder:text-grey-dark" />
              </div>
            ))}

            <button type="submit" disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60">
              {loading ? 'Authenticating...' : 'Access Admin'} <ArrowRight size={16} />
            </button>
          </form>

          <p className="text-grey-dark text-xs text-center mt-4 font-body">
            <Link to="/" className="hover:text-grey-mid transition-colors">Back to Home</Link>
          </p>
        </div>

        <p className="text-grey-dark text-xs text-center mt-4">Demo: admin@boomlet.in / admin123</p>
      </div>
    </div>
  );
}
