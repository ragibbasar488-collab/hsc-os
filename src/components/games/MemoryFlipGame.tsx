import {
  Atom,
  BookOpen,
  Compass,
  Crown,
  Flame,
  GraduationCap,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { gameAudio } from '../../lib/gameAudio';
import { tLabel, type AppLanguage } from '../../lib/i18n';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface MemoryCard {
  uid: number;
  pairId: number;
  labelEn: string;
  labelBn: string;
  flipped: boolean;
  matched: boolean;
}

interface MemoryFlipGameProps {
  muted: boolean;
  personalBest: number;
  lang?: AppLanguage;
  onFinishScore: (score: number, metricLabel: string) => void;
}

const PAIR_DEFS = [
  { labelEn: 'Notes', labelBn: 'নোটস', Icon: BookOpen },
  { labelEn: 'Science', labelBn: 'বিজ্ঞান', Icon: Atom },
  { labelEn: 'Ideas', labelBn: 'ধারণা', Icon: Lightbulb },
  { labelEn: 'Compass', labelBn: 'দিকনির্দেশ', Icon: Compass },
  { labelEn: 'HSC', labelBn: 'HSC', Icon: GraduationCap },
  { labelEn: 'Rank #1', labelBn: 'প্রথম স্থান', Icon: Crown },
  { labelEn: 'Focus', labelBn: 'মনোযোগ', Icon: Sparkles },
  { labelEn: 'Streak', labelBn: 'ধারাবাহিক', Icon: Flame },
];

function createDeck(): MemoryCard[] {
  const cards: MemoryCard[] = [];
  PAIR_DEFS.forEach((def, idx) => {
    cards.push({
      uid: idx * 2,
      pairId: idx,
      labelEn: def.labelEn,
      labelBn: def.labelBn,
      flipped: false,
      matched: false,
    });
    cards.push({
      uid: idx * 2 + 1,
      pairId: idx,
      labelEn: def.labelEn,
      labelBn: def.labelBn,
      flipped: false,
      matched: false,
    });
  });
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export function MemoryFlipGame({
  muted,
  personalBest,
  lang = 'en',
  onFinishScore,
}: MemoryFlipGameProps) {
  const t = (en: string, bn: string) => tLabel(lang, en, bn);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [cards, setCards] = useState<MemoryCard[]>(() => createDeck());
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);
  const [locked, setLocked] = useState(false);

  const startNewGame = useCallback(() => {
    setCards(createDeck());
    setSelected([]);
    setMoves(0);
    setElapsedSec(0);
    setLastPoints(0);
    setLocked(false);
    setGameState('PLAYING');
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [gameState]);

  const handleFlip = (index: number) => {
    if (gameState !== 'PLAYING' || locked) return;
    const target = cards[index];
    if (!target || target.flipped || target.matched) return;

    gameAudio.slide(muted);
    const updated = cards.map((c, idx) => (idx === index ? { ...c, flipped: true } : c));
    setCards(updated);

    const nextSelected = [...selected, index];
    setSelected(nextSelected);

    if (nextSelected.length === 2) {
      const [i1, i2] = nextSelected;
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setLocked(true);

      if (updated[i1].pairId === updated[i2].pairId) {
        gameAudio.match(muted);
        window.setTimeout(() => {
          const matchedDeck = updated.map((c, idx) =>
            idx === i1 || idx === i2 ? { ...c, matched: true } : c
          );
          setCards(matchedDeck);
          setSelected([]);
          setLocked(false);

          if (matchedDeck.every((c) => c.matched)) {
            const pts = Math.max(100, 1200 - nextMoves * 25 - elapsedSec * 3);
            setLastPoints(pts);
            setGameState('GAME_OVER');
            gameAudio.win(muted);
            onFinishScore(pts, `${nextMoves} moves · ${elapsedSec}s`);
          }
        }, 220);
      } else {
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c, idx) => (idx === i1 || idx === i2 ? { ...c, flipped: false } : c))
          );
          setSelected([]);
          setLocked(false);
        }, 620);
      }
    }
  };

  const matchedPairs = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-3">
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Pairs', 'জোড়া')} </span>
            <span className="font-mono font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {matchedPairs}/8
            </span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Moves', 'চাল')} </span>
            <span className="font-mono font-bold tabular-nums">{moves}</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Time', 'সময়')} </span>
            <span className="font-mono font-bold tabular-nums">{elapsedSec}s</span>
          </div>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">·</span>
          <div>
            <span className="text-zinc-500 dark:text-zinc-400">{t('Best', 'সেরা')} </span>
            <span className="font-mono font-bold tabular-nums">{Math.max(personalBest, lastPoints)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={startNewGame}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t('Shuffle', 'নতুন করে')}
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[400px] aspect-square">
        <div className="grid grid-cols-4 gap-2.5 h-full">
          {cards.map((card, idx) => {
            const revealed = card.flipped || card.matched;
            const DefIcon = PAIR_DEFS[card.pairId].Icon;
            const cardLabel = lang === 'bn' ? card.labelBn : card.labelEn;
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(idx)}
                disabled={revealed || locked || gameState !== 'PLAYING'}
                aria-label={revealed ? cardLabel : `Memory card ${idx + 1}`}
                className={`rounded-2xl border flex flex-col items-center justify-center gap-1 p-2 transition-transform duration-150 ${
                  card.matched
                    ? 'border-violet-500 bg-violet-600 text-white'
                    : revealed
                      ? 'border-violet-400 bg-white dark:bg-zinc-900 text-violet-600 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 hover:border-violet-500 text-zinc-400'
                }`}
              >
                {revealed ? (
                  <>
                    <DefIcon className="h-6 w-6" />
                    <span className="text-[10px] font-medium truncate max-w-full">{cardLabel}</span>
                  </>
                ) : (
                  <span className="font-display font-bold text-xs text-zinc-400 dark:text-zinc-600">HSC</span>
                )}
              </button>
            );
          })}
        </div>

        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 rounded-2xl bg-zinc-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center text-white space-y-4">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              {gameState === 'TITLE_MENU'
                ? t('Memory Match', 'মেমোরি ম্যাচ')
                : t('All 8 Pairs Matched', 'সব ৮টি জোড়া মিলেছে')}
            </h3>
            <p className="text-xs text-zinc-300 max-w-xs leading-relaxed">
              {gameState === 'GAME_OVER'
                ? t(
                    `Scored ${lastPoints} pts in ${moves} moves and ${elapsedSec}s.`,
                    `${moves} চালে ও ${elapsedSec} সেকেন্ডে ${lastPoints} পয়েন্ট পেয়েছেন।`
                  )
                : t(
                    'Flip cards two at a time to match all 8 study icons in as few moves and seconds as possible.',
                    'একসাথে দুটি করে কার্ড উল্টে সবচেয়ে কম চালে সব ৮টি স্টাডি আইকন জোড়া মেলান।'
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
    </div>
  );
}
