'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import type { Genre, Difficulty, TypingResult } from '@/types/typing';
import type { Achievement } from '@/types/gamification';
import { TextDisplay } from '@/components/typing/TextDisplay';
import { TypingInput } from '@/components/typing/TypingInput';
import { TypingStats } from '@/components/typing/TypingStats';
import { ProgressBar } from '@/components/typing/ProgressBar';
import { ResultsModal } from '@/components/typing/ResultsModal';
import { Countdown } from '@/components/typing/Countdown';
import { DifficultySelector } from '@/components/settings/DifficultySelector';
import { GenreSelector } from '@/components/settings/GenreSelector';
import { XPBar } from '@/components/gamification/XPBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { StreakCounter } from '@/components/gamification/StreakCounter';
import { Button } from '@/components/ui/Button';
import { useTypingSession } from '@/hooks/useTypingSession';
import { useTextGeneration } from '@/hooks/useTextGeneration';
import { useStats } from '@/hooks/useStats';

export default function Home() {
  const [genre, setGenre] = useState<Genre>('story');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [showResults, setShowResults] = useState(false);
  const [sessionResult, setSessionResult] = useState<{
    result: TypingResult;
    xpEarned: number;
    leveledUp: boolean;
    newLevel?: number;
    newAchievements: Achievement[];
  } | null>(null);

  const hasProcessedCompletion = useRef(false);

  const { text, isLoading, error, generate, reset: resetText } = useTextGeneration();
  const {
    state,
    remainingTime,
    countdown,
    currentWpm,
    currentAccuracy,
    progress,
    handleKeyDown,
    startSession,
    resetSession,
    getResult,
  } = useTypingSession();
  const { userProgress, streak, isLoaded, saveSession } = useStats();

  // Handle session completion - use ref to prevent duplicate processing
  useEffect(() => {
    if (state.status === 'completed' && !hasProcessedCompletion.current) {
      hasProcessedCompletion.current = true;
      const result = getResult();
      if (result) {
        const savedResult = saveSession({
          genre,
          difficulty,
          wpm: result.wpm,
          accuracy: result.accuracy,
          duration: result.duration,
          wordCount: result.wordCount,
          completed: true,
        });

        setSessionResult({
          result,
          xpEarned: savedResult.xpEarned,
          leveledUp: savedResult.leveledUp,
          newLevel: savedResult.newLevel,
          newAchievements: savedResult.newAchievements,
        });
        setShowResults(true);
      }
    }

    // Reset the flag when status changes away from completed
    if (state.status !== 'completed') {
      hasProcessedCompletion.current = false;
    }
  }, [state.status, getResult, saveSession, genre, difficulty]);

  const handleStart = useCallback(async () => {
    try {
      const generatedText = await generate(genre, difficulty);
      startSession(generatedText);
    } catch {
      // Error is handled by useTextGeneration
    }
  }, [generate, genre, difficulty, startSession]);

  const handleRetry = useCallback(() => {
    setShowResults(false);
    setSessionResult(null);
    if (text) {
      startSession(text);
    }
  }, [text, startSession]);

  const handleNewText = useCallback(() => {
    setShowResults(false);
    setSessionResult(null);
    resetSession();
    resetText();
  }, [resetSession, resetText]);

  const isSessionActive = state.status === 'ready' || state.status === 'active';
  const isInSession = state.status === 'countdown' || isSessionActive;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Countdown Overlay */}
      {state.status === 'countdown' && countdown > 0 && (
        <Countdown count={countdown} />
      )}

      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold tracking-tight">typpee</h1>
            {isLoaded && (
              <div className="flex items-center gap-3">
                <LevelBadge level={userProgress.level} size="sm" />
                <StreakCounter streak={streak} />
              </div>
            )}
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/stats"
              className="text-zinc-400 hover:text-zinc-100 transition-colors text-sm"
            >
              Stats
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        {/* XP Bar */}
        {isLoaded && (
          <div className="mb-8">
            <XPBar progress={userProgress} />
          </div>
        )}

        {/* Settings */}
        {!isInSession && (
          <div className="mb-12 space-y-6">
            <div className="space-y-2">
              <label className="text-sm text-zinc-400 uppercase tracking-wider">Genre</label>
              <GenreSelector value={genre} onChange={setGenre} disabled={isLoading} />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-zinc-400 uppercase tracking-wider">Difficulty</label>
              <DifficultySelector value={difficulty} onChange={setDifficulty} disabled={isLoading} />
            </div>
          </div>
        )}

        {/* Typing Area */}
        <div className="relative">
          {state.status === 'idle' && (
            <div className="text-center space-y-6">
              {error && (
                <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 mb-6">
                  {error}
                </div>
              )}
              <p className="text-zinc-500 text-lg">
                Select your preferences and click Start to begin a 1-minute typing session
              </p>
              <Button
                onClick={handleStart}
                disabled={isLoading}
                size="lg"
                className="min-w-[200px]"
              >
                {isLoading ? 'Generating...' : 'Start Typing'}
              </Button>
            </div>
          )}

          {isSessionActive && (
            <div className="space-y-8">
              {/* Stats */}
              <div className="flex justify-center">
                <TypingStats
                  wpm={currentWpm}
                  accuracy={currentAccuracy}
                  remainingTime={remainingTime}
                  isActive={state.status === 'active'}
                />
              </div>

              {/* Progress Bar (time progress) */}
              <ProgressBar progress={progress} />

              {/* Text Display */}
              <div
                className="bg-zinc-900 rounded-xl p-8 cursor-text"
                onClick={() => {
                  const input = document.querySelector('input[aria-label="Typing input"]') as HTMLInputElement;
                  input?.focus();
                }}
              >
                <TextDisplay
                  text={state.text}
                  currentIndex={state.currentIndex}
                  errors={state.errors}
                />
                <TypingInput
                  onKeyDown={handleKeyDown}
                  isActive={isSessionActive}
                  autoFocus
                />
              </div>

              {/* Instructions */}
              <p className="text-center text-zinc-600 text-sm">
                {state.status === 'ready' ? 'Start typing to begin...' : 'Press backspace to fix errors'}
              </p>

              {/* Cancel Button */}
              <div className="flex justify-center">
                <Button variant="ghost" onClick={handleNewText}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Results Modal */}
      <ResultsModal
        isOpen={showResults}
        onClose={() => setShowResults(false)}
        onRetry={handleRetry}
        onNewText={handleNewText}
        result={sessionResult?.result ?? null}
        xpEarned={sessionResult?.xpEarned}
        leveledUp={sessionResult?.leveledUp}
        newLevel={sessionResult?.newLevel}
        newAchievements={sessionResult?.newAchievements}
      />
    </div>
  );
}
