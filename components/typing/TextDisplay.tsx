'use client';

import { useMemo } from 'react';

interface TextDisplayProps {
  text: string;
  currentIndex: number;
  errors: Set<number>;
}

export function TextDisplay({ text, currentIndex, errors }: TextDisplayProps) {
  const characters = useMemo(() => {
    return text.split('').map((char, index) => {
      let className = 'transition-colors duration-75 ';

      if (index < currentIndex) {
        // Already typed
        if (errors.has(index)) {
          className += 'text-red-400 bg-red-900/30';
        } else {
          className += 'text-emerald-400';
        }
      } else if (index === currentIndex) {
        // Current character
        className += 'text-zinc-100 bg-zinc-700 rounded-sm';
      } else {
        // Not yet typed
        className += 'text-zinc-500';
      }

      // Handle whitespace display
      const displayChar = char === ' ' ? '\u00A0' : char;

      return (
        <span key={index} className={className}>
          {displayChar}
        </span>
      );
    });
  }, [text, currentIndex, errors]);

  return (
    <div className="font-mono text-2xl leading-relaxed tracking-wide select-none break-words whitespace-pre-wrap overflow-hidden">
      {characters}
    </div>
  );
}
