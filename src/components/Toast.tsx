'use client';

import React from 'react';
import { useUser } from '@/context/UserContext';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast, closeToast } = useUser();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-400 shrink-0" />,
    error: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
  };

  const borders = {
    success: 'border-emerald-500/40 bg-slate-900/95 text-slate-100 shadow-emerald-950/40',
    warning: 'border-amber-500/40 bg-slate-900/95 text-slate-100 shadow-amber-950/40',
    info: 'border-sky-500/40 bg-slate-900/95 text-slate-100 shadow-sky-950/40',
    error: 'border-rose-500/40 bg-slate-900/95 text-slate-100 shadow-rose-950/40',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full px-4 animate-in slide-in-from-bottom-5 duration-300">
      <div
        className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md shadow-2xl ${borders[toast.type]}`}
      >
        {icons[toast.type]}
        <div className="flex-1">
          <h4 className="font-semibold text-sm leading-tight text-white mb-0.5">{toast.title}</h4>
          <p className="text-xs text-slate-300 leading-relaxed">{toast.message}</p>
        </div>
        <button
          onClick={closeToast}
          className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          aria-label="Close Toast"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
