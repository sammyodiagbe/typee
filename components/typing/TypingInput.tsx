'use client';

import { useRef, useEffect } from 'react';

interface TypingInputProps {
  onKeyDown: (e: React.KeyboardEvent) => void;
  isActive: boolean;
  autoFocus?: boolean;
}

export function TypingInput({ onKeyDown, isActive, autoFocus = true }: TypingInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Refocus when clicked away
  const handleBlur = () => {
    if (isActive && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      className="absolute opacity-0 pointer-events-auto h-0 w-0"
      onKeyDown={onKeyDown}
      onBlur={handleBlur}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      aria-label="Typing input"
    />
  );
}
