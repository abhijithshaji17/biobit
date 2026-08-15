'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, Sparkles, Repeat, AlertTriangle, ShieldAlert, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { PATHWAY_STAGES } from '../data/ncertData';

interface AddictionPathwayProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover' | 'success') => void;
}

export default function AddictionPathway({ onCompleteModule, playSound }: AddictionPathwayProps) {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [visitedStages, setVisitedStages] = useState<Set<number>>(new Set([1]));

  // Interactive Receptor Tolerance Simulator State
  const [dosageLevel, setDosageLevel] = useState<number>(1);
  const [isAbruptStopped, setIsAbruptStopped] = useState<boolean>(false);

  const activeStage = PATHWAY_STAGES.find((s) => s.id === activeStageId) || PATHWAY_STAGES[0];

  const handleSelectStage = (id: number) => {
    playSound('click');
    setActiveStageId(id);
    const updated = new Set(visitedStages).add(id);
    setVisitedStages(updated);

    if (updated.size >= 4) {
      onCompleteModule();
    }
  };

  const getStageIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="h-6 w-6 text-emerald-400" />;
      case 'Repeat':
        return <Repeat className="h-6 w-6 text-purple-400" />;
      case 'AlertTriangle':
        return <AlertTriangle className="h-6 w-6 text-amber-400" />;
      case 'ShieldAlert':
        return <ShieldAlert className="h-6 w-6 text-rose-400" />;
      default:
        return <Sparkles className="h-6 w-6 text-emerald-400" />;
    }
  };

  return (
    <section id="pathway" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Section Header */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-400">
          <TrendingUp className="h-3.5 w-3.5" />
          <span>Module 3: Progression Mechanics</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          The <span className="text-amber-400">Addiction Pathway</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Trace the step-by-step transition from experimental first use to physical dependence and addiction as described in NCERT Class 12.
        </p>
      </div>

      {/* Interactive Visual Timeline Nav Bar */}
      <div className="mb-12 relative">
        {/* Connecting Progress Line */}
        <div className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 bg-slate-800 -z-10 rounded-full" />
        <div
          className="absolute top-1/2 left-0 h-1 -translate-y-1/2 bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-500 -z-10 rounded-full"
          style={{ width: `${((activeStageId - 1) / 3) * 100}%` }}
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PATHWAY_STAGES.map((stage) => {
            const isActive = activeStageId === stage.id;
            const isVisited = visitedStages.has(stage.id);

            return (
              <button
                key={stage.id}
                onClick={() => handleSelectStage(stage.id)}
                onMouseEnter={() => playSound('hover')}
                className={`relative flex flex-col items-center p-4 rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
                  isActive
                    ? 'border-amber-500 bg-amber-500/10 shadow-xl shadow-amber-500/20 ring-2 ring-amber-500/40 scale-105'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl mb-2 transition-transform ${
                    isActive ? 'bg-amber-500 text-slate-950 scale-110' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {getStageIcon(stage.iconName)}
                </div>

                <span className="text-xs font-bold text-slate-200 text-center">{stage.title}</span>
                <span className="text-[10px] text-slate-400 mt-1 text-center line-clamp-1">{stage.subtitle}</span>

                {isVisited && (
                  <span className="absolute top-2 right-2 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Stage Detailed Breakdown Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-950/80 border border-amber-500/30 rounded-3xl p-6 sm:p-10 backdrop-blur-2xl shadow-2xl mb-12"
        >
          {/* Left Summary */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 border border-amber-500/40">
                {getStageIcon(activeStage.iconName)}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{activeStage.title}</h3>
                <p className="text-xs font-semibold text-amber-400">{activeStage.subtitle}</p>
              </div>
            </div>

            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Stage Breakdown:</span>
              <p className="text-sm text-slate-200 mt-2 leading-relaxed">{activeStage.ncertDescription}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">Key Driving Mechanisms:</h4>
              <div className="space-y-2">
                {activeStage.keyMechanisms.map((mech, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/60">
                    <ArrowRight className="h-3.5 w-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
                    <span>{mech}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Receptor Tolerance & Withdrawal Simulation */}
          <div className="lg:col-span-6 space-y-6 border-t lg:border-t-0 lg:border-l border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Interactive Receptor Tolerance & Withdrawal Simulator</span>
            </h4>

            {/* Interactive Dosage Slider */}
            <div className="bg-slate-900/90 p-5 rounded-2xl border border-slate-800 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-400">Substance Exposure / Dosage Level:</span>
                  <span className="text-amber-400 font-bold">Level {dosageLevel}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={dosageLevel}
                  onChange={(e) => {
                    playSound('hover');
                    setDosageLevel(Number(e.target.value));
                    setIsAbruptStopped(false);
                  }}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Receptor Tolerance Visualizer */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                <div className="text-xs text-slate-400 flex justify-between">
                  <span>Receptor Threshold Level:</span>
                  <span className="text-slate-200 font-bold">{dosageLevel > 1 ? 'UP-REGULATED (Elevated)' : 'NORMAL'}</span>
                </div>
                <div className="h-3 w-full bg-slate-900 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 transition-all duration-300"
                    style={{ width: `${dosageLevel * 25}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 italic">
                  {dosageLevel === 1 && 'Receptors are at normal sensitivity. Initial exposure produces peak effect.'}
                  {dosageLevel === 2 && 'Receptors up-regulate tolerance. Higher dosage is now required to feel euphoria.'}
                  {dosageLevel === 3 && 'Physical dependence develops. Abrupt discontinuation manifests withdrawal symptoms.'}
                  {dosageLevel === 4 && 'Severe addiction. Receptors require continuous high doses to prevent withdrawal collapse.'}
                </p>
              </div>

              {/* Abrupt Discontinuation Button */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    playSound('click');
                    setIsAbruptStopped(!isAbruptStopped);
                  }}
                  className={`flex-1 rounded-xl py-2.5 text-xs font-bold transition ${
                    isAbruptStopped
                      ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {isAbruptStopped ? 'Resume Intake (Relieves Withdrawal)' : 'Abruptly Discontinue Dosage'}
                </button>
              </div>

              {/* Withdrawal Symptoms Box */}
              {isAbruptStopped && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-rose-950/40 border border-rose-500/40 p-4 rounded-xl space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-400">
                    <AlertTriangle className="h-4 w-4" />
                    <span>NCERT Withdrawal Syndrome Manifestation:</span>
                  </div>
                  <ul className="text-xs text-rose-200 grid grid-cols-2 gap-2 font-medium">
                    <li>• Severe Anxiety</li>
                    <li>• Shakiness & Tremors</li>
                    <li>• Nausea & Vomiting</li>
                    <li>• Profuse Sweating</li>
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
