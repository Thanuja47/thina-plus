'use client';

import React, { useState } from 'react';
import { useUser, RedeemedCoupon, Transaction } from '@/context/UserContext';
import { Wallet, Sparkles, QrCode, ArrowDownRight, ArrowUpRight, Copy, Check, Tag, Clock, Shield, PlusCircle } from 'lucide-react';

export default function WalletPage() {
  const { user, history, redeemedCoupons, setActiveRedeemedModal, setEarnPointsModalOpen } = useUser();
  const [activeTab, setActiveTab] = useState<'vouchers' | 'transactions'>('vouchers');
  const [txFilter, setTxFilter] = useState<'all' | 'earned' | 'spent'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredHistory = history.filter((tx) => {
    if (txFilter === 'earned') return tx.type === 'earned';
    if (txFilter === 'spent') return tx.type === 'spent';
    return true;
  });

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const estimatedValueLkr = user.points * 1.5;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Wallet Balance Hero Card */}
      <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-amber-400 text-xs font-bold">
              <Wallet className="w-4 h-4" /> Live Thina+ Wallet Balance
            </div>

            <div className="flex flex-wrap items-baseline gap-4">
              <span className="text-4xl sm:text-6xl font-black text-white font-mono tracking-tight">
                {user.points.toLocaleString()}
              </span>
              <span className="text-xl font-bold text-amber-400">Points</span>
            </div>

            <p className="text-xs text-slate-300">
              Estimated Value: <strong className="text-emerald-400 font-mono">LKR {estimatedValueLkr.toLocaleString()}</strong> in partner discounts across Sri Lanka.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row items-center gap-4 lg:justify-end">
            <div className="w-full sm:w-auto p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center sm:text-left space-y-1">
              <span className="text-[11px] text-slate-400 uppercase font-mono">Active Tier Perk</span>
              <span className="text-base font-bold text-white block">{user.tier} Member</span>
            </div>
            <button
              onClick={() => setEarnPointsModalOpen(true)}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black text-xs shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Top Up / Earn Points
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveTab('vouchers')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
              activeTab === 'vouchers'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/50'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            <Tag className="w-4 h-4" /> Active Vouchers ({redeemedCoupons.length})
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all ${
              activeTab === 'transactions'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/50'
                : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4" /> Transaction History ({history.length})
          </button>
        </div>

        {activeTab === 'transactions' && (
          <div className="hidden sm:flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setTxFilter('all')}
              className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                txFilter === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setTxFilter('earned')}
              className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                txFilter === 'earned' ? 'bg-emerald-950 text-emerald-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Earned
            </button>
            <button
              onClick={() => setTxFilter('spent')}
              className={`px-3 py-1 rounded-lg font-bold transition-colors ${
                txFilter === 'spent' ? 'bg-rose-950 text-rose-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Spent
            </button>
          </div>
        )}
      </div>

      {/* TAB CONTENT 1: ACTIVE REDEEMED VOUCHERS */}
      {activeTab === 'vouchers' && (
        <div className="space-y-6">
          {redeemedCoupons.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {redeemedCoupons.map((coupon) => (
                <div
                  key={coupon.id}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between group shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={coupon.image}
                        alt={coupon.title}
                        className="w-14 h-14 rounded-2xl object-cover ring-2 ring-rose-500/30 shrink-0"
                      />
                      <div>
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                          {coupon.merchant}
                        </span>
                        <h3 className="text-sm font-bold text-white line-clamp-1">{coupon.title}</h3>
                        <span className="text-[11px] text-emerald-400 font-semibold">{coupon.discount}</span>
                      </div>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-2xl border border-dashed border-rose-500/40 text-center relative">
                      <span className="text-[10px] text-slate-400 font-mono block">Promo Coupon Code</span>
                      <div className="flex items-center justify-center gap-2 my-1">
                        <span className="text-base font-black font-mono text-amber-400 tracking-wider">
                          {coupon.code}
                        </span>
                        <button
                          onClick={() => handleCopyCode(coupon.code, coupon.id)}
                          className="p-1 text-slate-400 hover:text-white transition-colors"
                          title="Copy Code"
                        >
                          {copiedId === coupon.id ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <span className="text-[10px] text-slate-500 block">{coupon.expiry}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveRedeemedModal(coupon)}
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-2 transition-colors border border-slate-700"
                  >
                    <QrCode className="w-4 h-4 text-rose-400" /> View QR Code & Details
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-3">
              <Tag className="w-10 h-10 text-slate-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No Active Vouchers Yet</h3>
              <p className="text-xs text-slate-400">Explore movie combo bundles or deals to redeem your points!</p>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT 2: TRANSACTION HISTORY */}
      {activeTab === 'transactions' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <div className="divide-y divide-slate-800">
            {filteredHistory.map((tx) => {
              const isEarned = tx.type === 'earned';
              return (
                <div key={tx.id} className="p-4 sm:p-5 flex items-center justify-between hover:bg-slate-800/40 transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2.5 rounded-2xl ${
                        isEarned
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-800/60'
                          : 'bg-rose-950/80 text-rose-400 border border-rose-800/60'
                      }`}
                    >
                      {isEarned ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
                    </div>

                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">{tx.title}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                        <span>{tx.date}</span>
                        <span>•</span>
                        <span className="font-mono text-slate-300">{tx.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-sm sm:text-base font-black font-mono ${
                        isEarned ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isEarned ? `+${tx.points}` : `-${tx.points}`} Pts
                    </span>
                    {tx.code && <span className="block text-[10px] font-mono text-slate-400">{tx.code}</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredHistory.length === 0 && (
            <div className="text-center py-12 text-slate-400 text-xs">No transactions matching filter.</div>
          )}
        </div>
      )}
    </div>
  );
}
