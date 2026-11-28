import {
  BookMarked,
  Clock,
  Download,
  Eraser,
  Headphones,
  ImagePlus,
  Mic,
  MicOff,
  PenTool,
  Play,
  Send,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  Waves,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  addStudyLogSql,
  askAiSolver,
  fetchStudySummary,
  generateAiDiagram,
  generateAiTts,
  getFreshIdToken,
  type SqlAiNote,
  type SqlStudyLog,
} from '../lib/studyApi';
import type { User } from '../types';

interface AiStudioViewProps {
  currentUser: User;
}

type StudioTab = 'tutor' | 'solver' | 'diagram' | 'soundscape';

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
  const binary = atob(base64);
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

export function AiStudioView({ currentUser }: AiStudioViewProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('solver');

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
  const [transcripts, setTranscripts] = useState<Array<{ id: string; role: 'you' | 'tutor'; text: string }>>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const liveActiveRef = useRef<boolean>(false);

  // Tab 2: Multimodal STEM Solver & TTS
  const [solveSubject, setSolveSubject] = useState(HSC_SUBJECTS[0]);
  const [solveLang, setSolveLang] = useState<'en' | 'bn' | 'bi'>('bi');
  const [solvePrompt, setSolvePrompt] = useState('');
  const [solveImage, setSolveImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [saveToNotes, setSaveToNotes] = useState(true);
  const [solving, setSolving] = useState(false);
  const [solveError, setSolveError] = useState('');
  const [solveResult, setSolveResult] = useState('');
  const [ttsLoading, setTtsLoading] = useState(false);
  const [ttsAudioUrl, setTtsAudioUrl] = useState('');

  // Tab 3: Diagram & Whiteboard
  const [diagramSubject, setDiagramSubject] = useState('Physics Optics / Mechanics');
  const [diagramTopic, setDiagramTopic] = useState('Projectile Motion Trajectory with vx, vy and Maximum Height H');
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

  const stopLiveSession = useCallback(() => {
    liveActiveRef.current = false;
    setLiveStatus('idle');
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
      stopLiveSession();
      stopSoundscape();
    };
  }, [stopLiveSession, stopSoundscape]);

  const schedulePcmPlayback = useCallback((base64Pcm: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;
    const samples = base64Pcm24kToFloat32(base64Pcm);
    if (samples.length === 0) return;
    const buffer = ctx.createBuffer(1, samples.length, 24000);
    buffer.getChannelData(0).set(samples);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = Math.max(now + 0.02, nextStartTimeRef.current);
    src.start(startAt);
    nextStartTimeRef.current = startAt + buffer.duration;
    activeSourcesRef.current.add(src);
    src.onended = () => {
      activeSourcesRef.current.delete(src);
    };
  }, []);

  const startLiveSession = async () => {
    stopLiveSession();
    setLiveError('');
    setLiveStatus('connecting');

    try {
      const token = await getFreshIdToken();
      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      await inputCtx.resume();
      await outputCtx.resume();
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${proto}//${window.location.host}/ws/live?token=${encodeURIComponent(
        token
      )}&subject=${encodeURIComponent(liveSubject)}&voice=${encodeURIComponent(liveVoice)}`;
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onmessage = (ev) => {
        try {
          const msg = JSON.parse(String(ev.data)) as {
            ready?: boolean;
            error?: string;
            audio?: string;
            interrupted?: boolean;
            inputTranscript?: string;
            outputTranscript?: string;
          };
          if (msg.error) {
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
          }
          if (msg.audio) {
            schedulePcmPlayback(msg.audio);
          }
          if (msg.inputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-24),
              { id: `u_${Date.now()}_${Math.random()}`, role: 'you', text: msg.inputTranscript! },
            ]);
          }
          if (msg.outputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-24),
              { id: `t_${Date.now()}_${Math.random()}`, role: 'tutor', text: msg.outputTranscript! },
            ]);
          }
        } catch {
          // ignore parse error
        }
      };

      ws.onerror = () => {
        setLiveError('Live Tutor WebSocket connection failed.');
        stopLiveSession();
      };

      ws.onclose = () => {
        if (liveActiveRef.current) {
          stopLiveSession();
        }
      };

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      source.connect(processor);
      processor.connect(inputCtx.destination);

      processor.onaudioprocess = (e) => {
        if (!liveActiveRef.current) return;
        const activeWs = wsRef.current;
        if (!activeWs || activeWs.readyState !== WebSocket.OPEN) return;
        const pcmBase64 = floatTo16BitPcmBase64(e.inputBuffer.getChannelData(0));
        activeWs.send(JSON.stringify({ audio: pcmBase64 }));
      };
    } catch (err) {
      setLiveError(
        err instanceof Error ? err.message : 'Microphone access or Live Tutor initialization failed.'
      );
      stopLiveSession();
    }
  };

  const sendLiveTextNudge = () => {
    const trimmed = liveTextInput.trim();
    if (!trimmed || !wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    wsRef.current.send(JSON.stringify({ text: trimmed }));
    setTranscripts((prev) => [
      ...prev.slice(-24),
      { id: `u_${Date.now()}`, role: 'you', text: trimmed },
    ]);
    setLiveTextInput('');
  };

  // Tab 2: Photo upload + Solve + TTS
  const handleSelectProblemImage = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setSolveError('Please select a JPEG, PNG, or WebP image.');
      return;
    }
    if (file.size > 2_500_000) {
      setSolveError('Image must be smaller than 2.5 MB.');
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

  const handleSolveQuestion = async () => {
    setSolveError('');
    setTtsAudioUrl('');
    setSolving(true);
    try {
      const res = await askAiSolver({
        prompt: solvePrompt,
        subject: solveSubject,
        language: solveLang,
        imageBase64: solveImage?.base64,
        imageMimeType: solveImage?.mimeType,
        saveToNotes: saveToNotes && sqlConfigured,
      });
      setSolveResult(res.text);
      if (res.savedNote) {
        setAiNotes((prev) => [res.savedNote!, ...prev].slice(0, 20));
      }
    } catch (err) {
      setSolveError(err instanceof Error ? err.message : 'AI solver request failed.');
    } finally {
      setSolving(false);
    }
  };

  const handleReadAloud = async () => {
    if (!solveResult.trim()) return;
    setTtsLoading(true);
    setSolveError('');
    try {
      const res = await generateAiTts({ text: solveResult.slice(0, 1800), voiceName: 'Kore' });
      setTtsAudioUrl(res.audioDataUrl);
    } catch (err) {
      setSolveError(err instanceof Error ? err.message : 'Speech synthesis failed.');
    } finally {
      setTtsLoading(false);
    }
  };

  // Tab 3: Diagram & Whiteboard
  const handleGenerateDiagram = async () => {
    setDiagramError('');
    setDiagramLoading(true);
    try {
      const res = await generateAiDiagram({ topic: diagramTopic, subject: diagramSubject });
      setDiagramResult(res);
    } catch (err) {
      setDiagramError(err instanceof Error ? err.message : 'Diagram generation failed.');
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

    // Pink noise buffer for soothing rain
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

    // Binaural Focus Wave (200Hz L, 210Hz or 206Hz R)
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
          // Play crisp completion chime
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
                setPomoMsg(`Completed ${pomoMinutes} min study block — saved to Cloud SQL!`);
              })
              .catch(() => {});
          } else {
            setPomoMsg(`Completed ${pomoMinutes} min study block!`);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [pomoRunning, pomoMinutes, pomoTopic, solveSubject, sqlConfigured]);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            AI Study Studio & Focus Lab
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Live Voice Tutor, Photo STEM/CQ Solver with Bangla & English TTS, SVG Diagram Generator, Whiteboard & Binaural Focus Synth.
          </p>
        </div>
        <span className="text-[11px] font-mono text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-lg px-2.5 py-1">
          Student: {currentUser.full_name}
        </span>
      </div>

      {/* Studio Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
        {[
          { id: 'solver' as StudioTab, label: 'STEM & Photo Solver', icon: Sparkles },
          { id: 'tutor' as StudioTab, label: 'Live Voice Tutor', icon: Mic },
          { id: 'diagram' as StudioTab, label: 'Diagram & Whiteboard', icon: PenTool },
          { id: 'soundscape' as StudioTab, label: 'Focus Synth & Pomodoro', icon: Headphones },
        ].map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-violet-600 text-white'
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: LIVE VOICE TUTOR */}
      {activeTab === 'tutor' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40">
            <h3 className="font-display text-base font-bold">Real-Time Voice Tutor</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Speak directly with your HSC tutor over 16kHz/24kHz low-latency audio. Ask derivations, Bangla explanations, or oral viva practice.
            </p>

            <label className="block space-y-1 text-xs">
              <span className="font-medium">Subject Context</span>
              <select
                value={liveSubject}
                disabled={liveStatus !== 'idle'}
                onChange={(e) => setLiveSubject(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs"
              >
                {HSC_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-medium">Tutor Voice</span>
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

            {liveError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                {liveError}
              </div>
            )}

            <div className="flex items-center gap-2">
              {liveStatus === 'idle' ? (
                <button
                  type="button"
                  onClick={() => void startLiveSession()}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Mic className="h-4 w-4" />
                  Start Live Voice Session
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopLiveSession}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-500 px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <MicOff className="h-4 w-4" />
                  {liveStatus === 'connecting' ? 'Connecting...' : 'End Voice Session'}
                </button>
              )}
            </div>

            <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-between pt-1">
              <span>Status: {liveStatus.toUpperCase()}</span>
              <span>16kHz PCM In / 24kHz PCM Out</span>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex flex-col h-[420px]">
            <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between">
              <span className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500">
                Live Session Transcript
              </span>
              <button
                type="button"
                onClick={() => setTranscripts([])}
                className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Clear
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {transcripts.length === 0 ? (
                <p className="text-xs text-zinc-500 text-center mt-16">
                  Start the voice session and ask any HSC Physics, Chemistry, Math, Biology, ICT, or Commerce question.
                </p>
              ) : (
                transcripts.map((t) => (
                  <div
                    key={t.id}
                    className={`rounded-xl px-3.5 py-2 text-xs max-w-[85%] ${
                      t.role === 'you'
                        ? 'ml-auto bg-violet-600 text-white'
                        : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    <span className="block text-[10px] opacity-75 font-semibold mb-0.5">
                      {t.role === 'you' ? 'You' : 'HSC Tutor'}
                    </span>
                    {t.text}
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
                placeholder={liveStatus === 'live' ? 'Send a quick equation or hint to the tutor...' : 'Connect voice session first...'}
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
                  <span className="font-medium">HSC Subject</span>
                  <select
                    value={solveSubject}
                    onChange={(e) => setSolveSubject(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                  >
                    {HSC_SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-medium">Explanation Language</span>
                  <select
                    value={solveLang}
                    onChange={(e) => setSolveLang(e.target.value as typeof solveLang)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
                  >
                    <option value="bi">Bilingual (English + বাংলা)</option>
                    <option value="en">English (Board Standard)</option>
                    <option value="bn">Bangla (বাংলা)</option>
                  </select>
                </label>
              </div>

              <textarea
                rows={4}
                value={solvePrompt}
                onChange={(e) => setSolvePrompt(e.target.value)}
                placeholder="Paste any HSC CQ (সৃজনশীল), math derivation, organic reaction, accounting ledger, or physics problem..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-900">
                    <ImagePlus className="h-3.5 w-3.5 text-violet-500" />
                    <span>{solveImage ? 'Change Photo' : 'Attach Question Photo'}</span>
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
                      Remove image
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
                    Save to Cloud SQL Notes
                  </label>
                )}
              </div>

              {solveImage && (
                <img
                  src={solveImage.preview}
                  alt="Uploaded question preview"
                  className="max-h-48 rounded-xl border border-zinc-200 dark:border-zinc-800 object-contain"
                />
              )}

              {solveError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
                  {solveError}
                </div>
              )}

              <button
                type="button"
                disabled={solving || (!solvePrompt.trim() && !solveImage)}
                onClick={() => void handleSolveQuestion()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 py-2.5 text-xs font-semibold text-white"
              >
                <Sparkles className="h-4 w-4" />
                {solving ? 'Solving step by step...' : 'Solve with AI HSC Tutor'}
              </button>
            </div>

            {solveResult && (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3 bg-zinc-50/70 dark:bg-zinc-900/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold">Step-by-Step Solution</h3>
                  <button
                    type="button"
                    disabled={ttsLoading}
                    onClick={() => void handleReadAloud()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-violet-500" />
                    {ttsLoading ? 'Generating Voice...' : 'Read Aloud'}
                  </button>
                </div>

                {ttsAudioUrl && (
                  <audio controls autoPlay src={ttsAudioUrl} className="w-full h-9" />
                )}

                <div className="whitespace-pre-wrap text-xs leading-relaxed text-zinc-800 dark:text-zinc-200 font-sans">
                  {solveResult}
                </div>
              </div>
            )}
          </div>

          {/* Saved AI Notes from Cloud SQL */}
          <aside className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
            <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-violet-500" />
              <h3 className="font-display text-sm font-bold">Cloud SQL Saved AI Notes</h3>
            </div>
            {aiNotes.length === 0 ? (
              <p className="p-6 text-center text-xs text-zinc-500">
                Solved questions saved to your notes will appear here across devices.
              </p>
            ) : (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 max-h-[34rem] overflow-y-auto">
                {aiNotes.map((note) => (
                  <div key={note.id} className="p-4 space-y-1.5">
                    <span className="text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                      {note.subject}
                    </span>
                    <p className="text-xs font-semibold line-clamp-2">{note.prompt}</p>
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-400 whitespace-pre-wrap line-clamp-4">
                      {note.responseText}
                    </p>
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
            <h3 className="font-display text-sm font-bold">HSC Vector Diagram Generator</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <input
                type="text"
                value={diagramSubject}
                onChange={(e) => setDiagramSubject(e.target.value)}
                placeholder="Subject (e.g. Physics, Biology)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2"
              />
              <button
                type="button"
                disabled={diagramLoading || !diagramTopic.trim()}
                onClick={() => void handleGenerateDiagram()}
                className="rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2 font-semibold text-white"
              >
                {diagramLoading ? 'Drawing Vector...' : 'Generate Study Diagram'}
              </button>
            </div>
            <input
              type="text"
              value={diagramTopic}
              onChange={(e) => setDiagramTopic(e.target.value)}
              placeholder="Diagram prompt (e.g. Wheatstone Bridge Circuit, Plant Chloroplast, Concave Lens Ray Diagram)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
            />
            {diagramError && (
              <p className="text-xs text-rose-500">{diagramError}</p>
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
                  <div>
                    <p className="font-bold">{diagramResult.title}</p>
                    <p className="text-zinc-500 mt-0.5">{diagramResult.caption}</p>
                    {diagramResult.keyFormula && (
                      <p className="font-mono text-emerald-600 dark:text-emerald-400 mt-1">
                        {diagramResult.keyFormula}
                      </p>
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
                Generate clean labeled diagrams for Physics circuits, ray optics, Biology structures, or Conic sections.
              </div>
            )}
          </div>

          {/* Interactive Study Whiteboard */}
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold">Rough Sketch & Formula Whiteboard</h3>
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
          {/* Procedural Web Audio Focus Synth */}
          <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Waves className="h-4 w-4 text-violet-500" />
                <h3 className="font-display text-sm font-bold">Procedural Study Soundscape</h3>
              </div>
              <button
                type="button"
                onClick={() => void toggleSoundscape()}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white ${
                  soundPlaying ? 'bg-rose-600 hover:bg-rose-500' : 'bg-violet-600 hover:bg-violet-500'
                }`}
              >
                {soundPlaying ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {soundPlaying ? 'Stop Audio' : 'Start Focus Audio'}
              </button>
            </div>
            <p className="text-xs text-zinc-500">
              100% browser-synthesized Web Audio API pink-noise rain and binaural focus waves (use headphones for binaural effect).
            </p>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="flex justify-between">
                  <span>Soft Rain Ambient</span>
                  <span className="font-mono">{Math.round(rainGainVal * 100)}%</span>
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
                  <span>Binaural Focus Wave</span>
                  <span className="font-mono">{Math.round(binauralGainVal * 100)}%</span>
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
                  Alpha 10 Hz (Active Study)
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
                  Theta 6 Hz (Deep Memorization)
                </button>
              </div>
            </div>
          </div>

          {/* Cloud SQL Pomodoro Study Logger */}
          <div className="lg:col-span-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-emerald-500" />
                <h3 className="font-display text-sm font-bold">Pomodoro Focus Block</h3>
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
                placeholder="Study topic..."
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
                  {pomoRunning ? 'Pause' : 'Start Focus'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPomoRunning(false);
                    setPomoSecondsLeft(pomoMinutes * 60);
                  }}
                  className="rounded-xl border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-300"
                >
                  Reset
                </button>
              </div>
            </div>

            {pomoMsg && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">{pomoMsg}</p>
            )}

            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                Recent Study Logs ({studyLogs.length})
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
