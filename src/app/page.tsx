'use client';

import React from 'react';
import Link from 'next/link';
import { useUser } from '@/context/UserContext';
import { MOCK_BUNDLES, MOCK_DEALS, MOCK_MOVIES, TIERS } from '@/data/mockData';
import { Film, Tag, Sparkles, Shield, ArrowRight, Star, Gift, Play, Flame, CheckCircle2 } from 'lucide-react';

export default function HomePage() {
  const { user, redeemItem, setEarnPointsModalOpen } = useUser();

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-950 pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-800/80">
        {/* Background Glowing Ambient Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-rose-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-amber-500/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="text-amber-400 font-bold">Thina Streaming</span>
              <span className="text-slate-500">•</span>
              <span className="text-rose-400 font-bold">We Love Deals LK</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
              Movie Night Meets <br />
              <span className="bg-gradient-to-r from-rose-500 via-amber-400 to-rose-400 bg-clip-text text-transparent">
                Real-World Savings.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              Stream top Sinhala movies on <strong>Thina</strong> and earn rewards points while you watch. Spend those
              points on discounts for <strong>Pizza Hut, Barista, Liberty Cineplex, Cargills</strong>, and more across Sri Lanka!
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/bundles"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold text-sm shadow-xl shadow-rose-950/60 transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" /> Explore Movie Combos
              </Link>
              <Link
                href="/deals"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-sm border border-slate-700 transition-all"
              >
                <Tag className="w-4 h-4 text-amber-400" /> View All Deals
              </Link>
            </div>

            {/* Live User Welcome Bar */}
            {user.isLoggedIn && (
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-4 max-w-xl">
                <div className="flex items-center gap-3">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400/50" />
                  <div className="text-xs">
                    <span className="text-slate-400">Welcome back, </span>
                    <strong className="text-white font-bold">{user.name}</strong>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-amber-400 font-mono font-bold">{user.points} Pts</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-300 font-semibold">{user.tier} Tier</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setEarnPointsModalOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 text-xs font-bold transition-colors border border-amber-500/40 shrink-0"
                >
                  + Earn Points
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Hero Visual Card Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl group">
              <img
                src={MOCK_MOVIES[0].banner}
                alt="Featured Sinhala Movie"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-600 text-white shadow-lg">
                  🔥 #1 Featured Combo
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/80 border border-amber-800/60 px-2.5 py-0.5 rounded-md">
                    Gautama (ගෞතම) + Pizza Hut
                  </span>
                </div>
                <h3 className="text-xl font-black text-white">Friday Movie Night Feast</h3>
                <p className="text-xs text-slate-300 line-clamp-2">
                  Stream Sri Lanka’s top epic movie Gautama & get 30% OFF Large Pizza Combo!
                </p>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-sm font-extrabold text-amber-400 font-mono">650 Pts</span>
                  <button
                    onClick={() => redeemItem(MOCK_BUNDLES[0])}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 text-white text-xs font-extrabold hover:from-rose-500 hover:to-amber-500 transition-all shadow-lg"
                  >
                    Redeem Combo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK STATS BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/60 border border-slate-800/80 rounded-3xl p-6 text-center backdrop-blur-md">
          <div className="space-y-1">
            <p className="text-2xl sm:text-3xl font-black text-rose-500 font-mono">500+</p>
            <p className="text-xs text-slate-400">Sinhala Movies & Originals</p>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <p className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">150+</p>
            <p className="text-xs text-slate-400">Local Merchant Partners</p>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <p className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">2.5M+</p>
            <p className="text-xs text-slate-400">Points Redeemed This Month</p>
          </div>
          <div className="space-y-1 border-l border-slate-800">
            <p className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">LKR 45M</p>
            <p className="text-xs text-slate-400">Saved by Sri Lankan Viewers</p>
          </div>
        </div>
      </section>

      {/* FEATURED MOVIE NIGHT COMBOS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-400 uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" /> Curated Bundles
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Movie Night Combo Deals</h2>
            <p className="text-xs text-slate-400">Combine Sinhala movie passes with local food & cinema coupons.</p>
          </div>
          <Link
            href="/bundles"
            className="flex items-center gap-1 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            View All Bundles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_BUNDLES.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all group flex flex-col sm:flex-row"
            >
              <div className="sm:w-2/5 relative h-48 sm:h-auto shrink-0">
                <img src={bundle.image} alt={bundle.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-rose-600 text-white shadow">
                  {bundle.badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-amber-400 font-semibold">{bundle.savings}</span>
                  <h3 className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors">
                    {bundle.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{bundle.tagline}</p>
                </div>

                <div className="space-y-1.5">
                  {bundle.includedPerks.slice(0, 2).map((perk, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="line-clamp-1">{perk}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <div className="flex items-baseline gap-1">
                    <span className="text-lg font-black text-amber-400 font-mono">{bundle.pointsCost}</span>
                    <span className="text-[11px] text-slate-400">Pts</span>
                  </div>
                  <button
                    onClick={() => redeemItem(bundle)}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold shadow-md transition-all"
                  >
                    Redeem Combo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TRENDING INDIVIDUAL DEALS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-400 uppercase tracking-widest mb-1">
              <Tag className="w-4 h-4" /> We Love Deals
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Top Local Coupons</h2>
            <p className="text-xs text-slate-400">Redeem points directly for restaurant, cinema, and shopping discounts.</p>
          </div>
          <Link
            href="/deals"
            className="flex items-center gap-1 text-xs font-bold text-rose-400 hover:text-rose-300 transition-colors"
          >
            Browse All Deals <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_DEALS.slice(0, 3).map((deal) => (
            <div
              key={deal.id}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img src={deal.image} alt={deal.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-black bg-rose-600 text-white shadow">
                    {deal.discount}
                  </span>
                  <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-950/80 backdrop-blur text-slate-200 border border-slate-700">
                    {deal.category}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <span className="text-[11px] font-bold text-amber-400">{deal.merchant}</span>
                  <h3 className="text-base font-bold text-white group-hover:text-rose-400 transition-colors line-clamp-1">
                    {deal.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2">{deal.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-2">
                <div>
                  <span className="text-xs text-slate-500 block">Cost</span>
                  <span className="text-base font-black text-amber-400 font-mono">{deal.pointsCost} Pts</span>
                </div>
                <button
                  onClick={() => redeemItem(deal)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-100 hover:text-white text-xs font-bold transition-colors border border-slate-700 hover:border-rose-500"
                >
                  Redeem Deal
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TIER HIGHLIGHT SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800 rounded-3xl p-8 lg:p-12 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800/60 text-cyan-300 text-xs font-bold">
                <Shield className="w-4 h-4" /> Member Perks System
              </div>
              <h2 className="text-3xl font-black text-white">Level Up for Exclusive VIP Perks</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                As you stream movies and redeem local deals, you accumulate points that unlock higher membership tiers:
                Bronze, Silver, Gold, and Platinum. Higher tiers get 4K HDR streaming, free cinema tickets, and 50% off point costs!
              </p>
              <div className="pt-2">
                <Link
                  href="/tiers"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors"
                >
                  View Tier Benefits & Progress <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {TIERS.map((tier) => (
                <div key={tier.name} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold ${tier.color}`}>{tier.name}</span>
                    <span className="text-[10px] font-mono text-slate-400">{tier.minPoints}+ Pts</span>
                  </div>
                  <p className="text-[11px] text-slate-300 line-clamp-2">{tier.benefits[0]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
