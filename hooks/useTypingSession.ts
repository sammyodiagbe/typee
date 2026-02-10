'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import type { TypingState, TypingResult } from '@/types/typing';
import { calculateWPM, countWords } from '@/lib/typing/wpm-calculator';
import { calculateAccuracy } from '@/lib/typing/accuracy-calculator';
import { useTimer } from './useTimer';

const TIME_LIMIT_MS = 60000; // 1 minute
const COUNTDOWN_SECONDS = 3;

interface UseTypingSessionReturn {
  state: TypingState;
  elapsedTime: number;
  remainingTime: number;
  countdown: number;
  currentWpm: number;
  currentAccuracy: number;
  progress: number;
  handleKeyDown: (e: React.KeyboardEvent) => void;
  startSession: (text: string) => void;
  resetSession: () => void;
  getResult: () => TypingResult | null;
}

const initialState: TypingState = {
  status: 'idle',
  text: '',
  currentIndex: 0,
  errors: new Set(),
  startTime: null,
  endTime: null,
  keystrokes: 0,
  correctKeystrokes: 0,
};

export function useTypingSession(): UseTypingSessionReturn {
  const [state, setState] = useState<TypingState>(initialState);
  const [countdown, setCountdown] = useState(0);
  const { elapsedTime, start, stop, reset: resetTimer } = useTimer();

  const inputRef = useRef<string>('');
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate remaining time
  const remainingTime = Math.max(0, TIME_LIMIT_MS - elapsedTime);

  // Check if time is up
  useEffect(() => {
    if (state.status === 'active' && elapsedTime >= TIME_LIMIT_MS) {
      stop();
      setState(prev => ({
        ...prev,
        status: 'completed',
        endTime: Date.now(),
      }));
    }
  }, [state.status, elapsedTime, stop]);

  // Cleanup countdown on unmount
  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  const startSession = useCallback((text: string) => {
    resetTimer();
    inputRef.current = '';

    // Start countdown
    setCountdown(COUNTDOWN_SECONDS);
    setState({
      status: 'countdown',
      text,
      currentIndex: 0,
      errors: new Set(),
      startTime: null,
      endTime: null,
      keystrokes: 0,
      correctKeystrokes: 0,
    });

    // Countdown interval
    let count = COUNTDOWN_SECONDS;
    countdownIntervalRef.current = setInterval(() => {
      count -= 1;
      setCountdown(count);

      if (count <= 0) {
        if (countdownIntervalRef.current) {
          clearInterval(countdownIntervalRef.current);
          countdownIntervalRef.current = null;
        }
        // Transition to ready state
        setState(prev => ({
          ...prev,
          status: 'ready',
        }));
      }
    }, 1000);
  }, [resetTimer]);

  const resetSession = useCallback(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    resetTimer();
    inputRef.current = '';
    setCountdown(0);
    setState(initialState);
  }, [resetTimer]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (state.status === 'completed' || state.status === 'idle' || state.status === 'countdown') return;

    // Start timer on first keypress
    if (state.status === 'ready') {
      start();
      setState(prev => ({
        ...prev,
        status: 'active',
        startTime: Date.now(),
      }));
    }

    const key = e.key;

    // Handle backspace
    if (key === 'Backspace') {
      e.preventDefault();
      if (state.currentIndex > 0) {
        setState(prev => {
          const newErrors = new Set(prev.errors);
          newErrors.delete(prev.currentIndex - 1);
          return {
            ...prev,
            currentIndex: prev.currentIndex - 1,
            errors: newErrors,
          };
        });
        inputRef.current = inputRef.current.slice(0, -1);
      }
      return;
    }

    // Ignore modifier keys and special keys
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (key.length > 1 && key !== ' ') return;

    e.preventDefault();

    const expectedChar = state.text[state.currentIndex];
    const isCorrect = key === expectedChar;

    setState(prev => {
      const newIndex = prev.currentIndex + 1;
      const newErrors = new Set(prev.errors);

      if (!isCorrect) {
        newErrors.add(prev.currentIndex);
      }

      const isComplete = newIndex >= prev.text.length;

      if (isComplete) {
        stop();
      }

      return {
        ...prev,
        status: isComplete ? 'completed' : 'active',
        currentIndex: newIndex,
        errors: newErrors,
        endTime: isComplete ? Date.now() : null,
        keystrokes: prev.keystrokes + 1,
        correctKeystrokes: prev.correctKeystrokes + (isCorrect ? 1 : 0),
      };
    });

    inputRef.current += key;
  }, [state.status, state.currentIndex, state.text, start, stop]);

  const currentWpm = state.status === 'active' && elapsedTime > 0
    ? calculateWPM(state.correctKeystrokes, elapsedTime)
    : 0;

  const currentAccuracy = state.keystrokes > 0
    ? calculateAccuracy(state.correctKeystrokes, state.keystrokes)
    : 100;

  const progress = TIME_LIMIT_MS > 0
    ? (elapsedTime / TIME_LIMIT_MS) * 100
    : 0;

  const getResult = useCallback((): TypingResult | null => {
    if (state.status !== 'completed') return null;

    const duration = Math.min(
      state.endTime && state.startTime ? state.endTime - state.startTime : elapsedTime,
      TIME_LIMIT_MS
    );

    // Count words typed (based on characters typed, not full text)
    const typedText = state.text.slice(0, state.currentIndex);
    const wordsTyped = countWords(typedText);

    return {
      wpm: calculateWPM(state.correctKeystrokes, duration),
      accuracy: calculateAccuracy(state.correctKeystrokes, state.keystrokes),
      duration,
      wordCount: wordsTyped,
      errors: state.errors.size,
      correctKeystrokes: state.correctKeystrokes,
      totalKeystrokes: state.keystrokes,
    };
  }, [state, elapsedTime]);

  return {
    state,
    elapsedTime,
    remainingTime,
    countdown,
    currentWpm,
    currentAccuracy,
    progress,
    handleKeyDown,
    startSession,
    resetSession,
    getResult,
  };
}
