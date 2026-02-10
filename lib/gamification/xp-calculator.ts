import type { Difficulty, TypingSession } from '@/types/typing';
import type { UserProgress } from '@/types/gamification';
import { LEVEL_XP_REQUIREMENTS } from '@/types/gamification';

const DIFFICULTY_MULTIPLIERS: Record<Difficulty, number> = {
  short: 1,
  medium: 1.5,
  long: 2,
};

/**
 * Calculate accuracy multiplier for XP
 * 0.5 at 70%, 1.0 at 90%, 1.5 at 100%
 */
export function getAccuracyMultiplier(accuracy: number): number {
  if (accuracy >= 100) return 1.5;
  if (accuracy >= 90) return 1 + ((accuracy - 90) / 20);
  if (accuracy >= 70) return 0.5 + ((accuracy - 70) / 40);
  return 0.5;
}

/**
 * Calculate XP earned from a typing session
 */
export function calculateXP(session: TypingSession): number {
  const baseXP = session.wordCount;
  const accuracyMultiplier = getAccuracyMultiplier(session.accuracy);
  const difficultyMultiplier = DIFFICULTY_MULTIPLIERS[session.difficulty];

  const xp = Math.round(baseXP * accuracyMultiplier * difficultyMultiplier);
  return xp;
}

/**
 * Get XP required for a specific level
 */
export function getXPForLevel(level: number): number {
  if (level <= 0) return 0;
  if (level <= LEVEL_XP_REQUIREMENTS.length) {
    return LEVEL_XP_REQUIREMENTS[level - 1];
  }
  // Exponential growth after defined levels
  const lastDefined = LEVEL_XP_REQUIREMENTS[LEVEL_XP_REQUIREMENTS.length - 1];
  const levelsAbove = level - LEVEL_XP_REQUIREMENTS.length;
  return lastDefined + Math.round(lastDefined * 0.25 * levelsAbove);
}

/**
 * Get XP needed for next level
 */
export function getXPForNextLevel(currentLevel: number): number {
  return getXPForLevel(currentLevel + 1);
}

/**
 * Calculate level from total XP
 */
export function calculateLevel(totalXP: number): number {
  let level = 1;
  while (getXPForLevel(level + 1) <= totalXP) {
    level++;
  }
  return level;
}

/**
 * Get progress towards next level (0-1)
 */
export function getLevelProgress(totalXP: number): number {
  const currentLevel = calculateLevel(totalXP);
  const currentLevelXP = getXPForLevel(currentLevel);
  const nextLevelXP = getXPForLevel(currentLevel + 1);

  const xpInLevel = totalXP - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;

  return Math.min(1, xpInLevel / xpNeeded);
}

/**
 * Apply XP gain to user progress and return updated progress
 */
export function applyXP(
  currentProgress: UserProgress,
  xpGained: number
): { progress: UserProgress; leveledUp: boolean; newLevel?: number } {
  const newTotalXP = currentProgress.totalXp + xpGained;
  const newLevel = calculateLevel(newTotalXP);
  const leveledUp = newLevel > currentProgress.level;

  const newProgress: UserProgress = {
    level: newLevel,
    currentXp: newTotalXP - getXPForLevel(newLevel),
    totalXp: newTotalXP,
  };

  return {
    progress: newProgress,
    leveledUp,
    newLevel: leveledUp ? newLevel : undefined,
  };
}
