import React from 'react';
import { Bell, Search, IndianRupee } from 'lucide-react';
import type { User } from '@/types';
import { formatPrice } from '@/lib/utils';

interface Props { title: string; user: User | null; sidebarWidth?: number; }

export default function DashboardHeader({ title, user, sidebarWidth = 256 }: Props) {
  return (
    <header className="fixed top-0 right-0 z-20 flex items-center justify-between px-6 h-16 bg-white border-b border-grey-light shadow-sm"
      style={{ left: sidebarWidth }}>
      <div>
        <h1 className="font-heading font-700 text-obsidian text-lg leading-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden sm:flex items-center gap-2 bg-grey-light px-3 py-2 rounded-lg">
          <Search size={14} className="text-grey-dark" />
          <input placeholder="Search..." className="bg-transparent text-sm text-obsidian outline-none w-32 font-body" />
        </div>

        {/* Wallet */}
        {user?.walletBalance !== undefined && (
          <div className="hidden sm:flex items-center gap-1 bg-obsidian text-yellow-500 px-3 py-1.5 text-xs font-price font-600"
            style={{ clipPath: 'polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)' }}>
            <IndianRupee size={12} />
            {formatPrice(user.walletBalance)}
          </div>
        )}

        {/* Notifications */}
        <button className="relative text-grey-dark hover:text-obsidian p-2 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-yellow-500 rounded-full" />
        </button>

        {/* Avatar */}
        {user && (
          <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center text-obsidian font-heading font-700 text-sm">
            {user.name.charAt(0)}
          </div>
        )}
      </div>
    </header>
  );
}
