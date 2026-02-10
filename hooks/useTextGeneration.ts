'use client';

import { useState, useCallback } from 'react';
import type { Genre, Difficulty } from '@/types/typing';

interface UseTextGenerationReturn {
  text: string | null;
  isLoading: boolean;
  error: string | null;
  generate: (genre: Genre, difficulty: Difficulty) => Promise<string>;
  reset: () => void;
}

export function useTextGeneration(): UseTextGenerationReturn {
  const [text, setText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (genre: Genre, difficulty: Difficulty): Promise<string> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ genre, difficulty }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to generate text');
      }

      const data = await response.json();
      setText(data.text);
      return data.text;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setText(null);
    setError(null);
  }, []);

  return { text, isLoading, error, generate, reset };
}
