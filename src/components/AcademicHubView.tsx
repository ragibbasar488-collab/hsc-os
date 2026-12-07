import {
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  GraduationCap,
  Headphones,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { normalizeAcademicGroup } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { cacheAcademicHubOffline } from '../lib/pushClient';
import { subscribeToMockTestScores, subscribeToStudyStreaks } from '../lib/store';
import type { MockTestScore, StudyStreak, User } from '../types';
import { BoardCountdownStreakWidget } from './BoardCountdownStreakWidget';
import { HscProMockTest } from './HscProMockTest';
import { MilestoneBadgesPanel } from './MilestoneBadgesPanel';
import { OfflineQuizPanel } from './OfflineQuizPanel';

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
}: {
  currentUser: User;
  appLang?: AppLanguage;
  isPro?: boolean;
  onOpenMonetize?: () => void;
}) {
  const normalizedGroup = normalizeAcademicGroup(currentUser.section);
  const track = STREAM_SUBJECTS[normalizedGroup] ? normalizedGroup : 'Science';
  const storageKey = `hsc-ultimate-academic-${currentUser.id}`;

  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);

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
    return () => {
      unsubStreaks();
      unsubMocks();
    };
  }, []);

  useEffect(() => {
    setNewSubject(STREAM_SUBJECTS[track][0]);
  }, [track]);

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
  }, [storageKey, chapters, tasks, workspaceLoaded]);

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

        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Storage mode</p>
          <p className="mt-1 font-display text-lg font-bold">On this device only</p>
          <p className="mt-3 text-[11px] text-zinc-500">
            Saved in browser localStorage (not synced across phones or browsers)
          </p>
        </div>
      </section>

      <BoardCountdownStreakWidget
        currentUser={currentUser}
        appLang={appLang}
        externalStreaks={streaks}
        mockScores={mockScores}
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

      <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-violet-500">Daily planning</p>
          <h2 className="mt-1 font-display text-lg font-bold">My study tasks</h2>
        </div>
        <form onSubmit={addTask} className="flex gap-2">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a task, e.g. Solve Physics CQ set"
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
          <p className="text-center text-xs text-zinc-500 py-4">No tasks planned yet. Add a study task above.</p>
        ) : (
          <div className="space-y-2">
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
      </section>

      <p className="rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200">
        Important note: subject dropdown options are general stream examples and not an official NCTB syllabus database. Always verify exact chapter titles and combinations with your education board or college. Chapter tracker and study task data are stored locally on this browser/device only and do not cloud-sync across devices.
      </p>
    </div>
  );
}
