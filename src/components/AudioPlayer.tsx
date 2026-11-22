import { Pause, Play, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatDuration } from '../lib/api';
import { useResolvedMedia } from './CloudMedia';

interface AudioPlayerProps {
  src: string;
  duration?: number;
  compact?: boolean;
}

export function AudioPlayer({ src, duration = 0, compact = false }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resolvedSrc = useResolvedMedia(src);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(duration);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => setCurrentTime(el.currentTime || 0);
    const onMeta = () => {
      if (Number.isFinite(el.duration) && el.duration > 0) {
        setTotalDuration(el.duration);
      }
    };
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('loadedmetadata', onMeta);
    el.addEventListener('ended', onEnded);
    return () => {
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('loadedmetadata', onMeta);
      el.removeEventListener('ended', onEnded);
    };
  }, [resolvedSrc]);

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el || !resolvedSrc) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const progress = totalDuration > 0 ? Math.min(100, (currentTime / totalDuration) * 100) : 0;

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = audioRef.current;
    if (!el || totalDuration <= 0) return;
    const nextTime = (Number(e.target.value) / 100) * totalDuration;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 ${
        compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
      }`}
    >
      <audio ref={audioRef} src={resolvedSrc || undefined} preload="metadata" />
      <button
        type="button"
        onClick={togglePlay}
        disabled={!resolvedSrc}
        aria-label={playing ? 'Pause voice note' : 'Play voice note'}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600 text-white hover:bg-violet-500 disabled:opacity-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1">
          <span className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300">
            <Volume2 className="h-3.5 w-3.5 text-violet-500" />
            {resolvedSrc ? 'Voice Note' : 'Loading voice...'}
          </span>
          <span className="font-mono tabular-nums">
            {formatDuration(playing ? currentTime : totalDuration)}
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={handleSeek}
          aria-label="Voice note playback progress"
          className="w-full h-1.5 accent-violet-600 cursor-pointer bg-zinc-200 dark:bg-zinc-800 rounded-full"
        />
      </div>
    </div>
  );
}
