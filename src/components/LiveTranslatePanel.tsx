import {
  Headphones,
  Languages,
  Loader2,
  Mic,
  MicOff,
  Send,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  base64Pcm24kToFloat32,
  createAudioContextSafe,
  downsampleBuffer,
  floatTo16BitPcmBase64,
} from '../lib/pcmAudio';
import { resolveWsUrl } from '../lib/runtimeOrigin';
import { generateAiTts, getFreshIdToken, translateAiContentSql } from '../lib/studyApi';

interface LiveTranslatePanelProps {
  lang: AppLanguage;
}

interface TranslateTranscriptEntry {
  id: string;
  role: 'source' | 'translated';
  text: string;
  closed?: boolean;
}

const TARGET_LANGUAGES = [
  { code: 'bn', en: 'Bangla (বাংলা)', bn: 'বাংলা (Bangla)' },
  { code: 'en', en: 'English', bn: 'ইংরেজি (English)' },
  { code: 'ar', en: 'Arabic (العربية)', bn: 'আরবি (Arabic)' },
  { code: 'hi', en: 'Hindi (हिन्दी)', bn: 'হিন্দি (Hindi)' },
  { code: 'ur', en: 'Urdu (اردو)', bn: 'উর্দু (Urdu)' },
  { code: 'ja', en: 'Japanese (日本語)', bn: 'জাপানি (Japanese)' },
  { code: 'ko', en: 'Korean (한국어)', bn: 'কোরিয়ান (Korean)' },
  { code: 'zh', en: 'Chinese (中文)', bn: 'চাইনিজ (Chinese)' },
  { code: 'es', en: 'Spanish (Español)', bn: 'স্প্যানিশ (Spanish)' },
  { code: 'fr', en: 'French (Français)', bn: 'ফরাসি (French)' },
  { code: 'de', en: 'German (Deutsch)', bn: 'জার্মান (German)' },
];

export function LiveTranslatePanel({ lang }: LiveTranslatePanelProps) {
  const t = (en: string, bnText: string) => tLabel(lang, en, bnText);
  const [targetLang, setTargetLang] = useState<string>(() => (lang === 'bn' ? 'en' : 'bn'));
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live'>('idle');
  const [error, setError] = useState('');
  const [muted, setMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [duplexMode, setDuplexMode] = useState<'speaker' | 'headphones'>('speaker');
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [entries, setEntries] = useState<TranslateTranscriptEntry[]>([]);
  const [quickText, setQuickText] = useState('');
  const [quickSending, setQuickSending] = useState(false);
  const [speakingEntryId, setSpeakingEntryId] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const outputSinkRef = useRef<AudioNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const zeroGainRef = useRef<GainNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const activeRef = useRef(false);
  const mutedRef = useRef(false);
  const duplexModeRef = useRef<'speaker' | 'headphones'>('speaker');
  const explicitErrRef = useRef(false);
  const aiSpeakingUntilRef = useRef<number>(0);
  const lastMicSpeechAtRef = useRef<number>(0);
  const wasSendingRef = useRef<boolean>(false);
  const preRollQueueRef = useRef<string[]>([]);
  const playbackResetTimerRef = useRef<number | null>(null);
  const ttsAudioRef = useRef<HTMLAudioElement | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    duplexModeRef.current = duplexMode;
  }, [duplexMode]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [entries]);

  const appendMergedTranscript = useCallback(
    (role: 'source' | 'translated', chunk: string) => {
      const clean = chunk;
      if (!clean) return;
      setEntries((prev) => {
        const nextList =
          role === 'translated'
            ? prev.map((item) =>
                item.role === 'source' && !item.closed ? { ...item, closed: true } : item
              )
            : [...prev];

        let targetIdx = -1;
        for (let i = nextList.length - 1; i >= 0; i--) {
          if (nextList[i].role === role && !nextList[i].closed) {
            targetIdx = i;
            break;
          }
          if (nextList[i].role !== role && !nextList[i].closed && role === 'source') {
            break;
          }
        }

        if (targetIdx !== -1) {
          const current = nextList[targetIdx];
          const needsSpace =
            current.text.length > 0 &&
            !/[\s\n]$/.test(current.text) &&
            !/^[\s.,!?;:\n]/.test(clean);
          const merged = {
            ...current,
            text: `${current.text}${needsSpace ? ' ' : ''}${clean.trimStart()}`,
          };
          const updated = [...nextList];
          updated[targetIdx] = merged;
          return updated;
        }

        return [
          ...nextList.slice(-30),
          {
            id: `${role}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            role,
            text: clean.trimStart(),
            closed: false,
          },
        ];
      });
    },
    []
  );

  const stopSession = useCallback(() => {
    activeRef.current = false;
    wasSendingRef.current = false;
    preRollQueueRef.current = [];
    setStatus('idle');
    setMicLevel(0);
    setAiSpeaking(false);
    aiSpeakingUntilRef.current = 0;
    lastMicSpeechAtRef.current = 0;

    if (playbackResetTimerRef.current !== null) {
      window.clearTimeout(playbackResetTimerRef.current);
      playbackResetTimerRef.current = null;
    }

    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;

    try {
      processorRef.current?.disconnect();
    } catch {
      // ignore
    }
    processorRef.current = null;

    try {
      zeroGainRef.current?.disconnect();
    } catch {
      // ignore
    }
    zeroGainRef.current = null;

    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach((tr) => tr.stop());
      micStreamRef.current = null;
    }

    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }

    void inputCtxRef.current?.close().catch(() => {});
    inputCtxRef.current = null;
    outputSinkRef.current = null;
    void outputCtxRef.current?.close().catch(() => {});
    outputCtxRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      stopSession();
      if (ttsAudioRef.current) {
        ttsAudioRef.current.pause();
        ttsAudioRef.current = null;
      }
    };
  }, [stopSession]);

  const schedulePlayback = useCallback((base64Pcm: string, sampleRate = 24000) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
    const samples = base64Pcm24kToFloat32(base64Pcm);
    if (samples.length === 0) return;

    const now = ctx.currentTime;
    const isFreshBurst = nextStartTimeRef.current <= now + 0.004;
    if (isFreshBurst && samples.length > 48) {
      const rampSamples = Math.min(48, samples.length);
      for (let i = 0; i < rampSamples; i++) {
        samples[i] *= i / rampSamples;
      }
    }

    const safeRate = Number.isFinite(sampleRate) && sampleRate >= 8000 ? sampleRate : 24000;
    const buffer = ctx.createBuffer(1, samples.length, safeRate);
    buffer.getChannelData(0).set(samples);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(outputSinkRef.current ?? ctx.destination);

    const startAt = isFreshBurst ? now + 0.05 : nextStartTimeRef.current;
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;

    const remainingPlaybackMs = Math.min(
      8000,
      Math.max(0, nextStartTimeRef.current - ctx.currentTime) * 1000
    );
    aiSpeakingUntilRef.current = Math.max(
      aiSpeakingUntilRef.current,
      Date.now() + remainingPlaybackMs
    );
    setAiSpeaking(true);
    activeSourcesRef.current.add(src);

    if (playbackResetTimerRef.current !== null) {
      window.clearTimeout(playbackResetTimerRef.current);
    }
    playbackResetTimerRef.current = window.setTimeout(() => {
      if (Date.now() >= aiSpeakingUntilRef.current && activeSourcesRef.current.size === 0) {
        setAiSpeaking(false);
      }
    }, remainingPlaybackMs + 350);

    src.onended = () => {
      activeSourcesRef.current.delete(src);
      if (activeSourcesRef.current.size === 0 && Date.now() >= aiSpeakingUntilRef.current - 50) {
        setAiSpeaking(false);
      }
    };
  }, []);

  const interruptPlayback = useCallback(() => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // ignore
      }
    });
    activeSourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    aiSpeakingUntilRef.current = 0;
    lastMicSpeechAtRef.current = Date.now();
    setAiSpeaking(false);
  }, []);

  const startSession = async () => {
    stopSession();
    explicitErrRef.current = false;
    setError('');
    setMuted(false);
    mutedRef.current = false;
    setStatus('connecting');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          t(
            'Microphone access is not supported here. You can still use quick text translation below.',
            'এখানে মাইক্রোফোন সমর্থিত নয়। নিচের টেক্সট অনুবাদ বক্স ব্যবহার করতে পারেন।'
          )
        );
      }

      // Create AudioContexts synchronously inside click gesture so WebView/Safari/Chrome never blocks playback
      const inputCtx = createAudioContextSafe(16000);
      // Native hardware sample rate output AudioContext lets Web Audio cleanly resample 24kHz PCM without crackling
      const outputCtx = new AudioContext();
      void inputCtx.resume().catch(() => {});
      void outputCtx.resume().catch(() => {});

      const outGain = outputCtx.createGain();
      outGain.gain.value = 1.12;
      const compressor = outputCtx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.15;
      outGain.connect(compressor);
      compressor.connect(outputCtx.destination);
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;
      outputSinkRef.current = outGain;

      const token = await getFreshIdToken();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      micStreamRef.current = stream;

      const wsUrl = resolveWsUrl(
        `/ws/translate?token=${encodeURIComponent(token)}&targetLang=${encodeURIComponent(targetLang)}`
      );
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      let readyReceived = false;

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data as string) as {
            ready?: boolean;
            audio?: string;
            sampleRate?: number;
            inputTranscript?: string;
            outputTranscript?: string;
            interrupted?: boolean;
            turnComplete?: boolean;
            error?: string;
          };

          if (data.error) {
            explicitErrRef.current = true;
            setError(data.error);
            stopSession();
            return;
          }

          if (data.ready) {
            readyReceived = true;
            activeRef.current = true;
            setStatus('live');

            const sourceNode = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            const zeroGain = inputCtx.createGain();
            zeroGain.gain.value = 0;

            processor.onaudioprocess = (audioEvt) => {
              if (!activeRef.current || ws.readyState !== WebSocket.OPEN) return;
              if (mutedRef.current) {
                setMicLevel(0);
                if (wasSendingRef.current) {
                  wasSendingRef.current = false;
                  ws.send(JSON.stringify({ audioStreamEnd: true }));
                }
                lastMicSpeechAtRef.current = 0;
                preRollQueueRef.current = [];
                return;
              }

              const nowMs = Date.now();
              const playbackGuardActive =
                duplexModeRef.current === 'speaker' &&
                (activeSourcesRef.current.size > 0 || nowMs < aiSpeakingUntilRef.current + 450);
              if (playbackGuardActive) {
                setMicLevel(0);
                lastMicSpeechAtRef.current = 0;
                preRollQueueRef.current = [];
                return;
              }

              const raw = audioEvt.inputBuffer.getChannelData(0);

              let sumSq = 0;
              for (let i = 0; i < raw.length; i += 8) {
                sumSq += raw[i] * raw[i];
              }
              const rms = Math.sqrt(sumSq / Math.max(1, raw.length / 8));
              setMicLevel(Math.min(100, Math.round(rms * 420)));

              const downsampled = downsampleBuffer(raw, inputCtx.sampleRate, 16000);
              const b64 = floatTo16BitPcmBase64(downsampled);

              const speechThreshold = activeSourcesRef.current.size > 0 ? 0.012 : 0.0016;
              if (rms > speechThreshold) {
                lastMicSpeechAtRef.current = nowMs;
              }

              const withinHangover =
                lastMicSpeechAtRef.current > 0 && nowMs - lastMicSpeechAtRef.current <= 1400;

              if (withinHangover) {
                if (!wasSendingRef.current && preRollQueueRef.current.length > 0) {
                  for (const preFrame of preRollQueueRef.current) {
                    ws.send(JSON.stringify({ audio: preFrame }));
                  }
                  preRollQueueRef.current = [];
                }
                wasSendingRef.current = true;
                ws.send(JSON.stringify({ audio: b64 }));
              } else {
                if (wasSendingRef.current) {
                  wasSendingRef.current = false;
                  ws.send(JSON.stringify({ audioStreamEnd: true }));
                }
                preRollQueueRef.current.push(b64);
                if (preRollQueueRef.current.length > 3) {
                  preRollQueueRef.current.shift();
                }
              }
            };

            sourceNode.connect(processor);
            processor.connect(zeroGain);
            zeroGain.connect(inputCtx.destination);
            processorRef.current = processor;
            zeroGainRef.current = zeroGain;
            return;
          }

          if (data.interrupted) {
            activeSourcesRef.current.forEach((src) => {
              try {
                src.stop();
              } catch {
                // ignore
              }
            });
            activeSourcesRef.current.clear();
            nextStartTimeRef.current = 0;
            aiSpeakingUntilRef.current = 0;
            setAiSpeaking(false);
          }

          if (data.audio) {
            schedulePlayback(data.audio, data.sampleRate || 24000);
          }

          if (data.inputTranscript) {
            appendMergedTranscript('source', data.inputTranscript);
          }

          if (data.outputTranscript) {
            appendMergedTranscript('translated', data.outputTranscript);
          }

          if (data.turnComplete) {
            setEntries((prev) =>
              prev.map((item) => (!item.closed ? { ...item, closed: true } : item))
            );
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onerror = () => {
        if (!explicitErrRef.current) {
          setError(
            t(
              'Live speech translation connection failed. Please try again or use quick text translation below.',
              'লাইভ স্পিচ অনুবাদ সংযোগ ব্যর্থ হয়েছে। আবার চেষ্টা করুন অথবা নিচের টেক্সট অনুবাদ ব্যবহার করুন।'
            )
          );
        }
        stopSession();
      };

      ws.onclose = () => {
        if (!readyReceived && !explicitErrRef.current) {
          setError(
            t(
              'Live translation session closed before starting. Check your network and try again.',
              'শুরু হওয়ার আগেই লাইভ অনুবাদ সংযোগ বিচ্ছিন্ন হয়েছে। ইন্টারনেট যাচাই করে আবার চেষ্টা করুন।'
            )
          );
        }
        if (activeRef.current) {
          stopSession();
        } else {
          setStatus('idle');
        }
      };
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start microphone translation.');
      stopSession();
    }
  };

  const handleQuickTextTranslate = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = quickText.trim();
    if (!cleaned || quickSending) return;
    setQuickSending(true);
    setError('');
    const targetMode: 'en' | 'bn' = targetLang === 'bn' ? 'bn' : 'en';
    const srcId = `${Date.now()}_qsrc`;
    const trId = `${Date.now()}_qtr`;
    setEntries((prev) => [
      ...prev.slice(-28),
      { id: srcId, role: 'source', text: cleaned, closed: true },
    ]);
    setQuickText('');
    try {
      const res = await translateAiContentSql({
        text: cleaned,
        targetLang: targetMode,
      });
      setEntries((prev) => [
        ...prev.slice(-28),
        { id: trId, role: 'translated', text: res.translatedText, closed: true },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : t('Text translation could not finish right now.', 'এই মুহূর্তে অনুবাদ সম্পন্ন করা যায়নি।')
      );
    } finally {
      setQuickSending(false);
    }
  };

  const handleReadTranslatedAloud = async (entry: TranslateTranscriptEntry) => {
    if (speakingEntryId === entry.id) {
      if (ttsAudioRef.current) {
        ttsAudioRef.current.pause();
        ttsAudioRef.current = null;
      }
      setSpeakingEntryId(null);
      return;
    }
    setSpeakingEntryId(entry.id);
    try {
      const res = await generateAiTts({ text: entry.text.slice(0, 1200), voiceName: 'Kore' });
      if (ttsAudioRef.current) {
        ttsAudioRef.current.pause();
      }
      const audio = new Audio(res.audioDataUrl);
      ttsAudioRef.current = audio;
      audio.onended = () => setSpeakingEntryId(null);
      audio.onerror = () => setSpeakingEntryId(null);
      await audio.play();
    } catch {
      setSpeakingEntryId(null);
    }
  };

  const targetMeta = TARGET_LANGUAGES.find((item) => item.code === targetLang);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <Languages className="h-4 w-4 text-cyan-500" />
          <h3 className="font-display text-base font-bold">
            {t('Live Speech-to-Speech Translator', 'লাইভ ভয়েস-টু-ভয়েস অনুবাদক')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t(
            'Speak naturally into your mic in any language and hear instant spoken translation with live dual captions — ideal for bilingual HSC study lectures and pronunciation.',
            'মাইক্রোফোনে যেকোনো ভাষায় বলুন এবং সাথে সাথে নির্বাচিত ভাষায় কণ্ঠ ও লিখিত অনুবাদ শুনুন ও দেখুন।'
          )}
        </p>

        <label className="block space-y-1 text-xs">
          <span className="font-medium">{t('Translate Speech Into', 'অনুবাদের লক্ষ্য ভাষা')}</span>
          <select
            value={targetLang}
            disabled={status !== 'idle'}
            onChange={(e) => setTargetLang(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
          >
            {TARGET_LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {lang === 'bn' ? l.bn : l.en}
              </option>
            ))}
          </select>
        </label>

        <div className="space-y-1.5 text-xs">
          <span className="font-medium block">
            {t('Audio Environment (Echo Guard)', 'অডিও পরিবেশ (ইকো গার্ড)')}
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setDuplexMode('speaker')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                duplexMode === 'speaker'
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5" />
              {t('Speaker Safe', 'স্পিকার সেফ')}
            </button>
            <button
              type="button"
              onClick={() => setDuplexMode('headphones')}
              className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                duplexMode === 'headphones'
                  ? 'border-cyan-500 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              {t('Earphones (Duplex)', 'হেডফোন')}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          {status === 'idle' ? (
            <button
              type="button"
              onClick={() => void startSession()}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Mic className="h-4 w-4" />
              {t('Start Live Translator', 'লাইভ অনুবাদ শুরু করুন')}
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={status !== 'live'}
                onClick={() => setMuted((m) => !m)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                  muted
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                    : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                }`}
              >
                {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-emerald-500" />}
                {muted ? t('Unmute', 'আনমিউট') : t('Mute', 'মিউট')}
              </button>
              {aiSpeaking && (
                <button
                  type="button"
                  onClick={interruptPlayback}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-500/10 px-3 py-2.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  {t('Interrupt & Speak', 'থামিয়ে বলুন')}
                </button>
              )}
              <button
                type="button"
                onClick={stopSession}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <Square className="h-3.5 w-3.5" />
                {status === 'connecting'
                  ? t('Connecting...', 'সংযোগ হচ্ছে...')
                  : t('Stop Translator', 'অনুবাদ থামান')}
              </button>
            </>
          )}
        </div>

        {status === 'live' && (
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>{t('Mic Level', 'মাইক ইনপুট')}</span>
              <span>
                {muted
                  ? t('MUTED', 'মিউট')
                  : aiSpeaking && duplexMode === 'speaker'
                  ? t('AI SPEAKING · ECHO GUARD', 'AI বলছে · ইকো গার্ড')
                  : `${micLevel}%`}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full bg-cyan-500 transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${micLevel / 100})` }}
              />
            </div>
          </div>
        )}

        <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5 text-cyan-500" />
            {targetMeta ? (lang === 'bn' ? targetMeta.bn : targetMeta.en) : targetLang}
          </span>
          <span>16kHz In / 24kHz Out</span>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[460px]">
        <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between">
          <span className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
            {t('Live Translation Transcript', 'তাৎক্ষণিক অনুবাদ ও মূল কথা')}
          </span>
          <button
            type="button"
            onClick={() => setEntries([])}
            className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t('Clear', 'মুছুন')}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
          {entries.length === 0 ? (
            <div className="h-full flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto">
              {t(
                'Press "Start Live Translator" and speak clearly, or type any sentence below to translate silently.',
                '"লাইভ অনুবাদ শুরু করুন" বাটনে ক্লিক করে কথা বলুন, অথবা নিচে লিখে সাথে সাথে অনুবাদ করুন।'
              )}
            </div>
          ) : (
            entries.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  item.role === 'source'
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 ml-8 border border-zinc-200 dark:border-zinc-800'
                    : 'bg-cyan-50 dark:bg-cyan-950/35 text-zinc-900 dark:text-zinc-100 mr-8 border border-cyan-200 dark:border-cyan-800/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                    {item.role === 'source'
                      ? t('Spoken / Input', 'মূল বক্তব্য')
                      : t('Translated Output', 'অনূদিত ফলাফল')}
                  </span>
                  {item.role === 'translated' && item.text.trim() && (
                    <button
                      type="button"
                      onClick={() => void handleReadTranslatedAloud(item)}
                      title={t('Listen', 'শুনুন')}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan-700 dark:text-cyan-300 hover:underline"
                    >
                      <Volume2 className="h-3 w-3" />
                      {speakingEntryId === item.id ? t('Stop', 'থামান') : t('Listen', 'শুনুন')}
                    </button>
                  )}
                </div>
                <p className="whitespace-pre-wrap">{item.text}</p>
              </div>
            ))
          )}
          <div ref={listEndRef} />
        </div>

        {(targetLang === 'en' || targetLang === 'bn') && (
          <form
            onSubmit={handleQuickTextTranslate}
            className="border-t border-zinc-200 dark:border-zinc-800 p-2.5 flex items-center gap-2 bg-zinc-50/70 dark:bg-zinc-900/40"
          >
            <input
              type="text"
              value={quickText}
              onChange={(e) => setQuickText(e.target.value)}
              placeholder={t(
                'Quick silent text translate (e.g. HSC term or sentence)...',
                'লিখে অনুবাদ করুন (নীরব পরিবেশের জন্য)...'
              )}
              className="flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              type="submit"
              disabled={!quickText.trim() || quickSending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 px-3 py-2 text-xs font-semibold text-white"
            >
              {quickSending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>{t('Translate', 'অনুবাদ')}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
