'use client';

import type { UserProgress } from '@/types/gamification';
import { getLevelProgress, getXPForLevel, getXPForNextLevel } from '@/lib/gamification/xp-calculator';

interface XPBarProps {
  progress: UserProgress;
  className?: string;
}

export function XPBar({ progress, className = '' }: XPBarProps) {
  const levelProgress = getLevelProgress(progress.totalXp);
  const currentLevelXP = getXPForLevel(progress.level);
  const nextLevelXP = getXPForNextLevel(progress.level);
  const xpInLevel = progress.totalXp - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;

  return (
    <div className={`space-y-1 ${className}`}>
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-400">Level {progress.level}</span>
        <span className="text-zinc-500 tabular-nums">
          {xpInLevel.toLocaleString()} / {xpNeeded.toLocaleString()} XP
        </span>
      </div>
      <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 transition-all duration-500 ease-out"
          style={{ width: `${levelProgress * 100}%` }}
        />
      </div>
    </div>
  );
}
