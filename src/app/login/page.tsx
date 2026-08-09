'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { DEMO_USERS } from '@/data/mockData';
import { Film, Sparkles, Shield, ArrowRight, UserCheck, PlayCircle, Tag } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useUser();
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');

  const handlePersonaLogin = (user: (typeof DEMO_USERS)[0]) => {
    login(user.name, user.email, user.avatar, user.points);
    router.push('/');
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const name = customName.trim() || 'Demo Movie Fan';
    const email = customEmail.trim() || 'demo@thina.lk';
    login(name, email, 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80', 2000);
    router.push('/');
  };

  const handleGuestLogin = () => {
    login('Guest Viewer', 'guest@thina.lk', 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&q=80', 1000);
    router.push('/');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/40 via-slate-950 to-slate-950 relative overflow-hidden">
      {/* Decorative Glow Orb Backgrounds */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-amber-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side: Brand Concept pitch */}
        <div className="space-y-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-950/80 border border-rose-800/60 text-rose-300 text-xs font-semibold shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-400" /> Executive Client Pitch Demo
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            One Membership. <br />
            <span className="bg-gradient-to-r from-rose-400 via-amber-400 to-rose-500 bg-clip-text text-transparent">
              Sinhala Cinema & Real Deals.
            </span>
          </h1>

          <p className="text-sm text-slate-300 leading-relaxed">
            Welcome to <strong>Thina+</strong>, Sri Lanka’s first unified loyalty ecosystem connecting online streaming
            with islandwide dining, cinema, grocery, and travel rewards.
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
                <PlayCircle className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-white">Stream Unlimited Sinhala Cinema</h4>
                <p className="text-slate-400">Earn points for every minute you watch</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Tag className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-white">Redeem We Love Deals Coupons</h4>
                <p className="text-slate-400">Use points for Pizza Hut, Barista & Cargills savings</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <h4 className="font-bold text-white">Level Up Member Tiers</h4>
                <p className="text-slate-400">Bronze to Platinum rewards & VIP premiere passes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Demo Persona Login Card */}
        <div className="bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-xl bg-rose-600 flex items-center justify-center text-white font-black text-sm">
                T+
              </div>
              <h2 className="text-xl font-bold text-white">Enter Demo Platform</h2>
            </div>
            <p className="text-xs text-slate-400">Select a pre-loaded member profile or enter as guest.</p>
          </div>

          {/* Persona Selector */}
          <div className="space-y-2.5">
            <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              Select Demo Profile:
            </label>
            {DEMO_USERS.map((u) => (
              <button
                key={u.email}
                onClick={() => handlePersonaLogin(u)}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-rose-500/60 hover:bg-slate-800/80 transition-all text-left group"
              >
                <div className="flex items-center gap-3">
                  <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-rose-500/30" />
                  <div>
                    <h3 className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors">
                      {u.name}
                    </h3>
                    <p className="text-[11px] text-slate-400">{u.points} Pts • {u.tier} Member</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-rose-400 group-hover:translate-x-1 transition-transform">
                  Enter <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-800 w-full" />
            <span className="bg-slate-900 px-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              OR QUICK ENTER
            </span>
          </div>

          {/* Quick Custom Input Form */}
          <form onSubmit={handleCustomLogin} className="space-y-3">
            <div>
              <input
                type="text"
                placeholder="Enter Your Name (e.g. Priyantha)"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-xs shadow-lg shadow-rose-950/50 flex items-center justify-center gap-2 transition-all"
            >
              <UserCheck className="w-4 h-4" /> Launch App as Custom User
            </button>
          </form>

          {/* Guest Button */}
          <button
            onClick={handleGuestLogin}
            className="w-full py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 font-semibold text-xs border border-slate-700 transition-colors text-center"
          >
            Continue as Guest (1,000 Pts)
          </button>
        </div>
      </div>
    </div>
  );
}
