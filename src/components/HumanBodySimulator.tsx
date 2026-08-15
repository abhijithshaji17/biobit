'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Zap, Heart, Brain, Eye, ShieldAlert, Sparkles } from 'lucide-react';
import { DRUG_CATEGORIES, ORGAN_SYSTEMS } from '../data/ncertData';
import { SubstanceId } from '../types';

interface HumanBodySimulatorProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover') => void;
}

export default function HumanBodySimulator({ onCompleteModule, playSound }: HumanBodySimulatorProps) {
  const [selectedSubstance, setSelectedSubstance] = useState<SubstanceId>('opioids');
  const [testedSubstances, setTestedSubstances] = useState<Set<SubstanceId>>(new Set(['opioids']));

  const activeDrug = DRUG_CATEGORIES.find((d) => d.id === selectedSubstance) || DRUG_CATEGORIES[0];
  const affectedOrgans = ORGAN_SYSTEMS.filter((organ) => organ.affectedBy.includes(selectedSubstance));

  const handleSubstanceSelect = (id: SubstanceId) => {
    playSound('click');
    setSelectedSubstance(id);
    const updated = new Set(testedSubstances).add(id);
    setTestedSubstances(updated);

    if (updated.size >= 3) {
      onCompleteModule();
    }
  };

  return (
    <section id="simulator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Module Title */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold text-purple-400">
          <Activity className="h-3.5 w-3.5" />
          <span>Module 2: Physiological Visualizer</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Human Body <span className="text-purple-400">Effect Simulator</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Select a substance to observe which organ systems are highlighted, how target receptors bind chemical agents, and the specific physiological impact.
        </p>
      </div>

      {/* Substance Selector Buttons */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {DRUG_CATEGORIES.map((drug) => {
          const isSelected = selectedSubstance === drug.id;
          return (
            <button
              key={drug.id}
              onClick={() => handleSubstanceSelect(drug.id)}
              onMouseEnter={() => playSound('hover')}
              className={`flex items-center gap-2.5 rounded-2xl px-5 py-3 text-sm font-bold transition-all border ${
                isSelected
                  ? `${drug.colorTheme.border} ${drug.colorTheme.bgGlass} text-white shadow-xl ${drug.colorTheme.glow} ring-2 ring-purple-500/40`
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: drug.colorTheme.primary }}
              />
              <span>{drug.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950/70 border border-slate-800/80 rounded-3xl p-6 sm:p-10 backdrop-blur-2xl">
        {/* Left Interactive SVG Human Body Graphic */}
        <div className="lg:col-span-6 flex justify-center relative min-h-[420px]">
          <div className="relative w-full max-w-md flex justify-center">
            {/* SVG Anatomical Outline */}
            <svg viewBox="0 0 400 600" className="w-full h-[450px]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="organGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Head & Body Silhouette */}
              <path
                d="M200 40 C175 40 160 65 160 90 C160 115 175 130 180 135 C165 145 135 165 130 200 C125 240 130 320 135 380 L145 550 L185 550 L195 380 L200 380 L205 380 L215 550 L255 550 L265 380 C270 320 275 240 270 200 C265 165 235 145 220 135 C225 130 240 115 240 90 C240 65 225 40 200 40 Z"
                fill="#0F172A"
                stroke="#334155"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Spine / CNS Neural Pathway */}
              <path
                d="M200 90 L200 360"
                stroke={selectedSubstance === 'opioids' || selectedSubstance === 'cocaine' || selectedSubstance === 'alcohol' ? '#10B981' : '#334155'}
                strokeWidth={selectedSubstance === 'opioids' || selectedSubstance === 'cocaine' ? '6' : '2'}
                strokeLinecap="round"
                className={selectedSubstance === 'opioids' || selectedSubstance === 'cocaine' ? 'animate-pulse' : ''}
              />

              {/* Organ Systems Rendering */}
              {ORGAN_SYSTEMS.map((organ) => {
                const isHighlighted = organ.affectedBy.includes(selectedSubstance);
                const note = organ.anatomicalNotes[selectedSubstance];

                return (
                  <g key={organ.id} className="transition-all duration-500">
                    <circle
                      cx={organ.coordinates.cx}
                      cy={organ.coordinates.cy}
                      r={organ.coordinates.r || 25}
                      fill={isHighlighted ? organ.glowColor : '#1E293B'}
                      fillOpacity={isHighlighted ? 0.45 : 0.2}
                      stroke={isHighlighted ? organ.glowColor : '#475569'}
                      strokeWidth={isHighlighted ? 3 : 1}
                      filter={isHighlighted ? 'url(#organGlow)' : undefined}
                      className={isHighlighted ? 'animate-pulse' : ''}
                    />

                    {isHighlighted && (
                      <circle
                        cx={organ.coordinates.cx}
                        cy={organ.coordinates.cy}
                        r={(organ.coordinates.r || 25) + 8}
                        fill="none"
                        stroke={organ.glowColor}
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                        className="animate-spin"
                        style={{ animationDuration: '10s' }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Active Substance Anatomical Impact Details */}
        <div className="lg:col-span-6 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSubstance}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Highlight Banner */}
              <div className={`p-6 rounded-3xl border ${activeDrug.colorTheme.border} ${activeDrug.colorTheme.bgGlass} shadow-xl`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                    <Brain className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{activeDrug.name}</h3>
                    <span className="text-xs font-semibold text-purple-300 italic">{activeDrug.sourcePlantLatin}</span>
                  </div>
                </div>

                <div className="mt-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Physiological Action:</span>
                  <p className="text-sm font-semibold text-slate-100 mt-1 leading-relaxed">
                    {selectedSubstance === 'opioids' &&
                      'Acts as a depressant and slows down body functions. Binds to opioid receptors in central nervous system and GI tract, leading to dependence and addiction.'}
                    {selectedSubstance === 'cannabinoids' &&
                      'Interacts with cannabinoid receptors principally in the brain, altering perception and behavior while producing marked effects on the cardiovascular system.'}
                    {selectedSubstance === 'cocaine' &&
                      'Acts as a potent stimulant on central nervous system, interfering with dopamine transport to produce euphoria, increased alertness, and excitement.'}
                    {selectedSubstance === 'tobacco' &&
                      'Nicotine stimulates adrenal glands to release adrenaline and nor-adrenaline, raising blood pressure and heart rate while CO content reduces haembound oxygen.'}
                    {selectedSubstance === 'alcohol' &&
                      'Depresses central nervous system and causes severe long-term liver damage (cirrhosis), affecting judgment, coordination, and emotional stability.'}
                  </p>
                </div>
              </div>

              {/* Target Organ Systems Cards */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                  <span>Highlighted Organ Systems ({affectedOrgans.length})</span>
                </h4>

                <div className="space-y-3">
                  {affectedOrgans.map((organ) => (
                    <div
                      key={organ.id}
                      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 transition-all hover:border-purple-500/40"
                    >
                      <div className="flex items-center gap-2.5 mb-1.5">
                        <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: organ.glowColor }} />
                        <h5 className="text-sm font-bold text-white">{organ.name}</h5>
                      </div>
                      <p className="text-xs text-slate-300 pl-5">
                        {organ.anatomicalNotes[selectedSubstance]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
