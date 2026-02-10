'use client';

import { useState, useEffect, useCallback } from 'react';
import type { TypingSession } from '@/types/typing';
import type { AggregateStats } from '@/types/stats';
import type { Achievement, UserProgress } from '@/types/gamification';
import {
  getSessions,
  getAggregateStats,
  getUserProgress,
  getAchievements,
  getStreak,
  addSession,
  updateAggregateStats,
  saveUserProgress,
  saveAchievements,
  updateStreak,
} from '@/lib/storage/storage-schema';
import { calculateXP, applyXP } from '@/lib/gamification/xp-calculator';
import { checkAchievements, initializeAchievements } from '@/lib/gamification/achievements';

interface UseStatsReturn {
  sessions: TypingSession[];
  aggregate: AggregateStats;
  userProgress: UserProgress;
  achievements: Achievement[];
  streak: number;
  isLoaded: boolean;
  saveSession: (session: Omit<TypingSession, 'id' | 'timestamp' | 'xpEarned'>) => {
    session: TypingSession;
    xpEarned: number;
    leveledUp: boolean;
    newLevel?: number;
    newAchievements: Achievement[];
  };
  reload: () => void;
}

export function useStats(): UseStatsReturn {
  const [sessions, setSessions] = useState<TypingSession[]>([]);
  const [aggregate, setAggregate] = useState<AggregateStats>({
    totalSessions: 0,
    totalWordsTyped: 0,
    bestWpm: 0,
    averageWpm: 0,
    averageAccuracy: 0,
    totalTimeSpent: 0,
  });
  const [userProgress, setUserProgress] = useState<UserProgress>({
    level: 1,
    currentXp: 0,
    totalXp: 0,
  });
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [streak, setStreak] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadData = useCallback(() => {
    const loadedSessions = getSessions();
    const loadedAggregate = getAggregateStats();
    const loadedProgress = getUserProgress();
    let loadedAchievements = getAchievements();
    const { streak: loadedStreak } = getStreak();

    // Initialize achievements if empty
    if (loadedAchievements.length === 0) {
      loadedAchievements = initializeAchievements();
      saveAchievements(loadedAchievements);
    }

    setSessions(loadedSessions);
    setAggregate(loadedAggregate);
    setUserProgress(loadedProgress);
    setAchievements(loadedAchievements);
    setStreak(loadedStreak);
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveSession = useCallback((
    sessionData: Omit<TypingSession, 'id' | 'timestamp' | 'xpEarned'>
  ) => {
    // Create full session
    const session: TypingSession = {
      ...sessionData,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };

    // Calculate XP
    const xpEarned = calculateXP(session);
    session.xpEarned = xpEarned;

    // Save session and update aggregate
    addSession(session);
    const newAggregate = updateAggregateStats(session);

    // Update streak
    const newStreak = updateStreak();

    // Apply XP
    const { progress: newProgress, leveledUp, newLevel } = applyXP(userProgress, xpEarned);
    saveUserProgress(newProgress);

    // Check achievements
    const { achievements: updatedAchievements, newlyUnlocked } = checkAchievements(
      achievements,
      session,
      newAggregate,
      newStreak
    );
    saveAchievements(updatedAchievements);

    // Update state
    setSessions(prev => [...prev, session]);
    setAggregate(newAggregate);
    setUserProgress(newProgress);
    setAchievements(updatedAchievements);
    setStreak(newStreak);

    return {
      session,
      xpEarned,
      leveledUp,
      newLevel,
      newAchievements: newlyUnlocked,
    };
  }, [userProgress, achievements]);

  return {
    sessions,
    aggregate,
    userProgress,
    achievements,
    streak,
    isLoaded,
    saveSession,
    reload: loadData,
  };
}
