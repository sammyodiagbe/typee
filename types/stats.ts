import type { TypingSession } from './typing';

export interface AggregateStats {
  totalSessions: number;
  totalWordsTyped: number;
  bestWpm: number;
  averageWpm: number;
  averageAccuracy: number;
  totalTimeSpent: number;
}

export interface DailyStats {
  date: string;
  sessions: number;
  wordsTyped: number;
  averageWpm: number;
  averageAccuracy: number;
}

export interface StatsData {
  sessions: TypingSession[];
  aggregate: AggregateStats;
}
