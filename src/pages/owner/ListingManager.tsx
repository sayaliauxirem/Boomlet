import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, MapPin, IndianRupee, Wrench } from 'lucide-react';
import { getListings, createListing, deleteListing } from '@/services/api';
import { showToast } from '@/components/features/Toast';
import PolygonalModal from '@/components/features/PolygonalModal';
import type { Listing } from '@/types';
import { getCurrentUser } from '@/hooks/useAuth';

export default function ListingManager() {
  const user = getCurrentUser();
  const [listings, setListings] = useState<Listing[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', category: 'tech', pricePerDay: '', location: '', description: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getListings().then(data => setListings(data.filter(l => l.ownerId === (user?.id || 'o1'))));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.pricePerDay || !form.location) return;
    setSaving(true);
    const l = await createListing({ ...form, pricePerDay: Number(form.pricePerDay), ownerId: user?.id || 'o1' });
    setListings(p => [...p, l]);
    setDrawerOpen(false);
    setForm({ title: '', category: 'tech', pricePerDay: '', location: '', description: '' });
    showToast('Listing created successfully!', 'success');
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!deleteModal) return;
    await deleteListing(deleteModal);
    setListings(p => p.filter(l => l.id !== deleteModal));
    setDeleteModal(null);
    showToast('Listing removed.', 'success');
  };

  return (
    <div className="space-y-5 animate-slide-in-up relative">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-heading font-700 text-obsidian text-xl">My Listings</h2>
          <p className="text-grey-dark text-sm font-body">{listings.length} active listings</p>
        </div>
        <button onClick={() => setDrawerOpen(true)} className="btn-primary text-sm">
          <Plus size={16} /> Add Listing
        </button>
      </div>

      {listings.length === 0 ? (
        <div className="dashboard-card text-center py-12">
          <Wrench size={36} className="mx-auto text-grey-light mb-3" />
          <p className="font-heading font-600 text-obsidian text-sm mb-1">No listings yet</p>
          <p className="text-grey-dark text-xs font-body mb-4">Create your first listing to start earning.</p>
          <button onClick={() => setDrawerOpen(true)} className="btn-primary text-sm">Add Your First Listing</button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {listings.map(l => (
            <div key={l.id} className="dashboard-card flex gap-4 items-start">
              <img src={l.images[0]} alt={l.title}
                className="w-20 h-16 object-cover shrink-0"
                style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }} />
              <div className="flex-1 min-w-0">
                <h3 className="font-heading font-700 text-obsidian text-sm truncate mb-1">{l.title}</h3>
                <p className="text-grey-dark text-xs flex items-center gap-1 mb-2"><MapPin size={10} /> {l.location}</p>
                <p className="font-price font-600 text-obsidian text-sm">₹{l.pricePerDay.toLocaleString('en-IN')}/day</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="w-7 h-7 flex items-center justify-center bg-grey-light hover:bg-yellow-500/20 transition-colors"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)' }}>
                  <Edit2 size={13} className="text-grey-dark" />
                </button>
                <button onClick={() => setDeleteModal(l.id)}
                  className="w-7 h-7 flex items-center justify-center bg-grey-light hover:bg-red-500/20 transition-colors"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%)' }}>
                  <Trash2 size={13} className="text-grey-dark" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setDrawerOpen(false)}>
          <div className="absolute inset-0 bg-obsidian/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-md bg-white h-full overflow-y-auto drawer-slide shadow-float-lg"
            style={{ clipPath: 'polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)' }}
            onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 bg-obsidian"
              style={{ clipPath: 'polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)' }}>
              <h3 className="font-heading font-700 text-pearl text-base">Add New Listing</h3>
              <button onClick={() => setDrawerOpen(false)} className="text-grey-mid hover:text-yellow-500"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreate} className="p-6 space-y-4">
              {[
                { name: 'title', label: 'Item Title', type: 'text', placeholder: 'e.g. Canon EOS R6 Camera' },
                { name: 'pricePerDay', label: 'Price per Day (₹)', type: 'number', placeholder: '1200' },
                { name: 'location', label: 'Pickup Location', type: 'text', placeholder: 'HSR Layout, Bangalore' },
              ].map(({ name, label, type, placeholder }) => (
                <div key={name}>
                  <label className="block text-xs font-heading font-600 text-obsidian mb-1.5">{label}</label>
                  <input name={name} type={type} placeholder={placeholder}
                    value={form[name as keyof typeof form]}
                    onChange={e => setForm(p => ({ ...p, [e.target.name]: e.target.value }))}
                    className="w-full border border-grey-light px-3 py-2.5 text-sm text-obsidian outline-none focus:border-yellow-500 transition-colors font-body" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-heading font-600 text-obsidian mb-1.5">Category</label>
                <select name="category" value={form.category}
                  onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                  className="w-full border border-grey-light px-3 py-2.5 text-sm text-obsidian outline-none focus:border-yellow-500 font-body">
                  {['tech', 'vehicles', 'fashion', 'realestate', 'tools', 'sports'].map(c => (
                    <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-heading font-600 text-obsidian mb-1.5">Description</label>
                <textarea name="description" rows={3} placeholder="Describe your item..."
                  value={form.description}
                  onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  className="w-full border border-grey-light px-3 py-2.5 text-sm text-obsidian outline-none focus:border-yellow-500 font-body resize-none" />
              </div>
              <button type="submit" disabled={saving} className="btn-primary w-full justify-center">
                {saving ? 'Creating...' : 'Create Listing'}
              </button>
            </form>
          </div>
        </div>
      )}

      <PolygonalModal isOpen={!!deleteModal} title="Delete Listing"
        onClose={() => setDeleteModal(null)} onConfirm={handleDelete}
        confirmLabel="Delete" confirmVariant="danger">
        <p className="text-grey-dark text-sm">Are you sure you want to delete this listing? This action cannot be undone.</p>
      </PolygonalModal>
    </div>
  );
}
