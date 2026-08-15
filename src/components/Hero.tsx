'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, Dna, ShieldAlert, Award, ArrowDown } from 'lucide-react';

interface HeroProps {
  onStartExploring: () => void;
  onOpenGlossary: () => void;
  playSound: (type: 'click' | 'hover') => void;
}

export default function Hero({ onStartExploring, onOpenGlossary, playSound }: HeroProps) {
  return (
    <section id="hero" className="relative flex min-h-[90vh] flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      {/* Glow ambient background sphere */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 -z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-4xl"
      >
        {/* Exhibit badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400 backdrop-blur-md shadow-lg shadow-emerald-500/10">
          <Dna className="h-4 w-4 animate-spin text-emerald-400" style={{ animationDuration: '8s' }} />
          <span>Class 12 Biology · Human Health & Disease · Section 7.5</span>
        </div>

        {/* Title */}
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
          Drug and <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Alcohol Abuse</span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-2xl text-base font-normal text-slate-300 sm:text-xl leading-relaxed">
          Explore substances, understand their biological mechanisms, and learn evidence-based prevention through interactive biology.
        </p>

        {/* Action buttons */}
        <div className="mb-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => {
              playSound('click');
              onStartExploring();
            }}
            onMouseEnter={() => playSound('hover')}
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 px-8 py-4 text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/25 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/40"
          >
            <Play className="h-5 w-5 fill-slate-950 transition-transform group-hover:translate-x-1" />
            <span>Start Exploring</span>
            <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100" />
          </button>

          <button
            onClick={() => {
              playSound('click');
              onOpenGlossary();
            }}
            onMouseEnter={() => playSound('hover')}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 px-6 py-4 text-base font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-emerald-500/40 hover:bg-slate-800 hover:text-white"
          >
            <Sparkles className="h-5 w-5 text-emerald-400" />
            <span>Explore Glossary</span>
          </button>
        </div>

        {/* Key Educational Modules Showcase Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-left backdrop-blur-md">
            <div className="mb-2 text-2xl font-bold text-emerald-400">3+2</div>
            <div className="text-xs font-medium text-slate-300">Substances Explored</div>
            <div className="text-[10px] text-slate-500">Opioids, Cannabinoids, Cocaine, Tobacco & Alcohol</div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-left backdrop-blur-md">
            <div className="mb-2 text-2xl font-bold text-purple-400">7</div>
            <div className="text-xs font-medium text-slate-300">Body Systems</div>
            <div className="text-[10px] text-slate-500">CNS, Brain, Heart, GI Tract, Adrenal & Liver</div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-left backdrop-blur-md">
            <div className="mb-2 text-2xl font-bold text-amber-400">4 Stages</div>
            <div className="text-xs font-medium text-slate-300">Addiction Pathway</div>
            <div className="text-[10px] text-slate-500">First Use to Physical Dependence</div>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-4 text-left backdrop-blur-md">
            <div className="mb-2 text-2xl font-bold text-cyan-400">5 Measures</div>
            <div className="text-xs font-medium text-slate-300">Prevention Strategies</div>
            <div className="text-[10px] text-slate-500">Peer pressure, Support tree & Counselling</div>
          </div>
        </div>

        {/* Scroll prompt */}
        <div className="mt-12 flex flex-col items-center gap-2 text-slate-500 animate-bounce">
          <span className="text-xs font-medium">Scroll to Module 1</span>
          <ArrowDown className="h-4 w-4 text-emerald-400" />
        </div>
      </motion.div>
    </section>
  );
}
