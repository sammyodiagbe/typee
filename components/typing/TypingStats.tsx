'use client';

import { formatDuration } from '@/lib/typing/wpm-calculator';

interface TypingStatsProps {
  wpm: number;
  accuracy: number;
  remainingTime: number;
  isActive: boolean;
}

export function TypingStats({ wpm, accuracy, remainingTime, isActive }: TypingStatsProps) {
  const isLowTime = remainingTime <= 10000; // Last 10 seconds

  return (
    <div className="flex items-center gap-8 text-zinc-400">
      <div className="flex flex-col items-center">
        <span className="text-3xl font-bold text-zinc-100 tabular-nums">
          {isActive ? wpm : '--'}
        </span>
        <span className="text-sm uppercase tracking-wider">WPM</span>
      </div>

      <div className="h-12 w-px bg-zinc-800" />

      <div className="flex flex-col items-center">
        <span className="text-3xl font-bold text-zinc-100 tabular-nums">
          {isActive ? `${accuracy.toFixed(1)}%` : '--%'}
        </span>
        <span className="text-sm uppercase tracking-wider">Accuracy</span>
      </div>

      <div className="h-12 w-px bg-zinc-800" />

      <div className="flex flex-col items-center">
        <span className={`text-3xl font-bold tabular-nums font-mono ${isLowTime ? 'text-red-400' : 'text-zinc-100'}`}>
          {formatDuration(remainingTime)}
        </span>
        <span className="text-sm uppercase tracking-wider">Remaining</span>
      </div>
    </div>
  );
}
