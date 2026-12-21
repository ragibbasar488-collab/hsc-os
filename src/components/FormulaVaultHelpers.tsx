import {
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Layers,
  Loader2,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { translateFormulaEntry, type AppLanguage } from '../lib/i18n';
import type { HscFormulaEntry } from '../data/hscFormulas';
import { formulaStringToLatex } from '../lib/mistakeLinks';
import {
  askFormulaAiAssist,
  type FormulaDerivationStep,
  type GeneratedFormulaPayload,
} from '../lib/studyApi';
import { RichMathText } from './RichMathText';
import { VoiceSearchButton } from './VoiceSearchButton';

export interface CachedFormulaDerivation {
  summary?: string;
  keyCondition?: string;
  steps: FormulaDerivationStep[];
  text: string;
}

/**
 * KaTeX-powered math & markdown renderer for Formula Vault AI responses.
 * Splits numbered steps OR bold titled sections into interactive reveal toggles when 2+ exist.
 */
export function SimpleFormattedText({
  text,
  interactiveSteps = false,
  lang = 'en',
}: {
  text: string;
  interactiveSteps?: boolean;
  lang?: AppLanguage;
}) {
  const bn = lang === 'bn';
  const parsedSteps = useMemo(() => {
    if (!interactiveSteps) return null;
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const stepRegex = /^\s*(?:\*\*)?(?:Step\s*\d+|ধাপ\s*[০-৯\d]+|\d+[.)]|[০-৯]+[.)])\s*[:.\-–]?\s*(.+)/i;
    const boldSectionRegex = /^\s*(?:[-*•]\s*)?\*\*([^*]{2,48}):\*\*\s*(.*)$/;
    const steps: Array<{ header: string; body: string }> = [];
    const introLines: string[] = [];

    for (const line of lines) {
      const m = stepRegex.exec(line);
      const b = !m ? boldSectionRegex.exec(line) : null;
      if (m) {
        steps.push({
          header: line.replace(/^\s*\*\*/, '').replace(/\*\*/g, '').split(/[:–-]/)[0].trim().slice(0, 56),
          body: line.trim(),
        });
      } else if (b) {
        steps.push({
          header: b[1].trim().slice(0, 56),
          body: b[2]?.trim() ? `**${b[1].trim()}:** ${b[2].trim()}` : `**${b[1].trim()}**`,
        });
      } else if (steps.length > 0) {
        steps[steps.length - 1].body += `\n${line}`;
      } else {
        introLines.push(line);
      }
    }

    if (steps.length < 2) return null;
    return { intro: introLines.join('\n').trim(), steps };
  }, [interactiveSteps, text]);

  const [revealedCount, setRevealedCount] = useState(1);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setRevealedCount(1);
    setHighlightedIdx(null);
  }, [text]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    };
  }, []);

  const flashStep = (idx: number) => {
    setHighlightedIdx(idx);
    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => setHighlightedIdx(null), 950);
  };

  if (!parsedSteps) {
    return <RichMathText text={text} compact />;
  }

  const allShown = revealedCount >= parsedSteps.steps.length;
  const pct = Math.round((Math.min(revealedCount, parsedSteps.steps.length) / parsedSteps.steps.length) * 100);

  return (
    <div className="space-y-2 derivation-panel-enter">
      {parsedSteps.intro && <RichMathText text={parsedSteps.intro} compact />}
      <div className="h-1 w-full rounded-full bg-violet-100 dark:bg-violet-950/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="space-y-1.5">
        {parsedSteps.steps.map((step, idx) => {
          const visible = idx < revealedCount;
          const isHighlighted = highlightedIdx === idx;
          const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
          return (
            <div
              key={idx}
              className={`derivation-step-enter ${staggerClass} rounded-xl border transition-all duration-300 ${
                visible
                  ? 'border-violet-500/35 bg-violet-50/50 dark:bg-violet-950/25 shadow-sm'
                  : 'border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-900/40 hover:border-violet-400/70'
              } ${isHighlighted ? 'derivation-step-highlight' : ''}`}
            >
              <button
                type="button"
                aria-expanded={visible}
                onClick={() => {
                  const collapsing = visible && idx === revealedCount - 1 && idx > 0;
                  setRevealedCount(collapsing ? idx : idx + 1);
                  if (!collapsing) flashStep(idx);
                }}
                className="w-full px-3 py-2 text-left text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:text-violet-600 dark:hover:text-violet-300 flex items-center justify-between gap-2 cursor-pointer transition-colors"
              >
                <span className="truncate">
                  {visible
                    ? step.header
                    : bn
                      ? `ধাপ ${idx + 1}: ${step.header}`
                      : `Reveal Step ${idx + 1}: ${step.header}`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out ${
                    visible ? 'rotate-180 text-violet-500' : 'text-zinc-400'
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-350 ease-out ${
                  visible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className={`px-3 pb-2.5 pt-0.5 ${visible ? 'derivation-eq-reveal' : ''}`}>
                    <RichMathText text={step.body} compact />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
        <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
          {bn
            ? `খোলা: ${Math.min(revealedCount, parsedSteps.steps.length)}/${parsedSteps.steps.length}`
            : `Step ${Math.min(revealedCount, parsedSteps.steps.length)} of ${parsedSteps.steps.length}`}
        </span>
        <div className="flex items-center gap-3">
          {!allShown ? (
            <>
              <button
                type="button"
                onClick={() => setRevealedCount((c) => Math.min(parsedSteps.steps.length, c + 1))}
                className="font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
              >
                {bn ? 'পরবর্তী ধাপ' : 'Next step'}
              </button>
              <button
                type="button"
                onClick={() => setRevealedCount(parsedSteps.steps.length)}
                className="font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer"
              >
                {bn ? 'সব দেখুন' : 'Show all'}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setRevealedCount(1)}
              className="font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer"
            >
              {bn ? 'গুছিয়ে রাখুন' : 'Collapse steps'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Crisp KaTeX equation box + interactive step-by-step Quick Guide & AI Equation Derivation toggle.
 */
export function FormulaDerivationToggle({
  entry,
  lang,
  isOffline = false,
  aiDerivation,
  aiDerivationLoading = false,
  aiDerivationError = '',
  onRequestAiDerivation,
  onCancelAiDerivation,
}: {
  entry: HscFormulaEntry;
  lang: AppLanguage;
  isOffline?: boolean;
  aiDerivation?: CachedFormulaDerivation | null;
  aiDerivationLoading?: boolean;
  aiDerivationError?: string;
  onRequestAiDerivation?: (forceRetry?: boolean) => void;
  onCancelAiDerivation?: () => void;
}) {
  const bn = lang === 'bn';
  const [open, setOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<'guide' | 'ai'>('guide');
  const [revealedGuideStep, setRevealedGuideStep] = useState(1);
  const [openAiStepIndices, setOpenAiStepIndices] = useState<Set<number>>(() => new Set([0]));
  const [highlightedAiIdx, setHighlightedAiIdx] = useState<number | null>(null);
  const [highlightedGuideIdx, setHighlightedGuideIdx] = useState<number | null>(null);
  const aiHighlightTimerRef = useRef<number | null>(null);
  const guideHighlightTimerRef = useRef<number | null>(null);
  const [copiedLatex, setCopiedLatex] = useState(false);
  const [copiedProof, setCopiedProof] = useState(false);

  useEffect(() => {
    return () => {
      if (aiHighlightTimerRef.current) window.clearTimeout(aiHighlightTimerRef.current);
      if (guideHighlightTimerRef.current) window.clearTimeout(guideHighlightTimerRef.current);
    };
  }, []);

  const flashAiStep = (idx: number) => {
    setHighlightedAiIdx(idx);
    if (aiHighlightTimerRef.current) window.clearTimeout(aiHighlightTimerRef.current);
    aiHighlightTimerRef.current = window.setTimeout(() => setHighlightedAiIdx(null), 950);
  };

  const flashGuideStep = (idx: number) => {
    setHighlightedGuideIdx(idx);
    if (guideHighlightTimerRef.current) window.clearTimeout(guideHighlightTimerRef.current);
    guideHighlightTimerRef.current = window.setTimeout(() => setHighlightedGuideIdx(null), 950);
  };

  const latexFormula = useMemo(() => {
    const parts = entry.formula.split(/,\s{2,}/);
    return parts
      .map((p) => `$$${formulaStringToLatex(p)}$$`)
      .join('\n');
  }, [entry.formula]);

  const rawLatex = useMemo(() => {
    const parts = entry.formula.split(/,\s{2,}/);
    return parts.map((p) => formulaStringToLatex(p)).join(' ; ');
  }, [entry.formula]);

  const t = useMemo(() => translateFormulaEntry(entry, lang), [entry, lang]);

  const guideSteps = useMemo(
    () => [
      {
        label: bn ? 'ধাপ ১: মূল সূত্র (KaTeX)' : 'Step 1: Core Formula (KaTeX)',
        content: latexFormula,
      },
      {
        label: bn ? 'ধাপ ২: চলক ও রাশি চিহ্নিতকরণ' : 'Step 2: Identify Variables & Meaning',
        content: t.variables,
      },
      {
        label: bn ? 'ধাপ ৩: একক ও বোর্ড পরীক্ষার কৌশল' : 'Step 3: Units & Exam Application Check',
        content: `**${bn ? 'একক:' : 'Unit:'}** ${t.siUnit}\n\n**${bn ? 'টিপস:' : 'Exam Tip:'}** ${t.boardTip}`,
      },
    ],
    [bn, latexFormula, t.boardTip, t.siUnit, t.variables]
  );

  const aiSteps = aiDerivation?.steps || [];

  useEffect(() => {
    if (aiSteps.length > 0) {
      setOpenAiStepIndices(new Set([0]));
    }
  }, [aiSteps.length, entry.id, lang]);

  const openAiDerivationTab = (forceRetry = false) => {
    setOpen(true);
    setPanelTab('ai');
    if (onRequestAiDerivation) {
      onRequestAiDerivation(forceRetry);
    }
  };

  const toggleAiStep = (idx: number) => {
    const opening = !openAiStepIndices.has(idx);
    setOpenAiStepIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
    if (opening) flashAiStep(idx);
  };

  const revealNextAiStep = () => {
    const nextHidden = aiSteps.findIndex((_, idx) => !openAiStepIndices.has(idx));
    if (nextHidden >= 0) {
      setOpenAiStepIndices((prev) => new Set(prev).add(nextHidden));
      flashAiStep(nextHidden);
    }
  };

  const allAiStepsOpen = aiSteps.length > 0 && openAiStepIndices.size >= aiSteps.length;
  const aiProgressPct =
    aiSteps.length > 0
      ? Math.round((Math.min(openAiStepIndices.size, aiSteps.length) / aiSteps.length) * 100)
      : 0;

  const handleCopyLatex = async () => {
    try {
      await navigator.clipboard.writeText(rawLatex);
      setCopiedLatex(true);
      window.setTimeout(() => setCopiedLatex(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleCopyFullProof = async () => {
    if (!aiDerivation?.text) return;
    try {
      await navigator.clipboard.writeText(aiDerivation.text);
      setCopiedProof(true);
      window.setTimeout(() => setCopiedProof(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-2">
      <div className="group relative rounded-xl bg-zinc-950 border border-zinc-800 px-3 py-2.5 text-center overflow-x-auto [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0">
        <RichMathText text={latexFormula} compact className="text-emerald-300" />
        <button
          type="button"
          onClick={() => void handleCopyLatex()}
          title={bn ? 'LaTeX কপি করুন' : 'Copy LaTeX'}
          aria-label={bn ? 'LaTeX কপি করুন' : 'Copy LaTeX'}
          className="absolute right-1.5 top-1.5 inline-flex h-6 items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-900/90 px-1.5 text-[10px] font-mono text-zinc-400 opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-emerald-300 transition-opacity cursor-pointer"
        >
          {copiedLatex ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          <span className="hidden sm:inline">{copiedLatex ? 'Copied' : 'TeX'}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            if (open && panelTab === 'guide') {
              setOpen(false);
            } else {
              setOpen(true);
              setPanelTab('guide');
            }
          }}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
            open && panelTab === 'guide'
              ? 'border-emerald-500/70 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300'
          }`}
        >
          {open && panelTab === 'guide' ? (
            <ChevronUp className="h-3 w-3 text-emerald-500" />
          ) : (
            <BookOpen className="h-3 w-3 text-emerald-500" />
          )}
          <span>{bn ? 'গাইড ও চলক' : 'Step Guide'}</span>
        </button>

        {onRequestAiDerivation && (
          <button
            type="button"
            onClick={() => {
              if (open && panelTab === 'ai') {
                setOpen(false);
                onCancelAiDerivation?.();
              } else {
                openAiDerivationTab(false);
              }
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              open && panelTab === 'ai'
                ? 'border-violet-500/70 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                : aiDerivation
                  ? 'border-violet-400/50 bg-violet-50/70 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 hover:border-violet-500'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/70 text-zinc-600 dark:text-zinc-300 hover:border-violet-500 hover:text-violet-700 dark:hover:text-violet-300'
            }`}
          >
            {aiDerivationLoading ? (
              <Loader2 className="h-3 w-3 animate-spin text-violet-500" />
            ) : (
              <Sparkles className="h-3 w-3 text-violet-500" />
            )}
            <span>
              {open && panelTab === 'ai'
                ? bn
                  ? 'AI প্রমাণ লুকান'
                  : 'Hide AI Derivation'
                : aiDerivation
                  ? bn
                    ? `AI ধাপে ধাপে প্রমাণ (${aiSteps.length || '✓'})`
                    : `AI Derivation (${aiSteps.length || 'Saved'})`
                  : bn
                    ? 'AI ধাপে ধাপে প্রতিপাদন'
                    : 'AI Step-by-Step Derivation'}
            </span>
          </button>
        )}
      </div>

      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          {open && panelTab === 'guide' && (
            <div className="derivation-panel-enter rounded-xl border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15 p-3 space-y-2">
              <div className="h-1 w-full rounded-full bg-emerald-100 dark:bg-emerald-950/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out"
                  style={{ width: `${Math.round((revealedGuideStep / guideSteps.length) * 100)}%` }}
                />
              </div>
              {guideSteps.map((step, idx) => {
                const visible = idx < revealedGuideStep;
                const isHighlighted = highlightedGuideIdx === idx;
                const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
                return (
                  <div
                    key={idx}
                    className={`derivation-step-enter ${staggerClass} rounded-lg border transition-all duration-300 ${
                      visible
                        ? 'border-emerald-500/35 bg-white dark:bg-zinc-950 shadow-sm'
                        : 'border-dashed border-emerald-400/50 bg-transparent hover:border-emerald-500/70'
                    } ${isHighlighted ? 'derivation-step-highlight-emerald' : ''}`}
                  >
                    <button
                      type="button"
                      aria-expanded={visible}
                      onClick={() => {
                        const collapsing = visible && idx === revealedGuideStep - 1 && idx > 0;
                        setRevealedGuideStep(collapsing ? idx : idx + 1);
                        if (!collapsing) flashGuideStep(idx);
                      }}
                      className="w-full px-2.5 py-2 text-left text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                    >
                      <span>{step.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out ${
                          visible ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-350 ease-out ${
                        visible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className={`px-2.5 pb-2.5 ${visible ? 'derivation-eq-reveal' : ''}`}>
                          <RichMathText text={step.content} compact />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                {revealedGuideStep < guideSteps.length ? (
                  <button
                    type="button"
                    onClick={() => setRevealedGuideStep(guideSteps.length)}
                    className="font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                  >
                    {bn ? 'সব ধাপ দেখুন' : 'Reveal all steps'}
                  </button>
                ) : (
                  <span className="text-zinc-500">
                    {bn ? 'সব ধাপ দেখানো হয়েছে' : 'All steps revealed'}
                  </span>
                )}
                {onRequestAiDerivation && (
                  <button
                    type="button"
                    onClick={() => openAiDerivationTab(false)}
                    className="inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{bn ? 'AI পূর্ণ প্রতিপাদন দেখুন' : 'Open AI Derivation'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {open && panelTab === 'ai' && (
            <div className="derivation-panel-enter rounded-xl border border-violet-500/30 bg-violet-50/45 dark:bg-violet-950/20 p-3 space-y-2.5">
              {aiDerivationLoading && !aiDerivation && (
                <div className="flex items-center justify-between gap-2 py-1 text-[11px] text-zinc-600 dark:text-zinc-300">
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-violet-500 shrink-0" />
                    <span>
                      {bn
                        ? 'ধাপে ধাপে KaTeX প্রতিপাদন তৈরি হচ্ছে...'
                        : 'Generating step-by-step KaTeX derivation...'}
                    </span>
                  </span>
                  {onCancelAiDerivation && (
                    <button
                      type="button"
                      onClick={onCancelAiDerivation}
                      className="font-semibold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                    >
                      {bn ? 'থামান' : 'Cancel'}
                    </button>
                  )}
                </div>
              )}

              {aiDerivationError && !aiDerivation && !aiDerivationLoading && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-2.5 py-2 text-[11px] text-amber-800 dark:text-amber-200">
                  <span>{aiDerivationError}</span>
                  {!isOffline && onRequestAiDerivation && (
                    <button
                      type="button"
                      onClick={() => onRequestAiDerivation(true)}
                      className="font-semibold underline cursor-pointer"
                    >
                      {bn ? 'আবার চেষ্টা' : 'Retry'}
                    </button>
                  )}
                </div>
              )}

              {aiDerivation && aiSteps.length > 0 && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300 tabular-nums">
                      {bn
                        ? `প্রতিপাদন ধাপ: ${openAiStepIndices.size}/${aiSteps.length} খোলা`
                        : `AI Proof: ${openAiStepIndices.size}/${aiSteps.length} steps open`}
                    </span>
                    <div className="flex items-center gap-2 text-[10px]">
                      <button
                        type="button"
                        onClick={() => void handleCopyFullProof()}
                        className="inline-flex items-center gap-1 font-semibold text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-300 cursor-pointer"
                      >
                        {copiedProof ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                        <span>{copiedProof ? (bn ? 'কপিড' : 'Copied') : bn ? 'কপি' : 'Copy'}</span>
                      </button>
                      {!isOffline && onRequestAiDerivation && (
                        <button
                          type="button"
                          onClick={() => onRequestAiDerivation(true)}
                          disabled={aiDerivationLoading}
                          title={bn ? 'নতুন করে প্রতিপাদন তৈরি করুন' : 'Regenerate derivation'}
                          className="inline-flex items-center gap-1 font-semibold text-zinc-600 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-300 disabled:opacity-40 cursor-pointer"
                        >
                          <RefreshCw className={`h-3 w-3 ${aiDerivationLoading ? 'animate-spin' : ''}`} />
                          <span>{bn ? 'রিফ্রেশ' : 'Redo'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-violet-100 dark:bg-violet-950/70 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-violet-600 transition-all duration-500 ease-out"
                      style={{ width: `${aiProgressPct}%` }}
                    />
                  </div>

                  {aiDerivation.summary && (
                    <p className="text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {aiDerivation.summary}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    {aiSteps.map((step, idx) => {
                      const isOpen = openAiStepIndices.has(idx);
                      const isHighlighted = highlightedAiIdx === idx;
                      const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
                      return (
                        <div
                          key={`${entry.id}_step_${idx}`}
                          className={`derivation-step-enter ${staggerClass} rounded-xl border transition-all duration-300 ${
                            isOpen
                              ? 'border-violet-500/45 bg-white dark:bg-zinc-950 shadow-sm'
                              : 'border-dashed border-violet-300/70 dark:border-violet-800/70 bg-white/50 dark:bg-zinc-950/40 hover:border-violet-500/70 hover:bg-white/80 dark:hover:bg-zinc-950/70'
                          } ${isHighlighted ? 'derivation-step-highlight' : ''}`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleAiStep(idx)}
                            aria-expanded={isOpen}
                            className="w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold transition-all duration-300 ${
                                  isOpen
                                    ? 'bg-violet-600 text-white scale-105 shadow-sm'
                                    : 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300'
                                }`}
                              >
                                {step.stepNumber || idx + 1}
                              </span>
                              <span
                                className={`text-[11px] font-semibold truncate transition-colors ${
                                  isOpen
                                    ? 'text-violet-900 dark:text-violet-100'
                                    : 'text-zinc-800 dark:text-zinc-200'
                                }`}
                              >
                                {step.title}
                              </span>
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 shrink-0 text-violet-500 transition-transform duration-300 ease-out ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <div
                            className={`grid transition-all duration-350 ease-out ${
                              isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="px-3 pb-3 pt-1.5 space-y-2 border-t border-zinc-100 dark:border-zinc-900">
                                {step.equationLatex && (
                                  <div
                                    className={`rounded-lg bg-zinc-950 border border-violet-500/25 px-2.5 py-2 overflow-x-auto text-center [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0 ${
                                      isOpen ? 'derivation-eq-reveal' : ''
                                    }`}
                                  >
                                    <RichMathText text={`$$${step.equationLatex}$$`} compact />
                                  </div>
                                )}
                                {step.explanation && (
                                  <div
                                    className={`text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed ${
                                      isOpen ? 'derivation-eq-reveal' : ''
                                    }`}
                                  >
                                    <RichMathText text={step.explanation} compact />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {aiDerivation.keyCondition && (
                    <div className="rounded-lg border border-amber-300/60 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/25 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                      <strong>{bn ? 'শর্ত / অনুমান:' : 'Key Condition:'}</strong>{' '}
                      {aiDerivation.keyCondition}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px]">
                    <div className="flex items-center gap-3">
                      {!allAiStepsOpen ? (
                        <>
                          <button
                            type="button"
                            onClick={revealNextAiStep}
                            className="font-semibold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer"
                          >
                            {bn ? 'পরবর্তী ধাপ খুলুন' : 'Next step'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenAiStepIndices(new Set(aiSteps.map((_, i) => i)))}
                            className="font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer"
                          >
                            {bn ? 'সব ধাপ দেখুন' : 'Expand all'}
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setOpenAiStepIndices(new Set([0]))}
                          className="font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer"
                        >
                          {bn ? 'ধাপগুলো গুছিয়ে রাখুন' : 'Collapse steps'}
                        </button>
                      )}
                    </div>
                    <span className="font-mono text-[10px] text-zinc-400">
                      {bn ? 'অফলাইনেও সংরক্ষিত' : 'Saved offline'}
                    </span>
                  </div>
                </>
              )}

              {aiDerivation && aiSteps.length === 0 && aiDerivation.text && (
                <SimpleFormattedText text={aiDerivation.text} interactiveSteps lang={lang} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface FormulaAiSolverDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: AppLanguage;
  isOffline: boolean;
  defaultSubject?: string;
  initialQuestion?: string;
  initialQuestionTick?: number;
}

const SOLVER_EXAMPLES_EN = [
  'A ball is thrown at 20 m/s at 30° angle. Find max height and range.',
  '2 kg body accelerates at 3 m/s². What force is needed?',
  'Find pH of 0.01 M HCl solution.',
];

const SOLVER_EXAMPLES_BN = [
  'একটি বল ২০ m/s বেগে ৩০° কোণে নিক্ষেপ করলে সর্বোচ্চ উচ্চতা ও পাল্লা কত?',
  '২ কেজি ভরের বস্তুর ত্বরণ ৩ m/s² হলে প্রযুক্ত বল কত?',
  '০.০১ M HCl দ্রবণের pH নির্ণয় করো।',
];

export function FormulaAiSolverDrawer({
  open,
  onClose,
  lang,
  isOffline,
  defaultSubject = 'Physics',
  initialQuestion = '',
  initialQuestionTick = 0,
}: FormulaAiSolverDrawerProps) {
  const bn = lang === 'bn';
  const [subject, setSubject] = useState(defaultSubject);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [modelUsed, setModelUsed] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [autoSolveVoice, setAutoSolveVoice] = useState(true);
  const abortRef = useRef<AbortController | null>(null);
  const lastPrefillTickRef = useRef(0);

  useEffect(() => {
    if (open && initialQuestionTick > 0 && initialQuestionTick !== lastPrefillTickRef.current) {
      lastPrefillTickRef.current = initialQuestionTick;
      if (initialQuestion.trim()) setQuestion(initialQuestion.trim());
    }
  }, [open, initialQuestion, initialQuestionTick]);

  useEffect(() => {
    if (defaultSubject && defaultSubject !== 'All') {
      setSubject(defaultSubject);
    }
  }, [defaultSubject]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  if (!open) return null;

  const stopRequest = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const handleSolve = async (customQ?: string) => {
    const q = (customQ ?? question).trim();
    if (q.length < 4) {
      setError(
        bn
          ? 'দয়া করে ছোট একটি প্রশ্ন বা অঙ্ক লিখুন (বা মাইকে বলুন)।'
          : 'Please type or speak a short numerical question first.'
      );
      return;
    }
    if (isOffline) {
      setError(
        bn
          ? 'অফলাইন অবস্থায় AI সমাধান চালু হয় না — ক্যালকুলেটর ও সূত্র অফলাইনে ব্যবহার করুন।'
          : 'AI helper is paused while offline. All formulas and calculators still work offline.'
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError('');
    setAnswer('');

    try {
      const res = await askFormulaAiAssist(
        {
          title: bn ? 'দ্রুত সূত্র সমস্যা সমাধান' : 'Quick Formula Problem Solver',
          formula: 'Auto-select best HSC formula',
          subject,
          question: q,
          mode: 'solve',
          language: lang,
        },
        controller.signal
      );
      if (abortRef.current === controller) {
        setAnswer(res.text);
        setModelUsed(res.modelUsed || '');
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg = err instanceof Error ? err.message : '';
      setError(
        msg.toLowerCase().includes('sign in')
          ? bn
            ? 'AI সমাধানের জন্য আগে আপনার অ্যাকাউন্টে সাইন ইন করুন।'
            : 'Sign in with your student account to use the AI solver.'
          : bn
            ? 'AI এখন একটু ব্যস্ত — কিছুক্ষণ পর আবার চেষ্টা করুন। আপনার পড়াশোনায় কোনো বাধা নেই।'
            : 'AI helper is briefly busy. You can try again in a moment without interrupting your study.'
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  };

  const examples = bn ? SOLVER_EXAMPLES_BN : SOLVER_EXAMPLES_EN;

  return (
    <section className="rounded-2xl border border-violet-500/30 bg-violet-50/50 dark:bg-violet-950/20 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="font-display text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {bn ? 'কুইক AI সূত্র সমস্যা সমাধানকারী' : 'Quick AI Formula Problem Solver'}
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {bn
                ? 'শুধু ক্লিক করলেই চলবে — ধাপে ধাপে সংক্ষিপ্ত HSC সমাধান ও সঠিক একক পাবেন।'
                : 'Runs only when you ask — calm, step-by-step KaTeX derivation with units.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            stopRequest();
            onClose();
          }}
          aria-label={bn ? 'সমাধানকারী বন্ধ করুন' : 'Close solver'}
          className="h-7 w-7 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label={bn ? 'বিষয়' : 'Subject'}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
        >
          {['Physics', 'Chemistry', 'Higher Math', 'Biology', 'ICT', 'Commerce', 'Humanities'].map(
            (sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            )
          )}
        </select>

        <div className="relative flex-1 min-w-[200px] flex items-center">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !loading) {
                void handleSolve();
              }
            }}
            placeholder={
              bn
                ? 'অঙ্ক বা প্রশ্ন লিখুন, অথবা মাইকে বলুন...'
                : 'Type a numerical problem or tap mic to speak...'
            }
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-3 pr-11 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2">
            <VoiceSearchButton
              appLang={lang}
              showLangChip
              onTranscript={(txt) => setQuestion(txt)}
              onFinalTranscript={(txt) => {
                setQuestion(txt);
                if (autoSolveVoice && txt.trim().length >= 6 && !isOffline) {
                  void handleSolve(txt);
                }
              }}
            />
          </div>
        </div>

        {loading ? (
          <button
            type="button"
            onClick={stopRequest}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer whitespace-nowrap"
          >
            <Square className="h-3 w-3 fill-current" />
            <span>{bn ? 'থামান' : 'Stop'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void handleSolve()}
            disabled={isOffline}
            className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{bn ? 'ধাপে ধাপে সমাধান' : 'Solve Step-by-Step'}</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {examples.map((ex, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setQuestion(ex);
                void handleSolve(ex);
              }}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 px-2.5 py-1 text-[11px] text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors cursor-pointer text-left"
            >
              {ex}
            </button>
          ))}
        </div>
        <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 cursor-pointer select-none whitespace-nowrap">
          <input
            type="checkbox"
            checked={autoSolveVoice}
            onChange={(e) => setAutoSolveVoice(e.target.checked)}
            className="h-3.5 w-3.5 rounded accent-violet-600"
          />
          <span>{bn ? 'মাইকে বললেই অটো-সমাধান' : 'Auto-solve after voice'}</span>
        </label>
      </div>

      {loading && (
        <div className="flex items-center gap-2 rounded-xl border border-violet-500/20 bg-white/70 dark:bg-zinc-950/60 px-3.5 py-2.5 text-xs text-zinc-600 dark:text-zinc-300">
          <Loader2 className="h-3.5 w-3.5 animate-spin text-violet-500 shrink-0" />
          <span>{bn ? 'সঠিক সূত্র ও ধাপ তৈরি হচ্ছে...' : 'Picking the right HSC formula and steps...'}</span>
        </div>
      )}

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200">
          <span>{error}</span>
          {!isOffline && question.trim().length >= 4 && (
            <button
              type="button"
              onClick={() => void handleSolve()}
              className="font-semibold underline hover:opacity-80 cursor-pointer"
            >
              {bn ? 'আবার চেষ্টা করুন' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {answer && (
        <div className="rounded-xl border border-violet-500/20 bg-white dark:bg-zinc-950 p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2 border-b border-zinc-100 dark:border-zinc-900 pb-1.5">
            <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
              {bn ? 'AI সমাধান ও ব্যাখ্যা (KaTeX)' : 'AI Step-by-Step Solution (KaTeX)'}
            </span>
            {modelUsed && (
              <span className="font-mono text-[10px] text-zinc-400">
                {bn ? 'কুইক হেল্পার' : 'Instant Helper'}
              </span>
            )}
          </div>
          <SimpleFormattedText text={answer} interactiveSteps lang={lang} />
        </div>
      )}
    </section>
  );
}

export interface SavedGeneratedFormula extends GeneratedFormulaPayload {
  id: string;
  query: string;
  language: AppLanguage;
  createdAt: number;
}

const GENERATED_FORMULAS_STORAGE_KEY = 'hsc_os_ai_generated_formulas_v1';

const GENERATOR_IDEAS_EN = [
  "Bernoulli's equation",
  'Energy stored in a stretched spring',
  'Henderson-Hasselbalch buffer pH',
  'Time period of a simple pendulum',
];

const GENERATOR_IDEAS_BN = [
  'বার্নুলির সমীকরণ',
  'স্প্রিংয়ে সঞ্চিত বিভব শক্তি',
  'হেন্ডারসন-হ্যাসেলবাল্ক বাফার pH',
  'সরল দোলকের পর্যায়কাল',
];

const TOPIC_EQUATION_PACKS: Record<string, Array<{ en: string; bn: string }>> = {
  All: [
    { en: 'Projectile Range & Max Height', bn: 'প্রাসের পাল্লা ও সর্বোচ্চ উচ্চতা' },
    { en: 'Carnot Engine Efficiency', bn: 'কার্নো ইঞ্জিনের দক্ষতা' },
    { en: 'Henderson-Hasselbalch Buffer pH', bn: 'বাফার দ্রবণের pH সমীকরণ' },
    { en: 'Quadratic Roots Formula', bn: 'দ্বিঘাত সমীকরণের মূল সূত্র' },
    { en: 'Ohmic Power & Joule Heating', bn: 'জুলের তাপীয় ক্রিয়া সূত্র' },
  ],
  Physics: [
    { en: 'Projectile Motion Equations', bn: 'প্রাসের গতির সমীকরণ' },
    { en: 'Escape Velocity of Earth', bn: 'পৃথিবীর মুক্তিবেগ' },
    { en: 'Simple Pendulum Time Period', bn: 'সরল দোলকের পর্যায়কাল' },
    { en: 'Doppler Shift Formula', bn: 'ডপলার ক্রিয়া সূত্র' },
    { en: 'Wheatstone Bridge Condition', bn: 'হুইটস্টোন ব্রিজ সাম্যাবস্থা' },
    { en: 'Einstein Photoelectric Equation', bn: 'আইনস্টাইনের আলোক-তড়িৎ সমীকরণ' },
  ],
  Chemistry: [
    { en: 'Ideal Gas Law & Molar Mass', bn: 'আদর্শ গ্যাস ও মোলার ভর' },
    { en: 'Henderson-Hasselbalch Buffer pH', bn: 'বাফার pH সমীকরণ' },
    { en: 'Nernst Electrode Potential', bn: 'নার্নস্ট সমীকরণ' },
    { en: 'First-Order Half-Life', bn: 'প্রথম ক্রম বিক্রিয়ার অর্ধায়ু' },
    { en: 'Faraday First Law of Electrolysis', bn: 'ফ্যারাডের তড়িৎ বিশ্লেষণ সূত্র' },
    { en: 'Molarity Titration Dilution', bn: 'টাইট্রেশন লঘুকরণ সূত্র' },
  ],
  'Higher Math': [
    { en: 'Quadratic Discriminant & Roots', bn: 'দ্বিঘাত সমীকরণের নিশ্চায়ক ও মূল' },
    { en: 'Integration by Parts', bn: 'আংশিক যোগজীকরণ সূত্র' },
    { en: 'Perpendicular Distance from Point to Line', bn: 'বিন্দু থেকে সরলরেখার লম্ব দূরত্ব' },
    { en: 'De Moivre Theorem', bn: 'ডি ময়ভারের উপপাদ্য' },
    { en: 'Bayes Conditional Probability', bn: 'বেয়েসের শর্তাধীন সম্ভাবনা' },
    { en: 'Ellipse Eccentricity & Foci', bn: 'উপবৃত্তের উৎকেন্দ্রিকতা ও উপকেন্দ্র' },
  ],
  Biology: [
    { en: 'Hardy-Weinberg Equilibrium', bn: 'হার্ডি-ওয়াইনবার্গ সমতা সূত্র' },
    { en: 'BMI Body Mass Index', bn: 'বিএমআই (BMI) নির্ণয় সূত্র' },
    { en: 'Cardiac Output Formula', bn: 'কার্ডিয়াক আউটপুট সূত্র' },
  ],
  ICT: [
    { en: "De Morgan's Boolean Laws", bn: 'ডি মরগানের বুলিয়ান উপপাদ্য' },
    { en: '2s Complement Range Formula', bn: '২-এর পরিপূরক রেঞ্জ সূত্র' },
    { en: 'Binary to Decimal Positional Value', bn: 'বাইনারি থেকে দশমিক রূপান্তর' },
  ],
  Commerce: [
    { en: 'Compound Interest & Future Value', bn: 'চক্রবৃদ্ধি সুদ ও ভবিষ্যৎ মূল্য' },
    { en: 'Break-Even Point Units', bn: 'সমচ্ছেদ বিন্দু (Break-Even Point)' },
    { en: 'Straight-Line Depreciation', bn: 'সরলরৈখিক অবচয় সূত্র' },
  ],
  Humanities: [
    { en: 'Price Elasticity of Demand', bn: 'চাহিদার স্থিতিস্থাপকতা সূত্র' },
    { en: 'Keynesian GDP Expenditure Equation', bn: 'জিডিপি ব্যয় পদ্ধতি সমীকরণ' },
    { en: 'Investment Multiplier', bn: 'বিনিয়োগ গুণক সূত্র' },
  ],
};

interface FormulaAiGeneratorDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: AppLanguage;
  isOffline: boolean;
  defaultSubject?: string;
  externalPrompt?: string;
  externalTriggerTick?: number;
  onSolveWithFormula?: (formulaPrompt: string) => void;
}

export function FormulaAiGeneratorDrawer({
  open,
  onClose,
  lang,
  isOffline,
  defaultSubject = 'All',
  externalPrompt = '',
  externalTriggerTick = 0,
  onSolveWithFormula,
}: FormulaAiGeneratorDrawerProps) {
  const bn = lang === 'bn';
  const [prompt, setPrompt] = useState('');
  const [subject, setSubject] = useState(
    defaultSubject && defaultSubject !== 'All' ? defaultSubject : 'All'
  );
  const [autoGenerateVoice, setAutoGenerateVoice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [showDerivation, setShowDerivation] = useState(false);
  const [openSteps, setOpenSteps] = useState<Set<number>>(() => new Set([0]));
  const [highlightedGenIdx, setHighlightedGenIdx] = useState<number | null>(null);
  const genHighlightTimerRef = useRef<number | null>(null);
  const [savedList, setSavedList] = useState<SavedGeneratedFormula[]>(() => {
    try {
      const raw = localStorage.getItem(GENERATED_FORMULAS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedGeneratedFormula[];
        if (Array.isArray(parsed)) return parsed.slice(0, 30);
      }
    } catch {
      // ignore storage restrictions
    }
    return [];
  });
  const [activeFormula, setActiveFormula] = useState<SavedGeneratedFormula | null>(null);
  const [genVoiceTriggerTick, setGenVoiceTriggerTick] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const lastTriggerTickRef = useRef(0);

  useEffect(() => {
    if (defaultSubject && defaultSubject !== 'All') {
      setSubject(defaultSubject);
    }
  }, [defaultSubject]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (genHighlightTimerRef.current) window.clearTimeout(genHighlightTimerRef.current);
    };
  }, []);

  const persistSaved = (next: SavedGeneratedFormula[]) => {
    setSavedList(next);
    try {
      localStorage.setItem(GENERATED_FORMULAS_STORAGE_KEY, JSON.stringify(next.slice(0, 30)));
    } catch {
      // ignore quota errors
    }
  };

  const stopRequest = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const handleGenerate = async (overridePrompt?: string) => {
    const q = (overridePrompt ?? prompt).trim();
    if (q.length < 2) {
      setError(
        bn
          ? 'যেকোনো সূত্রের নাম, অধ্যায় বা ধারণা লিখুন বা মাইকে বলুন।'
          : 'Speak or type a formula name, topic, or rough idea first.'
      );
      return;
    }
    if (isOffline) {
      setError(
        bn
          ? 'অফলাইন অবস্থায় নতুন সূত্র তৈরি করা যায় না — নিচে আপনার সংরক্ষিত AI সূত্রগুলো দেখতে পারবেন।'
          : 'You are offline. Reconnect to generate a new formula, or browse your saved AI formulas below.'
      );
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError('');
    setShowDerivation(false);
    setOpenSteps(new Set([0]));

    try {
      const res = await askFormulaAiAssist(
        {
          title: q,
          formula: '',
          subject: subject === 'All' ? 'Auto-detect' : subject,
          question: q,
          mode: 'generate',
          language: lang,
        },
        controller.signal
      );

      if (abortRef.current !== controller) return;

      if (!res.generatedFormula) {
        setError(
          bn
            ? 'সূত্রটি পরিষ্কারভাবে তৈরি করা যায়নি। আরেকটু স্পষ্ট করে বলুন।'
            : 'Could not structure a formula for that query. Try a slightly clearer topic.'
        );
        return;
      }

      const record: SavedGeneratedFormula = {
        ...res.generatedFormula,
        id: `gen_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        query: q,
        language: lang,
        createdAt: Date.now(),
      };
      setActiveFormula(record);
      const deduped = savedList.filter(
        (item) => item.title.toLowerCase() !== record.title.toLowerCase()
      );
      persistSaved([record, ...deduped].slice(0, 30));
    } catch (err) {
      if (controller.signal.aborted) return;
      const msg = err instanceof Error ? err.message : '';
      setError(
        msg.toLowerCase().includes('sign in')
          ? bn
            ? 'AI সূত্র তৈরি করতে আগে আপনার অ্যাকাউন্টে সাইন ইন করুন।'
            : 'Sign in with your student account to generate custom formulas.'
          : bn
            ? 'AI জেনারেটর এখন একটু ব্যস্ত — কিছুক্ষণ পর আবার চেষ্টা করুন।'
            : 'AI formula generator is briefly busy. Please try again in a moment.'
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  };

  // Trigger automatically when invoked from Voice Search or Empty Search state
  useEffect(() => {
    if (!open || !externalTriggerTick || externalTriggerTick === lastTriggerTickRef.current) {
      return;
    }
    lastTriggerTickRef.current = externalTriggerTick;
    const trimmed = externalPrompt.trim();
    if (trimmed) {
      setPrompt(trimmed);
      void handleGenerate(trimmed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, externalPrompt, externalTriggerTick]);

  if (!open) return null;

  const copyLatex = async (id: string, latex: string) => {
    try {
      await navigator.clipboard.writeText(latex);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(''), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const flashGenStep = (idx: number) => {
    setHighlightedGenIdx(idx);
    if (genHighlightTimerRef.current) window.clearTimeout(genHighlightTimerRef.current);
    genHighlightTimerRef.current = window.setTimeout(() => setHighlightedGenIdx(null), 950);
  };

  const toggleStep = (idx: number) => {
    const opening = !openSteps.has(idx);
    setOpenSteps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
    if (opening) flashGenStep(idx);
  };

  const ideas = bn ? GENERATOR_IDEAS_BN : GENERATOR_IDEAS_EN;

  return (
    <section className="rounded-2xl border border-emerald-500/35 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <h3 className="font-display text-xs sm:text-sm font-bold text-zinc-950 dark:text-zinc-50">
              {bn
                ? 'AI সূত্র জেনারেটর (নাম, টপিক বা ধারণা বলুন)'
                : 'AI Formula Generator (Name, Topic, or Idea)'}
            </h3>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              {bn
                ? 'মাইকে বলুন বা লিখুন — AI তাৎক্ষণিক KaTeX সূত্র, চলক, উদাহরণ ও প্রমাণ তৈরি করবে এবং অফলাইনে সংরক্ষণ করবে।'
                : 'Speak or describe any formula, chapter topic, or idea to build a full KaTeX formula card saved offline.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            stopRequest();
            onClose();
          }}
          aria-label={bn ? 'জেনারেটর বন্ধ করুন' : 'Close generator'}
          className="h-7 w-7 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label={bn ? 'বিষয়' : 'Subject'}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          {[
            { v: 'All', en: 'Auto Subject', bn: 'অটো বিষয়' },
            { v: 'Physics', en: 'Physics', bn: 'পদার্থবিজ্ঞান' },
            { v: 'Chemistry', en: 'Chemistry', bn: 'রসায়ন' },
            { v: 'Higher Math', en: 'Higher Math', bn: 'উচ্চতর গণিত' },
            { v: 'Biology', en: 'Biology', bn: 'জীববিজ্ঞান' },
            { v: 'ICT', en: 'ICT', bn: 'ICT' },
            { v: 'Commerce', en: 'Accounting & Finance', bn: 'ব্যবসায় শিক্ষা' },
            { v: 'Humanities', en: 'Economics', bn: 'অর্থনীতি' },
          ].map((opt) => (
            <option key={opt.v} value={opt.v}>
              {bn ? opt.bn : opt.en}
            </option>
          ))}
        </select>

        <div className="relative flex-1 min-w-[210px] flex items-center">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !loading) {
                void handleGenerate();
              }
            }}
            placeholder={
              bn
                ? 'সূত্রের নাম, টপিক বা আইডিয়া লিখুন বা মাইকে বলুন...'
                : 'Say or type a formula name, topic, or idea...'
            }
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 pl-3 pr-20 py-2 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
            {prompt && (
              <button
                type="button"
                onClick={() => setPrompt('')}
                aria-label={bn ? 'মুছুন' : 'Clear'}
                className="h-6 w-6 rounded-md flex items-center justify-center text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
            <VoiceSearchButton
              appLang={lang}
              showLangChip
              normalizeMath
              triggerTick={genVoiceTriggerTick}
              onTranscript={(txt) => setPrompt(txt)}
              onFinalTranscript={(txt) => {
                setPrompt(txt);
                if (autoGenerateVoice && txt.trim().length >= 3 && !isOffline) {
                  void handleGenerate(txt);
                }
              }}
            />
          </div>
        </div>

        {loading ? (
          <button
            type="button"
            onClick={stopRequest}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer whitespace-nowrap"
          >
            <Square className="h-3 w-3 fill-current" />
            <span>{bn ? 'থামান' : 'Stop'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void handleGenerate()}
            disabled={isOffline}
            className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{bn ? 'সূত্র তৈরি করুন' : 'Generate Formula'}</span>
          </button>
        )}
      </div>

      {/* Topic-based Equation Generator quick chips + Voice Name Recognition CTA */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setGenVoiceTriggerTick((t) => t + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-400/50 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 transition-colors cursor-pointer"
            >
              <span>{bn ? '🎤 সূত্রের নাম বলুন' : '🎤 Speak Formula Name'}</span>
            </button>
            {(TOPIC_EQUATION_PACKS[subject] || TOPIC_EQUATION_PACKS.All).map((topic) => {
              const label = bn ? topic.bn : topic.en;
              return (
                <button
                  key={topic.en}
                  type="button"
                  onClick={() => {
                    setPrompt(label);
                    void handleGenerate(label);
                  }}
                  className="rounded-lg border border-emerald-500/25 bg-white/90 dark:bg-zinc-950/90 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  {label}
                </button>
              );
            })}
          </div>
          <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 cursor-pointer select-none whitespace-nowrap">
            <input
              type="checkbox"
              checked={autoGenerateVoice}
              onChange={(e) => setAutoGenerateVoice(e.target.checked)}
              className="h-3.5 w-3.5 rounded accent-emerald-600"
            />
            <span>{bn ? 'মাইকে বললেই তৈরি হবে' : 'Auto-generate on voice'}</span>
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
            {bn ? 'উদাহরণ:' : 'Ideas:'}
          </span>
          {ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => {
                setPrompt(idea);
                void handleGenerate(idea);
              }}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 px-2 py-0.5 text-[10px] text-zinc-500 dark:text-zinc-400 hover:border-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors cursor-pointer"
            >
              {idea}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-white/80 dark:bg-zinc-950/60 px-3.5 py-3 text-xs text-zinc-600 dark:text-zinc-300">
          <Loader2 className="h-4 w-4 animate-spin text-emerald-600 shrink-0" />
          <span>
            {bn
              ? 'আপনার বলা টপিক থেকে পূর্ণাঙ্গ KaTeX সূত্র, চলক ও প্রমাণ তৈরি হচ্ছে...'
              : 'Generating your complete KaTeX formula card, variables, and derivation...'}
          </span>
        </div>
      )}

      {error && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300/70 dark:border-amber-800/70 bg-amber-50/80 dark:bg-amber-950/30 px-3.5 py-2 text-xs text-amber-800 dark:text-amber-200">
          <span>{error}</span>
          {!isOffline && prompt.trim().length >= 2 && (
            <button
              type="button"
              onClick={() => void handleGenerate()}
              className="font-semibold underline hover:opacity-80 cursor-pointer"
            >
              {bn ? 'আবার চেষ্টা' : 'Retry'}
            </button>
          )}
        </div>
      )}

      {activeFormula && (
        <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-3.5">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                {activeFormula.subject} · {activeFormula.chapter} · {bn ? 'SI একক' : 'SI Unit'}:{' '}
                {activeFormula.siUnit || '—'}
              </p>
              <h4 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 mt-0.5">
                {bn && activeFormula.banglaTitle ? activeFormula.banglaTitle : activeFormula.title}
              </h4>
              {activeFormula.banglaTitle && !bn && (
                <p className="text-[11px] text-zinc-500">{activeFormula.banglaTitle}</p>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void copyLatex(activeFormula.id, activeFormula.formulaLatex)}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-700 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 whitespace-nowrap cursor-pointer"
              >
                {copiedId === activeFormula.id ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span>{bn ? 'কপি হয়েছে' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>{bn ? 'LaTeX কপি' : 'Copy LaTeX'}</span>
                  </>
                )}
              </button>
              {onSolveWithFormula && (
                <button
                  type="button"
                  onClick={() =>
                    onSolveWithFormula(
                      `Using ${activeFormula.title} (${activeFormula.formulaPlain}), solve a quick HSC example problem.`
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap cursor-pointer"
                >
                  <span>{bn ? 'অঙ্ক সমাধান' : 'Solve Example'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-zinc-950 text-emerald-300 px-4 py-3.5 overflow-x-auto text-center">
            <RichMathText text={`$$${activeFormula.formulaLatex}$$`} compact className="text-emerald-300" />
          </div>

          <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {activeFormula.coreIdea}
          </p>

          {activeFormula.variables.length > 0 && (
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
              {activeFormula.variables.map((v, idx) => (
                <div key={idx} className="flex items-center justify-between gap-3 px-3 py-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-semibold text-zinc-950 dark:text-zinc-100 shrink-0">
                      <RichMathText text={`$${v.symbol}$`} compact />
                    </span>
                    <span className="text-zinc-600 dark:text-zinc-300 truncate">{v.meaning}</span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-500 shrink-0">
                    {v.unit || '—'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeFormula.exampleQuestion && (
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-900/60 p-3 space-y-1.5 text-xs">
              <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                {bn ? 'সংক্ষিপ্ত উদাহরণ' : 'Quick Worked Example'}
              </p>
              <p className="text-zinc-600 dark:text-zinc-300">{activeFormula.exampleQuestion}</p>
              {activeFormula.exampleSolutionLatex && (
                <div className="overflow-x-auto pt-1 text-zinc-900 dark:text-zinc-100">
                  <RichMathText text={`$$${activeFormula.exampleSolutionLatex}$$`} compact />
                </div>
              )}
            </div>
          )}

          {activeFormula.boardTip && (
            <p className="rounded-lg bg-amber-50 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 px-3 py-2 text-[11px] text-amber-800 dark:text-amber-200">
              <span className="font-semibold">{bn ? 'বোর্ড টিপ: ' : 'Board Tip: '}</span>
              {activeFormula.boardTip}
            </p>
          )}

          {activeFormula.derivationSteps.length > 0 && (
            <div className="space-y-2 border-t border-zinc-200 dark:border-zinc-800 pt-2.5">
              <button
                type="button"
                aria-expanded={showDerivation}
                onClick={() => setShowDerivation((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
              >
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ease-out ${
                    showDerivation ? 'rotate-180' : ''
                  }`}
                />
                <span>
                  {showDerivation
                    ? bn
                      ? 'প্রমাণ লুকান'
                      : 'Hide Derivation Steps'
                    : bn
                      ? `ধাপে ধাপে প্রমাণ দেখুন (${activeFormula.derivationSteps.length} ধাপ)`
                      : `View Step-by-Step Derivation (${activeFormula.derivationSteps.length} steps)`}
                </span>
              </button>

              <div
                className={`grid transition-all duration-350 ease-out ${
                  showDerivation ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-2 pt-1">
                    <div className="h-1 w-full rounded-full bg-emerald-100 dark:bg-emerald-950/70 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-500 ease-out"
                        style={{
                          width: `${Math.round(
                            (Math.min(openSteps.size, activeFormula.derivationSteps.length) /
                              activeFormula.derivationSteps.length) *
                              100
                          )}%`,
                        }}
                      />
                    </div>

                    <div className="space-y-1.5">
                      {activeFormula.derivationSteps.map((step, idx) => {
                        const isOpen = openSteps.has(idx);
                        const isHighlighted = highlightedGenIdx === idx;
                        const staggerClass = `step-stagger-${Math.min(idx, 7)}`;
                        return (
                          <div
                            key={`${activeFormula.id}_gen_step_${idx}`}
                            className={`rounded-xl border transition-all duration-300 ${
                              showDerivation ? `derivation-step-enter ${staggerClass}` : ''
                            } ${
                              isOpen
                                ? 'border-emerald-500/45 bg-white dark:bg-zinc-950 shadow-sm'
                                : 'border-dashed border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/30 dark:bg-zinc-900/40 hover:border-emerald-500/70'
                            } ${isHighlighted ? 'derivation-step-highlight-emerald' : ''}`}
                          >
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleStep(idx)}
                              className="w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold cursor-pointer transition-colors"
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                <span
                                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold transition-all duration-300 ${
                                    isOpen
                                      ? 'bg-emerald-600 text-white scale-105 shadow-sm'
                                      : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                  }`}
                                >
                                  {step.stepNumber || idx + 1}
                                </span>
                                <span className="truncate text-zinc-900 dark:text-zinc-100">
                                  {step.title}
                                </span>
                              </span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 shrink-0 text-emerald-600 transition-transform duration-300 ease-out ${
                                  isOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </button>

                            <div
                              className={`grid transition-all duration-350 ease-out ${
                                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="p-3 pt-1.5 space-y-2 border-t border-zinc-100 dark:border-zinc-900 text-xs">
                                  {step.equationLatex && (
                                    <div
                                      className={`rounded-lg bg-zinc-950 border border-emerald-500/25 px-3 py-2 overflow-x-auto text-center [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0 ${
                                        isOpen ? 'derivation-eq-reveal' : ''
                                      }`}
                                    >
                                      <RichMathText text={`$$${step.equationLatex}$$`} compact />
                                    </div>
                                  )}
                                  <p
                                    className={`text-zinc-600 dark:text-zinc-300 leading-relaxed ${
                                      isOpen ? 'derivation-eq-reveal' : ''
                                    }`}
                                  >
                                    {step.explanation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-0.5">
                      <div className="flex items-center gap-3">
                        {openSteps.size < activeFormula.derivationSteps.length ? (
                          <>
                            <button
                              type="button"
                              onClick={() => {
                                const nextIdx = activeFormula.derivationSteps.findIndex(
                                  (_, i) => !openSteps.has(i)
                                );
                                if (nextIdx >= 0) {
                                  setOpenSteps((prev) => new Set(prev).add(nextIdx));
                                  flashGenStep(nextIdx);
                                }
                              }}
                              className="font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
                            >
                              {bn ? 'পরবর্তী ধাপ খুলুন' : 'Next step'}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setOpenSteps(
                                  new Set(activeFormula.derivationSteps.map((_, i) => i))
                                )
                              }
                              className="font-semibold text-zinc-600 dark:text-zinc-300 hover:underline cursor-pointer"
                            >
                              {bn ? 'সব ধাপ দেখুন' : 'Expand all'}
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setOpenSteps(new Set([0]))}
                            className="font-semibold text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:underline cursor-pointer"
                          >
                            {bn ? 'ধাপগুলো গুছিয়ে রাখুন' : 'Collapse steps'}
                          </button>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-zinc-400 tabular-nums">
                        {openSteps.size}/{activeFormula.derivationSteps.length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </article>
      )}

      {/* Offline Saved AI Formulas History */}
      {savedList.length > 0 && (
        <div className="space-y-2 border-t border-emerald-500/20 pt-2.5">
          <div className="flex items-center justify-between text-[11px] text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1 font-semibold">
              <Bookmark className="h-3 w-3 text-emerald-600" />
              {bn
                ? `আপনার তৈরি ও সংরক্ষিত AI সূত্র (${savedList.length})`
                : `Saved AI Formulas on this device (${savedList.length})`}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {savedList.slice(0, 8).map((item) => {
              const isSelected = activeFormula?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] transition-colors ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200'
                      : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFormula(item);
                      setShowDerivation(false);
                    }}
                    className="font-medium max-w-[160px] truncate cursor-pointer"
                  >
                    {bn && item.banglaTitle ? item.banglaTitle : item.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = savedList.filter((x) => x.id !== item.id);
                      persistSaved(next);
                      if (activeFormula?.id === item.id) setActiveFormula(null);
                    }}
                    aria-label={bn ? 'মুছে ফেলুন' : 'Delete saved formula'}
                    className="text-zinc-400 hover:text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

interface FormulaRevisionDrillModalProps {
  open: boolean;
  onClose: () => void;
  formulas: HscFormulaEntry[];
  lang: AppLanguage;
}

export function FormulaRevisionDrillModal({
  open,
  onClose,
  formulas,
  lang,
}: FormulaRevisionDrillModalProps) {
  const bn = lang === 'bn';
  const [deckSeed, setDeckSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [gotItIds, setGotItIds] = useState<Set<string>>(() => new Set());
  const [reviewIds, setReviewIds] = useState<Set<string>>(() => new Set());
  const [finished, setFinished] = useState(false);

  const deck = useMemo(() => {
    if (!open) return [];
    const copy = [...formulas];
    let s = deckSeed + 17;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) % 4294967296;
      const j = Math.floor((s / 4294967296) * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, Math.min(8, copy.length));
  }, [formulas, deckSeed, open]);

  useEffect(() => {
    if (!open) return;
    setCurrentIdx(0);
    setFlipped(false);
    setGotItIds(new Set());
    setReviewIds(new Set());
    setFinished(false);
  }, [open, deckSeed]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ' && !finished) {
        e.preventDefault();
        setFlipped((v) => !v);
      }
    };
    const onBack = () => onClose();
    window.addEventListener('keydown', onKey);
    window.addEventListener('hsc-os-back', onBack);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('hsc-os-back', onBack);
    };
  }, [open, finished, onClose]);

  if (!open || deck.length === 0) return null;

  const entry = deck[Math.min(currentIdx, deck.length - 1)];
  const t = translateFormulaEntry(entry, lang);

  const advance = (markGotIt?: boolean) => {
    if (markGotIt === true) {
      setGotItIds((prev) => new Set(prev).add(entry.id));
      setReviewIds((prev) => {
        const next = new Set(prev);
        next.delete(entry.id);
        return next;
      });
    } else if (markGotIt === false) {
      setReviewIds((prev) => new Set(prev).add(entry.id));
      setGotItIds((prev) => {
        const next = new Set(prev);
        next.delete(entry.id);
        return next;
      });
    }

    if (currentIdx + 1 >= deck.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setFlipped(false);
    }
  };

  const progressPct = Math.round(((finished ? deck.length : currentIdx) / deck.length) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={bn ? 'দ্রুত সূত্র রিভিশন ড্রিল' : 'Quick Formula Revision Flashcards'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-400">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                {bn ? 'দ্রুত রিভিশন ফ্ল্যাশকার্ড' : 'Quick Revision Flashcards'}
              </h3>
              <p className="text-[11px] text-zinc-500">
                {finished
                  ? bn
                    ? 'ড্রিল সম্পন্ন হয়েছে!'
                    : 'Drill complete!'
                  : bn
                    ? `কার্ড ${currentIdx + 1} / ${deck.length} · উল্টাতে ক্লিক বা Space চাপুন`
                    : `Card ${currentIdx + 1} of ${deck.length} · Click card or press Space to flip`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={bn ? 'বন্ধ করুন' : 'Close'}
            className="h-8 w-8 rounded-xl flex items-center justify-center text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-violet-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {finished ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/20 p-6 text-center space-y-3">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <h4 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
              {bn
                ? `দারুণ! ${deck.length}টির মধ্যে ${gotItIds.size}টি ভালোভাবে মনে আছে`
                : `Nice work! ${gotItIds.size} of ${deck.length} formulas mastered`}
            </h4>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              {reviewIds.size > 0
                ? bn
                  ? `${reviewIds.size}টি সূত্র আরেকবার দেখে নিলে বোর্ড পরীক্ষার আগে একদম পাকা হবে।`
                  : `${reviewIds.size} formula${reviewIds.size === 1 ? '' : 's'} marked for one more review.`
                : bn
                  ? 'এই সেটের প্রতিটি সূত্রই দারুণভাবে আয়ত্তে রয়েছে!'
                  : 'Every formula in this quick set felt solid!'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setDeckSeed((s) => s + 1)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{bn ? 'নতুন সেট শুরু করুন' : 'Shuffle New Set'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
              >
                {bn ? 'সূত্র তালিকায় ফিরুন' : 'Back to Formulas'}
              </button>
            </div>
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setFlipped((v) => !v)}
              className="w-full min-h-[210px] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-5 text-left flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                <span>
                  {t.subject} · {t.chapter}
                </span>
                <span className="rounded-md bg-violet-500/10 px-2 py-0.5 text-[10px]">
                  {flipped ? (bn ? 'উত্তর' : 'Answer') : bn ? 'প্রশ্ন' : 'Prompt'}
                </span>
              </div>

              {!flipped ? (
                <div className="space-y-2 py-4 text-center">
                  <p className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                    {t.title}
                  </p>
                  {t.secondaryTitle && (
                    <p className="text-xs text-zinc-500">{t.secondaryTitle}</p>
                  )}
                  <p className="text-[11px] text-zinc-400 pt-2">
                    {bn
                      ? 'সূত্র ও বোর্ড টিপস দেখতে কার্ডে ট্যাপ করুন'
                      : 'Tap card to reveal formula & board tip'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="rounded-xl bg-zinc-950 text-emerald-300 px-3 py-2 overflow-x-auto border border-zinc-800 [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0">
                    <RichMathText text={`$$${formulaStringToLatex(entry.formula)}$$`} compact />
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    <strong className="text-zinc-950 dark:text-zinc-50">
                      {bn ? 'বিস্তারিত:' : 'Details:'}
                    </strong>{' '}
                    {t.variables}
                  </p>
                  <p className="text-[11px] text-amber-700 dark:text-amber-300 leading-relaxed">
                    <strong>{bn ? 'বোর্ড টিপস:' : 'Board Tip:'}</strong> {t.boardTip}
                  </p>
                </div>
              )}

              <div className="text-[10px] font-mono text-zinc-400 flex items-center justify-between">
                <span>
                  {bn ? `আয়ত্তে: ${gotItIds.size}` : `Got It: ${gotItIds.size}`}
                </span>
                <span>{t.siUnit}</span>
              </div>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => {
                  setCurrentIdx((i) => Math.max(0, i - 1));
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-300 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>{bn ? 'আগেরটি' : 'Prev'}</span>
              </button>

              {flipped ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => advance(false)}
                    className="rounded-xl border border-amber-400/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 cursor-pointer"
                  >
                    {bn ? 'আবার দেখবো' : 'Review Again'}
                  </button>
                  <button
                    type="button"
                    onClick={() => advance(true)}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    {bn ? 'মনে আছে ✓' : 'Got It ✓'}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="inline-flex items-center gap-1 rounded-xl bg-violet-600 hover:bg-violet-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  <span>{bn ? 'উত্তর দেখুন' : 'Reveal Formula'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
