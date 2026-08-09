'use client';

import React, { useState } from 'react';
import { useUser } from '@/context/UserContext';
import { MOCK_BUNDLES, Bundle } from '@/data/mockData';
import { Sparkles, CheckCircle2, Search, Filter, Film, Tag, Flame } from 'lucide-react';

export default function BundlesPage() {
  const { redeemItem, user } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Food & Film', 'Snacks & Chill', 'VIP Experience', 'Travel & Film'];

  const filteredBundles = MOCK_BUNDLES.filter((b) => {
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesSearch =
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.movieTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 p-8 sm:p-12 border border-slate-800 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-900/60 border border-rose-700/50 text-rose-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-400" /> Curated Sinhala Movie & Deal Combos
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Movie Night Bundles</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Get the ultimate night in or out! Every bundle combines unlimited Sinhala movie streaming access on Thina
            with exclusive food, drink, or cinema vouchers from local Sri Lankan partners.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-950/50'
                  : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search bundles or movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-rose-500 transition-colors"
          />
        </div>
      </div>

      {/* Bundles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredBundles.map((bundle) => (
          <div
            key={bundle.id}
            className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group shadow-xl"
          >
            <div>
              {/* Card Banner Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={bundle.image}
                  alt={bundle.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                
                {bundle.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-lg">
                    {bundle.badge}
                  </span>
                )}

                <span className="absolute bottom-4 left-4 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-slate-950/80 backdrop-blur text-amber-400 border border-amber-500/40">
                  {bundle.savings}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors">
                    {bundle.title}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{bundle.tagline}</p>
                </div>

                {/* Paired Highlights */}
                <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80 text-xs">
                  <div className="flex items-center gap-2">
                    <Film className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="text-slate-300 font-medium line-clamp-1">{bundle.movieTitle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-slate-300 font-medium line-clamp-1">{bundle.dealTitle}</span>
                  </div>
                </div>

                {/* Included Perks Bullet List */}
                <div className="space-y-2 pt-2">
                  <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Combo Perks Included:</p>
                  {bundle.includedPerks.map((perk, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-4">
              <div>
                <span className="text-xs text-slate-400 block">Bundle Price</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-amber-400 font-mono">{bundle.pointsCost}</span>
                  <span className="text-xs text-slate-400">Pts</span>
                </div>
              </div>

              <button
                onClick={() => redeemItem({ ...bundle, type: 'bundle' })}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-extrabold text-xs shadow-lg shadow-rose-950/50 transition-all hover:scale-105"
              >
                Redeem Combo
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredBundles.length === 0 && (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-3">
          <Sparkles className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Combo Bundles Found</h3>
          <p className="text-xs text-slate-400">Try adjusting your filter category or search query.</p>
        </div>
      )}
    </div>
  );
}
