import { BookOpen, HelpCircle, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { formatRelativeTime } from '../lib/api';
import {
  createCurriculumModule,
  deleteCurriculumModule,
  subscribeToCurriculumModules,
} from '../lib/store';
import type {
  CurriculumModule,
  CurriculumModuleType,
  CurriculumStream,
  User,
} from '../types';

const STREAMS: CurriculumStream[] = [
  'Science',
  'Arts / Humanities',
  'Commerce / Business Studies',
  'Common',
];

export function AdminCurriculumCmsPanel({ currentUser }: { currentUser: User }) {
  const [modules, setModules] = useState<CurriculumModule[]>([]);
  const [loading, setLoading] = useState(true);
  const [streamFilter, setStreamFilter] = useState<'All' | CurriculumStream>('All');

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Physics 1st Paper');
  const [stream, setStream] = useState<CurriculumStream>('Science');
  const [moduleType, setModuleType] = useState<CurriculumModuleType>('note');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');

  const [mcqQuestion, setMcqQuestion] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctIndex, setCorrectIndex] = useState(0);
  const [mcqExplanation, setMcqExplanation] = useState('');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToCurriculumModules(
      (list) => {
        setModules(list);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Could not load curriculum modules.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');
    setSaving(true);
    try {
      const options = [optA, optB, optC, optD].map((s) => s.trim()).filter(Boolean);
      await createCurriculumModule(currentUser, {
        title,
        subject,
        stream,
        moduleType,
        summary,
        content,
        mcqQuestion: moduleType === 'mcq_practice' ? mcqQuestion : undefined,
        mcqOptions: moduleType === 'mcq_practice' ? options : undefined,
        mcqCorrectIndex: moduleType === 'mcq_practice' ? correctIndex : undefined,
        mcqExplanation: moduleType === 'mcq_practice' ? mcqExplanation : undefined,
      });
      setTitle('');
      setSummary('');
      setContent('');
      setMcqQuestion('');
      setOptA('');
      setOptB('');
      setOptC('');
      setOptD('');
      setCorrectIndex(0);
      setMcqExplanation('');
      setNotice('Curriculum module published to Academic Hub for students.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to publish module.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setError('');
    setNotice('');
    try {
      await deleteCurriculumModule(id);
      setNotice('Curriculum module removed.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove module.');
    }
  };

  const visibleModules =
    streamFilter === 'All'
      ? modules
      : modules.filter((m) => m.stream === streamFilter || m.stream === 'Common');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
            HSC Curriculum &amp; Practice Content CMS
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Publish Admin Curated Study Notes and Practice MCQs for Science, Arts/Humanities, and Business Studies students.
          </p>
        </div>
        <span className="rounded-lg border border-amber-300/70 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-2.5 py-1 text-[11px] font-medium text-amber-800 dark:text-amber-300">
          Displayed with &ldquo;Admin Curated&rdquo; label
        </span>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
      {notice && (
        <p className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/30 px-3.5 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
          {notice}
        </p>
      )}

      <form
        onSubmit={handlePublish}
        className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-4 sm:p-5 space-y-4"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              HSC Stream / Track
            </label>
            <select
              value={stream}
              onChange={(e) => setStream(e.target.value as CurriculumStream)}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            >
              {STREAMS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              maxLength={80}
              required
              placeholder="e.g. Physics 1st Paper / Accounting / Economics"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              Module Type
            </label>
            <select
              value={moduleType}
              onChange={(e) => setModuleType(e.target.value as CurriculumModuleType)}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            >
              <option value="note">Admin Curated Study Note</option>
              <option value="mcq_practice">Admin Practice MCQ</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              Module Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={180}
              required
              placeholder="e.g. Vector Calculus Quick Revision & Key Derivations"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              Short Summary (Optional)
            </label>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              maxLength={320}
              placeholder="1-line summary shown in Academic Hub"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
            Study Content / Key Points
          </label>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            maxLength={6000}
            required
            placeholder="Write accurate chapter notes, formulas, or exam writing steps (Bangla or English)..."
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
          />
        </div>

        {moduleType === 'mcq_practice' && (
          <div className="rounded-xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-zinc-950/60 p-3.5 space-y-3">
            <p className="text-xs font-semibold text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Practice MCQ Details</span>
            </p>
            <input
              type="text"
              value={mcqQuestion}
              onChange={(e) => setMcqQuestion(e.target.value)}
              maxLength={400}
              required
              placeholder="Enter MCQ question stem..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={optA}
                onChange={(e) => setOptA(e.target.value)}
                maxLength={180}
                required
                placeholder="Option A"
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={optB}
                onChange={(e) => setOptB(e.target.value)}
                maxLength={180}
                required
                placeholder="Option B"
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={optC}
                onChange={(e) => setOptC(e.target.value)}
                maxLength={180}
                placeholder="Option C (optional)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={optD}
                onChange={(e) => setOptD(e.target.value)}
                maxLength={180}
                placeholder="Option D (optional)"
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                  Correct Option
                </label>
                <select
                  value={correctIndex}
                  onChange={(e) => setCorrectIndex(Number(e.target.value))}
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                  Solution Explanation
                </label>
                <input
                  type="text"
                  value={mcqExplanation}
                  onChange={(e) => setMcqExplanation(e.target.value)}
                  maxLength={600}
                  placeholder="Why this answer is correct..."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs"
                />
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{saving ? 'Publishing...' : 'Publish to Academic Hub'}</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-sm font-bold flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-violet-500" />
            <span>Published Curriculum Modules ({visibleModules.length})</span>
          </h4>
          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', ...STREAMS] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStreamFilter(item)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  streamFilter === item
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                    : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="text-xs text-zinc-500 py-6 text-center">Loading curriculum modules...</p>
        ) : visibleModules.length === 0 ? (
          <p className="text-xs text-zinc-500 py-8 text-center rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
            No Admin curriculum modules published for this track yet. Use the form above to add study notes or practice MCQs.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleModules.map((mod) => (
              <article
                key={mod.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                      {mod.source_label}
                    </span>
                    <span className="text-[11px] text-zinc-500">
                      {mod.stream} · {mod.subject}
                    </span>
                  </div>
                  <h5 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {mod.title}
                  </h5>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3 whitespace-pre-wrap">
                    {mod.content}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500">
                  <span>
                    {mod.author_name} · {formatRelativeTime(mod.created_at)}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleDelete(mod.id)}
                    aria-label={`Delete ${mod.title}`}
                    className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
