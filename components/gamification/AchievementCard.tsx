'use client';

import type { Achievement } from '@/types/gamification';

interface AchievementCardProps {
  achievement: Achievement;
  progress?: number;
}

export function AchievementCard({ achievement, progress }: AchievementCardProps) {
  const isUnlocked = achievement.unlockedAt !== null;
  const displayProgress = isUnlocked ? 100 : (progress ?? 0);

  return (
    <div
      className={`
        relative rounded-xl p-4 border transition-all
        ${isUnlocked
          ? 'bg-zinc-800 border-amber-500/30'
          : 'bg-zinc-900 border-zinc-800 opacity-60'
        }
      `}
    >
      <div className="flex items-start gap-3">
        <div
          className={`
            text-3xl
            ${isUnlocked ? '' : 'grayscale opacity-50'}
          `}
        >
          {achievement.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className={`font-medium ${isUnlocked ? 'text-zinc-100' : 'text-zinc-400'}`}>
            {achievement.name}
          </div>
          <div className="text-sm text-zinc-500 mt-0.5">
            {achievement.description}
          </div>

          {!isUnlocked && (
            <div className="mt-2">
              <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-zinc-600 transition-all duration-300"
                  style={{ width: `${displayProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {isUnlocked && (
          <div className="text-emerald-400">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
