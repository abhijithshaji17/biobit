'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Lock, CheckCircle, X, Sparkles } from 'lucide-react';
import { Badge } from '../types';

interface BadgeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  badges: Badge[];
  recentBadge: Badge | null;
  onClearRecentBadge: () => void;
  playSound: (type: 'click' | 'hover') => void;
}

export default function BadgeDrawer({
  isOpen,
  onClose,
  badges,
  recentBadge,
  onClearRecentBadge,
  playSound
}: BadgeDrawerProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <>
      {/* Toast popup for newly unlocked badge */}
      <AnimatePresence>
        {recentBadge && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-6 right-6 z-50 flex items-center gap-4 rounded-2xl border border-amber-500/50 bg-slate-900 p-4 shadow-2xl shadow-amber-500/20"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-slate-950">
              <Award className="h-6 w-6 animate-bounce" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-400">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Achievement Unlocked!</span>
              </div>
              <h4 className="text-sm font-extrabold text-white">{recentBadge.title}</h4>
              <p className="text-[11px] text-slate-400">{recentBadge.description}</p>
            </div>
            <button onClick={onClearRecentBadge} className="text-slate-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drawer Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-full max-w-md bg-slate-900 border-l border-amber-500/30 p-6 flex flex-col justify-between shadow-2xl h-full"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
                    <Award className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Achievement Badges</h3>
                    <p className="text-xs text-slate-400">
                      Unlocked: <strong className="text-amber-400">{unlockedCount}</strong> / {badges.length}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    playSound('click');
                    onClose();
                  }}
                  className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Badges List */}
              <div className="space-y-4">
                {badges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`flex items-start gap-4 p-4 rounded-2xl border transition ${
                      badge.unlocked
                        ? 'border-amber-500/40 bg-amber-500/10 shadow-lg shadow-amber-500/10'
                        : 'border-slate-800 bg-slate-950/60 opacity-60'
                    }`}
                  >
                    <div
                      className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border ${
                        badge.unlocked
                          ? 'border-amber-500/40 bg-amber-500 text-slate-950 font-bold'
                          : 'border-slate-800 bg-slate-900 text-slate-500'
                      }`}
                    >
                      {badge.unlocked ? <Award className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-white">{badge.title}</h4>
                        {badge.unlocked && (
                          <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-1">
                            <CheckCircle className="h-3 w-3" /> Unlocked
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">{badge.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
              Complete modules & quizzes to unlock all NCERT achievements!
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
