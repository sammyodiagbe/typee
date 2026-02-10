'use client';

interface CountdownProps {
  count: number;
}

export function Countdown({ count }: CountdownProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 backdrop-blur-sm">
      <div className="text-center">
        <div className="text-9xl font-bold text-zinc-100 animate-pulse tabular-nums">
          {count}
        </div>
        <div className="mt-4 text-xl text-zinc-400">Get ready...</div>
      </div>
    </div>
  );
}
