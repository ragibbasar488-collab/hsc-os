import { Gamepad2, Grid2X2, Layers, Sparkles, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import { submitGameScore, subscribeToGameLeaderboard } from '../lib/store';
import type { GameId, GameScore, User } from '../types';
import { Avatar } from './Avatar';
import { HscFormulaRushGame } from './games/HscFormulaRushGame';
import { MemoryFlipGame } from './games/MemoryFlipGame';
import { ReactionDashGame } from './games/ReactionDashGame';
import { SnakeGame } from './games/SnakeGame';
import { Tile2048Game } from './games/Tile2048Game';

interface GamingZoneViewProps {
  currentUser: User;
  onViewProfile: (userId: string) => void;
}

const GAMES: Array<{
  id: GameId;
  title: string;
  subtitle: string;
  icon: typeof Gamepad2;
}> = [
  {
    id: 'snake',
    title: 'Orbit Snake',
    subtitle: 'Arcade · Collect energy targets & grow your streak',
    icon: Gamepad2,
  },
  {
    id: '2048',
    title: '2048 Study Edition',
    subtitle: 'Puzzle · Merge matching tiles up to 2048',
    icon: Grid2X2,
  },
  {
    id: 'memory',
    title: 'Memory Match',
    subtitle: 'Memory · Match all 8 study pairs fast',
    icon: Layers,
  },
  {
    id: 'reaction',
    title: 'Reflex Dash',
    subtitle: 'Speed · 5-round millisecond reaction challenge',
    icon: Zap,
  },
  {
    id: 'formula_rush',
    title: 'HSC Formula Rush',
    subtitle: 'Academic · 60s rapid-fire NCTB formula & MCQ challenge',
    icon: Sparkles,
  },
];

export function GamingZoneView({ currentUser, onViewProfile }: GamingZoneViewProps) {
  const [activeGame, setActiveGame] = useState<GameId>('snake');
  const [muted, setMuted] = useState(false);
  const [leaderboard, setLeaderboard] = useState<GameScore[]>([]);
  const [loadingBoard, setLoadingBoard] = useState(true);
  const [boardError, setBoardError] = useState('');
  const [recordBanner, setRecordBanner] = useState('');

  useEffect(() => {
    setLoadingBoard(true);
    setBoardError('');
    setRecordBanner('');
    const unsub = subscribeToGameLeaderboard(
      activeGame,
      (scores) => {
        setLeaderboard(scores);
        setLoadingBoard(false);
      },
      (err) => {
        setBoardError(err.message || 'Could not load leaderboard.');
        setLoadingBoard(false);
      }
    );
    return () => unsub();
  }, [activeGame]);

  const myBestEntry = leaderboard.find((s) => s.user_id === currentUser.id);
  const personalBest = myBestEntry?.score ?? 0;

  const handleFinishScore = useCallback(
    async (score: number, metricLabel: string) => {
      if (score <= 0) return;
      try {
        const res = await submitGameScore(currentUser, activeGame, score, metricLabel);
        if (res.isNewBest) {
          setRecordBanner(`New personal best saved: ${metricLabel}`);
        } else {
          setRecordBanner(`Round score: ${metricLabel} · Your best stays ${res.bestScore} pts`);
        }
      } catch (err) {
        setBoardError(err instanceof Error ? err.message : 'Failed to save score.');
      }
    },
    [currentUser, activeGame]
  );

  const activeMeta = GAMES.find((g) => g.id === activeGame) || GAMES[0];

  return (
    <div className="p-4 sm:p-6 space-y-6">
      {/* Header & Sound Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Study Break Games</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Recharge between HSC study blocks and compete on live student leaderboards.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 whitespace-nowrap shrink-0"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-violet-500" />}
          <span>{muted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {GAMES.map((g) => {
          const Icon = g.icon;
          const isSelected = g.id === activeGame;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGame(g.id)}
              className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left transition-colors ${
                isSelected
                  ? 'border-violet-600 bg-violet-600 text-white'
                  : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 text-zinc-800 dark:text-zinc-200 hover:border-violet-500/60'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="text-xs font-semibold truncate">{g.title}</span>
            </button>
          );
        })}
      </div>

      {recordBanner && (
        <p className="text-xs text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800/60 rounded-xl px-4 py-2.5">
          {recordBanner}
        </p>
      )}
      {boardError && (
        <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl px-4 py-2.5">
          {boardError}
        </p>
      )}

      {/* Main Split: Playable Arena + Live Batch Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold">{activeMeta.title}</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{activeMeta.subtitle}</p>
            </div>
          </div>

          {activeGame === 'snake' && (
            <SnakeGame
              muted={muted}
              personalBest={personalBest}
              onFinishScore={handleFinishScore}
            />
          )}
          {activeGame === '2048' && (
            <Tile2048Game
              muted={muted}
              personalBest={personalBest}
              onFinishScore={handleFinishScore}
            />
          )}
          {activeGame === 'memory' && (
            <MemoryFlipGame
              muted={muted}
              personalBest={personalBest}
              onFinishScore={handleFinishScore}
            />
          )}
          {activeGame === 'reaction' && (
            <ReactionDashGame
              muted={muted}
              personalBest={personalBest}
              onFinishScore={handleFinishScore}
            />
          )}
          {activeGame === 'formula_rush' && (
            <HscFormulaRushGame
              muted={muted}
              personalBest={personalBest}
              onFinishScore={handleFinishScore}
            />
          )}
        </section>

        {/* Live Firestore Leaderboard */}
        <aside className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
          <div className="px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-2 bg-zinc-50 dark:bg-zinc-900/50">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">Student Leaderboard</h3>
            </div>
            <span className="text-[11px] text-zinc-500 font-mono tabular-nums">
              {leaderboard.length} {leaderboard.length === 1 ? 'player' : 'players'}
            </span>
          </div>

          {loadingBoard ? (
            <p className="p-6 text-center text-xs text-zinc-500">Loading rankings...</p>
          ) : leaderboard.length === 0 ? (
            <p className="p-6 text-center text-xs text-zinc-500">
              No scores recorded yet for {activeMeta.title}. Finish a round to claim Rank #1!
            </p>
          ) : (
            <div className="divide-y divide-zinc-100 dark:divide-zinc-900 max-h-[28rem] overflow-y-auto">
              {leaderboard.map((entry, idx) => {
                const isMe = entry.user_id === currentUser.id;
                return (
                  <div
                    key={entry.id}
                    className={`px-4 py-3 flex items-center justify-between gap-3 ${
                      isMe ? 'bg-violet-50/50 dark:bg-violet-950/20' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 text-xs font-mono font-bold tabular-nums shrink-0 ${
                          idx === 0
                            ? 'text-amber-500'
                            : idx === 1
                              ? 'text-zinc-400'
                              : idx === 2
                                ? 'text-amber-700 dark:text-amber-500'
                                : 'text-zinc-500'
                        }`}
                      >
                        #{idx + 1}
                      </span>
                      <Avatar name={entry.player_name} src={entry.player_avatar} size="xs" />
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => onViewProfile(entry.user_id)}
                          className="text-xs font-semibold hover:underline truncate block max-w-[150px] text-left"
                        >
                          {entry.player_name}
                          {isMe ? ' (You)' : ''}
                        </button>
                        <p className="text-[11px] text-zinc-500 truncate">
                          {entry.player_section || 'HSC Student'} · {formatRelativeTime(entry.updated_at)}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <p className="font-mono text-xs font-bold tabular-nums text-violet-600 dark:text-violet-400">
                        {entry.score} pts
                      </p>
                      <p className="text-[10px] font-mono tabular-nums text-zinc-500">
                        {entry.metric_label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
