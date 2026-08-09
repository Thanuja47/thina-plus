'use client';

import React, { useState } from 'react';
import { useUser } from '@/context/UserContext';
import { X, Copy, Check, QrCode, Sparkles, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const RedeemModal: React.FC = () => {
  const { activeRedeemedModal, setActiveRedeemedModal } = useUser();
  const [copied, setCopied] = useState(false);

  if (!activeRedeemedModal) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(activeRedeemedModal.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative text-slate-100">
        {/* Header Banner */}
        <div className="relative h-44 w-full bg-gradient-to-r from-rose-900 via-rose-800 to-amber-900 flex items-end p-6">
          <img
            src={activeRedeemedModal.image}
            alt={activeRedeemedModal.title}
            className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-overlay"
          />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={() => setActiveRedeemedModal(null)}
              className="bg-slate-950/60 hover:bg-slate-950 text-slate-300 hover:text-white p-2 rounded-full backdrop-blur-md transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-500 text-white mb-2 shadow-lg shadow-rose-950/50">
              <Sparkles className="w-3.5 h-3.5" /> Coupon Active
            </span>
            <h3 className="text-xl font-bold text-white line-clamp-1">{activeRedeemedModal.title}</h3>
            <p className="text-xs text-rose-200">{activeRedeemedModal.merchant}</p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Coupon Code Display Box */}
          <div className="bg-slate-950 border border-dashed border-rose-500/40 rounded-2xl p-5 text-center relative">
            <p className="text-xs text-slate-400 uppercase tracking-widest font-mono mb-1">
              Your Exclusive Coupon Code
            </p>
            <div className="flex items-center justify-center gap-3 my-2">
              <span className="text-2xl font-black font-mono tracking-wider text-amber-400">
                {activeRedeemedModal.code}
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-500 text-white text-xs px-3 py-2 rounded-lg font-medium transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Code'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400">{activeRedeemedModal.expiry}</p>
          </div>

          {/* QR Code & How to Use */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50">
            <div className="bg-white p-2 rounded-xl shrink-0">
              <QrCode className="w-20 h-20 text-slate-950" />
            </div>
            <div className="text-xs space-y-1.5 text-slate-300">
              <h4 className="font-semibold text-white text-sm">How to redeem:</h4>
              <p>1. Show this QR code or coupon code at any {activeRedeemedModal.merchant} counter in Sri Lanka.</p>
              <p>2. Or enter the promo code at checkout on their online ordering platform.</p>
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex items-center gap-3 pt-2">
            <Link
              href="/wallet"
              onClick={() => setActiveRedeemedModal(null)}
              className="flex-1 text-center bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-3 px-4 rounded-xl border border-slate-700 transition-colors"
            >
              View in My Wallet
            </Link>
            <button
              onClick={() => setActiveRedeemedModal(null)}
              className="flex-1 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-lg transition-all"
            >
              Done & Explore More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
