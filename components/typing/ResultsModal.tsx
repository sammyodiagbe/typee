'use client';

import type { TypingResult } from '@/types/typing';
import type { Achievement } from '@/types/gamification';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { getAccuracyGrade } from '@/lib/typing/accuracy-calculator';
import { formatDuration } from '@/lib/typing/wpm-calculator';

interface ResultsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRetry: () => void;
  onNewText: () => void;
  result: TypingResult | null;
  xpEarned?: number;
  leveledUp?: boolean;
  newLevel?: number;
  newAchievements?: Achievement[];
}

export function ResultsModal({
  isOpen,
  onClose,
  onRetry,
  onNewText,
  result,
  xpEarned = 0,
  leveledUp = false,
  newLevel,
  newAchievements = [],
}: ResultsModalProps) {
  if (!result) return null;

  const { grade, color } = getAccuracyGrade(result.accuracy);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Session Complete">
      <div className="space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-800 rounded-xl p-4 text-center">
            <div className="text-4xl font-bold text-emerald-400">{result.wpm}</div>
            <div className="text-sm text-zinc-400 uppercase tracking-wider">WPM</div>
          </div>
          <div className="bg-zinc-800 rounded-xl p-4 text-center">
            <div className={`text-4xl font-bold ${color}`}>{result.accuracy.toFixed(1)}%</div>
            <div className="text-sm text-zinc-400 uppercase tracking-wider">Accuracy</div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xl font-semibold text-zinc-200">{result.wordCount}</div>
            <div className="text-xs text-zinc-500">Words</div>
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xl font-semibold text-zinc-200">{formatDuration(result.duration)}</div>
            <div className="text-xs text-zinc-500">Time</div>
          </div>
          <div className="bg-zinc-800/50 rounded-lg p-3">
            <div className="text-xl font-semibold text-zinc-200">{result.errors}</div>
            <div className="text-xs text-zinc-500">Errors</div>
          </div>
        </div>

        {/* Grade */}
        <div className="flex items-center justify-center">
          <div className={`text-6xl font-bold ${color}`}>{grade}</div>
        </div>

        {/* XP Earned */}
        <div className="bg-gradient-to-r from-amber-900/30 to-yellow-900/30 rounded-xl p-4 text-center border border-amber-700/30">
          <div className="text-2xl font-bold text-amber-400">+{xpEarned} XP</div>
          {leveledUp && newLevel && (
            <div className="text-amber-300 mt-1">
              Level Up! You are now level {newLevel}
            </div>
          )}
        </div>

        {/* New Achievements */}
        {newAchievements.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm text-zinc-400 uppercase tracking-wider">New Achievements</div>
            <div className="space-y-2">
              {newAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-center gap-3 bg-zinc-800 rounded-lg p-3"
                >
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <div className="font-medium text-zinc-100">{achievement.name}</div>
                    <div className="text-sm text-zinc-400">{achievement.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onRetry} className="flex-1">
            Retry
          </Button>
          <Button variant="primary" onClick={onNewText} className="flex-1">
            New Text
          </Button>
        </div>
      </div>
    </Modal>
  );
}
