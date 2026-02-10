import type { TypingSession } from '@/types/typing';
import type { AggregateStats } from '@/types/stats';
import type { Achievement, AchievementDefinition } from '@/types/gamification';
import { ACHIEVEMENT_DEFINITIONS } from '@/types/gamification';

/**
 * Initialize achievements with unlocked state from definitions
 */
export function initializeAchievements(): Achievement[] {
  return ACHIEVEMENT_DEFINITIONS.map((def) => ({
    ...def,
    unlockedAt: null,
  }));
}

/**
 * Check if a specific achievement should be unlocked
 */
function checkAchievementCondition(
  achievement: AchievementDefinition,
  session: TypingSession,
  aggregate: AggregateStats,
  streak: number
): boolean {
  switch (achievement.category) {
    case 'speed':
      return session.wpm >= achievement.requirement;

    case 'accuracy':
      return session.accuracy >= achievement.requirement;

    case 'streak':
      return streak >= achievement.requirement;

    case 'volume':
      if (achievement.id.includes('wordsmith')) {
        return aggregate.totalWordsTyped >= achievement.requirement;
      }
      return aggregate.totalSessions >= achievement.requirement;

    default:
      return false;
  }
}

/**
 * Check all achievements and return newly unlocked ones
 */
export function checkAchievements(
  currentAchievements: Achievement[],
  session: TypingSession,
  aggregate: AggregateStats,
  streak: number
): { achievements: Achievement[]; newlyUnlocked: Achievement[] } {
  const now = Date.now();
  const newlyUnlocked: Achievement[] = [];

  const updatedAchievements = currentAchievements.map((achievement) => {
    // Already unlocked
    if (achievement.unlockedAt !== null) {
      return achievement;
    }

    // Check if should unlock
    if (checkAchievementCondition(achievement, session, aggregate, streak)) {
      const unlocked = { ...achievement, unlockedAt: now };
      newlyUnlocked.push(unlocked);
      return unlocked;
    }

    return achievement;
  });

  return { achievements: updatedAchievements, newlyUnlocked };
}

/**
 * Get unlocked achievements
 */
export function getUnlockedAchievements(achievements: Achievement[]): Achievement[] {
  return achievements.filter((a) => a.unlockedAt !== null);
}

/**
 * Get locked achievements
 */
export function getLockedAchievements(achievements: Achievement[]): Achievement[] {
  return achievements.filter((a) => a.unlockedAt === null);
}

/**
 * Get achievement progress for display
 */
export function getAchievementProgress(
  achievement: Achievement,
  aggregate: AggregateStats,
  bestWpm: number,
  bestAccuracy: number,
  streak: number
): number {
  if (achievement.unlockedAt !== null) return 100;

  switch (achievement.category) {
    case 'speed':
      return Math.min(100, (bestWpm / achievement.requirement) * 100);

    case 'accuracy':
      return Math.min(100, (bestAccuracy / achievement.requirement) * 100);

    case 'streak':
      return Math.min(100, (streak / achievement.requirement) * 100);

    case 'volume':
      if (achievement.id.includes('wordsmith')) {
        return Math.min(100, (aggregate.totalWordsTyped / achievement.requirement) * 100);
      }
      return Math.min(100, (aggregate.totalSessions / achievement.requirement) * 100);

    default:
      return 0;
  }
}
