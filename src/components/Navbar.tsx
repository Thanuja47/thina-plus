'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/context/UserContext';
import { Film, Tag, Shield, Wallet, Sparkles, Menu, X, PlusCircle, LogIn, LogOut, ChevronDown } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, logout, setEarnPointsModalOpen } = useUser();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/', icon: <Film className="w-4 h-4" /> },
    { name: 'Bundles', href: '/bundles', icon: <Sparkles className="w-4 h-4" /> },
    { name: 'Deals', href: '/deals', icon: <Tag className="w-4 h-4" /> },
    { name: 'Tiers', href: '/tiers', icon: <Shield className="w-4 h-4" /> },
    { name: 'Wallet', href: '/wallet', icon: <Wallet className="w-4 h-4" /> },
  ];

  const tierBadges = {
    Bronze: 'bg-amber-950/80 text-amber-400 border-amber-800/60',
    Silver: 'bg-slate-800/90 text-slate-200 border-slate-700',
    Gold: 'bg-yellow-950/80 text-yellow-300 border-yellow-700/60',
    Platinum: 'bg-cyan-950/80 text-cyan-300 border-cyan-700/60',
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-600 via-amber-500 to-rose-700 flex items-center justify-center shadow-lg shadow-rose-950/60 group-hover:scale-105 transition-transform">
              <Film className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="text-xl font-black tracking-tight text-white">THINA</span>
                <span className="text-xl font-black text-rose-500">+</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 -mt-1 tracking-wider uppercase">
                Cinema & Deals
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2 bg-slate-900/60 p-1.5 rounded-full border border-slate-800/80">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md shadow-rose-950/50'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            {user.isLoggedIn ? (
              <>
                {/* Live Points Badge */}
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-full p-1 pl-3 shadow-inner">
                  <div className="flex items-center gap-1.5 mr-2">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span className="text-xs font-extrabold font-mono text-amber-400">{user.points}</span>
                    <span className="text-[10px] font-medium text-slate-400">Pts</span>
                  </div>
                  <button
                    onClick={() => setEarnPointsModalOpen(true)}
                    className="p-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 transition-colors"
                    title="Simulate Earning Points"
                  >
                    <PlusCircle className="w-4 h-4" />
                  </button>
                </div>

                {/* Profile Avatar / Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-2.5 p-1 rounded-full bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-rose-500/40"
                    />
                    <span className="hidden lg:inline text-xs font-bold text-slate-200">{user.name.split(' ')[0]}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border hidden sm:inline-block ${
                        tierBadges[user.tier]
                      }`}
                    >
                      {user.tier}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1 hidden sm:block" />
                  </button>

                  {/* Dropdown Menu */}
                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-2xl z-50 text-slate-200 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="p-3 border-b border-slate-800">
                        <p className="text-xs font-bold text-white line-clamp-1">{user.name}</p>
                        <p className="text-[11px] text-slate-400 line-clamp-1">{user.email}</p>
                        <div className="mt-2 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">Membership Tier:</span>
                          <span className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${tierBadges[user.tier]}`}>
                            {user.tier}
                          </span>
                        </div>
                      </div>
                      <div className="py-1">
                        <Link
                          href="/wallet"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs rounded-xl hover:bg-slate-800 transition-colors"
                        >
                          <Wallet className="w-4 h-4 text-amber-400" /> My Points & Vouchers
                        </Link>
                        <Link
                          href="/tiers"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs rounded-xl hover:bg-slate-800 transition-colors"
                        >
                          <Shield className="w-4 h-4 text-cyan-400" /> Tier Status & Perks
                        </Link>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            setEarnPointsModalOpen(true);
                          }}
                          className="w-full text-left flex items-center gap-2.5 px-3 py-2 text-xs rounded-xl hover:bg-slate-800 transition-colors text-amber-400 font-medium"
                        >
                          <PlusCircle className="w-4 h-4" /> Earn Demo Points
                        </button>
                      </div>
                      <div className="pt-1 border-t border-slate-800">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs rounded-xl text-rose-400 hover:bg-rose-950/40 transition-colors"
                        >
                          <LogOut className="w-4 h-4" /> Switch to Guest Mode
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-rose-950/40 transition-all"
              >
                <LogIn className="w-4 h-4" /> Log In / Enter Demo
              </Link>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-300 hover:text-white p-2 rounded-xl bg-slate-900 border border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-2xl border-b border-slate-800 px-4 py-4 space-y-2 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
};
