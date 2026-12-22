import {
  BookMarked,
  Check,
  Clock,
  Copy,
  Download,
  Eraser,
  FileText,
  Headphones,
  ImagePlus,
  Languages,
  Layers,
  MessageSquare,
  Mic,
  MicOff,
  PenTool,
  Play,
  Scale,
  Send,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  Waves,
  Zap,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import { DecisionGraderPanel } from './DecisionGraderPanel';
import { DocumentAnalyzerPanel } from './DocumentAnalyzerPanel';
import { LiveTranslatePanel } from './LiveTranslatePanel';
import { PersonalAiTutorChat } from './PersonalAiTutorChat';
import { resolveWsUrl } from '../lib/runtimeOrigin';
import {
  containsBanglaScript,
  tLabel,
  translateAiResponse,
  translateSubjectLabel,
  type AppLanguage,
} from '../lib/i18n';
import { createFlashcardDeck } from '../lib/store';
import {
  addStudyLogSql,
  fetchStudySummary,
  generateAiDiagram,
  generateAiTts,
  getFreshIdToken,
  solveAiStream,
  type AiSolverMode,
  type SqlAiNote,
  type SqlStudyLog,
} from '../lib/studyApi';
import type { FlashcardItem, User } from '../types';
import { RichMathText, stripLatexToPlainText } from './RichMathText';

interface AiStudioViewProps {
  currentUser: User;
  appLang?: AppLanguage;
  onChangeLang?: (lang: AppLanguage) => void;
}

type StudioTab = 'chat' | 'tutor' | 'solver' | 'docs' | 'translate' | 'decide' | 'diagram' | 'soundscape';

const HSC_SUBJECTS = [
  'Physics 1st & 2nd Paper',
  'Chemistry 1st & 2nd Paper',
  'Higher Math 1st & 2nd Paper',
  'Biology 1st & 2nd Paper',
  'ICT (Digital Logic, HTML, C, SQL)',
  'Accounting & Finance',
  'Economics, Civics & Humanities',
  'Bangla & English Grammar',
];

const SOLVER_MODES: Array<{
  id: AiSolverMode;
  labelEn: string;
  labelBn: string;
  hintEn: string;
  hintBn: string;
}> = [
  {
    id: 'cq',
    labelEn: 'Step-by-Step CQ',
    labelBn: 'ধাপে ধাপে সৃজনশীল',
    hintEn: 'Full board derivation',
    hintBn: 'পূর্ণাঙ্গ বোর্ড সমাধান',
  },
  {
    id: 'mcq',
    labelEn: 'MCQ Shortcut',
    labelBn: 'MCQ শর্টকাট',
    hintEn: 'Fast admission trick',
    hintBn: 'দ্রুত ভর্তি পরীক্ষার কৌশল',
  },
  {
    id: 'similar',
    labelEn: 'Practice Set',
    labelBn: 'অনুশীলন সেট',
    hintEn: 'Generate 2 new board Qs',
    hintBn: 'নতুন ২টি বোর্ড প্রশ্ন',
  },
  {
    id: 'essay',
    labelEn: 'Writing Coach',
    labelBn: 'রাইটিং কোচ',
    hintEn: 'Grammar & paragraph polish',
    hintBn: 'ব্যাকরণ ও অনুচ্ছেদ উন্নয়ন',
  },
];

const QUICK_SAMPLE_PROBLEMS: Array<{
  labelEn: string;
  labelBn: string;
  subject: string;
  prompt: string;
}> = [
  {
    labelEn: 'Calculus Tangent (DB)',
    labelBn: 'স্পর্শক ও অন্তরীকরণ (ঢা.বো)',
    subject: 'Higher Math 1st & 2nd Paper',
    prompt:
      'c এর মান কত হলে, y = cx(1 - x) বক্ররেখা এবং x-অক্ষের ছেদবিন্দুতে অঙ্কিত বক্ররেখার স্পর্শক x-অক্ষের সাথে 30° কোণ উৎপন্ন করবে?',
  },
  {
    labelEn: 'Projectile Motion',
    labelBn: 'প্রাসের গতি অঙ্ক',
    subject: 'Physics 1st & 2nd Paper',
    prompt:
      'A cricket ball is thrown at 30 m/s at an angle of 35° with horizontal. Find Time of Flight T, Maximum Height H, and Horizontal Range R.',
  },
  {
    labelEn: 'Buffer pH Mix',
    labelBn: 'বাফার দ্রবণের pH',
    subject: 'Chemistry 1st & 2nd Paper',
    prompt:
      '50 mL 0.1 M CH3COOH (Ka = 1.8 x 10^-5) is mixed with 20 mL 0.1 M NaOH. Calculate the resulting pH of the buffer mixture.',
  },
  {
    labelEn: 'Quick Ratio Check',
    labelBn: 'তারল্য অনুপাত হিসাব',
    subject: 'Accounting & Finance',
    prompt:
      'Current Assets = 2,40,000 BDT, Closing Inventory = 60,000 BDT, Prepaid Expense = 20,000 BDT, Current Liabilities = 1,00,000 BDT. Find Current Ratio & Quick Ratio.',
  },
];

const DIAGRAM_PRESETS: Array<{
  labelEn: string;
  labelBn: string;
  subject: string;
  topic: string;
}> = [
  {
    labelEn: 'Projectile Trajectory',
    labelBn: 'প্রাসের গতিপথ',
    subject: 'Physics Optics / Mechanics',
    topic: 'Projectile Motion Trajectory with vx, vy, angle theta and Maximum Height H',
  },
  {
    labelEn: 'Wheatstone Bridge',
    labelBn: 'হুইটস্টোন ব্রিজ',
    subject: 'Physics Current Electricity',
    topic: 'Balanced Wheatstone Bridge Circuit with P, Q, R, S resistors and Galvanometer G',
  },
  {
    labelEn: 'Convex Lens Ray',
    labelBn: 'উত্তল লেন্স রশ্মিচিত্র',
    subject: 'Physics Optics',
    topic: 'Convex Lens Ray Diagram for object beyond 2F forming inverted real image',
  },
  {
    labelEn: 'Bohr Hydrogen Orbits',
    labelBn: 'বোর হাইড্রোজেন পরমাণু',
    subject: 'Chemistry Qualitative',
    topic: 'Bohr Atomic Model n=1,2,3 energy shells with Lyman and Balmer electron transitions',
  },
  {
    labelEn: 'Supply & Demand',
    labelBn: 'চাহিদা ও জোগান লেখচিত্র',
    subject: 'Economics',
    topic: 'Market Equilibrium Curve showing Demand D, Supply S, and Equilibrium Point E(P*, Q*)',
  },
];

function createAudioContextSafe(preferredRate: number): AudioContext {
  try {
    return new AudioContext({ sampleRate: preferredRate });
  } catch {
    return new AudioContext();
  }
}

function downsampleBuffer(
  buffer: Float32Array,
  sampleRate: number,
  outSampleRate = 16000
): Float32Array {
  if (sampleRate === outSampleRate || sampleRate <= 0) {
    return buffer;
  }
  const ratio = sampleRate / outSampleRate;
  const newLength = Math.max(1, Math.round(buffer.length / ratio));
  const result = new Float32Array(newLength);
  for (let i = 0; i < newLength; i++) {
    const pos = i * ratio;
    const idx = Math.floor(pos);
    const frac = pos - idx;
    const s0 = buffer[idx] ?? 0;
    const s1 = buffer[Math.min(idx + 1, buffer.length - 1)] ?? s0;
    result[i] = s0 + (s1 - s0) * frac;
  }
  return result;
}

function floatTo16BitPcmBase64(float32: Float32Array): string {
  const bytes = new Uint8Array(float32.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64Pcm24kToFloat32(base64: string): Float32Array {
  const normalized = base64.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const binary = atob(normalized + '='.repeat(padLen));
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const sampleCount = Math.floor(len / 2);
  const float32 = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    float32[i] = view.getInt16(i * 2, true) / 32768;
  }
  return float32;
}

export function AiStudioView({ currentUser, appLang, onChangeLang }: AiStudioViewProps) {
  const [localLang, setLocalLang] = useState<AppLanguage>(() => {
    if (typeof window === 'undefined') return 'en';
    return window.localStorage.getItem('hsc_os_lang') === 'bn' ? 'bn' : 'en';
  });
  const lang: AppLanguage = appLang ?? localLang;
  const t = (en: string, bnText: string) => tLabel(lang, en, bnText);

  const setLanguage = (next: AppLanguage) => {
    setLocalLang(next);
    try {
      window.localStorage.setItem('hsc_os_lang', next);
    } catch {
      // ignore storage errors
    }
    onChangeLang?.(next);
  };

  const [activeTab, setActiveTab] = useState<StudioTab>('chat');

  // Shared Cloud SQL History
  const [aiNotes, setAiNotes] = useState<SqlAiNote[]>([]);
  const [studyLogs, setStudyLogs] = useState<SqlStudyLog[]>([]);
  const [sqlConfigured, setSqlConfigured] = useState(true);

  // Tab 1: Live Voice Tutor
  const [liveSubject, setLiveSubject] = useState(HSC_SUBJECTS[0]);
  const [liveVoice, setLiveVoice] = useState<'Zephyr' | 'Kore' | 'Puck' | 'Charon' | 'Fenrir'>('Zephyr');
  const [liveStatus, setLiveStatus] = useState<'idle' | 'connecting' | 'live'>('idle');
  const [liveError, setLiveError] = useState('');
  const [liveTextInput, setLiveTextInput] = useState('');
  const [micMuted, setMicMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [liveDuplexMode, setLiveDuplexMode] = useState<'speaker' | 'headphones'>('speaker');
  const [aiCurrentlySpeaking, setAiCurrentlySpeaking] = useState(false);
  const [transcripts, setTranscripts] = useState<
    Array<{ id: string; role: 'you' | 'tutor'; text: string; closed?: boolean }>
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
  const liveActiveRef = useRef<boolean>(false);
  const micMutedRef = useRef<boolean>(false);
  const liveDuplexModeRef = useRef<'speaker' | 'headphones'>('speaker');
  const hadExplicitLiveErrorRef = useRef<boolean>(false);
  const lastMicSpeechAtRef = useRef<number>(0);
  const micHoldUntilRef = useRef<number>(0);
  const aiSpeakingUntilRef = useRef<number>(0);

  // Tab 2: Multimodal STEM Solver & TTS
  const [solveSubject, setSolveSubject] = useState(HSC_SUBJECTS[0]);
  const [solveLang, setSolveLang] = useState<'en' | 'bn' | 'bi'>(() => lang);
  const [solveMode, setSolveMode] = useState<AiSolverMode>('cq');
  const [fastMode, setFastMode] = useState(false);
  const [solvePrompt, setSolvePrompt] = useState('');
  const [solveImage, setSolveImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [saveToNotes, setSaveToNotes] = useState(true);
  const [solving, setSolving] = useState(false);
  const [solveError, setSolveError] = useState('');
  const [solveResult, setSolveResult] = useState('');
  const [translatingResult, setTranslatingResult] = useState(false);
  const [solvedModelUsed, setSolvedModelUsed] = useState('');
  const [ttsLoading, setTtsLoading] = useState(false);
  const [ttsAudioUrl, setTtsAudioUrl] = useState('');
  const [browserSpeaking, setBrowserSpeaking] = useState(false);
  const [ttsNotice, setTtsNotice] = useState('');
  const [copiedAnswer, setCopiedAnswer] = useState(false);
  const [savingFlashcard, setSavingFlashcard] = useState(false);
  const [flashcardSavedMsg, setFlashcardSavedMsg] = useState('');

  // Stores English/Bangla cached versions of the active solved solution for instant dynamic switching
  const solveVersionsRef = useRef<{ en?: string; bn?: string; raw?: string }>({});
  const translationSeqRef = useRef(0);
  const prevAppLangRef = useRef<AppLanguage>(lang);
  const solveAbortRef = useRef<AbortController | null>(null);

  // Tab 3: Diagram & Whiteboard
  const [diagramSubject, setDiagramSubject] = useState('Physics Optics / Mechanics');
  const [diagramTopic, setDiagramTopic] = useState(
    'Projectile Motion Trajectory with vx, vy and Maximum Height H'
  );
  const [diagramLoading, setDiagramLoading] = useState(false);
  const [diagramError, setDiagramError] = useState('');
  const [diagramResult, setDiagramResult] = useState<{
    title: string;
    caption: string;
    keyFormula: string;
    labels: string[];
    svgDataUrl: string;
  } | null>(null);
  const wbCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const wbDrawingRef = useRef(false);
  const [wbColor, setWbColor] = useState('#a78bfa');
  const [wbErase, setWbErase] = useState(false);

  // Tab 4: Focus Soundscape & Pomodoro Synth
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [rainGainVal, setRainGainVal] = useState(0.35);
  const [binauralGainVal, setBinauralGainVal] = useState(0.22);
  const [binauralMode, setBinauralMode] = useState<'alpha' | 'theta'>('alpha');
  const soundCtxRef = useRef<AudioContext | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const binGainRef = useRef<GainNode | null>(null);
  const binOscRightRef = useRef<OscillatorNode | null>(null);

  const [pomoMinutes, setPomoMinutes] = useState(25);
  const [pomoSecondsLeft, setPomoSecondsLeft] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoTopic, setPomoTopic] = useState('HSC Chapter Revision');
  const [pomoMsg, setPomoMsg] = useState('');

  useEffect(() => {
    fetchStudySummary()
      .then((res) => {
        setSqlConfigured(res.sqlConfigured);
        setAiNotes(res.aiNotes);
        setStudyLogs(res.studyLogs);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    micMutedRef.current = micMuted;
  }, [micMuted]);

  useEffect(() => {
    liveDuplexModeRef.current = liveDuplexMode;
  }, [liveDuplexMode]);

  const stopBrowserSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setBrowserSpeaking(false);
  }, []);

  const translateActiveSolutionTo = useCallback(
    async (targetLang: AppLanguage) => {
      const versions = solveVersionsRef.current;
      const existing = versions[targetLang];
      if (existing) {
        setSolveResult(existing);
        return;
      }
      const source = versions.raw || versions.en || versions.bn;
      if (!source || !source.trim()) return;

      // If the source matches the target script already cleanly (and wasn't bilingual), skip extra call unless bilingual
      const seq = ++translationSeqRef.current;
      setTranslatingResult(true);
      try {
        const translated = await translateAiResponse(source, targetLang);
        if (translationSeqRef.current !== seq) return;
        solveVersionsRef.current = {
          ...solveVersionsRef.current,
          [targetLang]: translated,
        };
        setSolveResult(translated);
        setTtsAudioUrl('');
        stopBrowserSpeech();
      } catch {
        // Keep current readable text without breaking view if translation temporarily throttles
      } finally {
        if (translationSeqRef.current === seq) {
          setTranslatingResult(false);
        }
      }
    },
    [stopBrowserSpeech]
  );

  // Dynamically sync solver output language & translate active AI solution when appLang switches
  useEffect(() => {
    if (prevAppLangRef.current === lang) return;
    prevAppLangRef.current = lang;
    setSolveLang(lang);

    const hasResult = Boolean((solveVersionsRef.current.raw || '').trim());
    if (hasResult) {
      void translateActiveSolutionTo(lang);
    }
  }, [lang, translateActiveSolutionTo]);

  const stopLiveSession = useCallback(() => {
    liveActiveRef.current = false;
    setLiveStatus('idle');
    setMicLevel(0);
    setAiCurrentlySpeaking(false);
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
      micStreamRef.current.getTracks().forEach((t) => t.stop());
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

  const stopSoundscape = useCallback(() => {
    setSoundPlaying(false);
    rainGainRef.current = null;
    binGainRef.current = null;
    binOscRightRef.current = null;
    void soundCtxRef.current?.close().catch(() => {});
    soundCtxRef.current = null;
  }, []);

  useEffect(() => {
    return () => {
      solveAbortRef.current?.abort();
      stopLiveSession();
      stopSoundscape();
      stopBrowserSpeech();
    };
  }, [stopLiveSession, stopSoundscape, stopBrowserSpeech]);

  const schedulePcmPlayback = useCallback((base64Pcm: string, sampleRate = 24000) => {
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

    // Hold an 80ms jitter buffer only when starting a fresh spoken burst; chain subsequent chunks seamlessly.
    const startAt = isFreshBurst ? now + 0.08 : nextStartTimeRef.current;
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    const remainingPlaybackMs = Math.max(0, nextStartTimeRef.current - ctx.currentTime) * 1000;
    aiSpeakingUntilRef.current = Math.max(aiSpeakingUntilRef.current, Date.now() + remainingPlaybackMs);
    setAiCurrentlySpeaking(true);
    activeSourcesRef.current.add(src);
    src.onended = () => {
      activeSourcesRef.current.delete(src);
      if (activeSourcesRef.current.size === 0) {
        setAiCurrentlySpeaking(false);
      }
    };
  }, []);

  const interruptAiSpeech = useCallback(() => {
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
    setAiCurrentlySpeaking(false);
    setTranscripts((prev) =>
      prev.map((item, idx) => (idx === prev.length - 1 ? { ...item, closed: true } : item))
    );
  }, []);

  const startLiveSession = async () => {
    stopLiveSession();
    hadExplicitLiveErrorRef.current = false;
    setLiveError('');
    setMicMuted(false);
    micMutedRef.current = false;
    setLiveStatus('connecting');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error(
          t(
            'Microphone capture is not supported in this browser.',
            'এই ব্রাউজারে মাইক্রোফোন সাপোর্ট নেই।'
          )
        );
      }

      const token = await getFreshIdToken();
      const inputCtx = createAudioContextSafe(16000);
      // Keep playback AudioContext at the OS native rate so Web Audio resamples 24kHz PCM cleanly without crackling.
      const outputCtx = new AudioContext();
      await inputCtx.resume();
      await outputCtx.resume();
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
        `/ws/live?token=${encodeURIComponent(token)}&subject=${encodeURIComponent(
          liveSubject
        )}&voice=${encodeURIComponent(liveVoice)}&lang=${encodeURIComponent(lang)}`
      );
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      const appendMergedTranscript = (role: 'you' | 'tutor', chunk: string) => {
        const clean = chunk;
        if (!clean) return;
        setTranscripts((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === role && !last.closed) {
            const needsSpace =
              last.text.length > 0 &&
              !/[\s\n]$/.test(last.text) &&
              !/^[\s.,!?;:\n]/.test(clean);
            const updated = {
              ...last,
              text: `${last.text}${needsSpace ? ' ' : ''}${clean.trimStart()}`,
            };
            return [...prev.slice(0, -1), updated];
          }
          return [
            ...prev.slice(-24),
            {
              id: `${role}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              role,
              text: clean.trimStart(),
              closed: false,
            },
          ];
        });
      };

      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data)) as {
            ready?: boolean;
            error?: string;
            audio?: string;
            sampleRate?: number;
            interrupted?: boolean;
            turnComplete?: boolean;
            inputTranscript?: string;
            outputTranscript?: string;
          };
          if (msg.error) {
            hadExplicitLiveErrorRef.current = true;
            setLiveError(msg.error);
            stopLiveSession();
            return;
          }
          if (msg.ready) {
            setLiveStatus('live');
            liveActiveRef.current = true;
          }
          if (msg.interrupted) {
            activeSourcesRef.current.forEach((s) => {
              try {
                s.stop();
              } catch {
                // ignore
              }
            });
            activeSourcesRef.current.clear();
            nextStartTimeRef.current = 0;
            aiSpeakingUntilRef.current = 0;
            setAiCurrentlySpeaking(false);
            setTranscripts((prev) =>
              prev.map((item, idx) => (idx === prev.length - 1 ? { ...item, closed: true } : item))
            );
          }
          if (msg.audio) {
            schedulePcmPlayback(msg.audio, msg.sampleRate || 24000);
          }
          if (msg.inputTranscript) {
            appendMergedTranscript('you', msg.inputTranscript);
          }
          if (msg.outputTranscript) {
            appendMergedTranscript('tutor', msg.outputTranscript);
          }
          if (msg.turnComplete) {
            setTranscripts((prev) =>
              prev.map((item, idx) => (idx === prev.length - 1 ? { ...item, closed: true } : item))
            );
          }
        } catch {
          // ignore parse error
        }
      };

      ws.onerror = () => {
        if (!hadExplicitLiveErrorRef.current) {
          setLiveError(
            t(
              'Live Tutor WebSocket connection failed. Please try again in a few seconds.',
              'লাইভ টিউটর সংযোগ ব্যর্থ হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।'
            )
          );
        }
        stopLiveSession();
      };

      ws.onclose = () => {
        if (liveActiveRef.current) {
          stopLiveSession();
        } else {
          setLiveStatus('idle');
        }
      };

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      const zeroGain = inputCtx.createGain();
      zeroGain.gain.value = 0;

      processorRef.current = processor;
      zeroGainRef.current = zeroGain;
      source.connect(processor);
      processor.connect(zeroGain);
      zeroGain.connect(inputCtx.destination);

      processor.onaudioprocess = (e) => {
        if (!liveActiveRef.current || micMutedRef.current) {
          setMicLevel(0);
          return;
        }
        const activeWs = wsRef.current;
        if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;

        const nowMs = Date.now();
        if (nowMs < micHoldUntilRef.current) {
          setMicLevel(0);
          lastMicSpeechAtRef.current = 0;
          return;
        }

        // Speaker Echo Guard: while AI audio is playing (+ 800ms acoustic tail), suppress mic capture
        // so the tutor's speaker voice is never sent back as the user's speech ("afk" / self-echo).
        const playbackGuardActive =
          liveDuplexModeRef.current === 'speaker' &&
          (activeSourcesRef.current.size > 0 || nowMs < aiSpeakingUntilRef.current + 800);
        if (playbackGuardActive) {
          setMicLevel(0);
          lastMicSpeechAtRef.current = 0;
          return;
        }

        const rawSamples = e.inputBuffer.getChannelData(0);
        let sumSq = 0;
        for (let i = 0; i < rawSamples.length; i += 8) {
          sumSq += rawSamples[i] * rawSamples[i];
        }
        const rms = Math.sqrt(sumSq / Math.max(1, rawSamples.length / 8));
        setMicLevel(Math.min(100, Math.round(rms * 420)));

        const speechThreshold = activeSourcesRef.current.size > 0 ? 0.015 : 0.003;
        if (rms > speechThreshold) {
          lastMicSpeechAtRef.current = nowMs;
        }
        if (nowMs - lastMicSpeechAtRef.current > 850) {
          return;
        }

        const resampled = downsampleBuffer(rawSamples, inputCtx.sampleRate, 16000);
        const pcmBase64 = floatTo16BitPcmBase64(resampled);
        activeWs.send(JSON.stringify({ audio: pcmBase64 }));
      };
    } catch (err) {
      setLiveError(
        err instanceof Error
          ? err.message
          : t(
              'Microphone access or Live Tutor initialization failed.',
              'মাইক্রোফোন অনুমতি বা লাইভ টিউটর চালু করা যায়নি।'
            )
      );
      stopLiveSession();
    }
  };

  const sendLiveTextPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    micHoldUntilRef.current = Date.now() + 450;
    wsRef.current.send(JSON.stringify({ text: trimmed }));
    setTranscripts((prev) => [
      ...prev.map((m) => ({ ...m, closed: true })).slice(-24),
      { id: `u_${Date.now()}_${Math.random()}`, role: 'you', text: trimmed, closed: true },
    ]);
  };

  const sendLiveTextNudge = () => {
    const trimmed = liveTextInput.trim();
    if (!trimmed) return;
    sendLiveTextPrompt(trimmed);
    setLiveTextInput('');
  };

  // Tab 2: Photo upload + Solve + TTS + Practice + Flashcard Export
  const handleSelectProblemImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setSolveError(t('Please select a JPEG, PNG, or WebP image.', 'অনুগ্রহ করে JPEG, PNG বা WebP ছবি নির্বাচন করুন।'));
      return;
    }
    if (file.size > 2_500_000) {
      setSolveError(t('Image must be smaller than 2.5 MB.', 'ছবির সাইজ ২.৫ MB-এর কম হতে হবে।'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      setSolveImage({ base64, mimeType: file.type, preview: result });
      setSolveError('');
    };
    reader.readAsDataURL(file);
  };

  const handleStopSolving = () => {
    solveAbortRef.current?.abort();
    solveAbortRef.current = null;
    setSolving(false);
  };

  const handleSolveQuestion = async (overrideMode?: AiSolverMode) => {
    solveAbortRef.current?.abort();
    const controller = new AbortController();
    solveAbortRef.current = controller;

    const modeToUse = overrideMode || solveMode;
    translationSeqRef.current += 1;
    setTranslatingResult(false);
    setSolveError('');
    setTtsAudioUrl('');
    setTtsNotice('');
    setFlashcardSavedMsg('');
    setSolvedModelUsed('');
    setSolveResult('');
    solveVersionsRef.current = {};
    stopBrowserSpeech();
    setSolving(true);

    let accumulated = '';
    try {
      const res = await solveAiStream(
        {
          prompt: solvePrompt,
          subject: solveSubject,
          language: solveLang,
          mode: modeToUse,
          fastMode,
          imageBase64: solveImage?.base64,
          imageMimeType: solveImage?.mimeType,
          saveToNotes: saveToNotes && sqlConfigured,
        },
        (delta) => {
          accumulated += delta;
          setSolveResult(accumulated);
        },
        controller.signal
      );

      if (controller.signal.aborted) return;
      const finalText = accumulated.trim();
      if (finalText) {
        solveVersionsRef.current = {
          raw: finalText,
          ...(solveLang === 'en' ? { en: finalText } : solveLang === 'bn' ? { bn: finalText } : {}),
        };
      }
      setSolvedModelUsed(res.modelUsed || '');
      if (res.savedNote) {
        setAiNotes((prev) => [res.savedNote!, ...prev].slice(0, 20));
      }
    } catch (err) {
      if (controller.signal.aborted) {
        const partial = accumulated.trim();
        if (partial) {
          solveVersionsRef.current = {
            raw: partial,
            ...(solveLang === 'en' ? { en: partial } : solveLang === 'bn' ? { bn: partial } : {}),
          };
        }
        return;
      }
      setSolveError(
        err instanceof Error
          ? err.message
          : t('AI solver request failed.', 'AI সমাধান অনুরোধ ব্যর্থ হয়েছে।')
      );
    } finally {
      if (solveAbortRef.current === controller) {
        solveAbortRef.current = null;
      }
      setSolving(false);
    }
  };

  const handleReadAloud = async () => {
    if (!solveResult.trim()) return;
    stopBrowserSpeech();
    setTtsLoading(true);
    setSolveError('');
    setTtsNotice('');
    try {
      const res = await generateAiTts({ text: solveResult.slice(0, 1800), voiceName: 'Kore' });
      setTtsAudioUrl(res.audioDataUrl);
    } catch {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const cleanSpeech = stripLatexToPlainText(solveResult).slice(0, 1600);
        const utter = new SpeechSynthesisUtterance(cleanSpeech);
        utter.lang = containsBanglaScript(cleanSpeech) ? 'bn-BD' : 'en-US';
        utter.rate = 0.98;
        utter.onend = () => setBrowserSpeaking(false);
        utter.onerror = () => setBrowserSpeaking(false);
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
        setBrowserSpeaking(true);
        setTtsNotice(
          t(
            'Playing via device voice fallback (Gemini TTS is temporarily busy).',
            'ডিভাইসের নিজস্ব ভয়েসে শোনানো হচ্ছে (সার্ভার TTS সাময়িক ব্যস্ত)।'
          )
        );
      } else {
        setSolveError(
          t(
            'Speech synthesis could not start right now. Please try again.',
            'ভয়েস চালু করা যায়নি। আবার চেষ্টা করুন।'
          )
        );
      }
    } finally {
      setTtsLoading(false);
    }
  };

  const handleCopyAnswer = async () => {
    if (!solveResult.trim()) return;
    try {
      await navigator.clipboard.writeText(stripLatexToPlainText(solveResult));
      setCopiedAnswer(true);
      setTimeout(() => setCopiedAnswer(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSaveAsFlashcardDeck = async () => {
    if (!solveResult.trim() || savingFlashcard) return;
    setSavingFlashcard(true);
    setFlashcardSavedMsg('');
    try {
      const now = new Date().toISOString();
      const questionTitle = (solvePrompt.trim() || `${solveSubject} Photo Problem`).slice(0, 90);
      const cleanAnswer = stripLatexToPlainText(solveResult);
      const cards: FlashcardItem[] = [
        {
          id: `fc_${Date.now()}_1`,
          front: solvePrompt.trim() || `Solve this ${solveSubject} problem step-by-step`,
          back: cleanAnswer.slice(0, 1150),
          hint: `Subject: ${solveSubject}`,
          repetitions: 0,
          intervalDays: 0,
          easeFactor: 2.5,
          lapses: 0,
          dueAt: now,
          lastReviewedAt: '',
          createdAt: now,
        },
      ];
      await createFlashcardDeck(currentUser.id, {
        title: `AI Deck: ${questionTitle}`.slice(0, 110),
        subject: solveSubject,
        description: 'Created from AI Study Studio solution for spaced-repetition revision.',
        cards,
      });
      setFlashcardSavedMsg(
        t(
          'Saved to Resource Library -> Flashcards!',
          'রিসোর্স লাইব্রেরি -> ফ্ল্যাশকার্ডসে সংরক্ষিত হয়েছে!'
        )
      );
    } catch (err) {
      setSolveError(
        err instanceof Error
          ? err.message
          : t('Could not save flashcard deck.', 'ফ্ল্যাশকার্ড ডেক সংরক্ষণ করা যায়নি।')
      );
    } finally {
      setSavingFlashcard(false);
    }
  };

  // Tab 3: Diagram & Whiteboard
  const handleGenerateDiagram = async () => {
    setDiagramError('');
    setDiagramLoading(true);
    try {
      const res = await generateAiDiagram({
        topic: diagramTopic,
        subject: diagramSubject,
        language: lang,
      });
      setDiagramResult(res);
    } catch (err) {
      setDiagramError(
        err instanceof Error
          ? err.message
          : t('Diagram generation failed.', 'ডায়াগ্রাম তৈরি করা যায়নি।')
      );
    } finally {
      setDiagramLoading(false);
    }
  };

  useEffect(() => {
    const canvas = wbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, [activeTab]);

  const drawWhiteboardPoint = (clientX: number, clientY: number, move: boolean) => {
    const canvas = wbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.strokeStyle = wbErase ? '#09090b' : wbColor;
    ctx.lineWidth = wbErase ? 18 : 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (!move) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const clearWhiteboard = () => {
    const canvas = wbCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const exportWhiteboardPng = () => {
    const canvas = wbCanvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsc-sketch-${Date.now()}.png`;
    a.click();
  };

  // Tab 4: Procedural Web Audio Soundscape + Pomodoro
  const toggleSoundscape = async () => {
    if (soundPlaying) {
      stopSoundscape();
      return;
    }
    const ctx = new AudioContext();
    await ctx.resume();
    soundCtxRef.current = ctx;

    const bufferSize = ctx.sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    noiseSrc.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1100;

    const rainGain = ctx.createGain();
    rainGain.gain.value = rainGainVal;
    rainGainRef.current = rainGain;
    noiseSrc.connect(filter);
    filter.connect(rainGain);
    rainGain.connect(ctx.destination);
    noiseSrc.start();

    const merger = ctx.createChannelMerger(2);
    const oscL = ctx.createOscillator();
    const oscR = ctx.createOscillator();
    oscL.frequency.value = 200;
    oscR.frequency.value = binauralMode === 'alpha' ? 210 : 206;
    binOscRightRef.current = oscR;

    const binGain = ctx.createGain();
    binGain.gain.value = binauralGainVal * 0.25;
    binGainRef.current = binGain;

    oscL.connect(merger, 0, 0);
    oscR.connect(merger, 0, 1);
    merger.connect(binGain);
    binGain.connect(ctx.destination);
    oscL.start();
    oscR.start();

    setSoundPlaying(true);
  };

  useEffect(() => {
    if (rainGainRef.current) rainGainRef.current.gain.value = rainGainVal;
  }, [rainGainVal]);

  useEffect(() => {
    if (binGainRef.current) binGainRef.current.gain.value = binauralGainVal * 0.25;
  }, [binauralGainVal]);

  useEffect(() => {
    if (binOscRightRef.current) {
      binOscRightRef.current.frequency.value = binauralMode === 'alpha' ? 210 : 206;
    }
  }, [binauralMode]);

  useEffect(() => {
    if (!pomoRunning) return;
    const id = window.setInterval(() => {
      setPomoSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setPomoRunning(false);
          try {
            const c = new AudioContext();
            const o = c.createOscillator();
            const g = c.createGain();
            o.frequency.setValueAtTime(528, c.currentTime);
            o.frequency.exponentialRampToValueAtTime(880, c.currentTime + 0.35);
            g.gain.setValueAtTime(0.2, c.currentTime);
            g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.6);
            o.connect(g);
            g.connect(c.destination);
            o.start();
            o.stop(c.currentTime + 0.6);
          } catch {
            // ignore
          }
          if (sqlConfigured) {
            addStudyLogSql({
              subject: solveSubject,
              topic: pomoTopic || 'Pomodoro Focus Session',
              minutes: pomoMinutes,
              studyDate: new Date().toISOString().slice(0, 10),
            })
              .then((res) => {
                setStudyLogs((prevLogs) => [res.record, ...prevLogs].slice(0, 40));
                setPomoMsg(
                  lang === 'bn'
                    ? `${pomoMinutes} মিনিটের স্টাডি সেশন সম্পন্ন — ক্লাউড SQL-এ সংরক্ষিত!`
                    : `Completed ${pomoMinutes} min study block — saved to Cloud SQL!`
                );
              })
              .catch(() => {});
          } else {
            setPomoMsg(
              lang === 'bn'
                ? `${pomoMinutes} মিনিটের স্টাডি সেশন সম্পন্ন!`
                : `Completed ${pomoMinutes} min study block!`
            );
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoRunning, pomoMinutes, pomoTopic, solveSubject, sqlConfigured, lang]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            {t('AI Study Studio & Focus Lab', 'AI স্টাডি স্টুডিও ও ফোকাস ল্যাব')}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {t(
              'Live Voice Tutor, Speech Translator, Doc Analyzer (PDF/DOCX/XLSX/PPTX), Calibrated Scorer, STEM Solver & Focus Synth.',
              'লাইভ ভয়েস টিউটর, লাইভ অনুবাদক, ডকুমেন্ট বিশ্লেষক (PDF/DOCX/XLSX/PPTX), রুব্রিক মূল্যায়ন, STEM সলভার ও ফোকাস সাউন্ড।'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={t('Select language', 'ভাষা নির্বাচন করুন')}
            className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${
                lang === 'en'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              className={`rounded-lg px-2.5 py-1 whitespace-nowrap transition-colors ${
                lang === 'bn'
                  ? 'bg-violet-600 text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              বাংলা
            </button>
          </div>
          <span className="text-xs font-mono text-zinc-500">
            {t('Student:', 'শিক্ষার্থী:')} {currentUser.full_name}
          </span>
        </div>
      </div>

      {/* Studio Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        {[
          {
            id: 'chat' as StudioTab,
            label: t('Personal AI Chat', 'পার্সোনাল AI চ্যাট'),
            icon: MessageSquare,
          },
          {
            id: 'solver' as StudioTab,
            label: t('STEM & Photo Solver', 'STEM ও ফটো সলভার'),
            icon: Sparkles,
          },
          { id: 'tutor' as StudioTab, label: t('Live Voice Tutor', 'লাইভ ভয়েস টিউটর'), icon: Mic },
          {
            id: 'translate' as StudioTab,
            label: t('Live Translate', 'লাইভ অনুবাদ'),
            icon: Languages,
          },
          {
            id: 'docs' as StudioTab,
            label: t('Analyze Docs', 'ডকুমেন্ট বিশ্লেষণ'),
            icon: FileText,
          },
          {
            id: 'decide' as StudioTab,
            label: t('Sort & Score', 'নম্বর ও যাচাই'),
            icon: Scale,
          },
          {
            id: 'diagram' as StudioTab,
            label: t('Diagram & Whiteboard', 'ডায়াগ্রাম ও হোয়াইটবোর্ড'),
            icon: PenTool,
          },
          {
            id: 'soundscape' as StudioTab,
            label: t('Focus Synth & Pomodoro', 'ফোকাস সাউন্ড ও পোমোডোরো'),
            icon: Headphones,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-violet-600 text-white'
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === 'chat' && <PersonalAiTutorChat currentUser={currentUser} lang={lang} />}
      {activeTab === 'translate' && <LiveTranslatePanel lang={lang} />}
      {activeTab === 'docs' && <DocumentAnalyzerPanel lang={lang} />}
      {activeTab === 'decide' && <DecisionGraderPanel lang={lang} />}

      {/* TAB 1: LIVE VOICE TUTOR */}
      {activeTab === 'tutor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40">
            <h3 className="font-display text-base font-bold">
              {t('Real-Time Voice Tutor', 'রিয়েল-টাইম ভয়েস টিউটর')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                'Speak directly with your HSC tutor over real-time 16kHz / 24kHz audio. Ask physics derivations, Bangla explanations, or oral board viva practice.',
                'সরাসরি আপনার HSC টিউটরের সাথে বাংলায় বা ইংরেজিতে কথা বলুন। পদার্থবিজ্ঞানের প্রমাণ, সূত্রের ব্যাখ্যা বা মৌখিক ভাইভা অনুশীলন করুন।'
              )}
            </p>

            <label className="block space-y-1 text-xs">
              <span className="font-medium">{t('Subject Context', 'বিষয় নির্বাচন')}</span>
              <select
                value={liveSubject}
                disabled={liveStatus !== 'idle'}
                onChange={(e) => setLiveSubject(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
              >
                {HSC_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {translateSubjectLabel(s, lang)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-medium">{t('Tutor Voice', 'টিউটরের কণ্ঠস্বর')}</span>
              <select
                value={liveVoice}
                disabled={liveStatus !== 'idle'}
                onChange={(e) => setLiveVoice(e.target.value as typeof liveVoice)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
              >
                {(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir'] as const).map((v) => (
                  <option key={v} value={v}>
                    {v}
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
                  onClick={() => setLiveDuplexMode('speaker')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                    liveDuplexMode === 'speaker'
                      ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  {t('Speaker Safe', 'স্পিকার সেফ')}
                </button>
                <button
                  type="button"
                  onClick={() => setLiveDuplexMode('headphones')}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition-colors ${
                    liveDuplexMode === 'headphones'
                      ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  <Headphones className="h-3.5 w-3.5" />
                  {t('Earphones (Duplex)', 'হেডফোন')}
                </button>
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {liveDuplexMode === 'speaker'
                  ? t(
                      'Automatically pauses mic while AI speaks so speaker audio never echoes back.',
                      'AI কথা বলার সময় স্বয়ংক্রিয়ভাবে মাইক বিরতি রাখে যাতে স্পিকারের শব্দ ফিরে না যায়।'
                    )
                  : t(
                      'Full-duplex capture enabled for headphones/earphones so you can interrupt mid-sentence.',
                      'হেডফোনের জন্য ফুল-ডুপ্লেক্স মোড চালু।'
                    )}
              </p>
            </div>

            {liveError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                {liveError}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {liveStatus === 'idle' ? (
                <button
                  type="button"
                  onClick={() => void startLiveSession()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Mic className="h-4 w-4" />
                  {t('Start Live Voice Session', 'লাইভ ভয়েস সেশন শুরু করুন')}
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={liveStatus !== 'live'}
                    onClick={() => setMicMuted((m) => !m)}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold ${
                      micMuted
                        ? 'border-amber-500/50 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                        : 'border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200'
                    }`}
                  >
                    {micMuted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4 text-emerald-500" />}
                    {micMuted ? t('Unmute', 'আনমিউট') : t('Mute', 'মিউট')}
                  </button>
                  {aiCurrentlySpeaking && (
                    <button
                      type="button"
                      onClick={interruptAiSpeech}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/50 bg-cyan-500/10 px-3 py-2.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20"
                    >
                      <VolumeX className="h-3.5 w-3.5" />
                      {t('Interrupt & Speak', 'থামিয়ে বলুন')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={stopLiveSession}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 px-4 py-2.5 text-xs font-semibold text-white"
                  >
                    <Square className="h-3.5 w-3.5" />
                    {liveStatus === 'connecting'
                      ? t('Connecting...', 'সংযোগ হচ্ছে...')
                      : t('End Session', 'সেশন শেষ করুন')}
                  </button>
                </>
              )}
            </div>

            {liveStatus === 'live' && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>{t('Mic Input Signal', 'মাইক্রোফোন সিগন্যাল')}</span>
                  <span>
                    {micMuted
                      ? t('MUTED', 'মিউট')
                      : aiCurrentlySpeaking && liveDuplexMode === 'speaker'
                      ? t('AI SPEAKING · ECHO GUARD', 'AI বলছে · ইকো গার্ড')
                      : `${micLevel}%`}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                  <div
                    className="h-full bg-emerald-500 transition-transform duration-75 origin-left"
                    style={{ transform: `scaleX(${micLevel / 100})` }}
                  />
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    t('Quiz me on 3 HSC formulas', '৩টি HSC সূত্র নিয়ে কুইজ নিন'),
                    t('Explain today’s topic in easy Bangla', 'সহজ বাংলায় আজকের বিষয়টি বুঝিয়ে দিন'),
                    t('Give me 1 viva question', '১টি বোর্ড ভাইভা প্রশ্ন জিজ্ঞাসা করুন'),
                  ].map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => sendLiveTextPrompt(starter)}
                      className="rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      {starter}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-1">
              <span>
                {t('Status:', 'অবস্থা:')} {liveStatus.toUpperCase()}
              </span>
              <span>16kHz PCM In / 24kHz PCM Out</span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[440px]">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between">
              <span className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                {t('Live Session Transcript', 'লাইভ কথোপকথনের বিবরণ')}
              </span>
              <button
                type="button"
                onClick={() => setTranscripts([])}
                className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {t('Clear', 'মুছুন')}
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {transcripts.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center mt-16">
                  {t(
                    'Start the voice session and ask any HSC Physics, Chemistry, Math, Biology, ICT, or Commerce question.',
                    'ভয়েস সেশন চালু করে পদার্থ, রসায়ন, গণিত, জীববিজ্ঞান, ICT বা বাণিজ্যের যেকোনো প্রশ্ন করুন।'
                  )}
                </p>
              ) : (
                transcripts.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl px-3.5 py-2.5 text-xs max-w-[85%] border ${
                      msg.role === 'you'
                        ? 'ml-auto bg-violet-600/10 border-violet-500/30'
                        : 'bg-zinc-100 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    <span className="block text-[10px] font-semibold text-violet-600 dark:text-violet-400 mb-1">
                      {msg.role === 'you' ? t('You', 'আপনি') : t('HSC Tutor', 'HSC টিউটর')}
                    </span>
                    <RichMathText text={msg.text} compact />
                  </div>
                ))
              )}
            </div>
            <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 flex gap-2">
              <input
                type="text"
                value={liveTextInput}
                onChange={(e) => setLiveTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendLiveTextNudge()}
                placeholder={
                  liveStatus === 'live'
                    ? t('Send a quick equation or hint to the tutor...', 'টিউটরকে একটি সমীকরণ বা প্রশ্ন পাঠান...')
                    : t('Connect voice session first...', 'প্রথমে ভয়েস সেশন সংযুক্ত করুন...')
                }
                disabled={liveStatus !== 'live'}
                className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs disabled:opacity-50"
              />
              <button
                type="button"
                disabled={liveStatus !== 'live' || !liveTextInput.trim()}
                onClick={sendLiveTextNudge}
                className="rounded-xl bg-violet-600 disabled:opacity-50 px-3.5 py-2 text-white"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MULTIMODAL STEM & PHOTO SOLVER + TTS */}
      {activeTab === 'solver' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="space-y-1">
                  <span className="font-medium">{t('HSC Subject', 'HSC বিষয়')}</span>
                  <select
                    value={solveSubject}
                    onChange={(e) => setSolveSubject(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                  >
                    {HSC_SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {translateSubjectLabel(s, lang)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-medium">{t('Explanation Language', 'ব্যাখ্যার ভাষা')}</span>
                  <select
                    value={solveLang}
                    onChange={(e) => {
                      const nextVal = e.target.value as typeof solveLang;
                      setSolveLang(nextVal);
                      if ((solveVersionsRef.current.raw || '').trim() && (nextVal === 'en' || nextVal === 'bn')) {
                        void translateActiveSolutionTo(nextVal);
                      }
                    }}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                  >
                    <option value="en">{t('English (Board Standard)', 'ইংরেজি (বোর্ড স্ট্যান্ডার্ড)')}</option>
                    <option value="bn">{t('Bangla (বাংলা)', 'বাংলা')}</option>
                    <option value="bi">{t('Bilingual (English + বাংলা)', 'দ্বিভাষিক (ইংরেজি + বাংলা)')}</option>
                  </select>
                </label>
              </div>

              {/* Solver Mode Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-zinc-700 dark:text-zinc-300">
                    {t('Solve Format', 'সমাধানের ধরন')}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFastMode((v) => !v)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      fastMode
                        ? 'border-amber-500/60 bg-amber-500/15 text-amber-600 dark:text-amber-300'
                        : 'border-zinc-200 dark:border-zinc-800 text-zinc-500'
                    }`}
                  >
                    <Zap className="h-3 w-3" />
                    {t(`Fast Mode ${fastMode ? 'ON' : 'OFF'}`, `দ্রুত মোড ${fastMode ? 'চালু' : 'বন্ধ'}`)}
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SOLVER_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setSolveMode(m.id)}
                      className={`rounded-xl border px-3 py-2 text-left transition-colors ${
                        solveMode === m.id
                          ? 'border-violet-600 bg-violet-600/10 text-violet-700 dark:text-violet-300'
                          : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <span className="block text-xs font-semibold truncate">
                        {t(m.labelEn, m.labelBn)}
                      </span>
                      <span className="block text-[10px] opacity-75 truncate">
                        {t(m.hintEn, m.hintBn)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                rows={4}
                value={solvePrompt}
                onChange={(e) => setSolvePrompt(e.target.value)}
                placeholder={t(
                  'Paste any HSC CQ (সৃজনশীল), math derivation, organic reaction, accounting ledger, or physics problem...',
                  'যেকোনো HSC সৃজনশীল (CQ), গণিত প্রমাণ, জৈব রসায়ন বিক্রিয়া, হিসাববিজ্ঞান বা পদার্থবিজ্ঞানের সমস্যা লিখুন...'
                )}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />

              {/* Quick Sample Problems */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] text-zinc-500 mr-1">
                  {t('Try sample:', 'নমুনা প্রশ্ন:')}
                </span>
                {QUICK_SAMPLE_PROBLEMS.map((sample) => (
                  <button
                    key={sample.labelEn}
                    type="button"
                    onClick={() => {
                      setSolveSubject(sample.subject);
                      setSolvePrompt(sample.prompt);
                      setSolveError('');
                    }}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50"
                  >
                    {t(sample.labelEn, sample.labelBn)}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-900">
                    <ImagePlus className="h-3.5 w-3.5 text-violet-500" />
                    <span>
                      {solveImage
                        ? t('Change Photo', 'ছবি পরিবর্তন')
                        : t('Attach Question Photo', 'প্রশ্নের ছবি যুক্ত করুন')}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleSelectProblemImage}
                      className="hidden"
                    />
                  </label>
                  {solveImage && (
                    <button
                      type="button"
                      onClick={() => setSolveImage(null)}
                      className="text-xs text-rose-500 hover:underline"
                    >
                      {t('Remove image', 'ছবি সরান')}
                    </button>
                  )}
                </div>

                {sqlConfigured && (
                  <label className="inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={saveToNotes}
                      onChange={(e) => setSaveToNotes(e.target.checked)}
                      className="rounded accent-violet-600"
                    />
                    {t('Save to Cloud SQL Notes', 'ক্লাউড SQL নোটে সংরক্ষণ করুন')}
                  </label>
                )}
              </div>

              {solveImage && (
                <img
                  src={solveImage.preview}
                  alt={t('Uploaded question preview', 'আপলোড করা প্রশ্নের ছবি')}
                  className="max-h-48 rounded-xl border border-zinc-200 dark:border-zinc-800 object-contain"
                />
              )}

              {solveError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                  {solveError}
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={solving || (!solvePrompt.trim() && !solveImage)}
                  onClick={() => void handleSolveQuestion()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  <Sparkles className={`h-4 w-4 ${solving ? 'animate-pulse' : ''}`} />
                  {solving
                    ? solveResult
                      ? t('Streaming solution live...', 'সমাধান লাইভ আসছে...')
                      : t('Thinking...', 'চিন্তা করছি...')
                    : t('Solve with AI HSC Tutor', 'AI HSC টিউটর দিয়ে সমাধান করুন')}
                </button>
                {solving && (
                  <button
                    type="button"
                    onClick={handleStopSolving}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    {t('Stop', 'থামান')}
                  </button>
                )}
              </div>
            </div>

            {(solveResult || solving) && (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3 bg-zinc-50/70 dark:bg-zinc-900/40">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <div>
                    <h3 className="font-display text-sm font-bold flex items-center gap-2">
                      <span>{t('Worked Solution', 'বিস্তারিত সমাধান')}</span>
                      {solving && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-600 dark:text-violet-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" />
                          {t('Live', 'লাইভ')}
                        </span>
                      )}
                    </h3>
                    <p className="text-[11px] text-zinc-500">
                      {translateSubjectLabel(solveSubject, lang)}
                      {solvedModelUsed ? ` · ${solvedModelUsed}` : ''}
                      {translatingResult
                        ? ` · ${t('Translating to English...', 'বাংলায় অনুবাদ হচ্ছে...')}`
                        : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={translatingResult || solving || !solveResult.trim()}
                      onClick={() => {
                        const nextTarget: AppLanguage = lang === 'bn' ? 'en' : 'bn';
                        setLanguage(nextTarget);
                        void translateActiveSolutionTo(nextTarget);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <Languages className="h-3.5 w-3.5 text-violet-500" />
                      {lang === 'bn' ? 'View in English' : 'বাংলায় অনুবাদ'}
                    </button>
                    {browserSpeaking ? (
                      <button
                        type="button"
                        onClick={stopBrowserSpeech}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-300"
                      >
                        <VolumeX className="h-3.5 w-3.5" />
                        {t('Stop Voice', 'ভয়েস বন্ধ')}
                      </button>
                    ) : (
                    <button
                      type="button"
                      disabled={ttsLoading || solving || !solveResult.trim()}
                      onClick={() => void handleReadAloud()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <Volume2 className="h-3.5 w-3.5 text-violet-500" />
                      {ttsLoading
                        ? t('Generating Audio...', 'অডিও তৈরি হচ্ছে...')
                        : t('Read Aloud', 'শুনুন')}
                    </button>
                    )}
                    <button
                      type="button"
                      disabled={!solveResult.trim()}
                      onClick={() => void handleCopyAnswer()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                    >
                      {copiedAnswer ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      {copiedAnswer ? t('Copied', 'কপি হয়েছে') : t('Copy', 'কপি')}
                    </button>
                    <button
                      type="button"
                      disabled={solving}
                      onClick={() => void handleSolveQuestion('similar')}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      {t('Practice Similar', 'অনুরূপ অনুশীলন')}
                    </button>
                    <button
                      type="button"
                      disabled={savingFlashcard || solving || !solveResult.trim()}
                      onClick={() => void handleSaveAsFlashcardDeck()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                    >
                      <Layers className="h-3.5 w-3.5 text-emerald-500" />
                      {savingFlashcard
                        ? t('Saving...', 'সংরক্ষণ হচ্ছে...')
                        : t('Save Flashcard', 'ফ্ল্যাশকার্ড সেভ')}
                    </button>
                  </div>
                </div>

                {ttsNotice && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-300">{ttsNotice}</p>
                )}

                {flashcardSavedMsg && (
                  <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    {flashcardSavedMsg}
                  </p>
                )}

                {ttsAudioUrl && (
                  <audio controls autoPlay src={ttsAudioUrl} className="w-full h-9" />
                )}

                {solveResult ? (
                  <div>
                    <RichMathText text={solveResult} />
                    {solving && (
                      <span
                        aria-hidden="true"
                        className="inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
                      />
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 py-4 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
                    <span>
                      {t(
                        'Preparing step-by-step board solution…',
                        'ধাপে ধাপে বোর্ড সমাধান তৈরি হচ্ছে…'
                      )}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Saved AI Notes from Cloud SQL */}
          <aside className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">
                {t('Cloud SQL Saved AI Notes', 'ক্লাউড SQL-এ সংরক্ষিত AI নোটস')}
              </h3>
            </div>
            {aiNotes.length === 0 ? (
              <p className="p-6 text-center text-xs text-zinc-500">
                {t(
                  'Solved questions saved to your notes will appear here across devices.',
                  'সমাধান করা প্রশ্নগুলো সংরক্ষণ করলে সব ডিভাইস থেকেই এখানে দেখতে পাবেন।'
                )}
              </p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-[38rem] overflow-y-auto">
                {aiNotes.map((note) => (
                  <div key={note.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-violet-600 dark:text-violet-400">
                        {translateSubjectLabel(note.subject, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          translationSeqRef.current += 1;
                          setTranslatingResult(false);
                          setSolveSubject(note.subject);
                          setSolvePrompt(note.prompt === '[Image Question]' ? '' : note.prompt);
                          const isNoteBn = containsBanglaScript(note.responseText);
                          solveVersionsRef.current = {
                            raw: note.responseText,
                            ...(isNoteBn ? { bn: note.responseText } : { en: note.responseText }),
                          };
                          setSolveResult(note.responseText);
                          if ((lang === 'bn' && !isNoteBn) || (lang === 'en' && isNoteBn)) {
                            void translateActiveSolutionTo(lang);
                          }
                        }}
                        className="text-zinc-500 hover:text-violet-600 dark:hover:text-violet-300 font-medium"
                      >
                        {t('Open full view', 'সম্পূর্ণ দেখুন')}
                      </button>
                    </div>
                    <p className="text-xs font-semibold line-clamp-2">{note.prompt}</p>
                    <div className="max-h-32 overflow-hidden">
                      <RichMathText text={note.responseText.slice(0, 420)} compact />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      )}

      {/* TAB 3: DIAGRAM GENERATOR & WHITEBOARD */}
      {activeTab === 'diagram' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* AI Vector Diagram Generator */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <h3 className="font-display text-sm font-bold">
              {t('HSC Vector Diagram Generator', 'HSC ভেক্টর ডায়াগ্রাম জেনারেটর')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <input
                type="text"
                value={diagramSubject}
                onChange={(e) => setDiagramSubject(e.target.value)}
                placeholder={t('Subject (e.g. Physics, Biology)', 'বিষয় (যেমন: পদার্থ, জীববিজ্ঞান)')}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
              />
              <button
                type="button"
                disabled={diagramLoading || !diagramTopic.trim()}
                onClick={() => void handleGenerateDiagram()}
                className="rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 font-semibold text-white"
              >
                {diagramLoading
                  ? t('Drawing Vector...', 'চিত্র অঙ্কন হচ্ছে...')
                  : t('Generate Study Diagram', 'স্টাডি ডায়াগ্রাম তৈরি করুন')}
              </button>
            </div>
            <input
              type="text"
              value={diagramTopic}
              onChange={(e) => setDiagramTopic(e.target.value)}
              placeholder={t(
                'Diagram prompt (e.g. Wheatstone Bridge Circuit, Plant Chloroplast, Concave Lens Ray Diagram)',
                'ডায়াগ্রামের বিষয় লিখুন (যেমন: হুইটস্টোন ব্রিজ, ক্লোরোপ্লাস্ট, অবতল লেন্সের রশ্মিচিত্র)'
              )}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
            />
            <div className="flex flex-wrap gap-1.5">
              {DIAGRAM_PRESETS.map((preset) => (
                <button
                  key={preset.labelEn}
                  type="button"
                  onClick={() => {
                    setDiagramSubject(preset.subject);
                    setDiagramTopic(preset.topic);
                    setDiagramError('');
                  }}
                  className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-500/50"
                >
                  {t(preset.labelEn, preset.labelBn)}
                </button>
              ))}
            </div>
            {diagramError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                {diagramError}
              </div>
            )}
            {diagramResult ? (
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                  <img
                    src={diagramResult.svgDataUrl}
                    alt={diagramResult.title}
                    className="w-full h-auto block"
                  />
                </div>
                <div className="flex items-start justify-between gap-2 text-xs">
                  <div className="space-y-1 min-w-0">
                    <p className="font-bold">{diagramResult.title}</p>
                    <p className="text-zinc-500">{diagramResult.caption}</p>
                    {diagramResult.keyFormula && (
                      <RichMathText
                        text={
                          diagramResult.keyFormula.includes('$')
                            ? diagramResult.keyFormula
                            : `$${diagramResult.keyFormula}$`
                        }
                        compact
                      />
                    )}
                  </div>
                  <a
                    href={diagramResult.svgDataUrl}
                    download="hsc-diagram.svg"
                    className="shrink-0 inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium"
                  >
                    <Download className="h-3.5 w-3.5" />
                    SVG
                  </a>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-10 text-center text-xs text-zinc-500">
                {t(
                  'Pick a preset above or type any Physics circuit, ray optics diagram, Chemistry shell, Biology cell, or Economics graph.',
                  'উপরের প্রিসেট বাছাই করুন অথবা পদার্থের বর্তনী, আলোকচিত্র, রসায়নের অরবিটাল, জীববিজ্ঞান কোষ বা অর্থনীতির লেখচিত্র লিখুন।'
                )}
              </div>
            )}
          </div>

          {/* Interactive Study Whiteboard */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold">
                {t('Rough Sketch & Formula Whiteboard', 'খসড়া ও সূত্র লেখার হোয়াইটবোর্ড')}
              </h3>
              <div className="flex items-center gap-1.5">
                {['#a78bfa', '#22d3ee', '#34d399', '#fbbf24', '#f4f4f5'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`Pen color ${c}`}
                    onClick={() => {
                      setWbColor(c);
                      setWbErase(false);
                    }}
                    style={{ backgroundColor: c }}
                    className={`h-5 w-5 rounded-full border ${
                      wbColor === c && !wbErase ? 'ring-2 ring-white scale-110' : 'border-zinc-600'
                    }`}
                  />
                ))}
                <button
                  type="button"
                  onClick={() => setWbErase((v) => !v)}
                  className={`rounded-lg px-2 py-1 text-xs border ${
                    wbErase ? 'bg-violet-600 text-white border-violet-600' : 'border-zinc-300 dark:border-zinc-700'
                  }`}
                >
                  <Eraser className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={clearWhiteboard}
                  className="rounded-lg px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={exportWhiteboardPng}
                  className="rounded-lg px-2 py-1 text-xs border border-zinc-300 dark:border-zinc-700"
                >
                  <Download className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <canvas
              ref={wbCanvasRef}
              width={640}
              height={360}
              onPointerDown={(e) => {
                wbDrawingRef.current = true;
                drawWhiteboardPoint(e.clientX, e.clientY, false);
              }}
              onPointerMove={(e) => {
                if (!wbDrawingRef.current) return;
                drawWhiteboardPoint(e.clientX, e.clientY, true);
              }}
              onPointerUp={() => {
                wbDrawingRef.current = false;
              }}
              onPointerLeave={() => {
                wbDrawingRef.current = false;
              }}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 touch-none cursor-crosshair"
            />
          </div>
        </div>
      )}

      {/* TAB 4: FOCUS SOUNDSCAPE & POMODORO */}
      {activeTab === 'soundscape' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves className="h-4 w-4 text-violet-500" />
                <h3 className="font-display text-sm font-bold">
                  {t('Procedural Study Soundscape', 'মনোযোগ বাড়ানোর স্টাডি সাউন্ড')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => void toggleSoundscape()}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${
                  soundPlaying ? 'bg-rose-600 hover:bg-rose-500' : 'bg-violet-600 hover:bg-violet-500'
                }`}
              >
                {soundPlaying ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {soundPlaying
                  ? t('Stop Audio', 'অডিও বন্ধ')
                  : t('Start Focus Audio', 'ফোকাস অডিও চালু')}
              </button>
            </div>
            <p className="text-xs text-zinc-500">
              {t(
                'Browser-synthesized Web Audio pink-noise rain and binaural focus waves (use headphones for binaural effect).',
                'বৃষ্টির শান্ত শব্দ ও বাইনোরাল ফোকাস ওয়েভ (বাইনোরাল অনুভূতির জন্য হেডফোন ব্যবহার করুন)।'
              )}
            </p>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between">
                  <span>{t('Soft Rain Ambient', 'মৃদু বৃষ্টির শব্দ')}</span>
                  <span className="font-mono tabular-nums">{Math.round(rainGainVal * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={rainGainVal}
                  onChange={(e) => setRainGainVal(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
              </label>

              <label className="block space-y-1">
                <span className="flex justify-between">
                  <span>{t('Binaural Focus Wave', 'বাইনোরাল ফোকাস তরঙ্গ')}</span>
                  <span className="font-mono tabular-nums">{Math.round(binauralGainVal * 100)}%</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={binauralGainVal}
                  onChange={(e) => setBinauralGainVal(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </label>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setBinauralMode('alpha')}
                  className={`flex-1 rounded-xl border py-2 text-xs font-semibold ${
                    binauralMode === 'alpha'
                      ? 'border-violet-600 bg-violet-600/15 text-violet-600 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {t('Alpha 10 Hz (Active Study)', 'আলফা 10 Hz (সক্রিয় পড়া)')}
                </button>
                <button
                  type="button"
                  onClick={() => setBinauralMode('theta')}
                  className={`flex-1 rounded-xl border py-2 text-xs font-semibold ${
                    binauralMode === 'theta'
                      ? 'border-violet-600 bg-violet-600/15 text-violet-600 dark:text-violet-300'
                      : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {t('Theta 6 Hz (Deep Memorization)', 'থিটা 6 Hz (গভীর মুখস্থ)')}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-500" />
                <h3 className="font-display text-sm font-bold">
                  {t('Pomodoro Focus Block', 'পোমোডোরো ফোকাস টাইমার')}
                </h3>
              </div>
              <div className="flex gap-1.5 text-xs">
                {[15, 25, 50].map((m) => (
                  <button
                    key={m}
                    type="button"
                    disabled={pomoRunning}
                    onClick={() => {
                      setPomoMinutes(m);
                      setPomoSecondsLeft(m * 60);
                    }}
                    className={`rounded-lg px-2.5 py-1 font-mono ${
                      pomoMinutes === m
                        ? 'bg-emerald-600 text-white'
                        : 'border border-zinc-200 dark:border-zinc-800'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-zinc-950 text-white py-6 text-center border border-zinc-800">
              <p className="font-mono text-4xl font-extrabold tabular-nums text-emerald-400">
                {String(Math.floor(pomoSecondsLeft / 60)).padStart(2, '0')}:
                {String(pomoSecondsLeft % 60).padStart(2, '0')}
              </p>
              <input
                type="text"
                value={pomoTopic}
                onChange={(e) => setPomoTopic(e.target.value)}
                placeholder={t('Study topic...', 'পড়ার বিষয়...')}
                className="mt-3 w-4/5 max-w-xs rounded-xl bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-xs text-center text-zinc-200"
              />
              <div className="mt-3 flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPomoMsg('');
                    setPomoRunning((r) => !r);
                  }}
                  className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white"
                >
                  {pomoRunning ? t('Pause', 'বিরতি') : t('Start Focus', 'শুরু করুন')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPomoRunning(false);
                    setPomoSecondsLeft(pomoMinutes * 60);
                  }}
                  className="rounded-xl border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300"
                >
                  {t('Reset', 'রিসেট')}
                </button>
              </div>
            </div>

            {pomoMsg && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{pomoMsg}</p>
            )}

            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                {t(`Recent Study Logs (${studyLogs.length})`, `সাম্প্রতিক স্টাডি লগ (${studyLogs.length})`)}
              </p>
              {studyLogs.slice(0, 6).map((log) => (
                <div
                  key={log.id}
                  className="flex items-center justify-between text-xs rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5"
                >
                  <span className="truncate">{log.topic}</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 shrink-0 ml-2">
                    {log.minutes}m
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
