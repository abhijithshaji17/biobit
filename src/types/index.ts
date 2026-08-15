export type SubstanceId = 'opioids' | 'cannabinoids' | 'cocaine' | 'tobacco' | 'alcohol';

export interface DrugCategory {
  id: SubstanceId;
  name: string;
  chemicalName: string;
  botanicalSource: string;
  sourcePlantLatin: string;
  commonNames: string[];
  intakeMethods: string[];
  targetReceptors: string;
  primaryNCERTEffects: string[];
  dependenceRisk: 'High' | 'Very High' | 'Moderate to High';
  withdrawalSymptoms: string[];
  colorTheme: {
    primary: string;
    border: string;
    glow: string;
    bgGlass: string;
    badgeBg: string;
    badgeText: string;
  };
  ncertText: string;
  plantDetails: {
    habitat: string;
    partUsed: string;
    derivationMethod: string;
  };
}

export interface OrganSystem {
  id: string;
  name: string;
  description: string;
  affectedBy: SubstanceId[];
  anatomicalNotes: Record<SubstanceId, string>;
  coordinates: { cx: number; cy: number; r?: number };
  glowColor: string;
}

export interface PathwayStage {
  id: number;
  title: string;
  subtitle: string;
  ncertDescription: string;
  keyMechanisms: string[];
  physiologicalChanges: string;
  iconName: string;
  badgeTitle?: string;
}

export interface PreventionStrategy {
  id: string;
  title: string;
  subtitle: string;
  category: 'Peer Pressure' | 'Support Network' | 'Education & Lifestyle' | 'Danger Signs' | 'Medical Help';
  description: string;
  interactiveContent: {
    type: 'scenario' | 'network' | 'activities' | 'scanner';
    prompt: string;
    nodes?: { role: string; description: string; action: string }[];
    choices?: { optionText: string; outcome: string; isPositive: boolean }[];
    activities?: { title: string; benefit: string; category: string }[];
    dangerSigns?: { sign: string; area: string; resolution: string }[];
  };
  ncertQuote: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'matching' | 'source_identifier';
  question: string;
  options?: string[];
  correctAnswer: number | string | Record<string, string>;
  explanation: string;
  ncertRef: string;
  matchingPairs?: { left: string; right: string }[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: 'Botanical' | 'Chemical' | 'Physiological' | 'Psychological' | 'Medical';
  definition: string;
  ncertContext: string;
  relatedSubstances?: SubstanceId[];
}
