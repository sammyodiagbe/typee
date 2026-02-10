export const STORAGE_KEYS = {
  SESSIONS: 'typpee_sessions',
  AGGREGATE: 'typpee_aggregate',
  USER_PROGRESS: 'typpee_user_progress',
  ACHIEVEMENTS: 'typpee_achievements',
  STREAK: 'typpee_streak',
  LAST_SESSION_DATE: 'typpee_last_session_date',
  SETTINGS: 'typpee_settings',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
