'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Info, Check, Filter } from 'lucide-react';
import { DRUG_CATEGORIES } from '../data/ncertData';
import { DrugCategory, SubstanceId } from '../types';

interface SubstanceComparatorProps {
  onCompleteModule: () => void;
  playSound: (type: 'click' | 'hover') => void;
}

export default function SubstanceComparator({ onCompleteModule, playSound }: SubstanceComparatorProps) {
  const [selectedCell, setSelectedCell] = useState<{ drug: DrugCategory; categoryTitle: string; value: string } | null>(null);

  const comparisonRows = [
    { key: 'botanicalSource', title: 'Source Plant' },
    { key: 'sourcePlantLatin', title: 'Latin Botanical Name' },
    { key: 'commonNames', title: 'Examples / Names' },
    { key: 'targetReceptors', title: 'Target Receptors / Sites' },
    { key: 'primaryNCERTEffects', title: 'Major NCERT Effects' },
    { key: 'dependenceRisk', title: 'Dependence Risk' }
  ];

  const handleCellClick = (drug: DrugCategory, categoryTitle: string, value: string) => {
    playSound('click');
    setSelectedCell({ drug, categoryTitle, value });
    onCompleteModule();
  };

  return (
    <section id="comparator" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      {/* Section Title */}
      <div className="mb-12 text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-400">
          <Layers className="h-3.5 w-3.5" />
          <span>Module 4: Comparative Matrix</span>
        </div>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Compare <span className="text-cyan-400">Substances Side-by-Side</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
          Side-by-side comparison of sources, target organs, effects, and dependence risks based on Class 12 curriculum.
        </p>
      </div>

      {/* Interactive Matrix Dashboard Table */}
      <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur-2xl p-4 shadow-2xl">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-400 bg-slate-900/60 rounded-tl-2xl">
                Attribute
              </th>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <th key={drug.id} className="p-4 text-sm font-bold text-white bg-slate-900/60">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: drug.colorTheme.primary }} />
                    <span>{drug.name}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {/* Source Plant */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Source Plant</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Source Plant', drug.botanicalSource)}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 text-slate-200 cursor-pointer hover:text-emerald-400 font-semibold"
                >
                  {drug.botanicalSource}
                </td>
              ))}
            </tr>

            {/* Latin Name */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Botanical Latin Name</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Botanical Name', drug.sourcePlantLatin)}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 text-emerald-400 italic cursor-pointer font-semibold"
                >
                  {drug.sourcePlantLatin}
                </td>
              ))}
            </tr>

            {/* Examples */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Examples & Forms</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Examples', drug.commonNames.join(', '))}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 text-slate-300 cursor-pointer"
                >
                  {drug.commonNames.join(', ')}
                </td>
              ))}
            </tr>

            {/* Target Receptors */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Target Receptors / Sites</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Target Receptors', drug.targetReceptors)}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 text-slate-300 cursor-pointer leading-relaxed"
                >
                  {drug.targetReceptors}
                </td>
              ))}
            </tr>

            {/* Major Effects */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Major Effects</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Major Effects', drug.primaryNCERTEffects.join('; '))}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 text-slate-300 cursor-pointer"
                >
                  <ul className="list-disc list-inside space-y-1">
                    {drug.primaryNCERTEffects.slice(0, 2).map((eff, i) => (
                      <li key={i}>{eff}</li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>

            {/* Dependence Risk */}
            <tr className="hover:bg-slate-900/40 transition">
              <td className="p-4 font-bold text-slate-300 bg-slate-900/20">Dependence Potential</td>
              {DRUG_CATEGORIES.slice(0, 3).map((drug) => (
                <td
                  key={drug.id}
                  onClick={() => handleCellClick(drug, 'Dependence Risk', drug.dependenceRisk)}
                  onMouseEnter={() => playSound('hover')}
                  className="p-4 font-bold text-amber-400 cursor-pointer"
                >
                  {drug.dependenceRisk}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Cell Detail Inspector Modal */}
      <AnimatePresence>
        {selectedCell && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg rounded-3xl border border-cyan-500/40 bg-slate-900 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-cyan-400" />
                  <h4 className="text-base font-bold text-white">
                    {selectedCell.drug.name} · {selectedCell.categoryTitle}
                  </h4>
                </div>
                <button
                  onClick={() => setSelectedCell(null)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400 font-bold uppercase">Detailed Breakdown:</span>
                <p className="text-sm font-semibold text-slate-100 mt-1">{selectedCell.value}</p>
              </div>

              <div className="text-xs text-slate-300 italic bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                &ldquo;{selectedCell.drug.ncertText}&rdquo;
              </div>

              <button
                onClick={() => setSelectedCell(null)}
                className="w-full rounded-xl bg-cyan-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-cyan-400 transition"
              >
                Close Inspector
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
