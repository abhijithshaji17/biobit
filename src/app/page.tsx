'use client';

import React, { useState } from 'react';
import ParticleBackground from '../components/ParticleBackground';
import Header from '../components/Header';
import Hero from '../components/Hero';
import DrugExplorer from '../components/DrugExplorer';
import HumanBodySimulator from '../components/HumanBodySimulator';
import AddictionPathway from '../components/AddictionPathway';
import SubstanceComparator from '../components/SubstanceComparator';
import PreventionControl from '../components/PreventionControl';
import KnowledgeChallenge from '../components/KnowledgeChallenge';
import GlossaryModal from '../components/GlossaryModal';
import BadgeDrawer from '../components/BadgeDrawer';
import { useAudio } from '../hooks/useAudio';
import { useProgress } from '../hooks/useProgress';
import { Dna, Heart, BookOpen, ShieldCheck, Award } from 'lucide-react';

export default function Home() {
  const { soundEnabled, toggleSound, playSound } = useAudio();
  const {
    completedModules,
    markModuleComplete,
    progressPercentage,
    badges,
    recentBadge,
    clearRecentBadge
  } = useProgress();

  const [activeModule, setActiveModule] = useState<string>('hero');
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isBadgesOpen, setIsBadgesOpen] = useState<boolean>(false);

  const handleNavigate = (id: string) => {
    playSound('click');
    setActiveModule(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-emerald-500 selection:text-slate-950">
      {/* Background Canvas Particles */}
      <ParticleBackground />

      {/* Main Navigation Header */}
      <Header
        progressPercentage={progressPercentage}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenBadges={() => setIsBadgesOpen(true)}
        badges={badges}
        activeModule={activeModule}
        onNavigate={handleNavigate}
      />

      {/* Main Educational Exhibit Content */}
      <main className="relative z-10 space-y-12 pb-24">
        {/* Landing Hero Section */}
        <Hero
          onStartExploring={() => handleNavigate('explorer')}
          onOpenGlossary={() => setIsGlossaryOpen(true)}
          playSound={playSound}
        />

        {/* Module 1: Drug Explorer */}
        <DrugExplorer
          onCompleteModule={() => markModuleComplete('explorer', 'b1')}
          playSound={playSound}
        />

        {/* Module 2: Human Body Effect Simulator */}
        <HumanBodySimulator
          onCompleteModule={() => markModuleComplete('simulator', 'b2')}
          playSound={playSound}
        />

        {/* Module 3: Addiction Pathway */}
        <AddictionPathway
          onCompleteModule={() => markModuleComplete('pathway', 'b3')}
          playSound={playSound}
        />

        {/* Module 4: Compare Substances */}
        <SubstanceComparator
          onCompleteModule={() => markModuleComplete('comparator')}
          playSound={playSound}
        />

        {/* Module 5: Prevention and Control */}
        <PreventionControl
          onCompleteModule={() => markModuleComplete('prevention', 'b4')}
          playSound={playSound}
        />

        {/* Module 6: Knowledge Challenge Quiz */}
        <KnowledgeChallenge
          onCompleteModule={() => markModuleComplete('quiz', 'b5')}
          playSound={playSound}
        />
      </main>

      {/* Interactive Modals */}
      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
        playSound={playSound}
      />

      <BadgeDrawer
        isOpen={isBadgesOpen}
        onClose={() => setIsBadgesOpen(false)}
        badges={badges}
        recentBadge={recentBadge}
        onClearRecentBadge={clearRecentBadge}
        playSound={playSound}
      />

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/90 py-10 px-4 text-center backdrop-blur-xl">
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="flex items-center justify-center gap-2 text-sm font-bold text-slate-300">
            <Dna className="h-4 w-4 text-emerald-400" />
            <span>Class 12 Biology · Human Health & Disease · Section 7.5</span>
          </div>
          <p className="text-xs text-slate-500 max-w-2xl mx-auto">
            Designed for educational pair study and exam preparation. Preserves complete scientific accuracy with plant sources, chemical names, receptor sites, withdrawal symptoms, and prevention strategies.
          </p>
          <div className="text-[11px] text-slate-600">
            © Bioexhibit - Interactive Educational Experience
          </div>
        </div>
      </footer>
    </div>
  );
}
