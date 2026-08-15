'use client';

import React from 'react';
import { Volume2, VolumeX, BookOpen, Award, Sparkles } from 'lucide-react';
import { Badge } from '../types';

interface HeaderProps {
  progressPercentage: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGlossary: () => void;
  onOpenBadges: () => void;
  badges: Badge[];
  activeModule: string;
  onNavigate: (id: string) => void;
}

export default function Header({
  progressPercentage,
  soundEnabled,
  onToggleSound,
  onOpenGlossary,
  onOpenBadges,
  badges,
  activeModule,
  onNavigate
}: HeaderProps) {
  const unlockedCount = badges.filter((b) => b.unlocked).length;

  const navItems = [
    { id: 'explorer', label: '1. Drug Explorer' },
    { id: 'simulator', label: '2. Body Simulator' },
    { id: 'pathway', label: '3. Addiction Pathway' },
    { id: 'comparator', label: '4. Substance Matrix' },
    { id: 'prevention', label: '5. Prevention & Control' },
    { id: 'challenge', label: '6. Quiz Challenge' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-emerald-500/20 bg-slate-950/80 backdrop-blur-xl transition-all">
      {/* Top progress indicator bar */}
      <div className="h-1 w-full bg-slate-900 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 via-purple-500 to-amber-500 transition-all duration-500 shadow-glow"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo / Exhibit Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('hero')}>
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 shadow-lg shadow-emerald-500/20">
            <Sparkles className="h-5 w-5 text-white" />
            <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-[10px] font-bold text-emerald-400 border border-emerald-500/40">
              12
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-slate-100 tracking-tight sm:text-lg">
              <span className="text-emerald-400">BioExhibit</span>
              </h1>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/20">
                7.5
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Human Health & Disease · Drug & Alcohol Abuse</p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-slate-900/80 p-1 border border-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                activeModule === item.id
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right utility buttons */}
        <div className="flex items-center gap-2">
          {/* Glossary button */}
          <button
            onClick={onOpenGlossary}
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:text-emerald-400"
            title="Biology Glossary"
          >
            <BookOpen className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">Glossary</span>
          </button>

          {/* Badges drawer button */}
          <button
            onClick={onOpenBadges}
            className="relative flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-purple-500/40 hover:text-purple-400"
            title="Achievement Badges"
          >
            <Award className="h-4 w-4 text-amber-400" />
            <span className="hidden sm:inline">Badges</span>
            <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500/20 text-[10px] font-bold text-amber-300 border border-amber-500/40">
              {unlockedCount}
            </span>
          </button>

          {/* Audio toggle button */}
          <button
            onClick={onToggleSound}
            className={`rounded-xl p-2 border transition ${
              soundEnabled
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                : 'border-slate-800 bg-slate-900 text-slate-500'
            }`}
            title={soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
