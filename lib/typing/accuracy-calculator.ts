/**
 * Calculate typing accuracy as a percentage
 */
export function calculateAccuracy(
  correctKeystrokes: number,
  totalKeystrokes: number
): number {
  if (totalKeystrokes <= 0) return 100;

  const accuracy = (correctKeystrokes / totalKeystrokes) * 100;
  return Math.round(accuracy * 10) / 10;
}

/**
 * Get accuracy grade based on percentage
 */
export function getAccuracyGrade(accuracy: number): {
  grade: string;
  color: string;
} {
  if (accuracy >= 98) return { grade: 'S', color: 'text-yellow-400' };
  if (accuracy >= 95) return { grade: 'A', color: 'text-green-400' };
  if (accuracy >= 90) return { grade: 'B', color: 'text-blue-400' };
  if (accuracy >= 80) return { grade: 'C', color: 'text-orange-400' };
  if (accuracy >= 70) return { grade: 'D', color: 'text-red-400' };
  return { grade: 'F', color: 'text-red-600' };
}
