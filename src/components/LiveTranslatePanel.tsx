import { Headphones, Languages, Mic, MicOff, Square, Trash2, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  base64Pcm24kToFloat32,
  createAudioContextSafe,
  downsampleBuffer,
  floatTo16BitPcmBase64,
} from '../lib/pcmAudio';
import { getFreshIdToken } from '../lib/studyApi';

interface LiveTranslatePanelProps {
  lang: AppLanguage;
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
  const [entries, setEntries] = useState<
    Array<{ id: string; role: 'source' | 'translated'; text: string; closed?: boolean }>
  >([]);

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

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    duplexModeRef.current = duplexMode;
  }, [duplexMode]);

  const stopSession = useCallback(() => {
    activeRef.current = false;
    setStatus('idle');
    setMicLevel(0);
    setAiSpeaking(false);
    aiSpeakingUntilRef.current = 0;
    lastMicSpeechAtRef.current = 0;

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

  useEffect(() => stopSession, [stopSession]);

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

    const startAt = isFreshBurst ? now + 0.08 : nextStartTimeRef.current;
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    const remainingPlaybackMs = Math.max(0, nextStartTimeRef.current - ctx.currentTime) * 1000;
    aiSpeakingUntilRef.current = Math.max(aiSpeakingUntilRef.current, Date.now() + remainingPlaybackMs);
    setAiSpeaking(true);
    activeSourcesRef.current.add(src);
    src.onended = () => {
      activeSourcesRef.current.delete(src);
      if (activeSourcesRef.current.size === 0) {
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
            'Microphone access is not supported in this browser.',
            'এই ব্রাউজারে মাইক্রোফোন ব্যবহারের সুবিধা সমর্থিত নয়।'
          )
        );
      }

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

      const inputCtx = createAudioContextSafe(16000);
      await inputCtx.resume();
      inputCtxRef.current = inputCtx;

      const outputCtx = createAudioContextSafe(24000);
      await outputCtx.resume();
      const outGain = outputCtx.createGain();
      outGain.gain.value = 1;
      outGain.connect(outputCtx.destination);
      outputSinkRef.current = outGain;
      outputCtxRef.current = outputCtx;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${proto}//${window.location.host}/ws/translate?token=${encodeURIComponent(
        token
      )}&targetLang=${encodeURIComponent(targetLang)}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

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
            activeRef.current = true;
            setStatus('live');

            const sourceNode = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(2048, 1, 1);
            const zeroGain = inputCtx.createGain();
            zeroGain.gain.value = 0;

            processor.onaudioprocess = (audioEvt) => {
              if (!activeRef.current || ws.readyState !== WebSocket.OPEN) return;
              if (mutedRef.current) {
                setMicLevel(0);
                lastMicSpeechAtRef.current = 0;
                return;
              }

              const nowMs = Date.now();
              const playbackGuardActive =
                duplexModeRef.current === 'speaker' &&
                (activeSourcesRef.current.size > 0 || nowMs < aiSpeakingUntilRef.current + 800);
              if (playbackGuardActive) {
                setMicLevel(0);
                lastMicSpeechAtRef.current = 0;
                return;
              }

              const raw = audioEvt.inputBuffer.getChannelData(0);

              let sumSq = 0;
              for (let i = 0; i < raw.length; i += 4) {
                sumSq += raw[i] * raw[i];
              }
              const rms = Math.sqrt(sumSq / Math.max(1, raw.length / 4));
              setMicLevel(Math.min(100, Math.round(rms * 420)));

              const speechThreshold = activeSourcesRef.current.size > 0 ? 0.015 : 0.003;
              if (rms > speechThreshold) {
                lastMicSpeechAtRef.current = nowMs;
              }
              if (nowMs - lastMicSpeechAtRef.current > 850) {
                return;
              }

              const downsampled = downsampleBuffer(raw, inputCtx.sampleRate, 16000);
              const b64 = floatTo16BitPcmBase64(downsampled);
              ws.send(JSON.stringify({ audio: b64 }));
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
            setEntries((prev) => {
              const last = prev[prev.length - 1];
              if (last && last.role === 'source' && !last.closed) {
                return [...prev.slice(0, -1), { ...last, text: `${last.text}${data.inputTranscript}` }];
              }
              return [
                ...prev.slice(-30),
                { id: `${Date.now()}_src`, role: 'source', text: data.inputTranscript || '' },
              ];
            });
          }

          if (data.outputTranscript) {
            setEntries((prev) => {
              const updated = prev.map((item) =>
                item.role === 'source' && !item.closed ? { ...item, closed: true } : item
              );
              const last = updated[updated.length - 1];
              if (last && last.role === 'translated' && !last.closed) {
                return [
                  ...updated.slice(0, -1),
                  { ...last, text: `${last.text}${data.outputTranscript}` },
                ];
              }
              return [
                ...updated.slice(-30),
                {
                  id: `${Date.now()}_tr`,
                  role: 'translated',
                  text: data.outputTranscript || '',
                },
              ];
            });
          }

          if (data.turnComplete) {
            setEntries((prev) =>
              prev.map((item, idx) =>
                idx === prev.length - 1 ? { ...item, closed: true } : item
              )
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
              'Live speech translation connection failed.',
              'লাইভ স্পিচ অনুবাদ সংযোগ ব্যর্থ হয়েছে।'
            )
          );
        }
        stopSession();
      };

      ws.onclose = () => {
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

      <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[420px]">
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
                'Press "Start Live Translator" and speak clearly. Both your spoken words and the live voice translation will appear here.',
                '"লাইভ অনুবাদ শুরু করুন" বাটনে ক্লিক করে কথা বলুন। আপনার কথা এবং সাথে সাথে অনুবাদ এখানে দেখাবে।'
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
                <span className="block text-[10px] font-bold uppercase tracking-wider mb-0.5 opacity-60">
                  {item.role === 'source'
                    ? t('Spoken Input', 'মূল বক্তব্য')
                    : t('Translated Speech', 'অনূদিত কণ্ঠ ও পাঠ')}
                </span>
                {item.text}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
