'use client';

import React from 'react';
import { useUser } from '@/context/UserContext';
import { TIERS, TierInfo } from '@/data/mockData';
import { Shield, Zap, Crown, Award, CheckCircle2, ArrowUpRight, Flame, Sparkles, PlusCircle } from 'lucide-react';

export default function TiersPage() {
  const { user, getTierProgress, earnPoints, setEarnPointsModalOpen } = useUser();
  const { currentPoints, nextTier, progressPercent, pointsNeeded } = getTierProgress();

  const getTierIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Shield className="w-6 h-6 text-amber-500" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-slate-300" />;
      case 'Crown':
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-cyan-400" />;
      default:
        return <Shield className="w-6 h-6 text-rose-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-cyan-400">
          <Shield className="w-4 h-4" /> Membership Tiers & VIP Privilege System
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Earn Points. Level Up Your Perks.
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          The more Sinhala movies you stream and deals you unlock, the higher your tier rank. Unlock 4K Ultra HD streaming,
          concierge support, and up to 50% discount on coupon redemptions.
        </p>
      </div>

      {/* USER CURRENT TIER & PROGRESS CARD */}
      <div className="bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800/80">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center p-3 shadow-inner">
              {getTierIcon(TIERS.find((t) => t.name === user.tier)?.iconName || 'Shield')}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 uppercase font-mono tracking-wider">Current Membership Rank</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                  Active
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
                {user.tier} Tier Member
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-right">
              <span className="text-xs text-slate-400 block font-mono">Current Balance</span>
              <span className="text-2xl font-black text-amber-400 font-mono">{user.points} Pts</span>
            </div>
            <button
              onClick={() => setEarnPointsModalOpen(true)}
              className="px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 font-black text-xs shadow-lg transition-all"
            >
              + Earn Points
            </button>
          </div>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-white">Tier Progress to {nextTier}</span>
            {pointsNeeded > 0 ? (
              <span className="font-mono text-slate-300">
                <strong className="text-amber-400">{pointsNeeded} Pts</strong> needed for next tier upgrade
              </span>
            ) : (
              <span className="font-mono text-cyan-400 font-bold">Highest Platinum Status Reached! 🎉</span>
            )}
          </div>

          {/* Progress track */}
          <div className="relative w-full h-5 bg-slate-950 rounded-full p-1 border border-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-cyan-400 rounded-full transition-all duration-700 relative"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
            </div>
          </div>

          {/* Tier Markers */}
          <div className="grid grid-cols-4 text-[11px] text-slate-400 pt-1 font-mono">
            <div className={`text-left ${user.tier === 'Bronze' ? 'text-amber-400 font-bold' : ''}`}>
              Bronze (0 Pts)
            </div>
            <div className={`text-center ${user.tier === 'Silver' ? 'text-slate-200 font-bold' : ''}`}>
              Silver (1,000 Pts)
            </div>
            <div className={`text-center ${user.tier === 'Gold' ? 'text-yellow-400 font-bold' : ''}`}>
              Gold (3,000 Pts)
            </div>
            <div className={`text-right ${user.tier === 'Platinum' ? 'text-cyan-400 font-bold' : ''}`}>
              Platinum (6,000 Pts)
            </div>
          </div>
        </div>
      </div>

      {/* QUICK SIMULATOR CHEAT BAR */}
      <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <span className="text-xs font-bold text-white">Live Pitch Simulator: Test Tier Upgrade</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => earnPoints(500, 'Watched Gautama Premiere Movie')}
            className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 border border-amber-500/30 text-xs font-bold transition-colors"
          >
            +500 Pts (Watch Film)
          </button>
          <button
            onClick={() => earnPoints(1200, 'Redeemed Weekend Cinema Voucher')}
            className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-rose-400 border border-rose-500/30 text-xs font-bold transition-colors"
          >
            +1,200 Pts (Bonus Pass)
          </button>
          <button
            onClick={() => earnPoints(3000, 'Gold Tier Sponsor Grant')}
            className="px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-cyan-400 border border-cyan-500/30 text-xs font-bold transition-colors"
          >
            +3,000 Pts (Level Up)
          </button>
        </div>
      </div>

      {/* FULL TIER COMPARISON CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {TIERS.map((tier) => {
          const isCurrentTier = user.tier === tier.name;
          return (
            <div
              key={tier.name}
              className={`bg-slate-900 border rounded-3xl p-6 flex flex-col justify-between space-y-6 relative transition-all ${
                isCurrentTier
                  ? 'border-amber-500 shadow-2xl shadow-amber-950/60 ring-2 ring-amber-500/30 bg-slate-900'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {isCurrentTier && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500 text-slate-950 tracking-wider shadow">
                  Current Rank
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                    {getTierIcon(tier.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-400">{tier.minPoints}+ Pts</span>
                </div>

                <div>
                  <h3 className={`text-xl font-extrabold ${tier.color}`}>{tier.name} Tier</h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">Points Multiplier: {tier.perksMultiplier}</p>
                </div>

                <div className="space-y-2 pt-2">
                  {tier.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <button
                  disabled={isCurrentTier}
                  onClick={() => earnPoints(tier.minPoints - user.points, `Upgraded to ${tier.name}`)}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                    isCurrentTier
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40 cursor-default'
                      : 'bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {isCurrentTier ? 'Your Active Rank' : `Reach ${tier.name} (${tier.minPoints} Pts)`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
