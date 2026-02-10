'use client';

interface LevelBadgeProps {
  level: number;
  size?: 'sm' | 'md' | 'lg';
}

export function LevelBadge({ level, size = 'md' }: LevelBadgeProps) {
  const sizes = {
    sm: 'h-6 w-6 text-xs',
    md: 'h-8 w-8 text-sm',
    lg: 'h-12 w-12 text-lg',
  };

  return (
    <div
      className={`
        ${sizes[size]}
        inline-flex items-center justify-center
        rounded-full font-bold
        bg-gradient-to-br from-amber-400 to-yellow-600
        text-zinc-900
        shadow-lg shadow-amber-500/20
      `}
    >
      {level}
    </div>
  );
}
