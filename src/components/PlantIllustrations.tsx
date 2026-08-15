'use client';

import React from 'react';

interface PlantSvgProps {
  className?: string;
  glowColor?: string;
}

export function PoppyIllustration({ className = 'w-48 h-48', glowColor = '#10B981' }: PlantSvgProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="poppyGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="poppyStem" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      {/* Background glow */}
      <circle cx="100" cy="100" r="80" fill="url(#poppyGlow)" />

      {/* Stem */}
      <path d="M100 180 C95 140, 105 110, 100 80" stroke="url(#poppyStem)" strokeWidth="6" strokeLinecap="round" />

      {/* Leaves */}
      <path d="M98 140 C70 135, 60 120, 50 125 C65 140, 85 145, 98 140 Z" fill="#047857" opacity="0.8" />
      <path d="M102 155 C130 150, 140 135, 150 140 C135 155, 115 160, 102 155 Z" fill="#047857" opacity="0.8" />

      {/* Poppy Capsule Pod */}
      <ellipse cx="100" cy="70" rx="24" ry="28" fill="#10B981" stroke="#34D399" strokeWidth="2" />
      
      {/* Pod Crown (Stigmatic disc) */}
      <path d="M80 50 Q100 42 120 50 L115 54 Q100 48 85 54 Z" fill="#059669" stroke="#6EE7B7" strokeWidth="1.5" />
      <line x1="88" y1="52" x2="100" y2="70" stroke="#047857" strokeWidth="1" />
      <line x1="100" y1="48" x2="100" y2="70" stroke="#047857" strokeWidth="1" />
      <line x1="112" y1="52" x2="100" y2="70" stroke="#047857" strokeWidth="1" />

      {/* Milky Latex Droplet */}
      <path d="M100 98 Q106 108 100 114 Q94 108 100 98 Z" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" className="animate-pulse" />
    </svg>
  );
}

export function CannabisIllustration({ className = 'w-48 h-48', glowColor = '#8B5CF6' }: PlantSvgProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cannabisGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="85" fill="url(#cannabisGlow)" />

      {/* Stem */}
      <line x1="100" y1="180" x2="100" y2="100" stroke="#6D28D9" strokeWidth="5" strokeLinecap="round" />

      {/* Characteristic 7-pointed serrated leaves */}
      {/* Center Leaf */}
      <path d="M100 100 Q93 50 100 25 Q107 50 100 100 Z" fill="#8B5CF6" stroke="#A78BFA" strokeWidth="1.5" />
      {/* Inner Pair */}
      <path d="M100 100 Q70 60 65 40 Q85 70 100 100 Z" fill="#7C3AED" stroke="#A78BFA" strokeWidth="1.5" />
      <path d="M100 100 Q130 60 135 40 Q115 70 100 100 Z" fill="#7C3AED" stroke="#A78BFA" strokeWidth="1.5" />
      {/* Outer Pair */}
      <path d="M100 100 Q50 80 40 70 Q75 90 100 100 Z" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="1.5" />
      <path d="M100 100 Q150 80 160 70 Q125 90 100 100 Z" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="1.5" />
      {/* Bottom Pair */}
      <path d="M100 100 Q45 110 35 115 Q70 110 100 100 Z" fill="#5B21B6" stroke="#DDD6FE" strokeWidth="1.5" />
      <path d="M100 100 Q155 110 165 115 Q130 110 100 100 Z" fill="#5B21B6" stroke="#DDD6FE" strokeWidth="1.5" />

      {/* Resin glands / Trichomes sparkles */}
      <circle cx="100" cy="40" r="2" fill="#E9D5FF" className="animate-ping" />
      <circle cx="75" cy="55" r="2" fill="#E9D5FF" />
      <circle cx="125" cy="55" r="2" fill="#E9D5FF" />
    </svg>
  );
}

export function CocaIllustration({ className = 'w-48 h-48', glowColor = '#F59E0B' }: PlantSvgProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="cocaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="80" fill="url(#cocaGlow)" />

      {/* Main Branch */}
      <path d="M100 180 C95 130, 110 90, 100 30" stroke="#B45309" strokeWidth="5" strokeLinecap="round" />

      {/* Oval Coca Leaves */}
      <path d="M100 120 Q60 100 55 70 Q90 85 100 120 Z" fill="#F59E0B" stroke="#FBBF24" strokeWidth="1.5" />
      <path d="M100 90 Q140 70 145 40 Q110 55 100 90 Z" fill="#F59E0B" stroke="#FBBF24" strokeWidth="1.5" />
      <path d="M100 150 Q145 135 150 110 Q115 120 100 150 Z" fill="#D97706" stroke="#FBBF24" strokeWidth="1.5" />

      {/* Characteristic Red Berries of Coca Plant */}
      <circle cx="92" cy="105" r="7" fill="#EF4444" stroke="#F87171" strokeWidth="1.5" />
      <circle cx="108" cy="112" r="6" fill="#DC2626" stroke="#F87171" strokeWidth="1.5" />
      <circle cx="102" cy="98" r="5" fill="#EF4444" stroke="#F87171" strokeWidth="1.5" />
    </svg>
  );
}

export function TobaccoIllustration({ className = 'w-48 h-48', glowColor = '#EF4444' }: PlantSvgProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="tobaccoGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={glowColor} stopOpacity="0.4" />
          <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="80" fill="url(#tobaccoGlow)" />

      {/* Stem */}
      <path d="M100 180 L100 40" stroke="#991B1B" strokeWidth="6" strokeLinecap="round" />

      {/* Large Broad Tobacco Leaves */}
      <path d="M100 130 C40 120 30 70 100 60 C170 70 160 120 100 130 Z" fill="#EF4444" opacity="0.85" stroke="#FCA5A5" strokeWidth="2" />
      <path d="M100 90 C50 80 40 40 100 30 C160 40 150 80 100 90 Z" fill="#DC2626" opacity="0.9" stroke="#FCA5A5" strokeWidth="2" />

      {/* Leaf Veins */}
      <line x1="100" y1="130" x2="65" y2="90" stroke="#FCA5A5" strokeWidth="1.5" />
      <line x1="100" y1="130" x2="135" y2="90" stroke="#FCA5A5" strokeWidth="1.5" />
      <line x1="100" y1="90" x2="70" y2="60" stroke="#FCA5A5" strokeWidth="1.5" />
      <line x1="100" y1="90" x2="130" y2="60" stroke="#FCA5A5" strokeWidth="1.5" />
    </svg>
  );
}
