import {
  Atom,
  BookOpen,
  Box,
  Calculator,
  Camera,
  Crown,
  Dna,
  FileAudio,
  FileCheck2,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  Home,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HSC_FORMULAS, PERIODIC_ELEMENTS } from '../data/hscFormulas';
import { HSC_PRACTICAL_PDFS } from '../data/hscPracticalPdfs';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { searchStudySemantic, type SemanticSearchMatch } from '../lib/studyApi';
import type { BioModelKey, LabModule } from './ThreeLabView';
import { VoiceSearchButton } from './VoiceSearchButton';

export type SpotlightTargetTab =
  | 'feed'
  | 'messages'
  | 'resources'
  | 'hub'
  | 'formulas'
  | 'results'
  | 'lab3d'
  | 'ai-studio'
  | 'games'
  | 'monetize';

interface SpotlightItem {
  id: string;
  categoryEn: string;
  categoryBn: string;
  title: string;
  subtitle: string;
  searchTokens: string;
  icon: typeof Search;
  scoreLabel?: string;
  action: () => void;
}

interface StudyCommandPaletteProps {
  open: boolean;
  appLang: AppLanguage;
  onClose: () => void;
  onNavigateTab: (tab: SpotlightTargetTab) => void;
  onOpenLabModel: (module: LabModule, bioModel?: BioModelKey) => void;
}

export function StudyCommandPalette({
  open,
  appLang,
  onClose,
  onNavigateTab,
  onOpenLabModel,
}: StudyCommandPaletteProps) {
  const isBn = appLang === 'bn';
  const t = (en: string, bn: string) => tLabel(appLang, en, bn);
  const [query, setQuery] = useState('');
  const [semanticMatches, setSemanticMatches] = useState<SemanticSearchMatch[] | null>(null);
  const [semanticLoading, setSemanticLoading] = useState(false);
  const [semanticError, setSemanticError] = useState('');
  const [attachedMediaLabel, setAttachedMediaLabel] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mediaInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSemanticMatches(null);
      setSemanticError('');
      setAttachedMediaLabel('');
      return;
    }
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(id);
  }, [open]);

  const runSemanticQuery = async (mediaFile?: File) => {
    const trimmed = query.trim();
    if (!trimmed && !mediaFile) {
      setSemanticError(
        t('Type a concept question or attach a photo/audio clip.', 'যেকোনো প্রশ্ন লিখুন বা ছবি/অডিও দিন।')
      );
      return;
    }
    setSemanticLoading(true);
    setSemanticError('');
    try {
      let mediaBase64: string | undefined;
      let mediaMimeType: string | undefined;
      if (mediaFile) {
        if (mediaFile.size > 2.8 * 1024 * 1024) {
          throw new Error(t('Media file must be under 2.8 MB.', 'ফাইল ২.৮ MB-এর কম হতে হবে।'));
        }
        setAttachedMediaLabel(mediaFile.name);
        mediaMimeType = mediaFile.type || 'image/jpeg';
        mediaBase64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const raw = String(reader.result || '');
            const comma = raw.indexOf(',');
            resolve(comma >= 0 ? raw.slice(comma + 1) : raw);
          };
          reader.onerror = () => reject(new Error('Failed to read media file.'));
          reader.readAsDataURL(mediaFile);
        });
      }

      const resp = await searchStudySemantic({
        query: trimmed || undefined,
        mediaBase64,
        mediaMimeType,
        category: 'all',
        topK: 10,
      });
      setSemanticMatches(resp.matches);
    } catch (err) {
      setSemanticError(
        err instanceof Error
          ? err.message
          : t('AI semantic search failed.', 'AI স্মার্ট অনুসন্ধান ব্যর্থ হয়েছে।')
      );
    } finally {
      setSemanticLoading(false);
    }
  };

  const allItems = useMemo<SpotlightItem[]>(() => {
    const quickTabs: SpotlightItem[] = [
      {
        id: 'nav-feed',
        categoryEn: 'Workspace',
        categoryBn: 'ওয়ার্কস্পেস',
        title: t('Study Feed', 'স্টাডি ফিড'),
        subtitle: t('Live notes, community Q&A and updates', 'লাইভ নোট, প্রশ্নোত্তর ও কমিউনিটি ফিড'),
        searchTokens: 'feed home posts community notes',
        icon: Home,
        action: () => onNavigateTab('feed'),
      },
      {
        id: 'nav-resources',
        categoryEn: 'Workspace',
        categoryBn: 'ওয়ার্কস্পেস',
        title: t('Practical PDFs & Resources', 'ব্যবহারিক PDF ও রিসোর্স'),
        subtitle: t('NCTB lab manuals, Viva Q&A, Pro PDF Packs & Flashcards', 'ব্যবহারিক PDF, ভাইভা, প্রো প্যাক ও ফ্ল্যাশকার্ড'),
        searchTokens: 'practical pdf viva lab manual resources flashcards',
        icon: FlaskConical,
        action: () => onNavigateTab('resources'),
      },
      {
        id: 'nav-formulas',
        categoryEn: 'Workspace',
        categoryBn: 'ওয়ার্কস্পেস',
        title: t('Formula Vault & Periodic Table', 'সূত্র ভান্ডার ও পর্যায় সারণি'),
        subtitle: t('Formulas, 118 Elements, Syllabus Tracker & MCQ Drill', 'সূত্র, ১১৮ মৌল, সিলেবাস ট্র্যাকার ও MCQ'),
        searchTokens: 'formula vault periodic table elements syllabus mcq',
        icon: Atom,
        action: () => onNavigateTab('formulas'),
      },
      {
        id: 'nav-lab3d',
        categoryEn: '3D Lab',
        categoryBn: '৩ডি ল্যাব',
        title: t('3D Biology & Science Lab', '৩ডি বায়োলজি ও বিজ্ঞান ল্যাব'),
        subtitle: t('DNA, Animal Cell, Mitochondria, T4 Phage, Motor Neuron, VSEPR', 'DNA, প্রাণিকোষ, মাইটোকন্ড্রিয়া, T4 ভাইরাস, নিউরন, অণু'),
        searchTokens: '3d lab biology dna cell mitochondria phage neuron vsepr',
        icon: Box,
        action: () => onOpenLabModel('biology', 'DNA'),
      },
      {
        id: 'nav-hub',
        categoryEn: 'Workspace',
        categoryBn: 'ওয়ার্কস্পেস',
        title: t('Academic Hub & Offline Quiz', 'একাডেমিক হাব ও অফলাইন কুইজ'),
        subtitle: t('Offline MCQ drills, Pomodoro focus soundscape & badges', 'অফলাইন কুইজ, বোর্ড কাউন্টডাউন, ফোকাস সাউন্ড ও ব্যাজ'),
        searchTokens: 'academic hub mock test offline quiz streak countdown pomodoro soundscape',
        icon: GraduationCap,
        action: () => onNavigateTab('hub'),
      },
      {
        id: 'nav-games',
        categoryEn: 'Mind Games',
        categoryBn: 'মাইন্ড গেমস',
        title: t('Brain & Study Break Games', 'মাইন্ড ও স্টাডি ব্রেক গেমস'),
        subtitle: t('Stroop Focus, Pattern Matrix, Equation Logic, 2048 & Formula Rush', 'স্ট্রুপ ফোকাস, প্যাটার্ন ম্যাট্রিক্স, সমীকরণ লজিক, ২০৪৮'),
        searchTokens: 'games mind stroop matrix equation math snake 2048 memory',
        icon: Gamepad2,
        action: () => onNavigateTab('games'),
      },
      {
        id: 'nav-chat',
        categoryEn: 'Communication',
        categoryBn: 'যোগাযোগ',
        title: t('Group & DM Chat (Max 15 MB PDF)', 'গ্রুপ ও DM চ্যাট (সর্বোচ্চ ১৫ MB PDF)'),
        subtitle: t('Share PDF notes up to 15 MB with classmates', 'সহপাঠীদের সাথে ১৫ MB পর্যন্ত PDF ও নোট শেয়ার করুন'),
        searchTokens: 'chat group dm messages pdf upload',
        icon: MessageCircle,
        action: () => onNavigateTab('messages'),
      },
      {
        id: 'nav-ai',
        categoryEn: 'AI Tutor',
        categoryBn: 'AI টিউটর',
        title: t('Gemini AI HSC Study Studio', 'AI স্টাডি স্টুডিও'),
        subtitle: t('Bangla & English CQ/MCQ tutor', 'বাংলা ও ইংরেজি CQ/MCQ সমাধান'),
        searchTokens: 'ai studio tutor gemini question answer',
        icon: Sparkles,
        action: () => onNavigateTab('ai-studio'),
      },
      {
        id: 'nav-results',
        categoryEn: 'Board Results',
        categoryBn: 'বোর্ড রেজাল্ট',
        title: t('Official HSC & SSC Board Result + Marksheet PDF', 'অফিসিয়াল HSC ও SSC বোর্ড রেজাল্ট + মার্কশিট PDF'),
        subtitle: t('Verify live results by Roll, Reg & Board and export PDF marksheet', 'রোল ও রেজিস্ট্রেশন দিয়ে রেজাল্ট দেখুন ও PDF ডাউনলোড করুন'),
        searchTokens: 'board result hsc ssc marksheet gpa pdf download education board',
        icon: FileCheck2,
        action: () => onNavigateTab('results'),
      },
      {
        id: 'nav-pro',
        categoryEn: 'HSC Pro',
        categoryBn: 'HSC প্রো',
        title: t('HSC Pro Pass & Support', 'HSC প্রো পাস ও সাপোর্ট'),
        subtitle: t('Ad-free pass, Mock Tests & bKash Support', 'বিজ্ঞাপনমুক্ত পাস ও প্রো আনলক'),
        searchTokens: 'pro pass support bkash upgrade',
        icon: Crown,
        action: () => onNavigateTab('monetize'),
      },
    ];

    const bioModels: SpotlightItem[] = [
      {
        id: 'bio-dna',
        categoryEn: '3D Biology Model',
        categoryBn: '৩ডি জীববিজ্ঞান মডেল',
        title: isBn ? 'DNA দ্বিসূত্রক হেলিক্স (3D)' : 'DNA Double Helix (3D Model)',
        subtitle: 'Watson-Crick B-DNA · Base pairs A=T, G≡C',
        searchTokens: 'dna double helix biology chromosome 3d model',
        icon: Dna,
        action: () => onOpenLabModel('biology', 'DNA'),
      },
      {
        id: 'bio-cell',
        categoryEn: '3D Biology Model',
        categoryBn: '৩ডি জীববিজ্ঞান মডেল',
        title: isBn ? 'প্রকৃতকোষী প্রাণিকোষ (3D)' : 'Eukaryotic Animal Cell (3D Model)',
        subtitle: 'Nucleus, Rough ER, Golgi, Centrioles, Mitochondria',
        searchTokens: 'cell eukaryotic animal organelle nucleus er golgi biology 3d',
        icon: Dna,
        action: () => onOpenLabModel('biology', 'CELL'),
      },
      {
        id: 'bio-mito',
        categoryEn: '3D Biology Model',
        categoryBn: '৩ডি জীববিজ্ঞান মডেল',
        title: isBn ? 'মাইটোকন্ড্রিয়া প্রস্থচ্ছেদ (3D)' : 'Mitochondrion Cutaway (3D Model)',
        subtitle: 'Cristae Folds, ATP Synthase, Circular mtDNA',
        searchTokens: 'mitochondria powerhouse cristae atp biology 3d',
        icon: Dna,
        action: () => onOpenLabModel('biology', 'MITO'),
      },
      {
        id: 'bio-phage',
        categoryEn: '3D Biology Model',
        categoryBn: '৩ডি জীববিজ্ঞান মডেল',
        title: isBn ? 'ব্যাকটেরিওফাজ T4 ভাইরাস (3D)' : 'Bacteriophage T4 Virus (3D Model)',
        subtitle: 'Capsid, Contractile Sheath, Baseplate, 6 Tail Fibers',
        searchTokens: 'virus bacteriophage t4 phage lytic biology 3d',
        icon: Dna,
        action: () => onOpenLabModel('biology', 'PHAGE'),
      },
      {
        id: 'bio-neuron',
        categoryEn: '3D Biology Model',
        categoryBn: '৩ডি জীববিজ্ঞান মডেল',
        title: isBn ? 'মাল্টিপোলার মোটর নিউরন (3D)' : 'Multipolar Motor Neuron (3D Model)',
        subtitle: 'Dendrites, Myelin Sheath, Nodes of Ranvier, Axon',
        searchTokens: 'neuron nerve soma dendrite myelin axon biology 3d',
        icon: Dna,
        action: () => onOpenLabModel('biology', 'NEURON'),
      },
    ];

    const practicals: SpotlightItem[] = HSC_PRACTICAL_PDFS.map((p) => ({
      id: `prac-${p.id}`,
      categoryEn: `Practical · ${p.subject}`,
      categoryBn: `ব্যবহারিক · ${p.subjectBn}`,
      title: isBn ? p.titleBn : p.title,
      subtitle: `${p.code} · ${p.formula}`,
      searchTokens: `${p.subject} ${p.subjectBn} ${p.title} ${p.titleBn} ${p.code} practical viva`,
      icon: FlaskConical,
      action: () => onNavigateTab('resources'),
    }));

    const formulas: SpotlightItem[] = HSC_FORMULAS.map((f) => ({
      id: `frm-${f.id}`,
      categoryEn: `Formula · ${f.subject}`,
      categoryBn: `সূত্র · ${f.subject}`,
      title: isBn && f.banglaTitle ? f.banglaTitle : f.title,
      subtitle: `${f.formula} (${f.chapter})`,
      searchTokens: `${f.title} ${f.banglaTitle || ''} ${f.subject} ${f.chapter} ${f.formula}`,
      icon: Calculator,
      action: () => onNavigateTab('formulas'),
    }));

    const elements: SpotlightItem[] = PERIODIC_ELEMENTS.map((el) => ({
      id: `el-${el.z}`,
      categoryEn: `Element #${el.z}`,
      categoryBn: `মৌল #${el.z}`,
      title: `${el.symbol} — ${el.name}`,
      subtitle: `${el.mass} u · ${el.config} · ${el.category}`,
      searchTokens: `${el.symbol} ${el.name} ${el.z} ${el.category} periodic element`,
      icon: Atom,
      action: () => onNavigateTab('formulas'),
    }));

    return [...quickTabs, ...bioModels, ...practicals, ...formulas, ...elements];
  }, [isBn, onNavigateTab, onOpenLabModel]);

  const semanticItems = useMemo<SpotlightItem[]>(() => {
    if (!semanticMatches) return [];
    return semanticMatches.map((m) => {
      const icon =
        m.category === 'formula'
          ? Calculator
          : m.category === 'practical'
            ? FlaskConical
            : m.category === 'lab3d'
              ? Dna
              : m.category === 'syllabus'
                ? BookOpen
                : Sparkles;
      return {
        id: `sem-${m.id}`,
        categoryEn: `${m.subject}`,
        categoryBn: `${m.subject}`,
        title: isBn && m.banglaTitle ? m.banglaTitle : m.title,
        subtitle: m.subtitle,
        searchTokens: '',
        icon,
        scoreLabel: `${Math.max(1, Math.round(m.score * 100))}%`,
        action: () => {
          if (m.category === 'lab3d' && m.extra) {
            onOpenLabModel('biology', m.extra as BioModelKey);
          } else {
            onNavigateTab(m.targetTab);
          }
        },
      };
    });
  }, [semanticMatches, isBn, onNavigateTab, onOpenLabModel]);

  const results = useMemo(() => {
    if (semanticMatches) return semanticItems;
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.searchTokens.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [allItems, query, semanticMatches, semanticItems]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 p-4 pt-16 sm:pt-24 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-violet-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (semanticMatches) setSemanticMatches(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && results[0]) {
                results[0].action();
                onClose();
              }
            }}
            placeholder={t(
              'Search or ask concept (e.g. "orbital velocity" or snap a photo)...',
              'সূত্র, কনসেপ্ট বা প্রশ্ন খুঁজুন (অথবা অঙ্কের ছবি/অডিও দিন)...'
            )}
            className="flex-1 min-w-0 bg-transparent text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
          />

          <input
            ref={mediaInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,audio/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = '';
              if (file) void runSemanticQuery(file);
            }}
          />

          <VoiceSearchButton
            appLang={appLang}
            size="md"
            showLangChip
            onTranscript={(txt) => {
              setQuery(txt);
              if (semanticMatches) setSemanticMatches(null);
            }}
          />

          <button
            type="button"
            disabled={semanticLoading}
            onClick={() => mediaInputRef.current?.click()}
            title={t('Search with Photo or Audio', 'ছবি বা অডিও দিয়ে খুঁজুন')}
            className="btn-press flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-300"
          >
            <Camera className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            disabled={semanticLoading || (!query.trim() && !attachedMediaLabel)}
            onClick={() => void runSemanticQuery()}
            className="btn-press inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-45 px-2.5 py-1.5 text-[11px] font-semibold text-white whitespace-nowrap shrink-0"
          >
            {semanticLoading ? (
              <Loader2 className="h-3 w-3 animate-spin" />
            ) : (
              <Sparkles className="h-3 w-3" />
            )}
            <span>{t('AI Match', 'AI ম্যাচ')}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close Spotlight', 'বন্ধ করুন')}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {(semanticError || semanticMatches || attachedMediaLabel) && (
          <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            {semanticError ? (
              <span className="text-rose-600 dark:text-rose-400">{semanticError}</span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-violet-700 dark:text-violet-300 font-medium">
                {attachedMediaLabel ? <FileAudio className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
                {t(
                  `Semantic match active${attachedMediaLabel ? ` (${attachedMediaLabel})` : ''}`,
                  `AI সেমান্টিক ম্যাচ সক্রিয়${attachedMediaLabel ? ` (${attachedMediaLabel})` : ''}`
                )}
              </span>
            )}
            {semanticMatches && (
              <button
                type="button"
                onClick={() => {
                  setSemanticMatches(null);
                  setAttachedMediaLabel('');
                }}
                className="font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {t('Back to Instant Filter', 'সাধারণ ফিল্টারে ফিরুন')}
              </button>
            )}
          </div>
        )}

        <div className="max-h-96 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-900">
          {results.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500 space-y-2">
              <BookOpen className="h-5 w-5 mx-auto text-zinc-400" />
              <p>{t('No instant keyword match.', 'সরাসরি কোনো মিল পাওয়া যায়নি।')}</p>
              {query.trim().length > 1 && !semanticMatches && (
                <button
                  type="button"
                  disabled={semanticLoading}
                  onClick={() => void runSemanticQuery()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-500 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t('Try AI Concept Search', 'AI দিয়ে অর্থ অনুযায়ী খুঁজুন')}</span>
                </button>
              )}
            </div>
          ) : (
            results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    item.action();
                    onClose();
                  }}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-violet-50/70 dark:hover:bg-violet-950/25 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900 text-violet-600 dark:text-violet-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-zinc-500 truncate">{item.subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.scoreLabel && (
                      <span className="font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                        {item.scoreLabel}
                      </span>
                    )}
                    <span className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-500">
                      {isBn ? item.categoryBn : item.categoryEn}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-4 py-2 flex items-center justify-between text-[11px] text-zinc-500">
          <span>{t('Study Spotlight · Text, Concept & Photo Search', 'স্টাডি স্পটলাইট · শব্দ, ধারণা ও ছবি অনুসন্ধান')}</span>
          <span className="font-mono">Ctrl / Cmd + K</span>
        </div>
      </div>
    </div>
  );
}

