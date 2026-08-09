'use client';

import React, { useState } from 'react';
import { useUser } from '@/context/UserContext';
import { MOCK_DEALS, Deal } from '@/data/mockData';
import { Tag, Search, MapPin, Clock, Star, Flame, ShoppingBag, Utensils, Film, ShoppingCart, Compass } from 'lucide-react';

export default function DealsPage() {
  const { redeemItem } = useUser();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { name: 'All', icon: <Tag className="w-3.5 h-3.5" /> },
    { name: 'Dining', icon: <Utensils className="w-3.5 h-3.5" /> },
    { name: 'Cinema', icon: <Film className="w-3.5 h-3.5" /> },
    { name: 'Groceries', icon: <ShoppingCart className="w-3.5 h-3.5" /> },
    { name: 'Travel', icon: <Compass className="w-3.5 h-3.5" /> },
    { name: 'Shopping', icon: <ShoppingBag className="w-3.5 h-3.5" /> },
  ];

  const filteredDeals = MOCK_DEALS.filter((d) => {
    const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
    const matchesSearch =
      d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.merchant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-rose-950 p-8 sm:p-12 border border-slate-800 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/60 text-amber-300 text-xs font-bold">
            <Tag className="w-4 h-4 text-amber-400" /> Powered by We Love Deals
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Sri Lankan Local Deals</h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Redeem your Thina streaming points for real discounts at top outlets in Colombo, Kandy, Galle, and islandwide!
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        {/* Category Chips */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.name
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-950/50'
                  : 'bg-slate-950 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.icon}
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search merchants or locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeals.map((deal) => (
          <div
            key={deal.id}
            className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between group shadow-xl"
          >
            <div>
              {/* Image & Badges */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-black bg-rose-600 text-white shadow-lg">
                  {deal.discount}
                </span>

                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-slate-950/80 backdrop-blur text-slate-200 border border-slate-700">
                  {deal.category}
                </span>

                <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] text-amber-300 font-bold bg-slate-950/80 px-2 py-0.5 rounded">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {deal.rating}
                </div>
              </div>

              {/* Deal Content */}
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">{deal.merchant}</span>
                  {deal.originalPrice && (
                    <span className="text-xs text-slate-500 line-through font-mono">{deal.originalPrice}</span>
                  )}
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                  {deal.title}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{deal.description}</p>

                <div className="space-y-1.5 pt-1 text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="line-clamp-1">{deal.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{deal.expiry}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer & Redeem */}
            <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-800/80 mt-2">
              <div>
                <span className="text-[10px] text-slate-400 block uppercase font-mono">Points Required</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-black text-amber-400 font-mono">{deal.pointsCost}</span>
                  <span className="text-xs text-slate-400">Pts</span>
                </div>
              </div>

              <button
                onClick={() => redeemItem({ ...deal, type: 'deal' })}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-amber-500 text-slate-200 hover:text-slate-950 text-xs font-bold transition-all border border-slate-700 hover:border-amber-400 shadow-md"
              >
                Redeem Deal
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredDeals.length === 0 && (
        <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-3">
          <Tag className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Deals Match Search</h3>
          <p className="text-xs text-slate-400">Try changing your category filter or keyword search.</p>
        </div>
      )}
    </div>
  );
}
