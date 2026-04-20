import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'warning' | 'error';
  onClose: () => void;
  duration?: number;
}

export default function Toast({ message, type = 'success', onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const bg = type === 'success' ? 'bg-green' : type === 'warning' ? 'bg-yellow-500' : 'bg-red-500';
  const textColor = type === 'warning' ? 'text-obsidian' : 'text-white';
  const Icon = type === 'success' ? CheckCircle : AlertTriangle;

  return (
    <div className={`fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-5 py-4 ${bg} ${textColor} shadow-float-lg drawer-slide`}
      style={{ clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%)', fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}>
      <Icon size={18} />
      <span className="text-sm">{message}</span>
      <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100">
        <X size={16} />
      </button>
    </div>
  );
}

// Global toast state helper
type ToastData = { message: string; type: 'success' | 'warning' | 'error'; id: number };
let listeners: ((t: ToastData) => void)[] = [];
let counter = 0;

export function showToast(message: string, type: 'success' | 'warning' | 'error' = 'success') {
  const toast = { message, type, id: ++counter };
  listeners.forEach(fn => fn(toast));
}

export function useToastListener(fn: (t: ToastData) => void) {
  useEffect(() => {
    listeners.push(fn);
    return () => { listeners = listeners.filter(l => l !== fn); };
  }, [fn]);
}
