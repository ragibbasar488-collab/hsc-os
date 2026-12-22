import {
  Check,
  Flame,
  Grid2x2,
  Printer,
  Share2,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { HSC_FORMULAS, type HscFormulaEntry } from '../data/hscFormulas';
import {
  buildChapterDiagnosticsReport,
  loadChapterPracticeState,
  type ChapterDiagnosticRow,
} from '../lib/chapterPracticeStore';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { printStudySheet } from '../lib/printSheet';
import { getPublicOrigin } from '../lib/runtimeOrigin';
import type { User } from '../types';

interface ChapterMasteryHeatmapProps {
  currentUser: User;
  appLang: AppLanguage;
  onPracticeChapter?: (chapterId: string) => void;
  onOpenFormulas?: () => void;
}

function statusCellClasses(status: ChapterDiagnosticRow['status']): string {
  switch (status) {
    case 'strong':
      return 'border-emerald-300/80 dark:border-emerald-700/70 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-900 dark:text-emerald-100';
    case 'developing':
      return 'border-amber-300/80 dark:border-amber-700/70 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-100';
    case 'weak':
      return 'border-rose-300/80 dark:border-rose-700/70 bg-rose-50 dark:bg-rose-950/45 text-rose-900 dark:text-rose-100';
    default:
      return 'border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400';
  }
}

function matchFormulasForChapters(rows: ChapterDiagnosticRow[]): HscFormulaEntry[] {
  if (rows.length === 0) return HSC_FORMULAS.slice(0, 6);
  const keywords = rows.flatMap((r) => {
    const clean = `${r.meta.chapterName} ${r.meta.subjectId}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 4);
    return clean;
  });

  const scored = HSC_FORMULAS.map((f) => {
    const haystack = `${f.subject} ${f.chapter} ${f.title}`.toLowerCase();
    let score = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) score += 1;
    }
    return { f, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.f);

  return scored.length > 0 ? scored : HSC_FORMULAS.slice(0, 6);
}

export function ChapterMasteryHeatmap({
  currentUser,
  appLang,
  onPracticeChapter,
  onOpenFormulas,
}: ChapterMasteryHeatmapProps) {
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [selectedSubject, setSelectedSubject] = useState<string>('ALL');
  const [examNightMode, setExamNightMode] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState('');

  const report = useMemo(
    () => buildChapterDiagnosticsReport(currentUser.id),
    [currentUser.id]
  );

  const practiceState = useMemo(
    () => loadChapterPracticeState(currentUser.id),
    [currentUser.id]
  );

  const activeMistakes = useMemo(
    () =>
      Object.values(practiceState.mistakes)
        .filter((m) => !m.masteredAt)
        .sort((a, b) => b.wrongCount - a.wrongCount)
        .slice(0, 8),
    [practiceState.mistakes]
  );

  const subjectOptions = report.subjectSummaries;

  const visibleRows = useMemo(() => {
    const base =
      selectedSubject === 'ALL'
        ? report.chapterRows
        : report.chapterRows.filter((r) => r.meta.subjectId === selectedSubject);
    if (examNightMode) {
      const priority = base.filter((r) => r.status === 'weak' || r.activeMistakes > 0 || r.status === 'developing');
      return priority.length > 0 ? priority : base.slice(0, 6);
    }
    return base;
  }, [report.chapterRows, selectedSubject, examNightMode]);

  const rapidFormulas = useMemo(
    () => matchFormulasForChapters(report.chapterRows.filter((r) => r.status === 'weak' || r.activeMistakes > 0)),
    [report.chapterRows]
  );

  const showToast = (msg: string) => {
    setCopiedNotice(msg);
    window.setTimeout(() => setCopiedNotice(''), 2800);
  };

  const handleShareWeeklyReport = async () => {
    const lines = [
      `HSC Ultimate OS — Weekly Progress Report`,
      `Student: ${currentUser.full_name}`,
      `Readiness: ${report.readinessScorePct}% (Grade Band: ${report.gradeBand})`,
      `Chapters Practiced: ${report.practicedChapters} / ${report.totalChapters}`,
      `Mastered: ${report.masteredChapters} | Needs Focus: ${report.weakChapters} | Active Mistakes: ${report.activeMistakesCount}`,
      `Overall Accuracy: ${report.overallAccuracyPct !== null ? `${report.overallAccuracyPct}%` : 'No attempts yet'}`,
      `Challenge Link: ${getPublicOrigin()}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast(
        t(
          'Progress report copied! Share with parents, teachers, or friends.',
          'প্রগ্রেস রিপোর্ট কপি হয়েছে! অভিভাবক, শিক্ষক বা বন্ধুদের সাথে শেয়ার করুন।'
        )
      );
    } catch {
      showToast(t('Could not copy report right now.', 'রিপোর্ট কপি করা যায়নি।'));
    }
  };

  const handlePrintRapidSheet = () => {
    const weakList = report.chapterRows
      .filter((r) => r.status === 'weak' || r.activeMistakes > 0)
      .map(
        (r) =>
          `• ${r.meta.chapterName} (${r.meta.chapterNameBn}) — ${r.accuracyPct !== null ? `${r.accuracyPct}%` : 'New'} · ${r.activeMistakes} active mistakes`
      )
      .join('\n');

    const formulaList = rapidFormulas
      .map((f) => `• ${f.title}: ${f.formula}\n  Tip: ${f.boardTip}`)
      .join('\n\n');

    printStudySheet({
      title: 'Exam-Night Rapid Revision Sheet',
      subtitle: `${currentUser.full_name} · Readiness ${report.readinessScorePct}% · ${new Date().toLocaleDateString()}`,
      sections: [
        {
          heading: 'Priority Weak Chapters',
          body: weakList || 'Great job — no weak chapters flagged yet! Keep revising practiced chapters.',
        },
        {
          heading: 'High-Yield Formulas to Memorize',
          body: formulaList,
        },
      ],
      footer: 'HSC Ultimate OS — Exam-Night Rapid Revision Pack',
    });
  };

  return (
    <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-4 sm:p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
            <Grid2x2 className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
              {t('Chapter Mastery Heatmap', 'অধ্যায়ভিত্তিক দক্ষতার হিটম্যাপ')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                'Spot strong vs weak NCTB chapters at a glance, or flip on Exam-Night Mode for high-yield mistakes and formulas.',
                'এক নজরে শক্তিশালী ও দুর্বল অধ্যায় দেখুন—অথবা পরীক্ষার রাতের মোডে শুধু ভুল ও গুরুত্বপূর্ণ সূত্র রিভিশন দিন।'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setExamNightMode((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              examNightMode
                ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                : 'border border-amber-400/60 dark:border-amber-600/60 bg-amber-50/70 dark:bg-amber-950/35 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/50'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            {examNightMode
              ? t('Exit Exam-Night Mode', 'হিটম্যাপে ফিরুন')
              : t('Exam-Night Revision', 'পরীক্ষার রাতের রিভিশন')}
          </button>

          <button
            type="button"
            onClick={() => void handleShareWeeklyReport()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-violet-500" />
            {t('Share Report', 'রিপোর্ট শেয়ার')}
          </button>

          <button
            type="button"
            onClick={handlePrintRapidSheet}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-emerald-500" />
            {t('Print PDF', 'PDF প্রিন্ট')}
          </button>
        </div>
      </div>

      {copiedNotice && (
        <div
          role="status"
          className="rounded-xl border border-emerald-300/70 dark:border-emerald-700/70 bg-emerald-50/90 dark:bg-emerald-950/60 px-3 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
        >
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>{copiedNotice}</span>
        </div>
      )}

      {/* Compact Summary KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 px-3 py-2.5">
          <span className="text-[11px] text-zinc-500">{t('Readiness', 'প্রস্তুতি স্কোর')}</span>
          <div className="font-display text-lg font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {report.readinessScorePct}%
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-800/70 bg-emerald-50/50 dark:bg-emerald-950/30 px-3 py-2.5">
          <span className="text-[11px] text-emerald-700 dark:text-emerald-300">{t('Mastered', 'দক্ষ (≥80%)')}</span>
          <div className="font-display text-lg font-bold tabular-nums text-emerald-700 dark:text-emerald-300">
            {report.masteredChapters}
          </div>
        </div>
        <div className="rounded-xl border border-rose-200/80 dark:border-rose-800/70 bg-rose-50/50 dark:bg-rose-950/30 px-3 py-2.5">
          <span className="text-[11px] text-rose-700 dark:text-rose-300">{t('Needs Focus', 'দুর্বল অধ্যায়')}</span>
          <div className="font-display text-lg font-bold tabular-nums text-rose-700 dark:text-rose-300">
            {report.weakChapters}
          </div>
        </div>
        <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/70 bg-amber-50/50 dark:bg-amber-950/30 px-3 py-2.5">
          <span className="text-[11px] text-amber-700 dark:text-amber-300">{t('Active Mistakes', 'সক্রিয় ভুল')}</span>
          <div className="font-display text-lg font-bold tabular-nums text-amber-700 dark:text-amber-300">
            {report.activeMistakesCount}
          </div>
        </div>
      </div>

      {/* Subject Filter Bar */}
      {!examNightMode && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSubject('ALL')}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                selectedSubject === 'ALL'
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {t('All Subjects', 'সব বিষয়')}
            </button>
            {subjectOptions.map((sub) => (
              <button
                key={sub.subjectId}
                type="button"
                onClick={() => setSelectedSubject(sub.subjectId)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  selectedSubject === sub.subjectId
                    ? 'bg-violet-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {appLang === 'bn' ? sub.labelBn : sub.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-[10px] font-medium text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              {t('≥80%', '≥৮০%')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
              {t('50–79%', '৫০–৭৯%')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
              {t('<50%', '<৫০%')}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm bg-zinc-300 dark:bg-zinc-700" />
              {t('New', 'নতুন')}
            </span>
          </div>
        </div>
      )}

      {examNightMode ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/25 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
              <Flame className="h-4 w-4" />
              <span>{t('Top Mistakes to Clear Tonight', 'আজ রাতেই যে ভুলগুলো ঠিক করবেন')}</span>
            </div>
            {activeMistakes.length === 0 ? (
              <p className="text-xs text-zinc-600 dark:text-zinc-400 py-2">
                {t(
                  'No active mistakes recorded yet! Start practicing chapters to build your smart cram sheet.',
                  'এখনো কোনো সক্রিয় ভুল জমা হয়নি! অধ্যায়ভিত্তিক অনুশীলন শুরু করুন।'
                )}
              </p>
            ) : (
              <div className="space-y-1.5">
                {activeMistakes.map((m) => (
                  <div
                    key={m.questionId}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white/80 dark:bg-zinc-950/60 border border-rose-200/70 dark:border-rose-900/60 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold truncate text-zinc-900 dark:text-zinc-100">
                        {appLang === 'bn' ? m.chapterNameBn : m.chapterName}
                      </div>
                      <div className="text-[11px] text-rose-600 dark:text-rose-300">
                        {t(`Missed ${m.wrongCount}×`, `${m.wrongCount} বার ভুল হয়েছে`)}
                      </div>
                    </div>
                    {onPracticeChapter && (
                      <button
                        type="button"
                        onClick={() => onPracticeChapter(m.chapterId)}
                        className="shrink-0 rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-500 cursor-pointer"
                      >
                        {t('Retry', 'আবার দিন')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-xl border border-violet-300/70 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/25 p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-700 dark:text-violet-300">
                <Sparkles className="h-4 w-4" />
                <span>{t('High-Yield Cram Formulas', 'জরুরি রিভিশন সূত্র')}</span>
              </div>
              {onOpenFormulas && (
                <button
                  type="button"
                  onClick={onOpenFormulas}
                  className="text-[11px] font-semibold text-violet-600 dark:text-violet-300 hover:underline cursor-pointer"
                >
                  {t('Open Vault', 'ভল্ট খুলুন')}
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
              {rapidFormulas.map((f) => (
                <div
                  key={f.id}
                  className="rounded-lg bg-white/85 dark:bg-zinc-950/65 border border-violet-200/70 dark:border-violet-900/60 px-3 py-2 text-xs space-y-0.5"
                >
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {appLang === 'bn' && f.banglaTitle ? f.banglaTitle : f.title}
                  </div>
                  <div className="font-mono text-[11px] text-violet-700 dark:text-violet-300 break-words">
                    {f.formula}
                  </div>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400">{f.boardTip}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5">
          {visibleRows.map((row) => (
            <button
              key={row.meta.id}
              type="button"
              onClick={() => onPracticeChapter?.(row.meta.id)}
              className={`rounded-xl border p-3 text-left transition-all hover:scale-[1.01] cursor-pointer ${statusCellClasses(row.status)}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-wide opacity-75 truncate">
                  {row.meta.subjectId.replace('_', ' ')}
                </span>
                <span className="font-mono text-xs font-bold tabular-nums shrink-0">
                  {row.accuracyPct !== null ? `${row.accuracyPct}%` : '—'}
                </span>
              </div>
              <div className="mt-1 text-xs font-bold line-clamp-2">
                {appLang === 'bn' ? row.meta.chapterNameBn : row.meta.chapterName}
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] opacity-80">
                <span>
                  {row.attempts > 0
                    ? `${row.correct}/${row.attempts} ${t('correct', 'সঠিক')}`
                    : t('Tap to start', 'শুরু করুন')}
                </span>
                {row.activeMistakes > 0 && (
                  <span className="font-semibold text-rose-600 dark:text-rose-300">
                    {row.activeMistakes} {t('missed', 'ভুল')}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
