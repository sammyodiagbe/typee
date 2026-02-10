'use client';

interface StreakCounterProps {
  streak: number;
  className?: string;
}

export function StreakCounter({ streak, className = '' }: StreakCounterProps) {
  const isActive = streak > 0;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className={`text-xl ${isActive ? 'animate-pulse' : 'opacity-50'}`}>
        🔥
      </span>
      <span className={`font-bold tabular-nums ${isActive ? 'text-orange-400' : 'text-zinc-600'}`}>
        {streak}
      </span>
      <span className="text-sm text-zinc-500">
        day{streak !== 1 ? 's' : ''}
      </span>
    </div>
  );
}
