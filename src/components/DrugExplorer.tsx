'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Info, ChevronDown, CheckCircle, Zap, Shield, HeartPulse } from 'lucide-react';
import { DRUG_CATEGORIES } from '../data/ncertData';
import { DrugCategory, SubstanceId } from '../types';
import { PoppyIllustration, CannabisIllustration, CocaIllustration, TobaccoIllustration } from './PlantIllustrations';

interface DrugExplorerProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover' | 'success') => void;
}

export default function DrugExplorer({ onCompleteModule, playSound }: DrugExplorerProps) {
  const [selectedSubstanceId, setSelectedSubstanceId] = useState<SubstanceId>('opioids');
  const [expandedCardId, setExpandedCardId] = useState<SubstanceId | null>('opioids');
  const [viewedSubstances, setViewedSubstances] = useState<Set<SubstanceId>>(new Set(['opioids']));

  const activeSubstance = DRUG_CATEGORIES.find((d) => d.id === selectedSubstanceId) || DRUG_CATEGORIES[0];

  const handleSelectSubstance = (id: SubstanceId) => {
    playSound('click');
    setSelectedSubstanceId(id);
    setExpandedCardId(id);
    const updated = new Set(viewedSubstances).add(id);
    setViewedSubstances(updated);

    if (updated.size >= 3) {
      onCompleteModule();
    }
  };

  const getPlantIllustration = (id: SubstanceId) => {
    switch (id) {
      case 'opioids':
        return <PoppyIllustration className="h-40 w-40" />;
      case 'cannabinoids':
        return <CannabisIllustration className="h-40 w-40" />;
      case 'cocaine':
        return <CocaIllustration className="h-40 w-40" />;
      case 'tobacco':
        return <TobaccoIllustration className="h-40 w-40" />;
      default:
        return <PoppyIllustration className="h-40 w-40" />;
    }
  };

  return (
    <section id="explorer" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Section Header */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-400">
          <Leaf className="h-3.5 w-3.5" />
          <span>Module 1: Botanical & Chemical Explorer</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Categories of <span className="text-emerald-400">Abused Substances</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Select each card to analyze its botanical source, active chemical compounds, target receptors, and primary physiological effects.
        </p>
      </div>

      {/* Main 3 Interactive Cards (Opioids, Cannabinoids, Cocaine) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 mb-10">
        {DRUG_CATEGORIES.slice(0, 3).map((drug) => {
          const isSelected = selectedSubstanceId === drug.id;
          const isViewed = viewedSubstances.has(drug.id);

          return (
            <motion.div
              key={drug.id}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => handleSelectSubstance(drug.id)}
              onMouseEnter={() => playSound('hover')}
              className={`relative cursor-pointer overflow-hidden rounded-3xl border p-6 backdrop-blur-xl transition-all duration-300 ${
                isSelected
                  ? `${drug.colorTheme.border} ${drug.colorTheme.bgGlass} ring-2 ring-emerald-500/40 shadow-2xl ${drug.colorTheme.glow}`
                  : 'border-slate-800/80 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              {/* Badge for viewed state */}
              <div className="flex items-center justify-between mb-4">
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${drug.colorTheme.badgeBg} ${drug.colorTheme.badgeText}`}>
                  Section 7.5
                </span>
                {isViewed && (
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <CheckCircle className="h-3.5 w-3.5" /> Viewed
                  </span>
                )}
              </div>

              {/* Plant Illustration Rendering */}
              <div className="flex justify-center my-4">{getPlantIllustration(drug.id)}</div>

              {/* Title & Botanical Info */}
              <h3 className="text-xl font-bold text-white mb-1">{drug.name}</h3>
              <p className="text-xs font-medium text-emerald-400 italic mb-3">{drug.sourcePlantLatin}</p>
              <p className="text-xs text-slate-400 mb-4 line-clamp-2">{drug.ncertText}</p>

              {/* Quick Metadata */}
              <div className="space-y-2 text-xs border-t border-slate-800/80 pt-3">
                <div className="flex justify-between">
                  <span className="text-slate-500">Source:</span>
                  <span className="font-semibold text-slate-200">{drug.botanicalSource}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Examples:</span>
                  <span className="font-semibold text-slate-200">{drug.commonNames.join(', ')}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center text-xs font-semibold text-emerald-400 gap-1">
                <span>{isSelected ? 'Currently Inspecting' : 'Click to Inspect'}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${isSelected ? 'rotate-180' : ''}`} />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Additional Tabs for Tobacco & Alcohol */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-semibold text-slate-400 mr-2">Additional Substances:</span>
        {DRUG_CATEGORIES.slice(3).map((drug) => (
          <button
            key={drug.id}
            onClick={() => handleSelectSubstance(drug.id)}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition-all border ${
              selectedSubstanceId === drug.id
                ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                : 'border-slate-800 bg-slate-900/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>{drug.name}</span>
            <span className="text-[10px] italic">({drug.sourcePlantLatin})</span>
          </button>
        ))}
      </div>

      {/* Detailed Expanded Inspection Panel */}
      <AnimatePresence mode="wait">
        {activeSubstance && (
          <motion.div
            key={activeSubstance.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`rounded-3xl border ${activeSubstance.colorTheme.border} ${activeSubstance.colorTheme.bgGlass} p-6 sm:p-8 backdrop-blur-2xl shadow-2xl`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left botanical detail */}
              <div className="lg:col-span-4 flex flex-col items-center text-center border-b lg:border-b-0 lg:border-r border-slate-800/80 pb-6 lg:pb-0 lg:pr-8">
                {getPlantIllustration(activeSubstance.id)}
                <h4 className="text-2xl font-bold text-white mt-4">{activeSubstance.name}</h4>
                <p className="text-sm font-semibold text-emerald-400 italic mb-2">{activeSubstance.sourcePlantLatin}</p>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3 py-1 text-xs text-slate-300 border border-slate-800 mb-4">
                  <Info className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{activeSubstance.plantDetails.partUsed}</span>
                </div>

                <div className="w-full text-left space-y-2 text-xs bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                  <div className="text-slate-400">
                    <strong className="text-slate-200">Botanical Source:</strong> {activeSubstance.botanicalSource}
                  </div>
                  <div className="text-slate-400">
                    <strong className="text-slate-200">Chemical Name:</strong> {activeSubstance.chemicalName}
                  </div>
                  <div className="text-slate-400">
                    <strong className="text-slate-200">Common Intake:</strong> {activeSubstance.intakeMethods.join(', ')}
                  </div>
                </div>
              </div>

              {/* Right physiological breakdown */}
              <div className="lg:col-span-8 space-y-6">
                {/* Receptor site */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                    <Zap className="h-4 w-4" />
                    <span>Target Receptors & Site of Action</span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium bg-slate-900/80 p-3 rounded-xl border border-slate-800">
                    {activeSubstance.targetReceptors}
                  </p>
                </div>

                {/* Primary Effects */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400 mb-2">
                    <HeartPulse className="h-4 w-4" />
                    <span>Physiological & Behavioural Effects</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeSubstance.primaryNCERTEffects.map((effect, idx) => (
                      <div key={idx} className="flex items-start gap-2 rounded-xl bg-slate-900/60 p-3 border border-slate-800/60">
                        <div className="h-2 w-2 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                        <span className="text-xs text-slate-300">{effect}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Withdrawal Symptoms */}
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                    <Shield className="h-4 w-4" />
                    <span>Withdrawal Symptoms (Abrupt Discontinuation)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeSubstance.withdrawalSymptoms.map((sym, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-1 text-xs font-medium text-amber-300"
                      >
                        {sym}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Textbook Excerpt */}
                <div className="rounded-2xl bg-slate-950/80 p-4 border border-emerald-500/20">
                  <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">Textbook Overview:</span>
                  <p className="text-xs text-slate-300 italic mt-1 leading-relaxed">&ldquo;{activeSubstance.ncertText}&rdquo;</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
