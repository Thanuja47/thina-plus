'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TIERS, DEMO_USERS } from '@/data/mockData';

const triggerConfetti = (options: Record<string, unknown>) => {
  if (typeof window !== 'undefined') {
    import('canvas-confetti')
      .then((m) => {
        const confettiFn = m.default;
        confettiFn(options as Parameters<typeof confettiFn>[0]);
      })
      .catch(() => {});
  }
};

export interface User {
  name: string;
  email: string;
  avatar: string;
  points: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  isLoggedIn: boolean;
}

export interface Transaction {
  id: string;
  title: string;
  type: 'spent' | 'earned';
  points: number;
  date: string;
  category: string;
  code?: string;
  merchant?: string;
}

export interface RedeemedCoupon {
  id: string;
  title: string;
  merchant: string;
  code: string;
  pointsCost: number;
  dateRedeemed: string;
  image: string;
  discount: string;
  expiry: string;
  type: 'bundle' | 'deal';
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

interface UserContextType {
  user: User;
  history: Transaction[];
  redeemedCoupons: RedeemedCoupon[];
  toast: ToastMessage | null;
  activeRedeemedModal: RedeemedCoupon | null;
  earnPointsModalOpen: boolean;
  login: (name?: string, email?: string, avatar?: string, startingPoints?: number) => void;
  logout: () => void;
  redeemItem: (item: {
    id: string;
    title: string;
    merchant?: string;
    pointsCost: number;
    discount?: string;
    image: string;
    category?: string;
    type?: 'bundle' | 'deal';
  }) => boolean;
  earnPoints: (amount: number, reason: string) => void;
  closeToast: () => void;
  setActiveRedeemedModal: (coupon: RedeemedCoupon | null) => void;
  setEarnPointsModalOpen: (open: boolean) => void;
  getTierProgress: () => { currentPoints: number; nextTier: string; progressPercent: number; pointsNeeded: number };
}

const defaultUser: User = {
  name: 'Kavindu Perera',
  email: 'kavindu.p@thina.lk',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80',
  points: 2450,
  tier: 'Silver',
  isLoggedIn: true,
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function getTierForPoints(points: number): 'Bronze' | 'Silver' | 'Gold' | 'Platinum' {
  if (points >= 6000) return 'Platinum';
  if (points >= 3000) return 'Gold';
  if (points >= 1000) return 'Silver';
  return 'Bronze';
}

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(defaultUser);
  const [history, setHistory] = useState<Transaction[]>([
    {
      id: 'tx-1',
      title: 'Welcome Bonus Points',
      type: 'earned',
      points: 1000,
      date: '2026-08-01 10:00 AM',
      category: 'System',
    },
    {
      id: 'tx-2',
      title: 'Watched: Gautama (ගෞතම)',
      type: 'earned',
      points: 250,
      date: '2026-08-04 08:30 PM',
      category: 'Movie Watch',
    },
    {
      id: 'tx-3',
      title: 'Redeemed Barista BOGO Coffee',
      type: 'spent',
      points: 250,
      date: '2026-08-05 04:15 PM',
      category: 'Deals',
      code: 'THINA-BRST-9912',
      merchant: 'Barista LK',
    },
    {
      id: 'tx-4',
      title: 'Watched: Midunu Vishwaya',
      type: 'earned',
      points: 1450,
      date: '2026-08-07 09:00 PM',
      category: 'Movie Marathon Bonus',
    },
  ]);

  const [redeemedCoupons, setRedeemedCoupons] = useState<RedeemedCoupon[]>([
    {
      id: 'rc-1',
      title: 'Buy 1 Get 1 FREE Cappuccino',
      merchant: 'Barista Sri Lanka',
      code: 'THINA-BRST-9912',
      pointsCost: 250,
      dateRedeemed: '2026-08-05',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
      discount: 'BOGO FREE',
      expiry: 'Valid until 2026-08-20',
      type: 'deal',
    },
  ]);

  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [activeRedeemedModal, setActiveRedeemedModal] = useState<RedeemedCoupon | null>(null);
  const [earnPointsModalOpen, setEarnPointsModalOpen] = useState(false);

  // Load from localStorage if present
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('thina_user');
      const savedHistory = localStorage.getItem('thina_history');
      const savedCoupons = localStorage.getItem('thina_coupons');
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedHistory) setHistory(JSON.parse(savedHistory));
      if (savedCoupons) setRedeemedCoupons(JSON.parse(savedCoupons));
    } catch (e) {
      console.warn('Failed to parse localStorage', e);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('thina_user', JSON.stringify(user));
      localStorage.setItem('thina_history', JSON.stringify(history));
      localStorage.setItem('thina_coupons', JSON.stringify(redeemedCoupons));
    } catch (e) {
      console.warn('Failed to save to localStorage', e);
    }
  }, [user, history, redeemedCoupons]);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToast({ id, title, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 4500);
  };

  const closeToast = () => setToast(null);

  const login = (
    name = 'Kavindu Perera',
    email = 'kavindu.p@thina.lk',
    avatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80',
    startingPoints = 2450
  ) => {
    const calculatedTier = getTierForPoints(startingPoints);
    const newUser: User = {
      name,
      email,
      avatar,
      points: startingPoints,
      tier: calculatedTier,
      isLoggedIn: true,
    };
    setUser(newUser);
    showToast('Welcome to Thina+!', `Logged in as ${name}. Current Tier: ${calculatedTier}`, 'success');
  };

  const logout = () => {
    setUser((prev) => ({ ...prev, isLoggedIn: false }));
    showToast('Signed Out', 'You have been switched to Guest mode.', 'info');
  };

  const redeemItem = (item: {
    id: string;
    title: string;
    merchant?: string;
    pointsCost: number;
    discount?: string;
    image: string;
    category?: string;
    type?: 'bundle' | 'deal';
  }): boolean => {
    if (user.points < item.pointsCost) {
      showToast(
        'Insufficient Points',
        `You need ${item.pointsCost} points for "${item.title}". You currently have ${user.points} pts.`,
        'warning'
      );
      return false;
    }

    const newPoints = user.points - item.pointsCost;
    const newTier = getTierForPoints(newPoints);
    const code = `THINA-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const newCoupon: RedeemedCoupon = {
      id: `rc-${Date.now()}`,
      title: item.title,
      merchant: item.merchant || 'Thina+ Partner',
      code,
      pointsCost: item.pointsCost,
      dateRedeemed: new Date().toLocaleDateString(),
      image: item.image,
      discount: item.discount || 'Special Offer',
      expiry: 'Valid for 30 Days',
      type: item.type || 'deal',
    };

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      title: `Redeemed: ${item.title}`,
      type: 'spent',
      points: item.pointsCost,
      date: new Date().toLocaleString(),
      category: item.type === 'bundle' ? 'Movie Combo' : 'Local Deal',
      code,
      merchant: item.merchant,
    };

    setUser((prev) => ({
      ...prev,
      points: newPoints,
      tier: newTier,
    }));

    setHistory((prev) => [newTx, ...prev]);
    setRedeemedCoupons((prev) => [newCoupon, ...prev]);
    setActiveRedeemedModal(newCoupon);

    // Trigger celebratory confetti
    triggerConfetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF2A55', '#FFB800', '#38BDF8', '#10B981'],
    });

    showToast(
      'Redemption Successful! 🎉',
      `Redeemed "${item.title}" for ${item.pointsCost} Pts. Code: ${code}`,
      'success'
    );
    return true;
  };

  const earnPoints = (amount: number, reason: string) => {
    const newPoints = user.points + amount;
    const newTier = getTierForPoints(newPoints);
    const oldTier = user.tier;

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      title: reason,
      type: 'earned',
      points: amount,
      date: new Date().toLocaleString(),
      category: 'Earned Activity',
    };

    setUser((prev) => ({
      ...prev,
      points: newPoints,
      tier: newTier,
    }));

    setHistory((prev) => [newTx, ...prev]);

    // Check tier upgrade
    if (newTier !== oldTier) {
      triggerConfetti({ particleCount: 150, spread: 90, origin: { y: 0.5 } });
      showToast(
        `LEVEL UP! 🌟 You hit ${newTier} Tier!`,
        `Congratulations! Your new points balance is ${newPoints} Pts. Enjoy upgraded perks!`,
        'success'
      );
    } else {
      showToast('Points Added! 🍿', `+${amount} Pts added to your wallet for: ${reason}`, 'success');
    }
  };

  const getTierProgress = () => {
    const currentPoints = user.points;
    if (currentPoints >= 6000) {
      return {
        currentPoints,
        nextTier: 'Max Tier (Platinum)',
        progressPercent: 100,
        pointsNeeded: 0,
      };
    }

    let min = 0;
    let max = 1000;
    let nextTier = 'Silver';

    if (currentPoints >= 3000) {
      min = 3000;
      max = 6000;
      nextTier = 'Platinum';
    } else if (currentPoints >= 1000) {
      min = 1000;
      max = 3000;
      nextTier = 'Gold';
    }

    const range = max - min;
    const progressInTier = currentPoints - min;
    const progressPercent = Math.min(100, Math.max(0, Math.round((progressInTier / range) * 100)));
    const pointsNeeded = max - currentPoints;

    return { currentPoints, nextTier, progressPercent, pointsNeeded };
  };

  return (
    <UserContext.Provider
      value={{
        user,
        history,
        redeemedCoupons,
        toast,
        activeRedeemedModal,
        earnPointsModalOpen,
        login,
        logout,
        redeemItem,
        earnPoints,
        closeToast,
        setActiveRedeemedModal,
        setEarnPointsModalOpen,
        getTierProgress,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
