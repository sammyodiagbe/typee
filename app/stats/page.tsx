'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { XPBar } from '@/components/gamification/XPBar';
import { LevelBadge } from '@/components/gamification/LevelBadge';
import { StreakCounter } from '@/components/gamification/StreakCounter';
import { AchievementCard } from '@/components/gamification/AchievementCard';
import { useStats } from '@/hooks/useStats';
import { formatDuration } from '@/lib/typing/wpm-calculator';
import { getAchievementProgress } from '@/lib/gamification/achievements';

export default function StatsPage() {
  const { sessions, aggregate, userProgress, achievements, streak, isLoaded } = useStats();

  const recentSessions = useMemo(() => {
    return [...sessions]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 10);
  }, [sessions]);

  const unlockedAchievements = useMemo(() => {
    return achievements.filter((a) => a.unlockedAt !== null);
  }, [achievements]);

  const lockedAchievements = useMemo(() => {
    return achievements.filter((a) => a.unlockedAt === null);
  }, [achievements]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
        <div className="text-zinc-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="border-b border-zinc-800">
        <div className="mx-auto max-w-4xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-2xl font-bold tracking-tight hover:text-zinc-300 transition-colors">
              typpee
            </Link>
            <div className="flex items-center gap-3">
              <LevelBadge level={userProgress.level} size="sm" />
              <StreakCounter streak={streak} />
            </div>
          </div>
          <nav className="flex items-center gap-4">
            <span className="text-zinc-100 text-sm font-medium">Stats</span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 space-y-8">
        {/* XP Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 mb-4">
              <LevelBadge level={userProgress.level} size="lg" />
              <div className="text-zinc-400">
                <span className="text-2xl font-bold text-zinc-100">{userProgress.totalXp.toLocaleString()}</span>
                {' '}total XP
              </div>
            </div>
            <XPBar progress={userProgress} />
          </CardContent>
        </Card>

        {/* Aggregate Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <StatItem label="Sessions" value={aggregate.totalSessions.toString()} />
              <StatItem label="Words Typed" value={aggregate.totalWordsTyped.toLocaleString()} />
              <StatItem label="Best WPM" value={aggregate.bestWpm.toString()} />
              <StatItem label="Average WPM" value={aggregate.averageWpm.toString()} />
              <StatItem label="Average Accuracy" value={`${aggregate.averageAccuracy.toFixed(1)}%`} />
              <StatItem label="Time Spent" value={formatDuration(aggregate.totalTimeSpent)} />
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle>
              Achievements ({unlockedAchievements.length}/{achievements.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {unlockedAchievements.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm text-zinc-400 uppercase tracking-wider">Unlocked</h4>
                  <div className="grid gap-3 md:grid-cols-2">
                    {unlockedAchievements.map((achievement) => (
                      <AchievementCard key={achievement.id} achievement={achievement} />
                    ))}
                  </div>
                </div>
              )}

              {lockedAchievements.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-sm text-zinc-400 uppercase tracking-wider">Locked</h4>
                  <div className="grid gap-3 md:grid-cols-2">
                    {lockedAchievements.map((achievement) => (
                      <AchievementCard
                        key={achievement.id}
                        achievement={achievement}
                        progress={getAchievementProgress(
                          achievement,
                          aggregate,
                          aggregate.bestWpm,
                          aggregate.averageAccuracy,
                          streak
                        )}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Sessions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            {recentSessions.length === 0 ? (
              <p className="text-zinc-500 text-center py-8">
                No sessions yet. Start typing to see your history!
              </p>
            ) : (
              <div className="space-y-2">
                {recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between py-3 px-4 bg-zinc-800/50 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-sm text-zinc-500">
                        {new Date(session.timestamp).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs uppercase px-2 py-0.5 rounded bg-zinc-700 text-zinc-300">
                          {session.genre}
                        </span>
                        <span className="text-xs uppercase px-2 py-0.5 rounded bg-zinc-700 text-zinc-300">
                          {session.difficulty}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div>
                        <span className="font-bold text-zinc-100">{session.wpm}</span>
                        <span className="text-zinc-500 ml-1">WPM</span>
                      </div>
                      <div>
                        <span className="font-bold text-zinc-100">{session.accuracy.toFixed(1)}%</span>
                        <span className="text-zinc-500 ml-1">ACC</span>
                      </div>
                      {session.xpEarned && (
                        <div className="text-amber-400">
                          +{session.xpEarned} XP
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-zinc-800/50 rounded-lg p-4">
      <div className="text-2xl font-bold text-zinc-100">{value}</div>
      <div className="text-sm text-zinc-500">{label}</div>
    </div>
  );
}
