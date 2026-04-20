import React, { useState, useEffect } from 'react';
import { getAllUsers, updateUserKYC } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import PolygonalModal from '@/components/features/PolygonalModal';
import { Search, ShieldCheck, Ban, CheckCircle, Clock, XCircle } from 'lucide-react';
import type { User } from '@/types';

export default function UserControl() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [banModal, setBanModal] = useState<User | null>(null);

  useEffect(() => { getAllUsers().then(setUsers); }, []);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const verifyKYC = async (user: User) => {
    await updateUserKYC(user.id, 'verified');
    setUsers(p => p.map(u => u.id === user.id ? { ...u, kycStatus: 'verified' } : u));
    showToast(`KYC Verified for ${user.name}!`, 'success');
  };

  const banUser = () => {
    if (!banModal) return;
    setUsers(p => p.filter(u => u.id !== banModal.id));
    showToast(`${banModal.name} has been banned.`, 'warning');
    setBanModal(null);
  };

  const KYCIcon = ({ status }: { status: string }) => {
    if (status === 'verified') return <CheckCircle size={13} className="text-green" />;
    if (status === 'rejected') return <XCircle size={13} className="text-red-500" />;
    return <Clock size={13} className="text-yellow-500" />;
  };

  return (
    <div className="space-y-5 animate-slide-in-up">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-heading font-700 text-obsidian text-xl">User Control</h2>
          <p className="text-grey-dark text-sm font-body">{filtered.length} users</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-grey-light px-3 py-2.5 focus-within:border-yellow-500"
          style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)' }}>
          <Search size={13} className="text-grey-dark" />
          <input placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)}
            className="text-sm text-obsidian outline-none font-body w-44" />
        </div>
      </div>

      <div className="dashboard-card overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-obsidian">
              <tr>
                {['User', 'Email', 'Role', 'KYC Status', 'Joined', 'Actions'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-heading font-600 text-grey-mid whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-grey-light">
              {filtered.map(user => (
                <tr key={user.id} className="hover:bg-grey-light/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-yellow-500 flex items-center justify-center font-heading font-700 text-xs text-obsidian shrink-0">
                        {user.name.charAt(0)}
                      </div>
                      <span className="font-body font-500 text-obsidian text-xs">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-grey-dark">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-heading font-600 px-2 py-0.5 capitalize
                      ${user.role === 'owner' ? 'bg-yellow-500/10 text-yellow-500' : user.role === 'delivery' ? 'bg-green/10 text-green' : 'bg-grey-light text-grey-dark'}`}
                      style={{ clipPath: 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)' }}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-xs capitalize">
                      <KYCIcon status={user.kycStatus} />
                      <span className={user.kycStatus === 'verified' ? 'text-green' : user.kycStatus === 'pending' ? 'text-yellow-500' : 'text-red-500'}>
                        {user.kycStatus}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-grey-dark">{user.createdAt?.slice(0, 10)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {user.kycStatus === 'pending' && (
                        <button onClick={() => verifyKYC(user)}
                          className="flex items-center gap-1 text-xs bg-green/10 text-green px-2 py-1 hover:bg-green/20 transition-colors font-heading font-600">
                          <ShieldCheck size={11} /> Verify
                        </button>
                      )}
                      <button onClick={() => setBanModal(user)}
                        className="flex items-center gap-1 text-xs bg-red-500/10 text-red-500 px-2 py-1 hover:bg-red-500/20 transition-colors font-heading font-600">
                        <Ban size={11} /> Ban
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <PolygonalModal isOpen={!!banModal} title="Ban User"
        onClose={() => setBanModal(null)} onConfirm={banUser}
        confirmLabel="Ban User" confirmVariant="danger">
        <p className="text-grey-dark text-sm">
          Ban <strong>{banModal?.name}</strong>? They will lose access to the platform immediately.
        </p>
      </PolygonalModal>
    </div>
  );
}
