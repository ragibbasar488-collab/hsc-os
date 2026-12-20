import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppLanguage } from '../lib/i18n';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionResultListLike {
  readonly length: number;
  [index: number]: SpeechRecognitionResultLike;
}

interface SpeechRecognitionEventLike extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultListLike;
}

interface SpeechRecognitionErrorEventLike extends Event {
  readonly error: string;
  readonly message?: string;
}

interface SpeechRecognitionInstanceLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: ((this: SpeechRecognitionInstanceLike, ev: Event) => void) | null;
  onend: ((this: SpeechRecognitionInstanceLike, ev: Event) => void) | null;
  onerror: ((this: SpeechRecognitionInstanceLike, ev: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((this: SpeechRecognitionInstanceLike, ev: SpeechRecognitionEventLike) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstanceLike;

export type VoiceSearchLang = 'bn-BD' | 'en-US';

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function cleanVoiceTranscript(raw: string): string {
  return raw
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[।.!?]+$/g, '')
    .trim();
}

export function normalizeSpokenFormulaQuery(raw: string): string {
  let text = cleanVoiceTranscript(raw);
  if (!text) return '';
  text = text
    .replace(/^(?:please\s+)?(?:search\s+for|find\s+(?:the\s+)?formula\s+for|show\s+(?:me\s+)?(?:the\s+)?formula\s+for|show\s+me|lookup|find)\s+/i, '')
    .replace(/\s+(?:formula|equation)$/i, '')
    .replace(/^(?:আমাকে\s+)?(?:খুঁজে\s+দাও|দেখাও)\s+/u, '')
    .replace(/\s+(?:সূত্রটি|সূত্রটা|সূত্র\s+দেখাও|খুঁজে\s+দাও)$/u, '')
    .replace(/\bequals\b/gi, '=')
    .replace(/\bis\s+equal\s+to\b/gi, '=')
    .replace(/\bsquared\b/gi, '²')
    .replace(/\bcubed\b/gi, '³')
    .replace(/\bohms?\s+law\b/gi, 'ohm')
    .replace(/\bnewtons?\s+(?:second|2nd)\s+law\b/gi, 'newton')
    .replace(/\bnewtons?\s+(?:first|1st)\s+law\b/gi, 'newton')
    .replace(/\s+/g, ' ')
    .trim();
  return text || cleanVoiceTranscript(raw);
}

export interface UseVoiceSearchOptions {
  appLang?: AppLanguage;
  normalizeMath?: boolean;
  onTranscript: (text: string, isFinal: boolean) => void;
  onFinalTranscript?: (text: string) => void;
}

export interface UseVoiceSearchResult {
  isSupported: boolean;
  isListening: boolean;
  interimText: string;
  error: string;
  speechLang: VoiceSearchLang;
  setSpeechLang: (lang: VoiceSearchLang) => void;
  toggleSpeechLang: () => void;
  start: () => void;
  stop: () => void;
  toggle: () => void;
  clearError: () => void;
}

export function useVoiceSearch({
  appLang = 'en',
  normalizeMath = false,
  onTranscript,
  onFinalTranscript,
}: UseVoiceSearchOptions): UseVoiceSearchResult {
  const bn = appLang === 'bn';
  const [isSupported] = useState<boolean>(() => Boolean(getSpeechRecognitionCtor()));
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState('');
  const [speechLang, setSpeechLang] = useState<VoiceSearchLang>(
    appLang === 'bn' ? 'bn-BD' : 'en-US'
  );

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const errorTimerRef = useRef<number | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  const onFinalTranscriptRef = useRef(onFinalTranscript);
  const bnRef = useRef(bn);
  const normalizeMathRef = useRef(normalizeMath);

  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  useEffect(() => {
    onFinalTranscriptRef.current = onFinalTranscript;
  }, [onFinalTranscript]);

  useEffect(() => {
    bnRef.current = bn;
  }, [bn]);

  useEffect(() => {
    normalizeMathRef.current = normalizeMath;
  }, [normalizeMath]);

  useEffect(() => {
    setSpeechLang(appLang === 'bn' ? 'bn-BD' : 'en-US');
  }, [appLang]);

  const scheduleErrorClear = useCallback(() => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
    }
    errorTimerRef.current = window.setTimeout(() => {
      setError('');
      errorTimerRef.current = null;
    }, 3600);
  }, []);

  const clearError = useCallback(() => {
    if (errorTimerRef.current !== null) {
      window.clearTimeout(errorTimerRef.current);
      errorTimerRef.current = null;
    }
    setError('');
  }, []);

  const showGentleError = useCallback(
    (msg: string) => {
      setError(msg);
      scheduleErrorClear();
    },
    [scheduleErrorClear]
  );

  const stop = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      try {
        rec.stop();
      } catch {
        // ignore stop errors when already ended
      }
    }
    setIsListening(false);
  }, []);

  const abortQuietly = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      rec.onstart = null;
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      try {
        rec.abort();
      } catch {
        // ignore abort errors
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
    setInterimText('');
  }, []);

  useEffect(() => {
    return () => {
      if (errorTimerRef.current !== null) {
        window.clearTimeout(errorTimerRef.current);
      }
      abortQuietly();
    };
  }, [abortQuietly]);

  const start = useCallback(() => {
    clearError();
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      showGentleError(
        bnRef.current
          ? 'এই ব্রাউজারে ভয়েস সার্চ সাপোর্ট করে না।'
          : 'Voice search is not supported in this browser.'
      );
      return;
    }

    // Abort any lingering session before starting a fresh one.
    abortQuietly();

    try {
      const recognition = new Ctor();
      recognition.lang = speechLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setInterimText('');
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalChunk = '';
        let interimChunk = '';
        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result?.[0]?.transcript || '';
          if (result.isFinal) {
            finalChunk += `${text} `;
          } else {
            interimChunk += `${text} `;
          }
        }
        const transform = normalizeMathRef.current
          ? normalizeSpokenFormulaQuery
          : cleanVoiceTranscript;
        const combined = transform(`${finalChunk} ${interimChunk}`);
        const cleanedFinal = transform(finalChunk);
        const isFinalTurn = Boolean(cleanedFinal && !interimChunk.trim());
        setInterimText(combined);
        if (combined) {
          onTranscriptRef.current(combined, isFinalTurn);
        }
        if (isFinalTurn) {
          onFinalTranscriptRef.current?.(cleanedFinal);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        const code = event.error || '';
        setIsListening(false);
        setInterimText('');
        if (code === 'aborted') return;
        const isBnNow = bnRef.current;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          showGentleError(
            isBnNow
              ? 'মাইক্রোফোনের অনুমতি দিন, তারপর আবার চেষ্টা করুন।'
              : 'Allow microphone permission and try again.'
          );
        } else if (code === 'no-speech') {
          showGentleError(
            isBnNow
              ? 'কোনো কথা শোনা যায়নি — আবার মাইকে ট্যাপ করুন।'
              : 'No speech detected — tap the mic to try again.'
          );
        } else if (code === 'audio-capture') {
          showGentleError(
            isBnNow ? 'মাইক্রোফোন পাওয়া যায়নি।' : 'No microphone was found on this device.'
          );
        } else if (code === 'network') {
          showGentleError(
            isBnNow
              ? 'ইন্টারনেট সংযোগ ছাড়া ভয়েস সার্চ কাজ করছে না।'
              : 'Voice search needs an active internet connection.'
          );
        } else {
          showGentleError(
            isBnNow
              ? 'ভয়েস ইনপুট চালু করা যায়নি। টাইপ করে খুঁজুন।'
              : 'Could not start voice input. You can keep typing.'
          );
        }
      };

      recognition.onend = () => {
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }
        setIsListening(false);
        setInterimText('');
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      showGentleError(
        bnRef.current
          ? 'ভয়েস সার্চ শুরু করা যায়নি।'
          : 'Could not start voice search right now.'
      );
    }
  }, [abortQuietly, clearError, showGentleError, speechLang]);

  const toggle = useCallback(() => {
    if (isListening) {
      stop();
    } else {
      start();
    }
  }, [isListening, start, stop]);

  const toggleSpeechLang = useCallback(() => {
    setSpeechLang((prev) => (prev === 'bn-BD' ? 'en-US' : 'bn-BD'));
  }, []);

  return {
    isSupported,
    isListening,
    interimText,
    error,
    speechLang,
    setSpeechLang,
    toggleSpeechLang,
    start,
    stop,
    toggle,
    clearError,
  };
}
