import React from 'react';
import { X } from 'lucide-react';

interface Props {
  title: string;
  children: React.ReactNode;
  onConfirm?: () => void;
  onClose: () => void;
  confirmLabel?: string;
  confirmVariant?: 'danger' | 'primary';
  isOpen: boolean;
}

export default function PolygonalModal({ title, children, onConfirm, onClose, confirmLabel = 'Confirm', confirmVariant = 'primary', isOpen }: Props) {
  if (!isOpen) return null;
  const confirmBg = confirmVariant === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-yellow-500 hover:bg-yellow-400 text-obsidian';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-obsidian/70 backdrop-blur-sm" />
      <div className="relative bg-white w-full max-w-md shadow-float-lg drawer-slide"
        style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}
        onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-obsidian"
          style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)' }}>
          <h3 className="text-pearl font-heading font-700 text-lg">{title}</h3>
          <button onClick={onClose} className="text-grey-mid hover:text-yellow-500 transition-colors">
            <X size={20} />
          </button>
        </div>
        {/* Body */}
        <div className="px-6 py-5">{children}</div>
        {/* Footer */}
        {onConfirm && (
          <div className="px-6 pb-6 flex gap-3 justify-end">
            <button onClick={onClose} className="btn-secondary text-sm px-4 py-2">Cancel</button>
            <button onClick={onConfirm}
              className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-heading font-700 clip-poly-btn transition-all active:scale-95 ${confirmBg}`}>
              {confirmLabel}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
