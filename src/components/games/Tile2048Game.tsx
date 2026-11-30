import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

interface Tile2048GameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

function emptyBoard(): number[][] {
  return Array.from({ length: 4 }, () => [0, 0, 0, 0]);
}

function spawnTile(board: number[][]): number[][] {
  const next = board.map((r) => [...r]);
  const empty: Array<[number, number]> = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (next[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return next;
  const [rr, cc] = empty[Math.floor(Math.random() * empty.length)];
  next[rr][cc] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

function slideLine(line: number[]): { result: number[]; gained: number; moved: boolean } {
  const nonZero = line.filter((v) => v !== 0);
  const merged: number[] = [];
  let gained = 0;

  for (let i = 0; i < nonZero.length; i++) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const val = nonZero[i] * 2;
      merged.push(val);
      gained += val;
      i++;
    } else {
      merged.push(nonZero[i]);
    }
  }

  while (merged.length < 4) merged.push(0);
  const moved = merged.some((v, idx) => v !== line[idx]);
  return { result: merged, gained, moved };
}

function canMove(board: number[][]): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return true;
      if (r + 1 < 4 && board[r][c] === board[r + 1][c]) return true;
      if (c + 1 < 4 && board[r][c] === board[r][c + 1]) return true;
    }
  }
  return false;
}

function highestTile(board: number[][]): number {
  let max = 0;
  for (const row of board) {
    for (const v of row) {
      if (v > max) max = v;
    }
  }
  return max;
}

function tileStyle(val: number): string {
  switch (val) {
    case 0:
      return 'bg-zinc-200/70 dark:bg-zinc-900 text-transparent';
    case 2:
      return 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700';
    case 4:
      return 'bg-zinc-100 dark:bg-zinc-700 text-zinc-950 dark:text-zinc-50';
    case 8:
      return 'bg-violet-200 dark:bg-violet-950 text-violet-950 dark:text-violet-200';
    case 16:
      return 'bg-violet-400 text-white';
    case 32:
      return 'bg-violet-500 text-white';
    case 64:
      return 'bg-violet-600 text-white';
    case 128:
      return 'bg-violet-700 text-white';
    case 256:
      return 'bg-indigo-600 text-white';
    case 512:
      return 'bg-emerald-600 text-white';
    case 1024:
      return 'bg-amber-500 text-zinc-950';
    default:
      return 'bg-amber-400 text-zinc-950';
  }
}

export function Tile2048Game({ muted, personalBest, lang = 'en', onFinishScore }: Tile2048GameProps) {
  const t = (en: string, bn: string) => tLabel(lang, en, bn);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [board, setBoard] = useState<number[][]>(() => spawnTile(spawnTile(emptyBoard())));
  const [score, setScore] = useState(0);
  const [joyOffset, setJoyOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const joyOriginRef = useRef<{ x: number; y: number } | null>(null);
  const joyTriggeredRef = useRef(false);
  const scoreRef = useRef(0);
  const boardRef = useRef(board);
  boardRef.current = board;

  const startNewGame = useCallback(() => {
    const fresh = spawnTile(spawnTile(emptyBoard()));
    boardRef.current = fresh;
    scoreRef.current = 0;
    setBoard(fresh);
    setScore(0);
    setGameState('PLAYING');
  }, []);

  const move = useCallback(
    (dir: Direction) => {
      if (gameState !== 'PLAYING') return;

      const cur = boardRef.current;
      const next = emptyBoard();
      let anyMoved = false;
      let totalGained = 0;

      for (let i = 0; i < 4; i++) {
        let line: number[] = [];
        if (dir === 'LEFT') line = [cur[i][0], cur[i][1], cur[i][2], cur[i][3]];
        else if (dir === 'RIGHT') line = [cur[i][3], cur[i][2], cur[i][1], cur[i][0]];
        else if (dir === 'UP') line = [cur[0][i], cur[1][i], cur[2][i], cur[3][i]];
        else line = [cur[3][i], cur[2][i], cur[1][i], cur[0][i]];

        const { result, gained, moved } = slideLine(line);
        if (moved) anyMoved = true;
        totalGained += gained;

        for (let k = 0; k < 4; k++) {
          if (dir === 'LEFT') next[i][k] = result[k];
          else if (dir === 'RIGHT') next[i][3 - k] = result[k];
          else if (dir === 'UP') next[k][i] = result[k];
          else next[3 - k][i] = result[k];
        }
      }

      if (!anyMoved) return;

      const withNew = spawnTile(next);
      const nextScore = scoreRef.current + totalGained;
      scoreRef.current = nextScore;
      boardRef.current = withNew;
      setBoard(withNew);
      setScore(nextScore);

      if (totalGained > 0) gameAudio.pop(muted);
      else gameAudio.slide(muted);

      if (!canMove(withNew)) {
        gameAudio.gameOver(muted);
        setGameState('GAME_OVER');
        onFinishScore(nextScore, `${nextScore} pts (${highestTile(withNew)} tile)`);
      }
    },
    [gameState, muted, onFinishScore]
  );

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const handleKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') move('UP');
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') move('DOWN');
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') move('LEFT');
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') move('RIGHT');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [gameState, move]);

  const maxTile = highestTile(board);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5">
        <div className="flex items-center gap-3 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Score', 'স্কোর')} </span>
            <span className="font-mono font-bold tabular-nums">{score}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Max Tile', 'সর্বোচ্চ টাইল')} </span>
            <span className="font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400">{maxTile}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Best', 'সেরা')} </span>
            <span className="font-mono font-bold tabular-nums">{Math.max(personalBest, score)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (score > 0 && gameState === 'PLAYING') {
              onFinishScore(score, `${score} pts (${maxTile} tile)`);
            }
            startNewGame();
          }}
          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t('New Board', 'নতুন বোর্ড')}
        </button>
      </div>

      {/* 4x4 Tile Grid */}
      <div
        onTouchStart={(e) => {
          const touch = e.touches[0];
          touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={(e) => {
          if (!touchStartRef.current) return;
          const touch = e.changedTouches[0];
          const dx = touch.clientX - touchStartRef.current.x;
          const dy = touch.clientY - touchStartRef.current.y;
          touchStartRef.current = null;
          if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
          if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'RIGHT' : 'LEFT');
          else move(dy > 0 ? 'DOWN' : 'UP');
        }}
        className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] aspect-square rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 p-2.5 sm:p-3 grid grid-cols-4 gap-2 touch-none select-none"
      >
        {board.flat().map((val, idx) => (
          <div
            key={idx}
            className={`rounded-xl flex items-center justify-center font-mono font-bold tabular-nums text-base sm:text-lg transition-transform duration-150 ${tileStyle(
              val
            )}`}
          >
            {val > 0 ? val : ''}
          </div>
        ))}

        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 rounded-2xl bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center text-white space-y-3.5">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              {gameState === 'TITLE_MENU'
                ? t('2048 Study Edition', '২০৪৮ স্টাডি এডিশন')
                : t('No Moves Remaining', 'আর কোনো চাল বাকি নেই')}
            </h3>
            <p className="text-xs text-zinc-300 max-w-xs leading-relaxed">
              {gameState === 'GAME_OVER'
                ? t(
                    `Final Score: ${score} points · Highest Tile: ${maxTile}`,
                    `চূড়ান্ত স্কোর: ${score} পয়েন্ট · সর্বোচ্চ টাইল: ${maxTile}`
                  )
                : t(
                    'Slide and merge matching tiles using the Arrow Pad, Joystick, Swipes, or Keyboard arrows.',
                    'একই সংখ্যার টাইল স্লাইড করে মিলিয়ে ২০৪৮ তৈরি করুন।'
                  )}
            </p>
            <button
              type="button"
              onClick={startNewGame}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4" />
              {gameState === 'GAME_OVER'
                ? t('Play Again', 'আবার খেলুন')
                : t('Start Game', 'খেলা শুরু করুন')}
            </button>
          </div>
        )}
      </div>

      {/* Unified Arrow Pad + Thumb Joystick (consistent across Mobile & Chrome Desktop Site mode) */}
      <div className="flex flex-wrap items-center justify-center gap-6 pt-1 select-none">
        <div className="flex flex-col items-center gap-1.5 touch-manipulation">
          <button
            type="button"
            aria-label="Slide Up"
            onPointerDown={(e) => {
              e.preventDefault();
              move('UP');
            }}
            className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Slide Left"
              onPointerDown={(e) => {
                e.preventDefault();
                move('LEFT');
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Slide Down"
              onPointerDown={(e) => {
                e.preventDefault();
                move('DOWN');
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Slide Right"
              onPointerDown={(e) => {
                e.preventDefault();
                move('RIGHT');
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          aria-label="Virtual slide joystick"
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            const rect = e.currentTarget.getBoundingClientRect();
            joyOriginRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
            joyTriggeredRef.current = false;
          }}
          onPointerMove={(e) => {
            if (!joyOriginRef.current) return;
            const dx = e.clientX - joyOriginRef.current.x;
            const dy = e.clientY - joyOriginRef.current.y;
            const dist = Math.hypot(dx, dy);
            const maxR = 26;
            const clampScale = dist > maxR ? maxR / dist : 1;
            setJoyOffset({ x: dx * clampScale, y: dy * clampScale });
            if (!joyTriggeredRef.current && dist >= 16) {
              joyTriggeredRef.current = true;
              if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 'RIGHT' : 'LEFT');
              else move(dy > 0 ? 'DOWN' : 'UP');
            }
          }}
          onPointerUp={() => {
            joyOriginRef.current = null;
            joyTriggeredRef.current = false;
            setJoyOffset({ x: 0, y: 0 });
          }}
          onPointerCancel={() => {
            joyOriginRef.current = null;
            joyTriggeredRef.current = false;
            setJoyOffset({ x: 0, y: 0 });
          }}
          className="relative h-24 w-24 rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900/90 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing"
        >
          <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 pointer-events-none absolute bottom-1.5">
            Stick
          </span>
          <div
            style={{ transform: `translate(${joyOffset.x}px, ${joyOffset.y}px)` }}
            className="h-10 w-10 rounded-full bg-violet-600 shadow-md border-2 border-white/80 pointer-events-none transition-transform duration-75"
          />
        </div>
      </div>
    </div>
  );
}
