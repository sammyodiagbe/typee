import type { TypingSession } from './typing';
import type { AggregateStats } from './stats';
import type { Achievement, UserProgress } from './gamification';

export interface StorageData {
  sessions: TypingSession[];
  aggregate: AggregateStats;
  userProgress: UserProgress;
  achievements: Achievement[];
  lastSessionDate: string | null;
  currentStreak: number;
}

export const DEFAULT_AGGREGATE_STATS: AggregateStats = {
  totalSessions: 0,
  totalWordsTyped: 0,
  bestWpm: 0,
  averageWpm: 0,
  averageAccuracy: 0,
  totalTimeSpent: 0,
};

export const DEFAULT_USER_PROGRESS: UserProgress = {
  level: 1,
  currentXp: 0,
  totalXp: 0,
};

export const DEFAULT_STORAGE_DATA: StorageData = {
  sessions: [],
  aggregate: DEFAULT_AGGREGATE_STATS,
  userProgress: DEFAULT_USER_PROGRESS,
  achievements: [],
  lastSessionDate: null,
  currentStreak: 0,
};
