'use client';

import React, { useState } from 'react';
import { useUser } from '@/context/UserContext';
import { X, Play, Award, HelpCircle, Check, Flame } from 'lucide-react';

export const EarnPointsModal: React.FC = () => {
  const { earnPointsModalOpen, setEarnPointsModalOpen, earnPoints } = useUser();
  const [completedActions, setCompletedActions] = useState<string[]>([]);

  if (!earnPointsModalOpen) return null;

  const activities = [
    {
      id: 'act-1',
      title: 'Watch 20 mins of Gautama (ගෞතම)',
      points: 250,
      icon: <Play className="w-5 h-5 text-rose-400" />,
      description: 'Stream any featured Sinhala film to earn watching rewards.',
    },
    {
      id: 'act-2',
      title: 'Daily Sinhala Cinema Trivia Quiz',
      points: 150,
      icon: <HelpCircle className="w-5 h-5 text-amber-400" />,
      description: 'Answer 3 quick questions about classic Sri Lankan directors.',
    },
    {
      id: 'act-3',
      title: 'Check-in at Liberty Cineplex Colombo',
      points: 300,
      icon: <Award className="w-5 h-5 text-emerald-400" />,
      description: 'Scan QR at local partner theaters to claim venue bonus.',
    },
    {
      id: 'act-4',
      title: 'Share Movie Night Deal on WhatsApp',
      points: 200,
      icon: <Flame className="w-5 h-5 text-cyan-400" />,
      description: 'Invite friends to pair movie streaming with local coupons.',
    },
  ];

  const handleEarn = (act: (typeof activities)[0]) => {
    earnPoints(act.points, act.title);
    setCompletedActions((prev) => [...prev, act.id]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative text-slate-100">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-gradient-to-br from-amber-500/20 to-rose-500/20 text-amber-400 border border-amber-500/30">
              <Flame className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-white">Simulate Earning Points</h3>
              <p className="text-xs text-slate-400">Quickly boost your balance for demo testing</p>
            </div>
          </div>
          <button
            onClick={() => setEarnPointsModalOpen(false)}
            className="text-slate-400 hover:text-white p-2 rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {activities.map((act) => {
            const isDone = completedActions.includes(act.id);
            return (
              <div
                key={act.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">{act.icon}</div>
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{act.title}</h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{act.description}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleEarn(act)}
                  disabled={isDone}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                    isDone
                      ? 'bg-slate-800 text-emerald-400 border border-emerald-500/30'
                      : 'bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-slate-950 shadow-md'
                  }`}
                >
                  {isDone ? (
                    <span className="flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Earned
                    </span>
                  ) : (
                    `+${act.points} Pts`
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 text-center">
          <button
            onClick={() => setEarnPointsModalOpen(false)}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 rounded-xl border border-slate-700 transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
