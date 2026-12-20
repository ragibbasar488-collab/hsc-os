import { Mic, MicOff, Square } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import type { AppLanguage } from '../lib/i18n';

interface VoiceSearchButtonProps {
  appLang?: AppLanguage;
  onTranscript: (text: string, isFinal: boolean) => void;
  onFinalTranscript?: (text: string) => void;
  normalizeMath?: boolean;
  triggerTick?: number;
  size?: 'sm' | 'md';
  showLangChip?: boolean;
  className?: string;
}

export function VoiceSearchButton({
  appLang = 'en',
  onTranscript,
  onFinalTranscript,
  normalizeMath = false,
  triggerTick = 0,
  size = 'sm',
  showLangChip = false,
  className = '',
}: VoiceSearchButtonProps) {
  const bn = appLang === 'bn';
  const voice = useVoiceSearch({
    appLang,
    normalizeMath,
    onTranscript,
    onFinalTranscript,
  });
  const lastTickRef = useRef(0);

  useEffect(() => {
    if (triggerTick > 0 && triggerTick !== lastTickRef.current) {
      lastTickRef.current = triggerTick;
      voice.toggle();
    }
  }, [triggerTick, voice]);

  if (!voice.isSupported) {
    return (
      <span
        title={
          bn
            ? 'এই ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না'
            : 'Voice search is unavailable in this browser'
        }
        className={`inline-flex items-center justify-center rounded-lg text-zinc-300 dark:text-zinc-600 cursor-not-allowed ${
          size === 'md' ? 'h-8 w-8' : 'h-7 w-7'
        } ${className}`}
        aria-label={
          bn ? 'ভয়েস সার্চ সাপোর্ট করে না' : 'Voice search unavailable'
        }
      >
        <MicOff className="h-3.5 w-3.5" />
      </span>
    );
  }

  const label = voice.isListening
    ? bn
      ? 'ভয়েস সার্চ বন্ধ করুন'
      : 'Stop voice search'
    : bn
      ? `ভয়েস সার্চ (${voice.speechLang === 'bn-BD' ? 'বাংলা' : 'EN'})`
      : `Voice search (${voice.speechLang === 'bn-BD' ? 'BN' : 'EN'})`;

  return (
    <div className={`relative inline-flex items-center gap-1 ${className}`}>
      {showLangChip && !voice.isListening && (
        <button
          type="button"
          onClick={voice.toggleSpeechLang}
          title={
            bn
              ? 'ভয়েস ভাষা পরিবর্তন করুন (বাংলা / English)'
              : 'Switch voice recognition language (EN / BN)'
          }
          className="rounded-md px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-zinc-500 hover:bg-zinc-200/80 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
        >
          {voice.speechLang === 'bn-BD' ? 'BN' : 'EN'}
        </button>
      )}

      <button
        type="button"
        onClick={voice.toggle}
        aria-label={label}
        aria-pressed={voice.isListening}
        title={label}
        className={`relative inline-flex items-center justify-center rounded-lg transition-all cursor-pointer ${
          size === 'md' ? 'h-8 w-8' : 'h-7 w-7'
        } ${
          voice.isListening
            ? 'bg-rose-500 text-white shadow-sm shadow-rose-500/40'
            : 'text-zinc-500 hover:text-violet-600 dark:hover:text-violet-300 hover:bg-violet-500/10'
        }`}
      >
        {voice.isListening && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-lg bg-rose-500/50 animate-ping"
          />
        )}
        {voice.isListening ? (
          <Square className="relative h-3 w-3 fill-current" />
        ) : (
          <Mic className="relative h-3.5 w-3.5" />
        )}
      </button>

      {(voice.isListening || voice.error) && (
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none absolute right-0 top-full z-40 mt-1.5 w-max max-w-[260px] rounded-xl border px-2.5 py-1.5 text-[11px] font-medium shadow-lg backdrop-blur-sm ${
            voice.error
              ? 'border-amber-300/80 dark:border-amber-700/70 bg-amber-50/95 dark:bg-amber-950/95 text-amber-900 dark:text-amber-100'
              : 'border-rose-300/70 dark:border-rose-800/70 bg-white/95 dark:bg-zinc-950/95 text-zinc-800 dark:text-zinc-100'
          }`}
        >
          {voice.error ? (
            <span>{voice.error}</span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
                <span className="w-0.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span className="w-0.5 h-3 rounded-full bg-rose-500 animate-pulse [animation-delay:120ms]" />
                <span className="w-0.5 h-2 rounded-full bg-rose-500 animate-pulse [animation-delay:240ms]" />
              </span>
              <span className="truncate">
                {voice.interimText
                  ? `“${voice.interimText}”`
                  : bn
                    ? `শুনছি (${voice.speechLang === 'bn-BD' ? 'বাংলা' : 'EN'})...`
                    : `Listening (${voice.speechLang === 'bn-BD' ? 'BN' : 'EN'})...`}
              </span>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
