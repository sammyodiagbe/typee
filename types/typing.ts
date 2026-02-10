export type Genre = 'story' | 'facts' | 'quotes' | 'poems';
export type Difficulty = 'short' | 'medium' | 'long';
export type TypingStatus = 'idle' | 'countdown' | 'ready' | 'active' | 'completed';

export interface TypingState {
  status: TypingStatus;
  text: string;
  currentIndex: number;
  errors: Set<number>;
  startTime: number | null;
  endTime: number | null;
  keystrokes: number;
  correctKeystrokes: number;
}

export interface TypingSession {
  id: string;
  timestamp: number;
  genre: Genre;
  difficulty: Difficulty;
  wpm: number;
  accuracy: number;
  duration: number;
  wordCount: number;
  completed: boolean;
  xpEarned?: number;
}

export interface TypingSettings {
  genre: Genre;
  difficulty: Difficulty;
}

export interface TypingResult {
  wpm: number;
  accuracy: number;
  duration: number;
  wordCount: number;
  errors: number;
  correctKeystrokes: number;
  totalKeystrokes: number;
}

export const DIFFICULTY_WORD_COUNTS: Record<Difficulty, { min: number; max: number }> = {
  short: { min: 25, max: 40 },
  medium: { min: 50, max: 80 },
  long: { min: 100, max: 150 },
};
