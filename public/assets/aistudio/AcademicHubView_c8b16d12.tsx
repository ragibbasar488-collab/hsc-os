import { BookOpen, BriefcaseBusiness, Check, CheckCircle2, Circle, Clock3, GraduationCap, Languages, Microscope, Plus, RotateCcw, Target, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { User } from '../types';

type Chapter = { id: string; subject: string; title: string; done: boolean };
type StudyTask = { id: string; title: string; done: boolean; createdAt: number };
const streamSubjects: Record<string, string[]> = {
  Science: ['Bangla', 'English', 'ICT', 'Physics', 'Chemistry', 'Higher Mathematics', 'Biology'],
  'Arts / Humanities': ['Bangla', 'English', 'ICT', 'Civics & Good Governance', 'Economics', 'History', 'Geography'],
  'Commerce / Business Studies': ['Bangla', 'English', 'ICT', 'Accounting', 'Business Organization & Management', 'Finance, Banking & Insurance', 'Production Management & Marketing'],
};
const makeId = () => `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export function AcademicHubView({ currentUser }: { currentUser: User }) {
  const track = streamSubjects[currentUser.section] ? currentUser.section : 'Science';
  const storageKey = `hsc-ultimate-academic-${currentUser.id}`;
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [workspaceLoaded, setWorkspaceLoaded] = useState(false);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [newSubject, setNewSubject] = useState(streamSubjects[track][0]);
  const [newChapter, setNewChapter] = useState('');
  const [newTask, setNewTask] = useState('');
  const [focusSeconds, setFocusSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [focusMinutes, setFocusMinutes] = useState(25);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { chapters?: Chapter[]; tasks?: StudyTask[] };
        setChapters(Array.isArray(parsed.chapters) ? parsed.chapters : []);
        setTasks(Array.isArray(parsed.tasks) ? parsed.tasks : []);
      }
    } catch { /* corrupted local cache is ignored; the user can continue with a fresh workspace */ }
    finally { setWorkspaceLoaded(true); }
  }, [storageKey]);

  useEffect(() => {
    if (!workspaceLoaded) return;
    try { localStorage.setItem(storageKey, JSON.stringify({ chapters, tasks })); } catch { /* storage can be disabled or full */ }
  }, [storageKey, chapters, tasks, workspaceLoaded]);

  useEffect(() => {
    if (!timerRunning) return;
    const timer = window.setInterval(() => setFocusSeconds((value) => {
      if (value <= 1) { window.clearInterval(timer); setTimerRunning(false); return 0; }
      return value - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [timerRunning]);

  const doneCount = chapters.filter((chapter) => chapter.done).length;
  const progress = chapters.length ? Math.round((doneCount / chapters.length) * 100) : 0;
  const tasksDone = tasks.filter((task) => task.done).length;
  const sortedTasks = useMemo(() => [...tasks].sort((a,b) => a.done === b.done ? b.createdAt-a.createdAt : Number(a.done)-Number(b.done)), [tasks]);

  const addChapter = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newChapter.trim()) return;
    setChapters((current) => [...current, { id: makeId(), subject: newSubject, title: newChapter.trim(), done: false }]);
    setNewChapter('');
  };
  const addTask = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newTask.trim()) return;
    setTasks((current) => [...current, { id: makeId(), title: newTask.trim(), done: false, createdAt: Date.now() }]);
    setNewTask('');
  };
  const resetTimer = () => { setTimerRunning(false); setFocusSeconds(focusMinutes * 60); };
  const minutes = Math.floor(focusSeconds / 60).toString().padStart(2, '0');
  const seconds = (focusSeconds % 60).toString().padStart(2, '0');

  return <div className="space-y-6 p-4 sm:p-6">
    <section className="relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-indigo-950 via-slate-900 to-zinc-950 p-6 sm:p-9 text-white">
      <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/5" />
      <div className="relative max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.22em] text-cyan-300">Bangladesh HSC student workspace</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">Make every study session count.</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Welcome, {currentUser.nickname || currentUser.full_name.split(' ')[0]}. Plan your work, track chapters, focus without distractions and learn with other students.</p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-slate-200"><GraduationCap className="h-4 w-4"/> {track}</div>
      </div>
    </section>

    <section className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4"><p className="text-xs text-zinc-500">Chapter progress</p><p className="mt-1 text-2xl font-bold">{progress}%</p><div className="mt-3 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800"><div className="h-2 rounded-full bg-violet-500 transition-all" style={{width:`${progress}%`}}/></div><p className="mt-1 text-[11px] text-zinc-500">{doneCount} of {chapters.length} added chapters completed</p></div>
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4"><p className="text-xs text-zinc-500">Study tasks</p><p className="mt-1 text-2xl font-bold">{tasksDone}/{tasks.length}</p><p className="mt-3 text-[11px] text-zinc-500">Tasks completed in your personal planner</p></div>
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4"><p className="text-xs text-zinc-500">Current study stream</p><p className="mt-1 text-lg font-bold">{track}</p><p className="mt-3 text-[11px] text-zinc-500">Your workspace is saved on this device</p></div>
    </section>

    <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
      <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div><p className="text-xs font-bold uppercase tracking-widest text-violet-500">Personal syllabus tracker</p><h2 className="mt-1 text-lg font-bold">Track your chapters</h2><p className="mt-1 text-xs text-zinc-500">Add the chapters from your current NCTB syllabus and mark them as you complete them.</p></div>
        <form onSubmit={addChapter} className="grid gap-2 sm:grid-cols-[.8fr_1.2fr_auto]">
          <select value={newSubject} onChange={(e)=>setNewSubject(e.target.value)} className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs">{streamSubjects[track].map((subject)=><option key={subject}>{subject}</option>)}</select>
          <input value={newChapter} onChange={(e)=>setNewChapter(e.target.value)} placeholder="Chapter or topic name" className="min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs" />
          <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white"><Plus className="h-3.5 w-3.5"/> Add</button>
        </form>
        {chapters.length===0 ? <p className="rounded-xl bg-zinc-50 dark:bg-zinc-900 p-5 text-center text-xs text-zinc-500">No chapters added yet. Add your first subject chapter above.</p> : <div className="space-y-2">{chapters.map((chapter)=><div key={chapter.id} className="flex items-center gap-2 rounded-xl border border-zinc-100 dark:border-zinc-800 px-3 py-2.5"><button type="button" onClick={()=>setChapters((list)=>list.map((item)=>item.id===chapter.id?{...item,done:!item.done}:item))} className="text-violet-500" aria-label={chapter.done?'Mark incomplete':'Mark complete'}>{chapter.done?<CheckCircle2 className="h-5 w-5"/>:<Circle className="h-5 w-5"/>}</button><div className="min-w-0 flex-1"><p className={`text-xs font-semibold ${chapter.done?'line-through text-zinc-400':''}`}>{chapter.title}</p><p className="text-[10px] text-zinc-500">{chapter.subject}</p></div><button type="button" onClick={()=>setChapters((list)=>list.filter((item)=>item.id!==chapter.id))} aria-label="Delete chapter" className="text-zinc-400 hover:text-red-500"><Trash2 className="h-4 w-4"/></button></div>)}</div>}
      </article>

      <article className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div><p className="text-xs font-bold uppercase tracking-widest text-cyan-600">Focus session</p><h2 className="mt-1 text-lg font-bold">Study timer</h2><p className="mt-1 text-xs text-zinc-500">A simple focus timer. Keep your phone away and focus on one topic.</p></div>
        <div className="rounded-2xl bg-slate-950 p-5 text-center text-white"><Clock3 className="mx-auto h-5 w-5 text-cyan-300"/><p className="mt-2 font-mono text-5xl font-bold tabular-nums">{minutes}:{seconds}</p><div className="mt-4 flex justify-center gap-2"><button type="button" onClick={()=>setTimerRunning((running)=>!running)} className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold">{timerRunning?'Pause':'Start focus'}</button><button type="button" onClick={resetTimer} className="rounded-xl border border-white/20 px-3 py-2 text-xs"><RotateCcw className="inline h-3 w-3 mr-1"/>Reset</button></div></div>
        <div className="flex items-center justify-between gap-2"><label className="text-xs text-zinc-500">Session length</label><select value={focusMinutes} onChange={(e)=>{setFocusMinutes(Number(e.target.value));setTimerRunning(false);setFocusSeconds(Number(e.target.value)*60);}} className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-2 py-1.5 text-xs"><option value={15}>15 minutes</option><option value={25}>25 minutes</option><option value={45}>45 minutes</option><option value={60}>60 minutes</option></select></div>
        {focusSeconds===0&&<p className="rounded-lg bg-emerald-500/10 p-2 text-center text-xs text-emerald-600">Focus session complete. Take a short break.</p>}
      </article>
    </section>

    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
      <div><p className="text-xs font-bold uppercase tracking-widest text-violet-500">Daily planning</p><h2 className="mt-1 text-lg font-bold">My study tasks</h2></div>
      <form onSubmit={addTask} className="flex gap-2"><input value={newTask} onChange={(e)=>setNewTask(e.target.value)} placeholder="Add a task, e.g. Revise Physics Chapter 3" className="min-w-0 flex-1 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2.5 text-xs"/><button type="submit" className="rounded-xl bg-violet-600 px-3 py-2 text-white"><Plus className="h-4 w-4"/></button></form>
      {sortedTasks.length===0?<p className="text-center text-xs text-zinc-500 py-4">No tasks planned yet. Add a study task above.</p>:<div className="space-y-2">{sortedTasks.map((task)=><div key={task.id} className="flex items-center gap-2 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2.5"><button type="button" onClick={()=>setTasks((list)=>list.map((item)=>item.id===task.id?{...item,done:!item.done}:item))} className="text-violet-500" aria-label={task.done?'Reopen task':'Complete task'}>{task.done?<Check className="h-4 w-4"/>:<Circle className="h-4 w-4"/>}</button><span className={`flex-1 text-xs ${task.done?'line-through text-zinc-400':''}`}>{task.title}</span><button type="button" onClick={()=>setTasks((list)=>list.filter((item)=>item.id!==task.id))} className="text-zinc-400 hover:text-red-500" aria-label="Delete task"><Trash2 className="h-3.5 w-3.5"/></button></div>)}</div>}
    </section>
    <p className="rounded-xl bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-200">Curriculum note: subject lists are stream-level examples. Chapter names and subject combinations vary by board, session and college. Add and verify the exact chapters from your current NCTB syllabus. Planner and chapter data are saved locally on this device, not synced to other devices.</p>
  </div>;
}
