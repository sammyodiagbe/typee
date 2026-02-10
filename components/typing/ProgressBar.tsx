'use client';

interface ProgressBarProps {
  progress: number;
  className?: string;
}

export function ProgressBar({ progress, className = '' }: ProgressBarProps) {
  return (
    <div className={`h-1 w-full bg-zinc-800 rounded-full overflow-hidden ${className}`}>
      <div
        className="h-full bg-emerald-500 transition-all duration-100 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}
