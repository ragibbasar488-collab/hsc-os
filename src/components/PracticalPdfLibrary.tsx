import {
  Atom,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  HelpCircle,
  Microscope,
  Search,
  Sigma,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  HSC_PRACTICAL_PDFS,
  type PracticalExperiment,
  type PracticalSubject,
} from '../data/hscPracticalPdfs';
import { formatFileSize, formatRelativeTime } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { downloadCloudMedia } from '../lib/media';
import type { SharedStudyDocument } from '../types';

interface PracticalPdfLibraryProps {
  studentName: string;
  sharedDocs: SharedStudyDocument[];
  appLang?: AppLanguage;
}

type SubjectFilter = 'All' | PracticalSubject;

const SUBJECT_FILTERS: Array<{
  id: SubjectFilter;
  labelEn: string;
  labelBn: string;
  icon: typeof FlaskConical;
}> = [
  { id: 'All', labelEn: 'All Subjects', labelBn: 'সকল বিষয়', icon: BookOpen },
  { id: 'Physics', labelEn: 'Physics', labelBn: 'পদার্থবিজ্ঞান', icon: Atom },
  { id: 'Chemistry', labelEn: 'Chemistry', labelBn: 'রসায়ন', icon: FlaskConical },
  { id: 'Biology', labelEn: 'Biology', labelBn: 'জীববিজ্ঞান', icon: Microscope },
  { id: 'ICT', labelEn: 'ICT', labelBn: 'তথ্য ও যোগাযোগ প্রযুক্তি', icon: Cpu },
  { id: 'Higher Math', labelEn: 'Higher Math', labelBn: 'উচ্চতর গণিত', icon: Sigma },
];

async function generatePracticalPdf(exp: PracticalExperiment, studentName: string) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 52) {
      doc.addPage();
      y = 48;
    }
  };

  // Header
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(margin, 30, maxWidth, 78, 8, 8, 'F');
  doc.setTextColor(52, 211, 153);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(`HSC PRACTICAL LAB MANUAL · ${exp.subject.toUpperCase()} · ${exp.code}`, margin + 16, 48);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(13.5);
  const titleLines = doc.splitTextToSize(exp.title, maxWidth - 32) as string[];
  doc.text(titleLines.slice(0, 2), margin + 16, 67);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text(`${exp.paper}  |  HSC Candidate: ${studentName}  |  NCTB Practical Sheet`, margin + 16, 97);

  y = 126;

  // Apparatus
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('1. Apparatus Required', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const appLines = doc.splitTextToSize(exp.apparatus.join('  •  '), maxWidth) as string[];
  doc.text(appLines, margin, y);
  y += appLines.length * 13 + 12;

  // Theory & Formula
  ensureSpace(90);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('2. Principle & Working Formula', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const theoryLines = doc.splitTextToSize(exp.theory, maxWidth) as string[];
  doc.text(theoryLines, margin, y);
  y += theoryLines.length * 13 + 8;

  doc.setFillColor(236, 253, 245);
  doc.roundedRect(margin, y, maxWidth, 28, 5, 5, 'F');
  doc.setFont('courier', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(6, 95, 70);
  doc.text(exp.formula, margin + 10, y + 17);
  y += 42;

  // Procedure
  ensureSpace(70);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('3. Step-by-Step Procedure', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  exp.procedureSteps.forEach((step, idx) => {
    const wrapped = doc.splitTextToSize(`${idx + 1}. ${step}`, maxWidth - 8) as string[];
    ensureSpace(wrapped.length * 13 + 6);
    doc.text(wrapped, margin + 4, y);
    y += wrapped.length * 13 + 5;
  });
  y += 8;

  // Observation Summary
  ensureSpace(64);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('4. Sample Observation & Result', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(30, 41, 59);
  const obsLines = doc.splitTextToSize(exp.observationSummary, maxWidth) as string[];
  doc.text(obsLines, margin, y);
  y += obsLines.length * 13 + 12;

  // Precautions
  ensureSpace(64);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('5. Precautions', margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  exp.precautions.forEach((prec) => {
    const wrapped = doc.splitTextToSize(`• ${prec}`, maxWidth - 8) as string[];
    ensureSpace(wrapped.length * 13 + 4);
    doc.text(wrapped, margin + 4, y);
    y += wrapped.length * 13 + 4;
  });
  y += 10;

  // Viva Voce Q&A
  ensureSpace(70);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('6. Board Exam Viva Voce Q&A', margin, y);
  y += 14;
  exp.vivaQuestions.forEach((vq, idx) => {
    const qLines = doc.splitTextToSize(`Q${idx + 1}: ${vq.q}`, maxWidth - 8) as string[];
    const aLines = doc.splitTextToSize(`Ans: ${vq.a}`, maxWidth - 12) as string[];
    ensureSpace((qLines.length + aLines.length) * 13 + 10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 41, 59);
    doc.text(qLines, margin + 4, y);
    y += qLines.length * 13 + 2;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(aLines, margin + 10, y);
    y += aLines.length * 13 + 8;
  });

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `HSC ULTIMATE OS Practical PDF · ${exp.code} · Page ${p} of ${totalPages}`,
      margin,
      pageHeight - 24
    );
  }

  doc.save(`${exp.code.toLowerCase()}-${exp.subject.toLowerCase().replace(/\s+/g, '-')}-practical.pdf`);
}

export function PracticalPdfLibrary({
  studentName,
  sharedDocs,
  appLang = 'en',
}: PracticalPdfLibraryProps) {
  const isBn = appLang === 'bn';
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);

  const [subject, setSubject] = useState<SubjectFilter>('All');
  const [search, setSearch] = useState('');
  const [previewExp, setPreviewExp] = useState<PracticalExperiment | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<Set<string>>(() => new Set());
  const [savingSharedId, setSavingSharedId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const filteredExperiments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HSC_PRACTICAL_PDFS.filter((exp) => {
      if (subject !== 'All' && exp.subject !== subject) return false;
      if (!q) return true;
      return (
        exp.title.toLowerCase().includes(q) ||
        exp.titleBn.toLowerCase().includes(q) ||
        exp.code.toLowerCase().includes(q) ||
        exp.subject.toLowerCase().includes(q) ||
        exp.subjectBn.toLowerCase().includes(q) ||
        exp.theory.toLowerCase().includes(q) ||
        exp.theoryBn.toLowerCase().includes(q)
      );
    });
  }, [subject, search]);

  const classmatePdfs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sharedDocs.filter((d) => {
      const isPdf =
        d.mimeType.toLowerCase().includes('pdf') || d.name.toLowerCase().endsWith('.pdf');
      if (!isPdf) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.sender_name.toLowerCase().includes(q) ||
        d.sender_section.toLowerCase().includes(q)
      );
    });
  }, [sharedDocs, search]);

  const handleDownloadPractical = (exp: PracticalExperiment) => {
    void generatePracticalPdf(exp, studentName || 'HSC Candidate');
    setDownloadedIds((prev) => new Set(prev).add(exp.id));
  };

  const handleDownloadSharedPdf = async (docItem: SharedStudyDocument) => {
    if (savingSharedId === docItem.id) return;
    setSavingSharedId(docItem.id);
    setError('');
    try {
      await downloadCloudMedia(docItem.url, docItem.name, docItem.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download shared PDF.');
    } finally {
      setSavingSharedId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner Header */}
      <section className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-gradient-to-br from-emerald-50 via-white to-teal-50 dark:from-emerald-950/35 dark:via-zinc-950 dark:to-teal-950/25 p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
              <FlaskConical className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                {t('Free for All HSC Students · NCTB Lab Format', 'সকল HSC শিক্ষার্থীর জন্য ফ্রি · NCTB ল্যাব ফরম্যাট')}
              </p>
              <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                {t('HSC Practical PDF Sheets & Viva Guide', 'HSC ব্যবহারিক (Practical) PDF ও ভাইভা গাইড')}
              </h2>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
                {t(
                  'Ready-to-print Physics, Chemistry, Biology, ICT, and Higher Math practical manuals with apparatus lists, formulas, step-by-step procedures, precautions, and board Viva Q&A.',
                  'পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান, ICT ও উচ্চতর গণিতের যন্ত্রপাতি, মূলতত্ত্ব, কার্যপ্রণালি, সতর্কতা এবং বোর্ড পরীক্ষার ভাইভা প্রশ্নোত্তরসহ সম্পূর্ণ ব্যবহারিক PDF।'
                )}
              </p>
            </div>
          </div>

          <span className="rounded-xl bg-emerald-600/15 px-3 py-1.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 tabular-nums shrink-0">
            {HSC_PRACTICAL_PDFS.length} {t('Practicals', 'টি পরীক্ষণ')}
          </span>
        </div>

        {/* Filter Chips & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {SUBJECT_FILTERS.map((f) => {
              const Icon = f.icon;
              const active = subject === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSubject(f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-600 text-white'
                      : 'border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-emerald-400'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{isBn ? f.labelBn : f.labelEn}</span>
                </button>
              );
            })}
          </div>

          <label className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('Search practical or viva...', 'পরীক্ষণ বা ভাইভা খুঁজুন...')}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 pl-8 pr-3 py-2 text-xs focus:border-emerald-500 focus:outline-none"
            />
          </label>
        </div>
      </section>

      {error && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Curated NCTB Practical PDFs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
            {t('NCTB HSC Practical Sheets (Downloadable PDF)', 'NCTB HSC ব্যবহারিক শিট (ডাউনলোডযোগ্য PDF)')}
          </h3>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {filteredExperiments.length} {t('results', 'টি পাওয়া গেছে')}
          </span>
        </div>

        {filteredExperiments.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
            {t('No practical sheets match your search.', 'আপনার খোঁজা তথ্য অনুযায়ী কোনো ব্যবহারিক শিট পাওয়া যায়নি।')}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {filteredExperiments.map((exp) => {
              const saved = downloadedIds.has(exp.id);
              return (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3.5 hover:border-emerald-500/60 transition-colors bg-white dark:bg-zinc-950"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        {isBn ? exp.subjectBn : exp.subject}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-zinc-400">
                        {exp.code}
                      </span>
                    </div>

                    <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                      {isBn ? exp.titleBn : exp.title}
                    </h4>

                    <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      {isBn ? exp.paperBn : exp.paper} · {exp.vivaQuestions.length}{' '}
                      {t('Viva Q&A', 'টি ভাইভা প্রশ্ন')}
                    </p>

                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900/70 px-3 py-2 text-[11px] font-mono text-emerald-700 dark:text-emerald-300 truncate">
                      {exp.formula}
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                      {isBn ? exp.theoryBn : exp.theory}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setPreviewExp(exp)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500/50"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{t('Read & Viva', 'পড়ুন ও ভাইভা')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadPractical(exp)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors"
                    >
                      {saved ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Download className="h-3.5 w-3.5" />
                      )}
                      <span>{saved ? t('Downloaded .pdf', 'ডাউনলোড সম্পন্ন') : t('Download .pdf', 'PDF ডাউনলোড')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Classmate-Shared PDFs from Group Chat (Max 15 MB) */}
      <section className="space-y-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {t('Classmate Shared PDFs (From Group Chat)', 'সহপাঠীদের শেয়ার করা PDF (গ্রুপ চ্যাট থেকে)')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t(
                'Any practical notebook, lab sheet, or PDF (up to 15 MB) sent in Group Chat automatically appears here.',
                'গ্রুপ চ্যাটে শেয়ার করা ১৫ MB পর্যন্ত যেকোনো ব্যবহারিক নোট বা PDF এখানে সরাসরি পাওয়া যাবে।'
              )}
            </p>
          </div>
          <span className="font-mono text-xs text-zinc-500 tabular-nums">
            {classmatePdfs.length} PDF
          </span>
        </div>

        {classmatePdfs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6 text-center text-xs text-zinc-500">
            <FileText className="h-5 w-5 mx-auto mb-2 text-zinc-400" />
            {t(
              'No PDFs uploaded in Group Chat yet. Send a PDF (max 15 MB) in Group Chat to share it here!',
              'গ্রুপ চ্যাটে এখনো কোনো PDF পাঠানো হয়নি। গ্রুপ চ্যাটে সর্বোচ্চ ১৫ MB-এর মধ্যে PDF শেয়ার করলে এখানে দেখা যাবে।'
            )}
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {classmatePdfs.map((docItem) => (
              <article
                key={docItem.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">
                    PDF
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate text-zinc-950 dark:text-zinc-50">
                      {docItem.name}
                    </p>
                    <p className="text-[11px] text-zinc-500 truncate">
                      {docItem.sender_name} · {formatFileSize(docItem.size)}
                      {docItem.created_at ? ` · ${formatRelativeTime(docItem.created_at)}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={docItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t('Open PDF', 'PDF খুলুন')}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    disabled={savingSharedId === docItem.id}
                    onClick={() => void handleDownloadSharedPdf(docItem)}
                    aria-label={t('Download PDF', 'PDF ডাউনলোড')}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Practical Experiment Full Preview & Viva Modal */}
      {previewExp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md px-5 py-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                  {isBn ? previewExp.subjectBn : previewExp.subject} · {previewExp.code}
                </p>
                <h3 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                  {isBn ? previewExp.titleBn : previewExp.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {isBn ? previewExp.paperBn : previewExp.paper}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewExp(null)}
                aria-label={t('Close preview', 'প্রিভিউ বন্ধ করুন')}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 space-y-5 text-xs">
              {/* Apparatus */}
              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-2">
                  {t('Apparatus Required', 'প্রয়োজনীয় যন্ত্রপাতি ও উপকরণ')}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {(isBn ? previewExp.apparatusBn : previewExp.apparatus).map((item, i) => (
                    <span
                      key={i}
                      className="rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-zinc-800 dark:text-zinc-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Principle & Formula */}
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/25 p-4 space-y-2">
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                  {t('Theory & Working Formula', 'মূলতত্ত্ব ও ব্যবহৃত সূত্র')}
                </h4>
                <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {isBn ? previewExp.theoryBn : previewExp.theory}
                </p>
                <div className="rounded-xl bg-white dark:bg-zinc-950 border border-emerald-200 dark:border-emerald-900/60 px-3 py-2 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 overflow-x-auto">
                  {previewExp.formula}
                </div>
              </div>

              {/* Procedure */}
              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-2">
                  {t('Step-by-Step Procedure', 'কার্যপ্রণালি')}
                </h4>
                <ol className="space-y-2 list-decimal pl-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {(isBn ? previewExp.procedureStepsBn : previewExp.procedureSteps).map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>

              {/* Sample Observation */}
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3.5">
                <p className="font-bold text-zinc-900 dark:text-zinc-100 mb-1">
                  {t('Sample Observation & Calculation', 'নমুনা পর্যবেক্ষণ ও হিসাব')}
                </p>
                <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isBn ? previewExp.observationSummaryBn : previewExp.observationSummary}
                </p>
              </div>

              {/* Precautions */}
              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wide text-zinc-500 mb-1.5">
                  {t('Precautions', 'সতর্কতা')}
                </h4>
                <ul className="space-y-1 list-disc pl-4 text-zinc-600 dark:text-zinc-400">
                  {(isBn ? previewExp.precautionsBn : previewExp.precautions).map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>

              {/* Viva Questions */}
              <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-violet-50/60 dark:bg-violet-950/20 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-display text-xs font-bold uppercase tracking-wide">
                  <HelpCircle className="h-4 w-4" />
                  <span>{t('Board Practical Viva Voce Q&A', 'বোর্ড ব্যবহারিক ভাইভা প্রশ্ন ও উত্তর')}</span>
                </div>
                <div className="space-y-2.5">
                  {previewExp.vivaQuestions.map((vq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-white dark:bg-zinc-950 border border-violet-100 dark:border-violet-900/40 p-3 space-y-1"
                    >
                      <p className="font-semibold text-zinc-950 dark:text-zinc-50">
                        {idx + 1}. {isBn ? vq.qBn : vq.q}
                      </p>
                      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {t('Ans:', 'উত্তর:')} {isBn ? vq.aBn : vq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 flex items-center justify-end gap-2 border-t border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/95 px-5 py-3.5">
              <button
                type="button"
                onClick={() => setPreviewExp(null)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {t('Close', 'বন্ধ করুন')}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadPractical(previewExp)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t('Download Practical .pdf', 'ব্যবহারিক .pdf ডাউনলোড')}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
