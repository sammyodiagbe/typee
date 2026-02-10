export interface UserProgress {
  level: number;
  currentXp: number;
  totalXp: number;
}

export type AchievementCategory = 'speed' | 'accuracy' | 'streak' | 'volume';

export interface AchievementDefinition {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  icon: string;
  requirement: number;
}

export interface Achievement extends AchievementDefinition {
  unlockedAt: number | null;
}

export const LEVEL_XP_REQUIREMENTS: number[] = [
  0,      // Level 1
  100,    // Level 2
  250,    // Level 3
  500,    // Level 4
  850,    // Level 5
  1300,   // Level 6
  1900,   // Level 7
  2650,   // Level 8
  3550,   // Level 9
  4650,   // Level 10
  5950,   // Level 11
  7500,   // Level 12
  9300,   // Level 13
  11400,  // Level 14
  13800,  // Level 15
  16600,  // Level 16
  19800,  // Level 17
  23500,  // Level 18
  27700,  // Level 19
  32500,  // Level 20
];

export const ACHIEVEMENT_DEFINITIONS: AchievementDefinition[] = [
  // Speed achievements
  { id: 'speedster', name: 'Speedster', description: 'Reach 50 WPM', category: 'speed', icon: '🏃', requirement: 50 },
  { id: 'lightning', name: 'Lightning', description: 'Reach 80 WPM', category: 'speed', icon: '⚡', requirement: 80 },
  { id: 'supersonic', name: 'Supersonic', description: 'Reach 100 WPM', category: 'speed', icon: '🚀', requirement: 100 },
  { id: 'lightspeed', name: 'Light Speed', description: 'Reach 120 WPM', category: 'speed', icon: '💫', requirement: 120 },

  // Accuracy achievements
  { id: 'precise', name: 'Precise', description: 'Achieve 95% accuracy', category: 'accuracy', icon: '🎯', requirement: 95 },
  { id: 'perfect', name: 'Perfect', description: 'Complete a session with 100% accuracy', category: 'accuracy', icon: '💎', requirement: 100 },

  // Streak achievements
  { id: 'three-day', name: 'Getting Started', description: '3 day streak', category: 'streak', icon: '🔥', requirement: 3 },
  { id: 'week-warrior', name: 'Week Warrior', description: '7 day streak', category: 'streak', icon: '🗓️', requirement: 7 },
  { id: 'fortnight', name: 'Fortnight Fighter', description: '14 day streak', category: 'streak', icon: '💪', requirement: 14 },
  { id: 'monthly-master', name: 'Monthly Master', description: '30 day streak', category: 'streak', icon: '👑', requirement: 30 },

  // Volume achievements
  { id: 'first-ten', name: 'First Steps', description: 'Complete 10 sessions', category: 'volume', icon: '🌱', requirement: 10 },
  { id: 'century', name: 'Century', description: 'Complete 100 sessions', category: 'volume', icon: '💯', requirement: 100 },
  { id: 'wordsmith-1k', name: 'Apprentice', description: 'Type 1,000 words', category: 'volume', icon: '📝', requirement: 1000 },
  { id: 'wordsmith-10k', name: 'Wordsmith', description: 'Type 10,000 words', category: 'volume', icon: '📚', requirement: 10000 },
  { id: 'wordsmith-50k', name: 'Novelist', description: 'Type 50,000 words', category: 'volume', icon: '📖', requirement: 50000 },
];
