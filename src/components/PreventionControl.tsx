'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Users, HeartHandshake, AlertTriangle, Stethoscope, CheckCircle2, ArrowRight } from 'lucide-react';
import { PREVENTION_STRATEGIES } from '../data/ncertData';
import { PreventionStrategy } from '../types';

interface PreventionControlProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover' | 'success') => void;
}

export default function PreventionControl({ onCompleteModule, playSound }: PreventionControlProps) {
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>('peer_pressure');
  const [interactedStrategies, setInteractedStrategies] = useState<Set<string>>(new Set(['peer_pressure']));

  // Scenario choice state
  const [scenarioAnswered, setScenarioAnswered] = useState<boolean>(false);
  const [scenarioResult, setScenarioResult] = useState<string | null>(null);

  // Healthy lifestyle selected activities state
  const [selectedActivities, setSelectedActivities] = useState<Set<string>>(new Set());

  const activeStrategy = PREVENTION_STRATEGIES.find((s) => s.id === selectedStrategyId) || PREVENTION_STRATEGIES[0];

  const handleSelectStrategy = (id: string) => {
    playSound('click');
    setSelectedStrategyId(id);
    const updated = new Set(interactedStrategies).add(id);
    setInteractedStrategies(updated);

    if (updated.size >= 3) {
      onCompleteModule();
    }
  };

  return (
    <section id="prevention" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Section Title */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Module 5: Preventive Framework</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Prevention and <span className="text-emerald-400">Control Measures</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Explore the 5 core preventive and remedial measures outlined to support adolescents and prevent substance abuse.
        </p>
      </div>

      {/* 5 Strategy Selection Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
        {PREVENTION_STRATEGIES.map((strategy) => {
          const isSelected = selectedStrategyId === strategy.id;
          const isInteracted = interactedStrategies.has(strategy.id);

          return (
            <button
              key={strategy.id}
              onClick={() => handleSelectStrategy(strategy.id)}
              onMouseEnter={() => playSound('hover')}
              className={`flex flex-col items-center p-4 rounded-2xl border text-center transition-all ${
                isSelected
                  ? 'border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/40 shadow-xl shadow-emerald-500/20 scale-105'
                  : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 mb-2">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-slate-200 line-clamp-1">{strategy.title}</span>
              <span className="text-[10px] text-slate-400 mt-0.5">{strategy.category}</span>

              {isInteracted && (
                <span className="mt-2 text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Interactive Detail Workspace */}
      <AnimatePresence mode="wait">
        {activeStrategy && (
          <motion.div
            key={activeStrategy.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-3xl border border-emerald-500/30 bg-slate-950/80 p-6 sm:p-10 backdrop-blur-2xl shadow-2xl space-y-8"
          >
            {/* Header info */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
                  {activeStrategy.category}
                </span>
                <h3 className="text-2xl font-bold text-white">{activeStrategy.title}</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                {activeStrategy.description}
              </p>
            </div>

            {/* Interactive Content Module Render */}
            {activeStrategy.interactiveContent.type === 'scenario' && (
              <div className="space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-sm font-bold text-emerald-400">{activeStrategy.interactiveContent.prompt}</h4>
                <div className="space-y-3">
                  {activeStrategy.interactiveContent.choices?.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        playSound(choice.isPositive ? 'success' : 'click');
                        setScenarioAnswered(true);
                        setScenarioResult(choice.outcome);
                      }}
                      className="w-full text-left p-4 rounded-xl border border-slate-800 bg-slate-950 text-xs font-semibold text-slate-200 hover:border-emerald-500/40 hover:bg-slate-900 transition flex items-center justify-between"
                    >
                      <span>{choice.optionText}</span>
                      <ArrowRight className="h-4 w-4 text-emerald-400 flex-shrink-0 ml-2" />
                    </button>
                  ))}
                </div>

                {scenarioResult && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs font-medium text-emerald-200">
                    {scenarioResult}
                  </motion.div>
                )}
              </div>
            )}

            {activeStrategy.interactiveContent.type === 'network' && (
              <div className="space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-sm font-bold text-emerald-400">{activeStrategy.interactiveContent.prompt}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeStrategy.interactiveContent.nodes?.map((node, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                      <span className="text-xs font-bold text-emerald-400 uppercase">{node.role}</span>
                      <p className="text-xs text-slate-300">{node.description}</p>
                      <span className="inline-block text-[11px] font-semibold text-slate-400 bg-slate-900 px-2.5 py-0.5 rounded-md border border-slate-800">
                        Action: {node.action}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStrategy.interactiveContent.type === 'activities' && (
              <div className="space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-sm font-bold text-emerald-400">{activeStrategy.interactiveContent.prompt}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeStrategy.interactiveContent.activities?.map((act, idx) => {
                    const isSelected = selectedActivities.has(act.title);
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          playSound('click');
                          const updated = new Set(selectedActivities);
                          if (isSelected) updated.delete(act.title);
                          else updated.add(act.title);
                          setSelectedActivities(updated);
                        }}
                        className={`p-4 rounded-xl border text-left transition ${
                          isSelected
                            ? 'border-emerald-500 bg-emerald-500/20 text-white'
                            : 'border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold">{act.title}</span>
                          <span className="text-[10px] text-emerald-400 font-semibold">{act.category}</span>
                        </div>
                        <p className="text-xs text-slate-400">{act.benefit}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeStrategy.interactiveContent.type === 'scanner' && (
              <div className="space-y-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
                <h4 className="text-sm font-bold text-emerald-400">{activeStrategy.interactiveContent.prompt}</h4>
                <div className="space-y-2">
                  {activeStrategy.interactiveContent.dangerSigns?.map((sign, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-3">
                      <AlertTriangle className="h-4 w-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-200">{sign.sign}</span>
                          <span className="text-[10px] font-semibold text-slate-500">[{sign.area}]</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{sign.resolution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Quote */}
            <div className="rounded-2xl bg-slate-950 p-4 border border-emerald-500/20">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Textbook Insight:</span>
              <p className="text-xs text-slate-300 italic mt-1">&ldquo;{activeStrategy.ncertQuote}&rdquo;</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
