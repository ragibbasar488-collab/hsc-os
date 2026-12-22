import {
  ArrowRight,
  Atom,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Download,
  GraduationCap,
  Headphones,
  History,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Target,
  Timer,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { normalizeAcademicGroup } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { cacheAcademicHubOffline } from '../lib/pushClient';
import {
  subscribeToCurriculumModules,
  subscribeToMockTestScores,
  subscribeToStudyStreaks,
} from '../lib/store';
import type { CurriculumModule, MockTestScore, StudyStreak, User } from '../types';
import { AdmissionMockLab } from './AdmissionMockLab';
import { BoardCountdownStreakWidget } from './BoardCountdownStreakWidget';
import { ChapterMasteryHeatmap } from './ChapterMasteryHeatmap';
import {
  ChapterPracticeCenter,
  type ChapterLaunchRequest,
} from './ChapterPracticeCenter';
import { DailyReviewQueueCard } from './DailyReviewQueueCard';
import { DailyCountdownStudyPlanCard } from './DailyCountdownStudyPlanCard';
import {
  CreativeCqWritingLab,
  type CqWritingLaunchRequest,
} from './CreativeCqWritingLab';
import { HscProMockTest } from './HscProMockTest';
import { MilestoneBadgesPanel } from './MilestoneBadgesPanel';
import { OfflineQuizPanel } from './OfflineQuizPanel';
import { VoiceSearchButton } from './VoiceSearchButton';
import {
  parseAcademicBackupJson,
  readLastStudyActivity,
  triggerAcademicBackupDownload,
  type LastStudyActivity,
} from '../lib/mistakeLinks';

type Chapter = { id: string; subject: string; title: string; done: boolean };
type StudyTask = { id: string; title: string; done: boolean; createdAt: number };

const STREAM_SUBJECTS: Record<string, string[]> = {
  Science: ['Bangla', 'English', 'ICT', 'Physics', 'Chemistry', 'Higher Mathematics', 'Biology'],
  'Arts / Humanities': [
    'Bangla',
    'English',
    'ICT',
    'Civics & Good Governance',
    'Economics',
    'History',
    'Geography',
  ],
  'Commerce / Business Studies': [
    'Bangla',
    'English',
    'ICT',
    'Accounting',
    'Business Organization & Management',
    'Finance, Banking & Insurance',
    'Production Management & Marketing',
  ],
};

function makeId(): string {
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function AcademicHubView({
  currentUser,
  appLang = 'en',
  isPro = false,
  onOpenMonetize = () => {},
  onNavigateTab,
}: {
  currentUser: User;
  appLang?: AppLanguage;
  isPro?: boolean;
  onOpenMonetize?: () => void;
  onNavigateTab?: (tab: LastStudyActivity['tab']) => void;
}) {
  const bn = appLang === 'bn';
  const normalizedGroup = normalizeAcademicGroup(currentUser.section);
  const track = STREAM_SUBJECTS[normalizedGroup] ? normalizedGroup : 'Science';
  const storageKey = `hsc-ultimate-academic-${currentUser.id}`;

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);
  const [backupNotice, setBackupNotice] = useState('');
  const [backupError, setBackupError] = useState('');
  const backupFileRef = useRef<HTMLInputElement | null>(null);
  const [lastActivity] = useState<LastStudyActivity | null>(() => {
    const item = readLastStudyActivity();
    return item && item.tab !== 'hub' ? item : null;
  });
  const [chapterLaunchRequest, setChapterLaunchRequest] = useState<ChapterLaunchRequest | null>(null);
  const [cqLabLaunchRequest, setCqLabLaunchRequest] = useState<CqWritingLaunchRequest | null>(null);

  const [newSubject, setNewSubject] = useState(STREAM_SUBJECTS[track][0]);
  const [newChapter, setNewChapter] = useState('');
  const [newTask, setNewTask] = useState('');

  const [focusMinutes, setFocusMinutes] = useState(25);
  const [focusSeconds, setFocusSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [soundMode, setSoundMode] = useState<'off' | 'rain' | 'brown'>('off');
  const soundCtxRef = useRef<AudioContext | null>(null);
  const [streaks, setStreaks] = useState<StudyStreak[]>([]);
  const [mockScores, setMockScores] = useState<MockTestScore[]>([]);
  const [curriculumModules, setCurriculumModules] = useState<CurriculumModule[]>([]);
  const [curriculumTrackFilter, setCurriculumTrackFilter] = useState<string>(track);
  const [curriculumQuery, setCurriculumQuery] = useState('');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});

  // Customizable MCQ Practice Pacing Countdown Timer
  const [mcqTotalCount, setMcqTotalCount] = useState(25);
  const [secPerMcq, setSecPerMcq] = useState(45);
  const [mcqSecondsLeft, setMcqSecondsLeft] = useState(25 * 45);
  const [mcqTotalDurationSec, setMcqTotalDurationSec] = useState(25 * 45);
  const [mcqTimerRunning, setMcqTimerRunning] = useState(false);
  const [mcqSolvedCount, setMcqSolvedCount] = useState(0);
  const [mcqChimeEnabled, setMcqChimeEnabled] = useState(true);

  useEffect(() => {
    if (soundMode === 'off') {
      if (soundCtxRef.current) {
        void soundCtxRef.current.close().catch(() => {});
        soundCtxRef.current = null;
      }
      return;
    }

    const Ctx =
      typeof window !== 'undefined'
        ? window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        : undefined;
    if (!Ctx) return;

    const ctx = new Ctx();
    soundCtxRef.current = ctx;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      if (soundMode === 'brown') {
        lastOut = (lastOut + 0.02 * white) / 1.02;
        data[i] = lastOut * 2.4;
      } else {
        data[i] = white * 0.45;
      }
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = soundMode === 'rain' ? 'bandpass' : 'lowpass';
    filter.frequency.value = soundMode === 'rain' ? 1100 : 340;
    filter.Q.value = soundMode === 'rain' ? 0.65 : 0.7;

    const gain = ctx.createGain();
    gain.gain.value = soundMode === 'rain' ? 0.06 : 0.12;

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();

    return () => {
      try {
        source.stop();
        source.disconnect();
      } catch {
        // ignore
      }
      void ctx.close().catch(() => {});
      if (soundCtxRef.current === ctx) soundCtxRef.current = null;
    };
  }, [soundMode]);

  useEffect(() => {
    void cacheAcademicHubOffline();
  }, []);

  useEffect(() => {
    const unsubStreaks = subscribeToStudyStreaks(setStreaks, () => {});
    const unsubMocks = subscribeToMockTestScores(setMockScores, () => {});
    const unsubCur = subscribeToCurriculumModules(setCurriculumModules, () => {});
    return () => {
      unsubStreaks();
      unsubMocks();
      unsubCur();
    };
  }, []);

  useEffect(() => {
    setNewSubject(STREAM_SUBJECTS[track][0]);
    setCurriculumTrackFilter(track);
  }, [track]);

  const myWeakTopics = useMemo(() => {
    const mine = mockScores
      .filter((s) => s.user_id === currentUser.id)
      .sort((a, b) => a.accuracy_pct - b.accuracy_pct);
    const weakest = mine[0] || null;
    const strongest = mine.length > 0 ? mine[mine.length - 1] : null;
    const avgAccuracy =
      mine.length > 0
        ? Math.round(mine.reduce((acc, row) => acc + row.accuracy_pct, 0) / mine.length)
        : null;
    return { mine, weakest, strongest, avgAccuracy };
  }, [mockScores, currentUser.id]);

  const visibleCurriculum = useMemo(() => {
    const byTrack =
      curriculumTrackFilter === 'All'
        ? curriculumModules
        : curriculumModules.filter(
            (m) => m.stream === curriculumTrackFilter || m.stream === 'Common'
          );
    const q = curriculumQuery.trim().toLowerCase();
    if (!q) return byTrack;
    return byTrack.filter((m) => {
      const hay = [
        m.title,
        m.content,
        m.subject,
        m.stream,
        m.source_label,
        m.mcq_question || '',
        ...(m.mcq_options || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [curriculumModules, curriculumTrackFilter, curriculumQuery]);

  useEffect(() => {
    setWorkspaceLoaded(false);
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { chapters?: Chapter[]; tasks?: StudyTask[] };
        setChapters(Array.isArray(parsed.chapters) ? parsed.chapters : []);
        setTasks(Array.isArray(parsed.tasks) ? parsed.tasks : []);
      } else {
        setChapters([]);
        setTasks([]);
      }
    } catch {
      setChapters([]);
      setTasks([]);
    } finally {
      setWorkspaceLoaded(true);
    }
  }, [storageKey]);

  useEffect(() => {
    if (!workspaceLoaded) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ chapters, tasks }));
    } catch {
      // Ignore storage quota / private mode restrictions
    }
    if (typeof window !== 'undefined') {
      const done = tasks.filter((task) => task.done).length;
      window.dispatchEvent(
        new CustomEvent('hsc-study-tasks-updated', {
          detail: { userId: currentUser.id, done, total: tasks.length },
        })
      );
    }
  }, [storageKey, chapters, tasks, workspaceLoaded, currentUser.id]);

  const playGentleFinishChime = useCallback(() => {
    if (!mcqChimeEnabled || typeof window === 'undefined') return;
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    try {
      const ctx = new Ctx();
      const now = ctx.currentTime;
      const notes = [523.25, 659.25];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);
        gain.gain.setValueAtTime(0.001, now + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.5);
      });
      window.setTimeout(() => void ctx.close().catch(() => {}), 900);
    } catch {
      // ignore autoplay restrictions
    }
  }, [mcqChimeEnabled]);

  useEffect(() => {
    if (!mcqTimerRunning) return;
    const id = window.setInterval(() => {
      setMcqSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setMcqTimerRunning(false);
          playGentleFinishChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mcqTimerRunning, playGentleFinishChime]);

  useEffect(() => {
    if (!timerRunning) return;
    const timer = window.setInterval(() => {
      setFocusSeconds((value) => {
        if (value <= 1) {
          window.clearInterval(timer);
          setTimerRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning]);

  const doneCount = chapters.filter((chapter) => chapter.done).length;
  const progress = chapters.length ? Math.round((doneCount / chapters.length) * 100) : 0;
  const tasksDone = tasks.filter((task) => task.done).length;
  const sortedTasks = useMemo(
    () =>
      [...tasks].sort((a, b) =>
        a.done === b.done ? b.createdAt - a.createdAt : Number(a.done) - Number(b.done)
      ),
    [tasks]
  );

  const addChapter = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newChapter.trim()) return;
    setChapters((current) => [
      ...current,
      { id: makeId(), subject: newSubject, title: newChapter.trim(), done: false },
    ]);
    setNewChapter('');
  };

  const addTask = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTask.trim()) return;
    setTasks((current) => [
      ...current,
      { id: makeId(), title: newTask.trim(), done: false, createdAt: Date.now() },
    ]);
    setNewTask('');
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setFocusSeconds(focusMinutes * 60);
  };

  const applyMcqPreset = (count: number, perSec: number) => {
    const safeCount = Math.max(1, Math.min(200, Math.round(count) || 25));
    const safeSec = Math.max(5, Math.min(300, Math.round(perSec) || 45));
    const total = safeCount * safeSec;
    setMcqTimerRunning(false);
    setMcqTotalCount(safeCount);
    setSecPerMcq(safeSec);
    setMcqTotalDurationSec(total);
    setMcqSecondsLeft(total);
    setMcqSolvedCount(0);
  };

  const adjustMcqTime = (deltaSeconds: number) => {
    setMcqSecondsLeft((prev) => {
      const next = Math.max(0, prev + deltaSeconds);
      setMcqTotalDurationSec((currTotal) => Math.max(next, currTotal));
      return next;
    });
  };

  const mcqElapsedSec = Math.max(0, mcqTotalDurationSec - mcqSecondsLeft);
  const targetQuestionNum = Math.min(
    mcqTotalCount,
    Math.floor(mcqElapsedSec / Math.max(1, secPerMcq)) + 1
  );
  const currentQuestionElapsed = mcqElapsedSec % Math.max(1, secPerMcq);
  const currentQuestionRemaining = Math.max(0, secPerMcq - currentQuestionElapsed);
  const mcqRemainingPct =
    mcqTotalDurationSec > 0 ? Math.round((mcqSecondsLeft / mcqTotalDurationSec) * 100) : 0;
  const mcqMinsStr = Math.floor(mcqSecondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const mcqSecsStr = (mcqSecondsLeft % 60).toString().padStart(2, '0');

  const minutes = Math.floor(focusSeconds / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (focusSeconds % 60).toString().padStart(2, '0');

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-6 sm:p-9 text-white">
        <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">
            Bangladesh HSC student workspace
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Make every study session count.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
            Welcome, {currentUser.nickname || currentUser.full_name.split(' ')[0]}. Organize your chapters, manage daily study tasks, and run distraction-free focus sprints.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200">
            <GraduationCap className="h-4 w-4" />
            <span>{track}</span>
          </div>
        </div>
      </section>

      {/* Personalised Quick Resume Card & Smart Daily Shortcuts */}
      <section className="rounded-2xl border border-violet-500/25 bg-violet-50/40 dark:bg-violet-950/15 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
            <History className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              {bn ? 'দ্রুত ফিরে যান · স্মার্ট ড্যাশবোর্ড' : 'Quick Resume · Personal Dashboard'}
            </p>
            <p className="text-sm font-bold text-zinc-950 dark:text-zinc-50 truncate mt-0.5">
              {lastActivity
                ? bn
                  ? `সর্বশেষ কাজ: ${lastActivity.labelBn}`
                  : `Last visited: ${lastActivity.labelEn}`
                : chapters.some((c) => !c.done)
                  ? bn
                    ? `পরবর্তী অধ্যায়: ${chapters.find((c) => !c.done)?.title}`
                    : `Next chapter: ${chapters.find((c) => !c.done)?.title}`
                  : tasks.some((t) => !t.done)
                    ? bn
                      ? `বাকি কাজ: ${tasks.find((t) => !t.done)?.title}`
                      : `Pending task: ${tasks.find((t) => !t.done)?.title}`
                    : bn
                      ? 'আজকের HSC প্রস্তুতি শুরু করুন'
                      : 'Jump straight into your HSC study flow'}
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
              {bn
                ? `${chapters.filter((c) => !c.done).length}টি অধ্যায় বাকি · ${tasks.filter((t) => !t.done).length}টি দৈনিক কাজ বাকি`
                : `${chapters.filter((c) => !c.done).length} chapter(s) pending · ${tasks.filter((t) => !t.done).length} daily task(s) left`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {lastActivity && onNavigateTab && (
            <button
              type="button"
              onClick={() => onNavigateTab(lastActivity.tab)}
              className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <span>{bn ? 'চালিয়ে যান' : 'Resume'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
          {onNavigateTab && (
            <>
              <button
                type="button"
                onClick={() => onNavigateTab('formulas')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <Atom className="h-3.5 w-3.5 text-violet-500" />
                <span>{bn ? 'সূত্র ভাণ্ডার' : 'Formulas'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('resources')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-sky-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5 text-sky-500" />
                <span>{bn ? 'নোটস ও PDF' : 'Notes & PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('ai-studio')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-emerald-400 px-3 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                <span>{bn ? 'AI স্টুডিও' : 'AI Studio'}</span>
              </button>
            </>
          )}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Chapter progress</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{progress}%</p>
          <div className="mt-3 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div className="h-2 rounded-full bg-violet-500 transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-1.5 text-[11px] text-zinc-500">
            {doneCount} of {chapters.length} added chapters completed
          </p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Study tasks</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {tasksDone}/{tasks.length}
          </p>
          <p className="mt-3 text-[11px] text-zinc-500">Completed in your personal task list</p>
        </div>

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-2.5">
          <div>
            <p className="text-xs text-zinc-500">
              {bn ? 'দ্রুত লোকাল স্টোরেজ ও ব্যাকআপ' : 'Local Storage & Backup'}
            </p>
            <p className="mt-1 font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {bn ? 'ডিভাইসে সংরক্ষিত (দ্রুত গতি)' : 'Fast on-device storage'}
            </p>
          </div>

          <input
            ref={backupFileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                try {
                  const parsed = parseAcademicBackupJson(String(reader.result || ''));
                  setChapters((prev) => {
                    const seen = new Set(prev.map((c) => `${c.subject}|${c.title.toLowerCase()}`));
                    const added = parsed.chapters.filter(
                      (c) => !seen.has(`${c.subject}|${c.title.toLowerCase()}`)
                    );
                    return [...added, ...prev];
                  });
                  setTasks((prev) => {
                    const seen = new Set(prev.map((t) => t.title.toLowerCase()));
                    const added = parsed.tasks.filter((t) => !seen.has(t.title.toLowerCase()));
                    return [...added, ...prev];
                  });
                  setBackupError('');
                  setBackupNotice(
                    bn
                      ? `ব্যাকআপ যুক্ত হয়েছে: ${parsed.chapters.length}টি অধ্যায় ও ${parsed.tasks.length}টি কাজ।`
                      : `Imported backup: ${parsed.chapters.length} chapter(s) & ${parsed.tasks.length} task(s) merged.`
                  );
                } catch (err) {
                  setBackupNotice('');
                  setBackupError(
                    err instanceof Error
                      ? err.message
                      : bn
                        ? 'সঠিক JSON ব্যাকআপ ফাইল নির্বাচন করুন।'
                        : 'Please select a valid HSC OS backup JSON file.'
                  );
                }
              };
              reader.readAsText(file);
            }}
          />

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setBackupError('');
                triggerAcademicBackupDownload({
                  schema: 'hsc_os_academic_backup_v1',
                  exportedAt: new Date().toISOString(),
                  userId: currentUser.id,
                  chapters,
                  tasks,
                });
                setBackupNotice(
                  bn
                    ? 'আপনার অধ্যায় ও কাজের ব্যাকআপ ফাইল ডাউনলোড হয়েছে!'
                    : 'Backup file downloaded (.json). Import it anytime on web or Android APK.'
                );
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold hover:opacity-90 cursor-pointer"
            >
              <Download className="h-3 w-3" />
              <span>{bn ? 'ব্যাকআপ' : 'Export JSON'}</span>
            </button>
            <button
              type="button"
              onClick={() => backupFileRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer"
            >
              <Upload className="h-3 w-3" />
              <span>{bn ? 'রিস্টোর' : 'Import'}</span>
            </button>
          </div>
          {(backupNotice || backupError) && (
            <p
              className={`text-[10px] leading-snug ${
                backupError
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {backupError || backupNotice}
            </p>
          )}
        </div>
      </section>

      <DailyCountdownStudyPlanCard
        currentUser={currentUser}
        appLang={appLang}
        streaks={streaks}
        onLaunchAction={(action) => {
          if (action === 'mcq') {
            setChapterLaunchRequest({
              mode: 'focus_tab',
              tab: 'practice',
              tick: Date.now(),
            });
            document.getElementById('hsc-chapter-practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (action === 'cq' || action === 'writing') {
            setCqLabLaunchRequest({ tab: action, tick: Date.now() });
            document.getElementById('hsc-cq-writing-lab')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else if (action === 'formulas') {
            onNavigateTab?.('formulas');
          }
        }}
      />

      <DailyReviewQueueCard
        currentUser={currentUser}
        appLang={appLang}
        onStartMistakeReview={(questionIds) =>
          setChapterLaunchRequest({
            mode: 'mistakes',
            questionIds,
            tick: Date.now(),
          })
        }
        onOpenChapterPractice={() =>
          setChapterLaunchRequest({
            mode: 'focus_tab',
            tab: 'practice',
            tick: Date.now(),
          })
        }
        onOpenFormulas={onNavigateTab ? () => onNavigateTab('formulas') : undefined}
      />

      <ChapterMasteryHeatmap
        currentUser={currentUser}
        appLang={appLang}
        onPracticeChapter={(chapterId) => {
          setChapterLaunchRequest({
            mode: 'chapter',
            chapterId,
            tick: Date.now(),
          });
          document
            .getElementById('hsc-chapter-practice')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        onOpenFormulas={onNavigateTab ? () => onNavigateTab('formulas') : undefined}
      />

      <div id="hsc-chapter-practice">
        <ChapterPracticeCenter
          currentUser={currentUser}
          appLang={appLang}
          launchRequest={chapterLaunchRequest}
        />
      </div>

      <AdmissionMockLab currentUser={currentUser} appLang={appLang} />

      <CreativeCqWritingLab
        appLang={appLang}
        launchRequest={cqLabLaunchRequest}
      />

      <BoardCountdownStreakWidget
        currentUser={currentUser}
        appLang={appLang}
        externalStreaks={streaks}
        mockScores={mockScores}
        taskStats={{ done: tasksDone, total: tasks.length }}
      />

      <MilestoneBadgesPanel
        currentUser={currentUser}
        streaks={streaks}
        mockScores={mockScores}
        appLang={appLang}
      />

      <OfflineQuizPanel currentUser={currentUser} appLang={appLang} />

      <HscProMockTest
        currentUser={currentUser}
        isPro={isPro}
        appLang={appLang}
        onOpenMonetize={onOpenMonetize}
        streaks={streaks}
        mockScores={mockScores}
      />

      <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
              Personal syllabus tracker
            </p>
            <h2 className="mt-1 font-display text-lg font-bold">Track your chapters</h2>
            <p className="mt-1 text-xs text-zinc-500">
              Add your own chapter names from your official NCTB syllabus and track completion locally.
            </p>
          </div>
          <form onSubmit={addChapter} className="grid gap-2 sm:grid-cols-[.8fr_1.2fr_auto]">
            <select
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            >
              {STREAM_SUBJECTS[track].map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            <input
              value={newChapter}
              onChange={(e) => setNewChapter(e.target.value)}
              placeholder="e.g. Vector / Organic Chemistry"
              className="min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>

          {chapters.length === 0 ? (
            <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900 p-5 text-center text-xs text-zinc-500">
              No chapters added yet. Add your first subject chapter above.
            </p>
          ) : (
            <div className="space-y-2">
              {chapters.map((chapter) => (
                <div
                  key={chapter.id}
                  className="flex items-center gap-2 rounded-xl border border-zinc-100 dark:border-zinc-800 px-3 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setChapters((list) =>
                        list.map((item) => (item.id === chapter.id ? { ...item, done: !item.done } : item))
                      )
                    }
                    className="text-violet-500"
                    aria-label={chapter.done ? 'Mark incomplete' : 'Mark complete'}
                  >
                    {chapter.done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-semibold ${chapter.done ? 'line-through text-zinc-400' : ''}`}>
                      {chapter.title}
                    </p>
                    <p className="text-[10px] text-zinc-500">{chapter.subject}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChapters((list) => list.filter((item) => item.id !== chapter.id))}
                    aria-label="Delete chapter"
                    className="text-zinc-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
              {tLabel(appLang, 'Focus session', 'ফোকাস সেশন')}
            </p>
            <h2 className="mt-1 font-display text-lg font-bold">
              {tLabel(appLang, 'Pomodoro timer', 'পোমোডোরো টাইমার')}
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              {tLabel(
                appLang,
                'Stay locked into a single topic with ambient study audio.',
                'একটি নির্দিষ্ট টপিকে মনোযোগ ধরে রাখুন।'
              )}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950 p-5 text-center text-white">
            <Clock3 className="mx-auto h-5 w-5 text-cyan-300" />
            <p className="mt-2 font-mono text-5xl font-bold tabular-nums">
              {minutes}:{seconds}
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((running) => !running)}
                className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold hover:bg-violet-500"
              >
                {timerRunning ? tLabel(appLang, 'Pause', 'বিরতি') : tLabel(appLang, 'Start focus', 'শুরু করুন')}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className="rounded-xl border border-white/20 px-3 py-2 text-xs hover:bg-white/10"
              >
                <RotateCcw className="inline h-3 w-3 mr-1" />
                {tLabel(appLang, 'Reset', 'রিসেট')}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">
              <Headphones className="h-3.5 w-3.5 text-cyan-500" />
              {tLabel(appLang, 'Focus Soundscape', 'ফোকাস সাউন্ড')}
            </span>
            <div className="inline-flex rounded-lg bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold">
              {(
                [
                  { id: 'off', en: 'Off', bn: 'বন্ধ' },
                  { id: 'rain', en: 'Soft Rain', bn: 'বৃষ্টি' },
                  { id: 'brown', en: 'Deep Brown', bn: 'ফোকাস' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSoundMode(opt.id)}
                  className={`rounded-md px-2 py-0.5 transition-colors ${
                    soundMode === opt.id
                      ? 'bg-cyan-600 text-white'
                      : 'text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {tLabel(appLang, opt.en, opt.bn)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <label className="text-xs text-zinc-500">
              {tLabel(appLang, 'Session length', 'সেশনের সময়')}
            </label>
            <select
              value={focusMinutes}
              onChange={(e) => {
                const nextMins = Number(e.target.value);
                setFocusMinutes(nextMins);
                setTimerRunning(false);
                setFocusSeconds(nextMins * 60);
              }}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2 py-1.5 text-xs"
            >
              <option value={15}>15 minutes</option>
              <option value={25}>25 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>60 minutes</option>
            </select>
          </div>
          {focusSeconds === 0 && (
            <p className="rounded-lg bg-emerald-500/10 p-2 text-center text-xs text-emerald-600 dark:text-emerald-400">
              {tLabel(
                appLang,
                'Focus session complete. Take a short 5-minute break.',
                'ফোকাস সেশন সম্পন্ন! ৫ মিনিট বিশ্রাম নিন।'
              )}
            </p>
          )}
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-2 items-start">
        <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-violet-500">
                {tLabel(appLang, 'Daily planning', 'দৈনিক পরিকল্পনা')}
              </p>
              <h2 className="mt-1 font-display text-lg font-bold">
                {tLabel(appLang, 'My study tasks', 'আমার স্টাডি টাস্ক')}
              </h2>
            </div>
            {tasks.length > 0 && (
              <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {tasksDone}/{tasks.length} ({Math.round((tasksDone / tasks.length) * 100)}%)
              </span>
            )}
          </div>
          <form onSubmit={addTask} className="flex gap-2">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder={tLabel(
                appLang,
                'Add a task, e.g. Solve Physics CQ set',
                'একটি টাস্ক যোগ করুন, যেমন: পদার্থবিজ্ঞান CQ সমাধান'
              )}
              className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-xs focus:border-violet-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Add study task"
              className="rounded-xl bg-violet-600 px-3 py-2 text-white hover:bg-violet-500"
            >
              <Plus className="h-4 w-4" />
            </button>
          </form>
          {sortedTasks.length === 0 ? (
            <p className="text-center text-xs text-zinc-500 py-4">
              {tLabel(
                appLang,
                'No tasks planned yet. Complete tasks to fill your daily streak progress ring!',
                'এখনো কোনো টাস্ক নেই। টাস্ক সম্পন্ন করলে স্ট্রিক প্রগ্রেস রিং পূরণ হবে!'
              )}
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {sortedTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setTasks((list) =>
                        list.map((item) => (item.id === task.id ? { ...item, done: !item.done } : item))
                      )
                    }
                    className="text-violet-500"
                    aria-label={task.done ? 'Reopen task' : 'Complete task'}
                  >
                    {task.done ? <Check className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                  </button>
                  <span className={`flex-1 text-xs ${task.done ? 'line-through text-zinc-400' : ''}`}>
                    {task.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTasks((list) => list.filter((item) => item.id !== task.id))}
                    className="text-zinc-400 hover:text-red-500"
                    aria-label="Delete task"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                <Timer className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'MCQ Practice Pacer', 'MCQ অনুশীলন পেসার')}</span>
              </p>
              <h2 className="mt-1 font-display text-lg font-bold">
                {tLabel(appLang, 'Customizable MCQ Countdown', 'কাস্টম MCQ কাউন্টডাউন টাইমার')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setMcqChimeEnabled((v) => !v)}
              title={tLabel(appLang, 'Toggle completion chime', 'সমাপ্তি শব্দ চালু/বন্ধ')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                mcqChimeEnabled
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-zinc-200 dark:border-zinc-800 text-zinc-500'
              }`}
            >
              {mcqChimeEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{tLabel(appLang, mcqChimeEnabled ? 'Chime On' : 'Muted', mcqChimeEnabled ? 'শব্দ চালু' : 'মিউট')}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { q: 10, s: 45, labelEn: '10Q · 7.5m', labelBn: '১০টি · ৭.৫মি' },
              { q: 25, s: 45, labelEn: '25Q · 18m 45s', labelBn: '২৫টি · ১৮মি ৪৫সে' },
              { q: 25, s: 60, labelEn: '25Q · 25m (Board)', labelBn: '২৫টি · ২৫মি (বোর্ড)' },
              { q: 30, s: 60, labelEn: '30Q · 30m', labelBn: '৩০টি · ৩০মি' },
            ].map((preset) => {
              const active = mcqTotalCount === preset.q && secPerMcq === preset.s;
              return (
                <button
                  key={`${preset.q}_${preset.s}`}
                  type="button"
                  onClick={() => applyMcqPreset(preset.q, preset.s)}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    active
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-400'
                  }`}
                >
                  {tLabel(appLang, preset.labelEn, preset.labelBn)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <label className="space-y-1">
              <span className="text-[11px] text-zinc-500">
                {tLabel(appLang, 'Number of MCQs', 'MCQ সংখ্যা')}
              </span>
              <input
                type="number"
                min={1}
                max={200}
                value={mcqTotalCount}
                onChange={(e) => applyMcqPreset(Number(e.target.value), secPerMcq)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[11px] text-zinc-500">
                {tLabel(appLang, 'Seconds per MCQ', 'প্রতি MCQ সময় (সেকেন্ড)')}
              </span>
              <input
                type="number"
                min={5}
                max={300}
                value={secPerMcq}
                onChange={(e) => applyMcqPreset(mcqTotalCount, Number(e.target.value))}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 font-mono text-xs tabular-nums"
              />
            </label>
          </div>

          <div className="rounded-2xl bg-zinc-950 text-white p-4 space-y-3 border border-zinc-800">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="font-mono text-4xl font-extrabold tabular-nums tracking-tight">
                  {mcqMinsStr}:{mcqSecsStr}
                </p>
                <p className="text-[11px] text-zinc-400 font-mono tabular-nums mt-0.5">
                  {tLabel(
                    appLang,
                    `Target Pace: Q${targetQuestionNum}/${mcqTotalCount} · ${currentQuestionRemaining}s left on Q${targetQuestionNum}`,
                    `টার্গেট পেস: প্রশ্ন ${targetQuestionNum}/${mcqTotalCount} · এই প্রশ্নে ${currentQuestionRemaining}s বাকি`
                  )}
                </p>
              </div>
              <div className="text-right font-mono tabular-nums">
                <span className="block text-[10px] uppercase text-zinc-400">
                  {tLabel(appLang, 'Solved', 'সমাধান')}
                </span>
                <span className="text-lg font-bold text-emerald-400">
                  {mcqSolvedCount}/{mcqTotalCount}
                </span>
              </div>
            </div>

            <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  mcqRemainingPct <= 15
                    ? 'bg-rose-500'
                    : mcqRemainingPct <= 35
                      ? 'bg-amber-400'
                      : 'bg-emerald-500'
                }`}
                style={{ width: `${mcqRemainingPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    if (mcqSecondsLeft === 0) {
                      setMcqSecondsLeft(mcqTotalDurationSec);
                      setMcqSolvedCount(0);
                    }
                    setMcqTimerRunning((r) => !r);
                  }}
                  className="btn-press rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  {mcqTimerRunning
                    ? tLabel(appLang, 'Pause', 'বিরতি')
                    : mcqSecondsLeft === 0
                      ? tLabel(appLang, 'Restart', 'আবার শুরু')
                      : tLabel(appLang, 'Start MCQ Timer', 'টাইমার শুরু')}
                </button>
                <button
                  type="button"
                  onClick={() => applyMcqPreset(mcqTotalCount, secPerMcq)}
                  className="rounded-xl border border-white/15 px-3 py-1.5 text-xs hover:bg-white/10"
                >
                  <RotateCcw className="inline h-3 w-3 mr-1" />
                  {tLabel(appLang, 'Reset', 'রিসেট')}
                </button>
              </div>

              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => adjustMcqTime(60)}
                  className="rounded-lg border border-white/15 px-2 py-1 hover:bg-white/10"
                >
                  +1m
                </button>
                <button
                  type="button"
                  onClick={() => setMcqSolvedCount((c) => Math.min(mcqTotalCount, c + 1))}
                  className="rounded-lg bg-violet-600/80 hover:bg-violet-500 px-2.5 py-1 font-sans font-semibold text-white"
                >
                  +1 {tLabel(appLang, 'Done', 'শেষ')}
                </button>
              </div>
            </div>
          </div>

          {mcqSecondsLeft === 0 && (
            <p className="rounded-xl bg-emerald-500/10 p-2.5 text-center text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {tLabel(
                appLang,
                `Time up! You marked ${mcqSolvedCount} of ${mcqTotalCount} MCQs complete.`,
                `সময় শেষ! আপনি ${mcqTotalCount}টি MCQ-এর মধ্যে ${mcqSolvedCount}টি সমাধান করেছেন।`
              )}
            </p>
          )}
        </article>
      </section>

      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5">
              <Target className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Weak-Topic Analytics', 'দুর্বল বিষয় বিশ্লেষণ')}</span>
            </p>
            <h2 className="mt-1 font-display text-lg font-bold">
              {tLabel(appLang, 'Subject Readiness & Focus Diagnostics', 'বিষয়ভিত্তিক প্রস্তুতি ও ফোকাস')}
            </h2>
          </div>
          {myWeakTopics.avgAccuracy !== null && (
            <span className="rounded-xl border border-violet-300/60 dark:border-violet-800 bg-violet-50 dark:bg-violet-950/30 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 tabular-nums">
              {tLabel(appLang, `Avg Mock Accuracy: ${myWeakTopics.avgAccuracy}%`, `গড় মক নির্ভুলতা: ${myWeakTopics.avgAccuracy}%`)}
            </span>
          )}
        </div>

        {myWeakTopics.mine.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4">
            {tLabel(
              appLang,
              'Complete a Mock Test above to automatically identify your lowest-scoring subject and focus priorities.',
              'আপনার দুর্বল বিষয় ও ফোকাস অগ্রাধিকার শনাক্ত করতে উপরের মক টেস্টে অংশ নিন।'
            )}
          </p>
        ) : (
          <div className="space-y-3">
            <div className="grid gap-2.5 sm:grid-cols-2">
              {myWeakTopics.weakest && (
                <div className="rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/20 p-3">
                  <p className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    {tLabel(appLang, 'Priority Focus Area', 'অগ্রাধিকার ফোকাস')}
                  </p>
                  <p className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                    {myWeakTopics.weakest.subject_name} ({myWeakTopics.weakest.accuracy_pct}%)
                  </p>
                </div>
              )}
              {myWeakTopics.strongest && (
                <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/20 p-3">
                  <p className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    {tLabel(appLang, 'Strongest Subject', 'সবচেয়ে শক্তিশালী বিষয়')}
                  </p>
                  <p className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                    {myWeakTopics.strongest.subject_name} ({myWeakTopics.strongest.accuracy_pct}%)
                  </p>
                </div>
              )}
            </div>
            <div className="space-y-2">
              {myWeakTopics.mine.slice(0, 6).map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {item.subject_name}
                    </span>
                    <span className="font-mono tabular-nums text-zinc-500">
                      {item.accuracy_pct}% · {item.attempts} {item.attempts === 1 ? 'attempt' : 'attempts'}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        item.accuracy_pct < 60
                          ? 'bg-amber-500'
                          : item.accuracy_pct >= 80
                            ? 'bg-emerald-500'
                            : 'bg-violet-500'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(4, item.accuracy_pct))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-violet-500 flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Admin Curated Study Library', 'অ্যাডমিন কিউরেটেড স্টাডি লাইব্রেরি')}</span>
            </p>
            <h2 className="mt-1 font-display text-lg font-bold">
              {tLabel(appLang, 'Track Study Notes & Practice MCQs', 'বিভাগভিত্তিক নোটস ও অনুশীলন MCQ')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {['All', 'Science', 'Arts / Humanities', 'Commerce / Business Studies'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCurriculumTrackFilter(item)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  curriculumTrackFilter === item
                    ? 'bg-violet-600 text-white'
                    : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={curriculumQuery}
            onChange={(e) => setCurriculumQuery(e.target.value)}
            placeholder={tLabel(
              appLang,
              'Search study notes or MCQs by voice or text...',
              'মাইকে বলে বা লিখে নোটস ও MCQ খুঁজুন...'
            )}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-24 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {curriculumQuery && (
              <button
                type="button"
                onClick={() => setCurriculumQuery('')}
                aria-label={tLabel(appLang, 'Clear notes search', 'সার্চ মুছুন')}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <VoiceSearchButton
              appLang={appLang}
              showLangChip
              onTranscript={(txt) => setCurriculumQuery(txt)}
            />
          </div>
        </div>

        {visibleCurriculum.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 p-4">
            {curriculumQuery.trim()
              ? tLabel(
                  appLang,
                  `No study notes or MCQs match "${curriculumQuery.trim()}". Try clearing the search.`,
                  `"${curriculumQuery.trim()}" দিয়ে কোনো নোটস বা MCQ পাওয়া যায়নি। সার্চ মুছে আবার দেখুন।`
                )
              : tLabel(
                  appLang,
                  'No Admin curated notes or practice MCQs published for this track yet.',
                  'এই বিভাগের জন্য এখনো কোনো অ্যাডমিন কিউরেটেড নোটস বা MCQ প্রকাশ করা হয়নি।'
                )}
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {visibleCurriculum.map((mod) => {
              const selectedOpt = mcqAnswers[mod.id];
              const isAnswered = typeof selectedOpt === 'number';
              return (
                <article
                  key={mod.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                      {mod.source_label}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {mod.stream} · {mod.subject}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed">
                    {mod.content}
                  </p>

                  {mod.module_type === 'mcq_practice' && mod.mcq_question && mod.mcq_options && (
                    <div className="mt-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2">
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {mod.mcq_question}
                      </p>
                      <div className="space-y-1.5">
                        {mod.mcq_options.map((opt, idx) => {
                          const isCorrect = idx === mod.mcq_correct_index;
                          const isChosen = selectedOpt === idx;
                          return (
                            <button
                              key={`${mod.id}_opt_${idx}`}
                              type="button"
                              onClick={() =>
                                setMcqAnswers((prev) => ({ ...prev, [mod.id]: idx }))
                              }
                              className={`w-full text-left rounded-lg border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                                !isAnswered
                                  ? 'border-zinc-200 dark:border-zinc-800 hover:border-violet-400'
                                  : isCorrect
                                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-semibold'
                                    : isChosen
                                      ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                                      : 'border-zinc-200 dark:border-zinc-800 opacity-70'
                              }`}
                            >
                              {String.fromCharCode(65 + idx)}. {opt}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && mod.mcq_explanation && (
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400 pt-1">
                          {mod.mcq_explanation}
                        </p>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <p className="rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200">
        Important note: subject dropdown options and Admin Curated Study Notes/Practice MCQs are educational practice aids and not official NCTB board exam papers. Always verify exact chapter titles and combinations with your education board or college. Chapter tracker and study task data are stored locally on this device for maximum speed — use Export JSON / Import above to back up or move them across devices.
      </p>
    </div>
  );
}
