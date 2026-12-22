import { FileSpreadsheet, FileText, Loader2, Sparkles, Square, Upload } from 'lucide-react';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { streamAnalyzeDocument, type DocAnalysisMode } from '../lib/studyApi';
import { RichMathText } from './RichMathText';

interface DocumentAnalyzerPanelProps {
  lang: AppLanguage;
}

const ACCEPTED_DOC_ATTR =
  '.pdf,.docx,.xlsx,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.presentationml.presentation';

export function DocumentAnalyzerPanel({ lang }: DocumentAnalyzerPanelProps) {
  const t = (en: string, bnText: string) => tLabel(lang, en, bnText);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mode, setMode] = useState<DocAnalysisMode>('summary');
  const [question, setQuestion] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    answer: string;
    fileName: string;
    sizeBytes: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleFilePicked = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!['pdf', 'docx', 'xlsx', 'pptx'].includes(ext)) {
      setError(
        t(
          'Unsupported format. Choose a .pdf, .docx, .xlsx, or .pptx file.',
          'অসমর্থিত ফরম্যাট। অনুগ্রহ করে .pdf, .docx, .xlsx অথবা .pptx ফাইল দিন।'
        )
      );
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError(
        t('File size must be 20 MB or smaller.', 'ফাইলের আকার ২০ মেগাবাইটের কম হতে হবে।')
      );
      return;
    }
    setError('');
    setSelectedFile(file);
  };

  const handleStopAnalysis = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setAnalyzing(false);
  };

  const handleRunAnalysis = async () => {
    if (!selectedFile) {
      setError(
        t(
          'Please select a PDF, Word (.docx), Excel (.xlsx), or PowerPoint (.pptx) file first.',
          'প্রথমে একটি PDF, Word (.docx), Excel (.xlsx) বা PowerPoint (.pptx) ফাইল নির্বাচন করুন।'
        )
      );
      return;
    }
    if (mode === 'qa' && !question.trim()) {
      setError(
        t(
          'Enter a question to ask about your document.',
          'আপনার ডকুমেন্ট সম্পর্কে প্রশ্ন লিখুন।'
        )
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setAnalyzing(true);
    setError('');
    setResult({
      answer: '',
      fileName: selectedFile.name,
      sizeBytes: selectedFile.size,
    });

    let accumulated = '';
    try {
      const meta = await streamAnalyzeDocument(
        {
          file: selectedFile,
          mode,
          language: lang,
          question: question.trim() || undefined,
        },
        (delta) => {
          accumulated += delta;
          setResult({
            answer: accumulated,
            fileName: selectedFile.name,
            sizeBytes: selectedFile.size,
          });
        },
        controller.signal
      );
      if (meta.fileName || typeof meta.sizeBytes === 'number') {
        setResult((prev) =>
          prev
            ? {
                ...prev,
                fileName: meta.fileName || prev.fileName,
                sizeBytes: typeof meta.sizeBytes === 'number' ? meta.sizeBytes : prev.sizeBytes,
              }
            : prev
        );
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      if (!accumulated.trim()) {
        setResult(null);
      }
      setError(
        err instanceof Error
          ? err.message
          : t('Document analysis failed.', 'ডকুমেন্ট বিশ্লেষণ ব্যর্থ হয়েছে।')
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setAnalyzing(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 space-y-4 bg-zinc-50/70 dark:bg-zinc-900/40">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="h-4 w-4 text-violet-500" />
          <h3 className="font-display text-base font-bold">
            {t('Analyze Docs & Lecture Files', 'ডকুমেন্ট ও লেকচার ফাইল বিশ্লেষক')}
          </h3>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {t(
            'Upload HSC lecture PDFs, Word notes (.docx), lab Excel sheets (.xlsx), or class slides (.pptx) up to 20 MB to summarize key points, extract formulas/tables, or ask grounded Q&A.',
            'সর্বোচ্চ ২০ MB পর্যন্ত PDF, Word (.docx), Excel (.xlsx) বা PowerPoint (.pptx) আপলোড করে মূল সারসংক্ষেপ, সূত্র/সারণি বের করুন বা প্রশ্নোত্তর পান।'
          )}
        </p>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_DOC_ATTR}
          onChange={handleFilePicked}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700 hover:border-violet-500 p-4 text-center space-y-1.5 bg-white/70 dark:bg-zinc-950/60 transition-colors"
        >
          <Upload className="h-5 w-5 text-violet-500 mx-auto" />
          {selectedFile ? (
            <div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                {selectedFile.name}
              </p>
              <p className="text-[11px] font-mono text-zinc-500">
                {formatBytes(selectedFile.size)} · {t('Click to swap file', 'অন্য ফাইল বেছে নিন')}
              </p>
            </div>
          ) : (
            <div>
              <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                {t('Choose PDF, DOCX, XLSX, or PPTX', 'PDF, DOCX, XLSX বা PPTX বেছে নিন')}
              </p>
              <p className="text-[11px] text-zinc-500">
                {t('Max 20 MB · Lecture sheets, slides, lab data', 'সর্বোচ্চ ২০ MB')}
              </p>
            </div>
          )}
        </button>

        <div className="space-y-1.5 text-xs">
          <span className="font-medium block">{t('Analysis Task', 'বিশ্লেষণের ধরন')}</span>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'summary', en: 'Summarize', bn: 'সারসংক্ষেপ' },
                { id: 'extract', en: 'Extract Data', bn: 'তথ্য/সূত্র' },
                { id: 'qa', en: 'Ask File Q&A', bn: 'প্রশ্ন করুন' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors ${
                  mode === opt.id
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                {lang === 'bn' ? opt.bn : opt.en}
              </button>
            ))}
          </div>
        </div>

        <label className="block space-y-1 text-xs">
          <span className="font-medium">
            {mode === 'qa'
              ? t('Your Question (Required)', 'আপনার প্রশ্ন (আবশ্যক)')
              : t('Optional Focus Question', 'ঐচ্ছিক নির্দিষ্ট নির্দেশনা')}
          </span>
          <textarea
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={
              mode === 'qa'
                ? t(
                    'e.g. Which formulas appear on page 3 and how are they derived?',
                    'যেমন: এই ফাইলের মূল সূত্রগুলো ও ব্যবহারের শর্ত কী কী?'
                  )
                : t(
                    'Optional: focus on Board CQ topics, lab calculations, or definitions...',
                    'ঐচ্ছিক: বোর্ড সৃজনশীল অংশ বা নির্দিষ্ট অধ্যায়ের ওপর জোর দিন...'
                  )
            }
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 text-xs resize-none"
          />
        </label>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={analyzing || !selectedFile}
            onClick={() => void handleRunAnalysis()}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            {analyzing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {analyzing
              ? result?.answer
                ? t('Streaming Insights...', 'ফলাফল লাইভ আসছে...')
                : t('Reading Document...', 'ফাইল পড়া হচ্ছে...')
              : t('Analyze Uploaded File', 'ফাইল বিশ্লেষণ করুন')}
          </button>
          {analyzing && (
            <button
              type="button"
              onClick={handleStopAnalysis}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              {t('Stop', 'থামান')}
            </button>
          )}
        </div>
      </div>

      <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 min-h-[380px] flex flex-col">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="h-4 w-4 text-violet-500 shrink-0" />
            <h4 className="font-display text-sm font-bold truncate">
              {result ? result.fileName : t('Document Insights Output', 'ফাইল বিশ্লেষণের ফলাফল')}
            </h4>
            {analyzing && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-600 dark:text-violet-400 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500 animate-pulse" />
                {t('Live', 'লাইভ')}
              </span>
            )}
          </div>
          {result && (
            <span className="text-[11px] font-mono text-zinc-500 shrink-0">
              {formatBytes(result.sizeBytes)}
            </span>
          )}
        </div>

        <div className="pt-4 flex-1 text-sm leading-relaxed">
          {!result ? (
            <div className="h-full min-h-[260px] flex items-center justify-center text-center text-xs text-zinc-500 max-w-sm mx-auto">
              {t(
                'Upload any study PDF, DOCX, XLSX, or PPTX file and run summarization, structured extraction, or file-grounded Q&A here.',
                'যেকোনো PDF, DOCX, XLSX বা PPTX ফাইল আপলোড করে সারসংক্ষেপ, ডেটা ও সূত্র বা প্রশ্নোত্তর দেখুন।'
              )}
            </div>
          ) : result.answer ? (
            <div>
              <RichMathText text={result.answer} />
              {analyzing && (
                <span
                  aria-hidden="true"
                  className="inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
                />
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2 py-6 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
              <span>{t('Scanning uploaded file…', 'ফাইল স্ক্যান করা হচ্ছে…')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
