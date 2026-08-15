'use client';

import { useState, useEffect, useCallback } from 'react';
import { Badge } from '../types';
import { ACHIEVEMENT_BADGES } from '../data/ncertData';

export function useProgress() {
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({
    explorer: false,
    simulator: false,
    pathway: false,
    comparator: false,
    prevention: false,
    quiz: false
  });

  const [badges, setBadges] = useState<Badge[]>(ACHIEVEMENT_BADGES);
  const [recentBadge, setRecentBadge] = useState<Badge | null>(null);

  useEffect(() => {
    const savedModules = localStorage.getItem('ncert_completed_modules');
    if (savedModules) {
      try {
        setCompletedModules(JSON.parse(savedModules));
      } catch {
        // ignore parse error
      }
    }

    const savedBadges = localStorage.getItem('ncert_unlocked_badges');
    if (savedBadges) {
      try {
        const unlockedIds: string[] = JSON.parse(savedBadges);
        setBadges((prev) =>
          prev.map((b) => ({
            ...b,
            unlocked: unlockedIds.includes(b.id)
          }))
        );
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const markModuleComplete = useCallback((moduleId: string, associatedBadgeId?: string) => {
    setCompletedModules((prev) => {
      const updated = { ...prev, [moduleId]: true };
      localStorage.setItem('ncert_completed_modules', JSON.stringify(updated));
      return updated;
    });

    if (associatedBadgeId) {
      setBadges((prev) => {
        let newlyUnlocked: Badge | null = null;
        const updatedBadges = prev.map((b) => {
          if (b.id === associatedBadgeId && !b.unlocked) {
            newlyUnlocked = { ...b, unlocked: true, unlockedAt: new Date().toLocaleTimeString() };
            return newlyUnlocked;
          }
          return b;
        });

        if (newlyUnlocked) {
          const unlockedIds = updatedBadges.filter((b) => b.unlocked).map((b) => b.id);
          localStorage.setItem('ncert_unlocked_badges', JSON.stringify(unlockedIds));
          setRecentBadge(newlyUnlocked);
          setTimeout(() => setRecentBadge(null), 4000);
        }

        return updatedBadges;
      });
    }
  }, []);

  const calculateProgress = useCallback(() => {
    const total = Object.keys(completedModules).length;
    const completed = Object.values(completedModules).filter(Boolean).length;
    return Math.round((completed / total) * 100);
  }, [completedModules]);

  return {
    completedModules,
    markModuleComplete,
    progressPercentage: calculateProgress(),
    badges,
    recentBadge,
    clearRecentBadge: () => setRecentBadge(null)
  };
}
