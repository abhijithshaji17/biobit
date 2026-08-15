'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, X, Tag } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/ncertData';
import { GlossaryTerm } from '../types';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  playSound: (type: 'click' | 'hover') => void;
}

export default function GlossaryModal({ isOpen, onClose, playSound }: GlossaryModalProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Botanical', 'Chemical', 'Physiological', 'Psychological', 'Medical'];

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.ncertContext.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-3xl max-h-[85vh] flex flex-col rounded-3xl border border-emerald-500/30 bg-slate-900 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                <BookOpen className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Biology Glossary</h3>
                <p className="text-xs text-slate-400">Class 12 · Section 7.5 Terminology Dictionary</p>
              </div>
            </div>
            <button
              onClick={() => {
                playSound('click');
                onClose();
              }}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Controls: Search & Categories */}
          <div className="p-6 border-b border-slate-800 space-y-4 bg-slate-950/40">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search term, botanical name, active chemical..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-2xl border border-slate-800 bg-slate-950 pl-10 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Category Chips */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    playSound('hover');
                    setSelectedCategory(cat);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Terms List Scroll View */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-slate-800/60">
            {filteredTerms.length > 0 ? (
              filteredTerms.map((t) => (
                <div key={t.id} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-emerald-400">{t.term}</h4>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-400 border border-slate-700">
                      {t.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">{t.definition}</p>
                  <p className="text-[11px] text-slate-400 italic bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                    <strong className="text-emerald-400">Context:</strong> {t.ncertContext}
                  </p>
                </div>
              ))
            ) : (
              <div className="py-12 text-center text-xs text-slate-500">
                No matching terminology found for &ldquo;{searchTerm}&rdquo;.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
