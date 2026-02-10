'use client';

import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { LevelBadge } from './LevelBadge';

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
}

export function LevelUpModal({ isOpen, onClose, newLevel }: LevelUpModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center space-y-6 py-4">
        <div className="text-6xl animate-bounce">🎉</div>

        <div>
          <h2 className="text-2xl font-bold text-zinc-100 mb-2">Level Up!</h2>
          <p className="text-zinc-400">You&apos;ve reached a new level</p>
        </div>

        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl animate-pulse" />
            <LevelBadge level={newLevel} size="lg" />
          </div>
        </div>

        <div className="text-lg font-medium text-amber-400">
          Level {newLevel}
        </div>

        <Button onClick={onClose} variant="primary" size="lg">
          Continue
        </Button>
      </div>
    </Modal>
  );
}
