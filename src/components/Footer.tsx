'use client';

import React from 'react';
import Link from 'next/link';
import { Film, Sparkles, Shield, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand Pitch */}
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-rose-600 to-amber-500 flex items-center justify-center text-white">
              <Film className="w-4 h-4" />
            </div>
            <span className="text-xl font-black text-white tracking-tight">
              THINA<span className="text-rose-500">+</span>
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            The next-generation Sri Lankan entertainment & rewards ecosystem. Watch Sinhala movies, earn streaming points,
            and unlock real-world discounts across top Sri Lankan brands.
          </p>
          <div className="flex items-center gap-3 pt-2 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Sinhala Cinema
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-rose-400" /> We Love Deals
            </span>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Explore Platform</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/" className="hover:text-rose-400 transition-colors">
                Home Showcase
              </Link>
            </li>
            <li>
              <Link href="/bundles" className="hover:text-rose-400 transition-colors">
                Movie Night Combo Bundles
              </Link>
            </li>
            <li>
              <Link href="/deals" className="hover:text-rose-400 transition-colors">
                Local Sri Lankan Deals
              </Link>
            </li>
            <li>
              <Link href="/tiers" className="hover:text-rose-400 transition-colors">
                Membership Tier Benefits
              </Link>
            </li>
            <li>
              <Link href="/wallet" className="hover:text-rose-400 transition-colors">
                My Wallet & Activity
              </Link>
            </li>
          </ul>
        </div>

        {/* Partner Brands */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Featured Partners</h4>
          <p className="text-xs text-slate-400">
            Pizza Hut LK • Barista • Liberty Cineplex • Scope Cinemas • Cargills FoodCity • ODEL • Ceylon Luxury Retreats
          </p>
          <div className="pt-2">
            <span className="inline-block text-[10px] font-mono bg-rose-950/60 text-rose-300 border border-rose-800/50 px-2.5 py-1 rounded-lg">
              Client Pitch Demo Version 1.0
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
        <p>© 2026 Thina+ Ecosystem. Interactive Frontend Concept Demo.</p>
        <p className="flex items-center gap-1 text-[11px]">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Sri Lankan Cinema Lovers
        </p>
      </div>
    </footer>
  );
};
