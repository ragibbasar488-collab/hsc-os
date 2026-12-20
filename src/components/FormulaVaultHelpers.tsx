import {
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
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { translateFormulaEntry, type AppLanguage } from '../lib/i18n';
import type { HscFormulaEntry } from '../data/hscFormulas';
import { formulaStringToLatex } from '../lib/mistakeLinks';
import { askFormulaAiAssist, type FormulaDerivationStep } from '../lib/studyApi';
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

  useEffect(() => {
    setRevealedCount(1);
  }, [text]);

  if (!parsedSteps) {
    return <RichMathText text={text} compact />;
  }

  const allShown = revealedCount >= parsedSteps.steps.length;
  const pct = Math.round((Math.min(revealedCount, parsedSteps.steps.length) / parsedSteps.steps.length) * 100);

  return (
    <div className="space-y-2">
      {parsedSteps.intro && <RichMathText text={parsedSteps.intro} compact />}
      <div className="h-1 w-full rounded-full bg-violet-100 dark:bg-violet-950/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-violet-500 transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="space-y-1.5">
        {parsedSteps.steps.map((step, idx) => {
          const visible = idx < revealedCount;
          return (
            <div
              key={idx}
              className={`rounded-xl border transition-all duration-200 ${
                visible
                  ? 'border-violet-500/25 bg-violet-50/40 dark:bg-violet-950/20'
                  : 'border-dashed border-zinc-300 dark:border-zinc-700 bg-zinc-50/60 dark:bg-zinc-900/40'
              }`}
            >
              <button
                type="button"
                onClick={() => setRevealedCount(visible && idx === revealedCount - 1 && idx > 0 ? idx : idx + 1)}
                className="w-full px-3 py-2 text-left text-[11px] font-semibold text-zinc-700 dark:text-zinc-200 hover:text-violet-600 dark:hover:text-violet-300 flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="truncate">
                  {visible
                    ? step.header
                    : bn
                      ? `ধাপ ${idx + 1}: ${step.header}`
                      : `Reveal Step ${idx + 1}: ${step.header}`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    visible ? 'rotate-180 text-violet-500' : 'text-zinc-400'
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  visible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-3 pb-2.5 pt-0.5">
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
  const [copiedLatex, setCopiedLatex] = useState(false);
  const [copiedProof, setCopiedProof] = useState(false);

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
    setOpenAiStepIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const revealNextAiStep = () => {
    const nextHidden = aiSteps.findIndex((_, idx) => !openAiStepIndices.has(idx));
    if (nextHidden >= 0) {
      setOpenAiStepIndices((prev) => new Set(prev).add(nextHidden));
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
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-950/15 p-3 space-y-2">
              <div className="h-1 w-full rounded-full bg-emerald-100 dark:bg-emerald-950/70 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-300 ease-out"
                  style={{ width: `${Math.round((revealedGuideStep / guideSteps.length) * 100)}%` }}
                />
              </div>
              {guideSteps.map((step, idx) => {
                const visible = idx < revealedGuideStep;
                return (
                  <div
                    key={idx}
                    className={`rounded-lg border transition-colors ${
                      visible
                        ? 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950'
                        : 'border-dashed border-emerald-400/50 bg-transparent'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedGuideStep(visible && idx === revealedGuideStep - 1 && idx > 0 ? idx : idx + 1)
                      }
                      className="w-full px-2.5 py-2 text-left text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span>{step.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          visible ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        visible ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-2.5 pb-2.5">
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
            <div className="rounded-xl border border-violet-500/30 bg-violet-50/45 dark:bg-violet-950/20 p-3 space-y-2.5">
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
                      className="h-full rounded-full bg-violet-600 transition-all duration-300 ease-out"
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
                      return (
                        <div
                          key={`${entry.id}_step_${idx}`}
                          className={`rounded-xl border transition-all duration-200 ${
                            isOpen
                              ? 'border-violet-500/35 bg-white dark:bg-zinc-950 shadow-sm'
                              : 'border-dashed border-violet-300/70 dark:border-violet-800/70 bg-white/50 dark:bg-zinc-950/40'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleAiStep(idx)}
                            aria-expanded={isOpen}
                            className="w-full px-3 py-2 text-left flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold transition-colors ${
                                  isOpen
                                    ? 'bg-violet-600 text-white'
                                    : 'bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300'
                                }`}
                              >
                                {step.stepNumber || idx + 1}
                              </span>
                              <span className="text-[11px] font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                                {step.title}
                              </span>
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 shrink-0 text-violet-500 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <div
                            className={`grid transition-all duration-300 ease-out ${
                              isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="px-3 pb-3 pt-0.5 space-y-2 border-t border-zinc-100 dark:border-zinc-900">
                                {step.equationLatex && (
                                  <div className="rounded-lg bg-zinc-950 border border-zinc-800 px-2.5 py-2 overflow-x-auto text-center [&_span]:text-emerald-300 [&_.katex-display]:my-0 [&_.katex-display]:bg-transparent [&_.katex-display]:border-0 [&_.katex-display]:p-0">
                                    <RichMathText text={`$$${step.equationLatex}$$`} compact />
                                  </div>
                                )}
                                {step.explanation && (
                                  <div className="text-[11px] text-zinc-600 dark:text-zinc-300 leading-relaxed">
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
