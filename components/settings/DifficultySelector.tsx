'use client';

import type { Difficulty } from '@/types/typing';

interface DifficultySelectorProps {
  value: Difficulty;
  onChange: (difficulty: Difficulty) => void;
  disabled?: boolean;
}

const difficulties: { value: Difficulty; label: string; words: string }[] = [
  { value: 'short', label: 'Short', words: '25-40 words' },
  { value: 'medium', label: 'Medium', words: '50-80 words' },
  { value: 'long', label: 'Long', words: '100-150 words' },
];

export function DifficultySelector({ value, onChange, disabled }: DifficultySelectorProps) {
  return (
    <div className="flex gap-2">
      {difficulties.map((difficulty) => (
        <button
          key={difficulty.value}
          onClick={() => onChange(difficulty.value)}
          disabled={disabled}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium transition-all
            ${value === difficulty.value
              ? 'bg-zinc-100 text-zinc-900'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300'
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          title={difficulty.words}
        >
          {difficulty.label}
        </button>
      ))}
    </div>
  );
}
