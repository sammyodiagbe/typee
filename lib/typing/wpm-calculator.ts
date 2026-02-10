/**
 * Calculate Words Per Minute (WPM)
 * Standard: 1 word = 5 characters (including spaces)
 */
export function calculateWPM(
  correctCharacters: number,
  durationMs: number
): number {
  if (durationMs <= 0) return 0;

  const minutes = durationMs / 60000;
  const words = correctCharacters / 5;
  const wpm = words / minutes;

  return Math.round(wpm);
}

/**
 * Calculate raw WPM (including errors)
 */
export function calculateRawWPM(
  totalCharacters: number,
  durationMs: number
): number {
  if (durationMs <= 0) return 0;

  const minutes = durationMs / 60000;
  const words = totalCharacters / 5;
  const wpm = words / minutes;

  return Math.round(wpm);
}

/**
 * Format duration in seconds to mm:ss format
 */
export function formatDuration(durationMs: number): string {
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Count words in a text string
 */
export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}
