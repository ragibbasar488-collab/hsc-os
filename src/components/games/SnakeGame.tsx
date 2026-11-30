import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';
type Point = { x: number; y: number };

interface SnakeGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const GRID = 18;
const SPLASH_COLORS = ['#7c3aed', '#f59e0b', '#10b981', '#06b6d4', '#ec4899'];

function randomFood(occupied: Point[]): Point {
  const occupiedSet = new Set(occupied.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let y = 0; y < GRID; y++) {
    for (let x = 0; x < GRID; x++) {
      if (!occupiedSet.has(`${x},${y}`)) free.push({ x, y });
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

export function SnakeGame({ muted, personalBest, lang = 'en', onFinishScore }: SnakeGameProps) {
  const t = (en: string, bn: string) => tLabel(lang, en, bn);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [splashesCollected, setSplashesCollected] = useState(0);
  const [joyOffset, setJoyOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const joyOriginRef = useRef<{ x: number; y: number } | null>(null);

  const snakeRef = useRef<Point[]>([
    { x: 8, y: 9 },
    { x: 7, y: 9 },
    { x: 6, y: 9 },
  ]);
  const dirRef = useRef<Point>({ x: 1, y: 0 });
  const nextDirRef = useRef<Point>({ x: 1, y: 0 });
  const foodRef = useRef<Point>({ x: 13, y: 9 });
  const foodColorRef = useRef<string>(SPLASH_COLORS[0]);
  const scoreRef = useRef(0);
  const countRef = useRef(0);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const cell = size / GRID;

    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i < GRID; i++) {
      const p = i * cell;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    const food = foodRef.current;
    const fx = food.x * cell + cell / 2;
    const fy = food.y * cell + cell / 2;
    ctx.fillStyle = foodColorRef.current;
    ctx.beginPath();
    ctx.arc(fx, fy, cell * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(fx - cell * 0.1, fy - cell * 0.1, cell * 0.1, 0, Math.PI * 2);
    ctx.fill();

    const snake = snakeRef.current;
    snake.forEach((seg, idx) => {
      const pad = idx === 0 ? 1.5 : 2.5;
      const x = seg.x * cell + pad;
      const y = seg.y * cell + pad;
      const w = cell - pad * 2;
      ctx.fillStyle = idx === 0 ? '#a78bfa' : idx % 2 === 0 ? '#7c3aed' : '#6d28d9';
      ctx.beginPath();
      ctx.roundRect(x, y, w, w, 5);
      ctx.fill();
    });
  }, []);

  const startNewGame = useCallback(() => {
    const initialSnake = [
      { x: 8, y: 9 },
      { x: 7, y: 9 },
      { x: 6, y: 9 },
    ];
    snakeRef.current = initialSnake;
    dirRef.current = { x: 1, y: 0 };
    nextDirRef.current = { x: 1, y: 0 };
    foodRef.current = randomFood(initialSnake);
    foodColorRef.current = SPLASH_COLORS[Math.floor(Math.random() * SPLASH_COLORS.length)];
    scoreRef.current = 0;
    countRef.current = 0;
    setScore(0);
    setSplashesCollected(0);
    setGameState('PLAYING');
    drawBoard();
  }, [drawBoard]);

  const steer = useCallback((dx: number, dy: number) => {
    const cur = dirRef.current;
    if (cur.x === -dx && cur.y === -dy) return;
    nextDirRef.current = { x: dx, y: dy };
  }, []);

  useEffect(() => {
    drawBoard();
  }, [drawBoard]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const handleKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') steer(0, -1);
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') steer(0, 1);
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') steer(-1, 0);
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') steer(1, 0);
      else if (e.key === ' ') setGameState('PAUSED');
    };

    window.addEventListener('keydown', handleKey);
    const speedMs = Math.max(78, 148 - Math.floor(countRef.current / 3) * 6);

    const timer = window.setInterval(() => {
      const dir = nextDirRef.current;
      dirRef.current = dir;
      const head = snakeRef.current[0];
      const nx = head.x + dir.x;
      const ny = head.y + dir.y;

      if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
        gameAudio.gameOver(mutedRef.current);
        setGameState('GAME_OVER');
        onFinishScore(scoreRef.current, `${scoreRef.current} pts (${countRef.current} targets)`);
        return;
      }

      const eating = nx === foodRef.current.x && ny === foodRef.current.y;
      const bodyToCheck = eating ? snakeRef.current : snakeRef.current.slice(0, -1);
      if (bodyToCheck.some((seg) => seg.x === nx && seg.y === ny)) {
        gameAudio.gameOver(mutedRef.current);
        setGameState('GAME_OVER');
        onFinishScore(scoreRef.current, `${scoreRef.current} pts (${countRef.current} targets)`);
        return;
      }

      const nextSnake = [{ x: nx, y: ny }, ...snakeRef.current];
      if (!eating) nextSnake.pop();
      snakeRef.current = nextSnake;

      if (eating) {
        scoreRef.current += 10;
        countRef.current += 1;
        setScore(scoreRef.current);
        setSplashesCollected(countRef.current);
        foodRef.current = randomFood(nextSnake);
        foodColorRef.current = SPLASH_COLORS[Math.floor(Math.random() * SPLASH_COLORS.length)];
        gameAudio.pop(mutedRef.current);
      }

      drawBoard();
    }, speedMs);

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearInterval(timer);
    };
  }, [gameState, splashesCollected, drawBoard, steer, onFinishScore]);

  return (
    <div className="space-y-3">
      {/* Unobtrusive Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3.5 py-2.5">
        <div className="flex items-center gap-3 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Score', 'স্কোর')} </span>
            <span className="font-mono font-bold tabular-nums text-zinc-950 dark:text-zinc-50">{score}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Targets', 'টার্গেট')} </span>
            <span className="font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {splashesCollected}
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Best', 'সেরা')} </span>
            <span className="font-mono font-bold tabular-nums">{Math.max(personalBest, score)}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {gameState === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setGameState('PAUSED')}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
            >
              <Pause className="h-3.5 w-3.5" />
              {t('Pause', 'বিরতি')}
            </button>
          )}
          {gameState === 'PAUSED' && (
            <button
              type="button"
              onClick={() => setGameState('PLAYING')}
              className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" />
              {t('Resume', 'চালু')}
            </button>
          )}
          <button
            type="button"
            onClick={startNewGame}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t('Restart', 'পুনরায়')}
          </button>
        </div>
      </div>

      {/* Canvas Arena (supports swipe on mobile & Chrome desktop-site mode) */}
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
          if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return;
          if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? 1 : -1, 0);
          else steer(0, dy > 0 ? 1 : -1);
        }}
        className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] aspect-square rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 touch-none select-none"
      >
        <canvas ref={canvasRef} width={360} height={360} className="w-full h-full block" />

        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-5 text-center text-white space-y-3.5">
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
              {gameState === 'TITLE_MENU'
                ? t('Orbit Snake', 'অরবিট স্নেক')
                : gameState === 'PAUSED'
                  ? t('Game Paused', 'খেলা বিরতিতে')
                  : t('Round Complete', 'রাউন্ড শেষ')}
            </h3>
            <p className="text-xs text-zinc-300 max-w-xs leading-relaxed">
              {gameState === 'GAME_OVER'
                ? t(
                    `Final Score: ${score} points across ${splashesCollected} targets.`,
                    `চূড়ান্ত স্কোর: ${splashesCollected}টি টার্গেটে ${score} পয়েন্ট।`
                  )
                : t(
                    'Use the Arrow Pad, Joystick, Swipes, or Keyboard arrows to collect orbit targets.',
                    'তীর বোতাম, জয়স্টিক বা সোয়াইপ ব্যবহার করে অরবিট টার্গেট সংগ্রহ করুন।'
                  )}
            </p>
            <button
              type="button"
              onClick={gameState === 'PAUSED' ? () => setGameState('PLAYING') : startNewGame}
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4" />
              {gameState === 'PAUSED'
                ? t('Resume Game', 'খেলা চালু করুন')
                : gameState === 'GAME_OVER'
                  ? t('Play Again', 'আবার খেলুন')
                  : t('Start Game', 'খেলা শুরু করুন')}
            </button>
          </div>
        )}
      </div>

      {/* Unified Arrow Pad + Thumb Joystick (identical in Mobile & Chrome Desktop Site mode) */}
      <div className="flex flex-wrap items-center justify-center gap-6 pt-1 select-none">
        {/* Arrow D-Pad */}
        <div className="flex flex-col items-center gap-1.5 touch-manipulation">
          <button
            type="button"
            aria-label="Move Up"
            onPointerDown={(e) => {
              e.preventDefault();
              steer(0, -1);
            }}
            className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Move Left"
              onPointerDown={(e) => {
                e.preventDefault();
                steer(-1, 0);
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Move Down"
              onPointerDown={(e) => {
                e.preventDefault();
                steer(0, 1);
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowDown className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Move Right"
              onPointerDown={(e) => {
                e.preventDefault();
                steer(1, 0);
              }}
              className="h-11 w-14 flex items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 active:bg-violet-600 active:text-white touch-manipulation"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Virtual Thumb Joystick */}
        <div
          aria-label="Virtual steering joystick"
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture(e.pointerId);
            const rect = e.currentTarget.getBoundingClientRect();
            joyOriginRef.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
          }}
          onPointerMove={(e) => {
            if (!joyOriginRef.current) return;
            const dx = e.clientX - joyOriginRef.current.x;
            const dy = e.clientY - joyOriginRef.current.y;
            const dist = Math.hypot(dx, dy);
            const maxR = 26;
            const clampScale = dist > maxR ? maxR / dist : 1;
            setJoyOffset({ x: dx * clampScale, y: dy * clampScale });
            if (dist >= 12) {
              if (Math.abs(dx) > Math.abs(dy)) steer(dx > 0 ? 1 : -1, 0);
              else steer(0, dy > 0 ? 1 : -1);
            }
          }}
          onPointerUp={() => {
            joyOriginRef.current = null;
            setJoyOffset({ x: 0, y: 0 });
          }}
          onPointerCancel={() => {
            joyOriginRef.current = null;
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
