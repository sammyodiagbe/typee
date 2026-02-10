import type { TypingSession } from '@/types/typing';
import type { AggregateStats } from '@/types/stats';
import type { Achievement, UserProgress } from '@/types/gamification';
import { STORAGE_KEYS } from './storage-keys';
import {
  DEFAULT_AGGREGATE_STATS,
  DEFAULT_USER_PROGRESS,
} from '@/types/storage';

function safeJSONParse<T>(value: string | null, defaultValue: T): T {
  if (!value) return defaultValue;
  try {
    return JSON.parse(value) as T;
  } catch {
    return defaultValue;
  }
}

export function getSessions(): TypingSession[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
  return safeJSONParse(data, []);
}

export function saveSessions(sessions: TypingSession[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

export function addSession(session: TypingSession): void {
  const sessions = getSessions();
  sessions.push(session);
  saveSessions(sessions);
}

export function getAggregateStats(): AggregateStats {
  if (typeof window === 'undefined') return DEFAULT_AGGREGATE_STATS;
  const data = localStorage.getItem(STORAGE_KEYS.AGGREGATE);
  return safeJSONParse(data, DEFAULT_AGGREGATE_STATS);
}

export function saveAggregateStats(stats: AggregateStats): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.AGGREGATE, JSON.stringify(stats));
}

export function updateAggregateStats(newSession: TypingSession): AggregateStats {
  const current = getAggregateStats();

  const updated: AggregateStats = {
    totalSessions: current.totalSessions + 1,
    totalWordsTyped: current.totalWordsTyped + newSession.wordCount,
    bestWpm: Math.max(current.bestWpm, newSession.wpm),
    averageWpm: Math.round(
      (current.averageWpm * current.totalSessions + newSession.wpm) /
        (current.totalSessions + 1)
    ),
    averageAccuracy: Math.round(
      ((current.averageAccuracy * current.totalSessions + newSession.accuracy) /
        (current.totalSessions + 1)) *
        10
    ) / 10,
    totalTimeSpent: current.totalTimeSpent + newSession.duration,
  };

  saveAggregateStats(updated);
  return updated;
}

export function getUserProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_USER_PROGRESS;
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROGRESS);
  return safeJSONParse(data, DEFAULT_USER_PROGRESS);
}

export function saveUserProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.USER_PROGRESS, JSON.stringify(progress));
}

export function getAchievements(): Achievement[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.ACHIEVEMENTS);
  return safeJSONParse(data, []);
}

export function saveAchievements(achievements: Achievement[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.ACHIEVEMENTS, JSON.stringify(achievements));
}

export function getStreak(): { streak: number; lastDate: string | null } {
  if (typeof window === 'undefined') return { streak: 0, lastDate: null };

  const streak = parseInt(localStorage.getItem(STORAGE_KEYS.STREAK) || '0', 10);
  const lastDate = localStorage.getItem(STORAGE_KEYS.LAST_SESSION_DATE);

  return { streak, lastDate };
}

export function updateStreak(): number {
  if (typeof window === 'undefined') return 0;

  const today = new Date().toISOString().split('T')[0];
  const { streak, lastDate } = getStreak();

  if (lastDate === today) {
    return streak;
  }

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  let newStreak: number;
  if (lastDate === yesterdayStr) {
    newStreak = streak + 1;
  } else {
    newStreak = 1;
  }

  localStorage.setItem(STORAGE_KEYS.STREAK, newStreak.toString());
  localStorage.setItem(STORAGE_KEYS.LAST_SESSION_DATE, today);

  return newStreak;
}

export function clearAllData(): void {
  if (typeof window === 'undefined') return;

  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}
