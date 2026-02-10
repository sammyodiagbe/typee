'use client';

import type { Genre } from '@/types/typing';

interface GenreSelectorProps {
  value: Genre;
  onChange: (genre: Genre) => void;
  disabled?: boolean;
}

const genres: { value: Genre; label: string; icon: string }[] = [
  { value: 'story', label: 'Story', icon: '📖' },
  { value: 'facts', label: 'Facts', icon: '🔬' },
  { value: 'quotes', label: 'Quotes', icon: '💬' },
  { value: 'poems', label: 'Poems', icon: '🎭' },
];

export function GenreSelector({ value, onChange, disabled }: GenreSelectorProps) {
  return (
    <div className="flex gap-2">
      {genres.map((genre) => (
        <button
          key={genre.value}
          onClick={() => onChange(genre.value)}
          disabled={disabled}
          className={`
            px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2
            ${value === genre.value
              ? 'bg-zinc-100 text-zinc-900'
              : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300'
            }
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
        >
          <span>{genre.icon}</span>
          <span>{genre.label}</span>
        </button>
      ))}
    </div>
  );
}
