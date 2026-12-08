import {
  BookOpenCheck,
  CheckCircle2,
  Crown,
  Download,
  Eye,
  FileText,
  Lock,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { HSC_CURATED_PDF_PACKS } from '../data/hscPdfPacks';
import type { AppLanguage } from '../lib/i18n';
import type { CuratedPdfPack, User } from '../types';

interface PdfPackDownloaderProps {
  currentUser: User;
  isPro: boolean;
  appLang?: AppLanguage;
  onOpenMonetize: () => void;
}

type StreamFilter = 'All' | 'Science' | 'Commerce' | 'Common';

async function generateAndDownloadPdfPack(pack: CuratedPdfPack, studentName: string) {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 52;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - 54) {
      doc.addPage();
      y = 52;
    }
  };

  // Top Header Banner
  doc.setFillColor(30, 27, 75);
  doc.roundedRect(margin, 32, maxWidth, 76, 8, 8, 'F');
  doc.setTextColor(167, 139, 250);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(`HSC ULTIMATE OS · PRO STUDY PACK · ${pack.subject.toUpperCase()}`, margin + 16, 52);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  const titleLines = doc.splitTextToSize(pack.title, maxWidth - 32) as string[];
  doc.text(titleLines.slice(0, 2), margin + 16, 72);

  doc.setTextColor(203, 213, 225);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`${pack.paper}  |  ${pack.edition}  |  Prepared for ${studentName}`, margin + 16, 98);

  y = 128;

  // Key Highlights Box
  doc.setFillColor(245, 243, 255);
  const hlHeight = 26 + pack.highlights.length * 14;
  doc.roundedRect(margin, y, maxWidth, hlHeight, 6, 6, 'F');
  doc.setTextColor(76, 29, 149);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('High-Yield Exam Highlights', margin + 12, y + 18);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.setFontSize(9.5);
  pack.highlights.forEach((hl, idx) => {
    doc.text(`• ${hl}`, margin + 14, y + 34 + idx * 14);
  });
  y += hlHeight + 18;

  // Sections
  for (const section of pack.sections) {
    ensureSpace(64);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(section.heading, margin, y);
    y += 6;
    doc.setDrawColor(196, 181, 253);
    doc.setLineWidth(1);
    doc.line(margin, y, margin + maxWidth, y);
    y += 14;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    for (const point of section.keyPoints) {
      const wrapped = doc.splitTextToSize(`• ${point}`, maxWidth - 8) as string[];
      ensureSpace(wrapped.length * 14 + 6);
      doc.text(wrapped, margin + 4, y);
      y += wrapped.length * 14 + 4;
    }

    if (section.formulas && section.formulas.length > 0) {
      const boxHeight = 18 + section.formulas.length * 15;
      ensureSpace(boxHeight + 12);
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(margin, y, maxWidth, boxHeight, 5, 5, 'F');
      doc.setFont('courier', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      section.formulas.forEach((f, idx) => {
        const cleanFormula = doc.splitTextToSize(f, maxWidth - 20) as string[];
        doc.text(cleanFormula[0] || f, margin + 10, y + 17 + idx * 15);
      });
      y += boxHeight + 10;
    }

    if (section.examTip) {
      const tipLines = doc.splitTextToSize(`Exam Tip: ${section.examTip}`, maxWidth - 20) as string[];
      const tipHeight = 14 + tipLines.length * 13;
      ensureSpace(tipHeight + 10);
      doc.setFillColor(254, 243, 199);
      doc.roundedRect(margin, y, maxWidth, tipHeight, 5, 5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(146, 64, 14);
      doc.text(tipLines, margin + 10, y + 16);
      y += tipHeight + 14;
    } else {
      y += 8;
    }
  }

  // Page numbers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text(
      `HSC ULTIMATE OS · Pro Pass Edition · Page ${p} of ${totalPages}`,
      pageWidth / 2,
      pageHeight - 24,
      { align: 'center' }
    );
  }

  const slug = pack.subject.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  doc.save(`hsc-pro-${slug}-${pack.id.replace('pack_', '')}.pdf`);
}

export function PdfPackDownloader({
  currentUser,
  isPro,
  appLang = 'en',
  onOpenMonetize,
}: PdfPackDownloaderProps) {
  const [streamFilter, setStreamFilter] = useState<StreamFilter>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [previewPack, setPreviewPack] = useState<CuratedPdfPack | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [lockPromptPack, setLockPromptPack] = useState<CuratedPdfPack | null>(null);
  const isBn = appLang === 'bn';

  const filteredPacks = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return HSC_CURATED_PDF_PACKS.filter((pack) => {
      if (streamFilter !== 'All' && pack.stream !== streamFilter) return false;
      if (!q) return true;
      return (
        pack.title.toLowerCase().includes(q) ||
        pack.titleBn.toLowerCase().includes(q) ||
        pack.subject.toLowerCase().includes(q) ||
        (pack.subjectBn || '').toLowerCase().includes(q) ||
        pack.paper.toLowerCase().includes(q) ||
        pack.highlights.some((h) => h.toLowerCase().includes(q)) ||
        (pack.highlightsBn || []).some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [streamFilter, searchTerm]);

  const handleDownloadClick = (pack: CuratedPdfPack) => {
    if (!isPro) {
      setLockPromptPack(pack);
      return;
    }
    void generateAndDownloadPdfPack(pack, currentUser.full_name || 'HSC Student');
    setDownloadedId(pack.id);
    window.setTimeout(() => {
      setDownloadedId((curr) => (curr === pack.id ? null : curr));
    }, 3000);
  };

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-gradient-to-br from-amber-50 via-white to-violet-50 dark:from-amber-950/25 dark:via-zinc-950 dark:to-violet-950/20 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Crown className="h-3.5 w-3.5" />
              <span>{isBn ? 'এইচএসসি প্রো পিডিএফ প্যাক ভল্ট' : 'HSC Pro PDF Study Packs'}</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {isBn
                ? 'অধ্যায়ভিত্তিক সাজেশন, সূত্র ও বোর্ড পরীক্ষার মাস্টার পিডিএফ'
                : 'Curated High-Yield Exam Notes & Formula PDF Packs'}
            </h2>
            <p className="text-xs leading-5 text-zinc-600 dark:text-zinc-400">
              {isPro
                ? isBn
                  ? 'আপনার প্রো পাস সক্রিয় আছে — যেকোনো বিষয়ের সম্পূর্ণ নোট প্রিভিউ ও সরাসরি .pdf ডাউনলোড করুন।'
                  : 'Your HSC Pro Pass is active — read full structured exam notes and download formatted .pdf sheets anytime.'
                : isBn
                  ? 'প্রো পাস হোল্ডাররা সব বিষয়ের কিউরেটেড পিডিএফ নোট ডাউনলোড করতে পারবেন। আপনি রিওয়ার্ডেড পাসের মাধ্যমে বা বিকাশ/নগদে প্রো আনলক করতে পারেন।'
                  : 'Pro pass holders unlock instant .pdf downloads for all curated board exam study packs. Unlock with bKash/Nagad or a free rewarded pass.'}
            </p>
          </div>

          {isPro ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shrink-0">
              <CheckCircle2 className="h-4 w-4" />
              <span>{isBn ? 'প্রো ডাউনলোড আনলকড' : 'Pro Downloads Unlocked'}</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={onOpenMonetize}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95 transition-opacity shrink-0"
            >
              <Crown className="h-4 w-4" />
              <span>{isBn ? 'প্রো পাস নিন' : 'Unlock Pro PDF Packs'}</span>
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-1 text-xs">
            {(['All', 'Science', 'Commerce', 'Common'] as const).map((stream) => (
              <button
                key={stream}
                type="button"
                onClick={() => setStreamFilter(stream)}
                className={`rounded-lg px-3 py-1.5 font-medium transition-colors ${
                  streamFilter === stream
                    ? 'bg-violet-600 text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>

          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isBn ? 'বিষয় বা অধ্যায় খুঁজুন...' : 'Search subject, topic, or chapter...'}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-2 pl-8 pr-3 text-xs text-zinc-900 dark:text-zinc-100 focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {lockPromptPack && !isPro && (
        <div className="rounded-2xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/40 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 min-w-0">
            <Lock className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-amber-950 dark:text-amber-100">
                &ldquo;{lockPromptPack.title}&rdquo; requires an active HSC Pro Pass
              </p>
              <p className="text-[11px] text-amber-800 dark:text-amber-300 mt-0.5">
                Watch a quick sponsor spotlight break for a free pass or activate Monthly/Season Pro via bKash/Nagad.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenMonetize}
              className="rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-500"
            >
              Go to Pro &amp; Rewards
            </button>
            <button
              type="button"
              onClick={() => setLockPromptPack(null)}
              aria-label="Dismiss Pro prompt"
              className="rounded-lg p-1.5 text-amber-700 dark:text-amber-300 hover:bg-amber-200/50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {filteredPacks.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
          No curated PDF packs match your current filter.
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredPacks.map((pack) => {
            const justDownloaded = downloadedId === pack.id;
            return (
              <article
                key={pack.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:p-5 flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
                        <FileText className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                          {isBn ? pack.subjectBn || pack.subject : pack.subject} ·{' '}
                          {isBn ? pack.paperBn || pack.paper : pack.paper}
                        </p>
                        <p className="text-[11px] font-mono text-zinc-400">
                          {pack.pagesCount} {isBn ? 'পৃষ্ঠা' : 'pages'} · {pack.stream}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold shrink-0 ${
                        isPro
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {isPro ? <Sparkles className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                      <span>{isPro ? (isBn ? 'প্রো প্রস্তুত' : 'PRO READY') : isBn ? 'প্রো প্যাক' : 'PRO PACK'}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50 leading-snug">
                      {isBn ? pack.titleBn : pack.title}
                    </h3>
                    <p className="text-[11px] text-zinc-500 mt-0.5">
                      {isBn ? pack.title : pack.titleBn}
                    </p>
                  </div>

                  <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                    {(isBn && pack.highlightsBn ? pack.highlightsBn : pack.highlights).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <BookOpenCheck className="h-3.5 w-3.5 text-violet-500 shrink-0 mt-0.5" />
                        <span className="leading-4">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => setPreviewPack(pack)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 transition-colors"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>
                      {isPro
                        ? isBn
                          ? 'নোট পড়ুন'
                          : 'Read Notes'
                        : isBn
                          ? 'আউটলাইন দেখুন'
                          : 'Preview Outline'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadClick(pack)}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                      isPro
                        ? justDownloaded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-violet-600 text-white hover:bg-violet-500'
                        : 'bg-amber-500/15 text-amber-800 dark:text-amber-200 hover:bg-amber-500/25'
                    }`}
                  >
                    {isPro ? <Download className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                    <span>
                      {isPro
                        ? justDownloaded
                          ? isBn
                            ? 'PDF সংরক্ষিত!'
                            : 'PDF Saved!'
                          : isBn
                            ? 'PDF ডাউনলোড'
                            : 'Download PDF'
                        : isBn
                          ? 'ডাউনলোড করতে প্রো নিন'
                          : 'Unlock Pro to Download'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {previewPack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={isBn ? previewPack.titleBn : previewPack.title}
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {isBn ? previewPack.subjectBn || previewPack.subject : previewPack.subject} ·{' '}
                  {isBn ? previewPack.paperBn || previewPack.paper : previewPack.paper}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                  {isBn ? previewPack.titleBn : previewPack.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {isBn ? previewPack.title : previewPack.titleBn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPack(null)}
                aria-label="Close preview"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              {(isBn && previewPack.sectionsBn ? previewPack.sectionsBn : previewPack.sections).map(
                (section, idx) => {
                  const lockedSection = !isPro && idx > 0;
                  return (
                    <div
                      key={section.heading}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5"
                    >
                      <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                        {section.heading}
                      </h4>

                      {lockedSection ? (
                        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 p-3 text-xs text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5">
                            <Lock className="h-3.5 w-3.5 shrink-0" />
                            <span>
                              {isBn
                                ? 'ফ্রি টায়ারে এই অংশটি লক করা আছে। সম্পূর্ণ নোট ও পিডিএফ পেতে HSC প্রো আনলক করুন।'
                                : 'Section locked on Free tier. Unlock HSC Pro to read & download full PDF.'}
                            </span>
                          </span>
                        </div>
                      ) : (
                        <>
                          <ul className="space-y-1.5 text-xs leading-5 text-zinc-700 dark:text-zinc-300">
                            {section.keyPoints.map((pt) => (
                              <li key={pt} className="flex gap-2">
                                <span className="text-violet-500 font-bold">•</span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>

                          {section.formulas && section.formulas.length > 0 && (
                            <div className="rounded-xl bg-zinc-100 dark:bg-zinc-900 p-3 font-mono text-[11px] space-y-1 text-zinc-800 dark:text-zinc-200">
                              {section.formulas.map((f) => (
                                <p key={f}>{f}</p>
                              ))}
                            </div>
                          )}

                          {section.examTip && (
                            <p className="rounded-xl bg-amber-500/10 px-3 py-2 text-[11px] font-medium text-amber-800 dark:text-amber-200">
                              {isBn ? 'পরীক্ষার টিপস:' : 'Tip:'} {section.examTip}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  );
                }
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setPreviewPack(null)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-300"
              >
                Close
              </button>
              {isPro ? (
                <button
                  type="button"
                  onClick={() => handleDownloadClick(previewPack)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Full .PDF</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewPack(null);
                    onOpenMonetize();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500"
                >
                  <Crown className="h-3.5 w-3.5" />
                  <span>Unlock HSC Pro Pass</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
