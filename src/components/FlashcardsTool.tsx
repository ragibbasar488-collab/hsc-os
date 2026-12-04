import {
  ArrowLeft,
  BookOpen,
  Check,
  Edit3,
  Eye,
  FileText,
  FileUp,
  Flame,
  Gamepad2,
  Layers,
  Lightbulb,
  ListPlus,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { formatFileSize, formatRelativeTime } from '../lib/api';
import {
  FLASHCARD_SUBJECT_PRESETS,
  MAX_CARDS_PER_DECK,
  applySm2Review,
  createFlashcardItem,
  formatNextDueCountdown,
  getCardStatusLabel,
  getDeckStats,
  isCardDue,
  parseBulkFlashcards,
  previewNextIntervalLabel,
  resetCardProgress,
} from '../lib/flashcards';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  createFlashcardDeck,
  deleteFlashcardDeck,
  updateFlashcardDeck,
} from '../lib/store';
import { generateFlashcardsFromPdf } from '../lib/studyApi';
import type { FlashcardDeck, FlashcardItem, FlashcardRating, User } from '../types';
import { InteractiveFlashcardArena } from './InteractiveFlashcardArena';

interface FlashcardsToolProps {
  currentUser: User;
  decks: FlashcardDeck[];
  loading: boolean;
  appLang?: AppLanguage;
  openPdfGeneratorNonce?: number;
}

type FlashcardWorkspaceMode =
  | { kind: 'library' }
  | { kind: 'edit'; deckId: string }
  | { kind: 'study'; deckId: string; studyType: 'due' | 'all' }
  | { kind: 'arena'; deckId: string };

interface DraftGeneratedCard {
  tempId: string;
  front: string;
  back: string;
  hint: string;
}

export function FlashcardsTool({
  currentUser,
  decks,
  loading,
  appLang = 'en',
  openPdfGeneratorNonce = 0,
}: FlashcardsToolProps) {
  const [mode, setMode] = useState<FlashcardWorkspaceMode>({ kind: 'library' });
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [error, setError] = useState('');

  // Create Deck Drawer State
  const [createOpen, setCreateOpen] = useState(false);
  const [newDeckTitle, setNewDeckTitle] = useState('');
  const [newDeckSubject, setNewDeckSubject] = useState<string>(FLASHCARD_SUBJECT_PRESETS[0]);
  const [newDeckDescription, setNewDeckDescription] = useState('');
  const [newDeckBulk, setNewDeckBulk] = useState('');
  const [creatingDeck, setCreatingDeck] = useState(false);

  // PDF-to-Flashcards AI Generator State
  const [pdfCreateOpen, setPdfCreateOpen] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfCardCount, setPdfCardCount] = useState<number>(12);
  const [pdfSubject, setPdfSubject] = useState<string>(FLASHCARD_SUBJECT_PRESETS[0]);
  const [pdfLang, setPdfLang] = useState<'en' | 'bn'>(appLang);
  const [pdfFocusTopic, setPdfFocusTopic] = useState('');
  const [generatingFromPdf, setGeneratingFromPdf] = useState(false);
  const [savingGeneratedDeck, setSavingGeneratedDeck] = useState(false);
  const [generatedTitle, setGeneratedTitle] = useState('');
  const [generatedSubject, setGeneratedSubject] = useState<string>(FLASHCARD_SUBJECT_PRESETS[0]);
  const [generatedDescription, setGeneratedDescription] = useState('');
  const [generatedCards, setGeneratedCards] = useState<DraftGeneratedCard[]>([]);
  const pdfInputRef = useRef<HTMLInputElement | null>(null);

  // Delete Deck Confirmation State
  const [confirmDeleteDeckId, setConfirmDeleteDeckId] = useState<string | null>(null);
  const [deletingDeckId, setDeletingDeckId] = useState<string | null>(null);

  useEffect(() => {
    if (openPdfGeneratorNonce > 0) {
      setMode({ kind: 'library' });
      setCreateOpen(false);
      setPdfCreateOpen(true);
      setError('');
    }
  }, [openPdfGeneratorNonce]);

  useEffect(() => {
    setPdfLang(appLang);
  }, [appLang]);

  const activeDeck = useMemo(() => {
    if (mode.kind === 'library') return null;
    return decks.find((d) => d.id === mode.deckId) || null;
  }, [decks, mode]);

  useEffect(() => {
    if (mode.kind !== 'library' && !loading && !activeDeck) {
      setMode({ kind: 'library' });
    }
  }, [mode.kind, loading, activeDeck]);

  const aggregateStats = useMemo(() => {
    const nowMs = Date.now();
    let totalCards = 0;
    let totalDue = 0;
    let totalMastered = 0;
    for (const d of decks) {
      const s = getDeckStats(d, nowMs);
      totalCards += s.total;
      totalDue += s.due;
      totalMastered += s.mastered;
    }
    return {
      totalDecks: decks.length,
      totalCards,
      totalDue,
      totalMastered,
    };
  }, [decks]);

  const availableSubjects = useMemo(() => {
    const set = new Set<string>(['All']);
    for (const d of decks) {
      if (d.subject) set.add(d.subject);
    }
    return Array.from(set);
  }, [decks]);

  const filteredDecks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return decks.filter((d) => {
      if (subjectFilter !== 'All' && d.subject !== subjectFilter) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.subject.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    });
  }, [decks, searchQuery, subjectFilter]);

  const handleCreateDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = newDeckTitle.trim();
    if (!cleanTitle) {
      setError('Please enter a deck title.');
      return;
    }
    setCreatingDeck(true);
    setError('');
    try {
      const starterCards = newDeckBulk.trim()
        ? parseBulkFlashcards(newDeckBulk)
            .slice(0, MAX_CARDS_PER_DECK)
            .map((item) => createFlashcardItem(item))
        : [];
      const created = await createFlashcardDeck(currentUser.id, {
        title: cleanTitle,
        subject: newDeckSubject,
        description: newDeckDescription.trim(),
        cards: starterCards,
      });
      setNewDeckTitle('');
      setNewDeckDescription('');
      setNewDeckBulk('');
      setCreateOpen(false);
      setMode({ kind: 'edit', deckId: created.id });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create flashcard deck.');
    } finally {
      setCreatingDeck(false);
    }
  };

  const handleDeleteDeck = async (deckId: string) => {
    if (deletingDeckId === deckId) return;
    setDeletingDeckId(deckId);
    setError('');
    try {
      await deleteFlashcardDeck(currentUser.id, deckId);
      setConfirmDeleteDeckId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete flashcard deck.');
    } finally {
      setDeletingDeckId(null);
    }
  };

  const handlePdfFileSelect = (file: File | null | undefined) => {
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError('Only PDF (.pdf) files are supported for flashcard generation.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError('PDF exceeds the 20 MB limit. Please select a smaller PDF file.');
      return;
    }
    setError('');
    setPdfFile(file);
  };

  const handleGenerateFromPdf = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pdfFile) {
      setError('Please upload a PDF file first.');
      return;
    }
    setGeneratingFromPdf(true);
    setError('');
    try {
      const result = await generateFlashcardsFromPdf({
        file: pdfFile,
        cardCount: pdfCardCount,
        subject: pdfSubject,
        language: pdfLang,
        focusTopic: pdfFocusTopic,
      });
      if (!result.cards || result.cards.length === 0) {
        throw new Error('Could not extract study concepts from this PDF. Try another file or focus topic.');
      }
      setGeneratedTitle(result.title || pdfFile.name.replace(/\.pdf$/i, ''));
      setGeneratedSubject(result.subject || pdfSubject);
      setGeneratedDescription(result.description || `Generated from ${pdfFile.name}`);
      setGeneratedCards(
        result.cards.map((c, idx) => ({
          tempId: `pdf_${Date.now()}_${idx}`,
          front: c.front,
          back: c.back,
          hint: c.hint || '',
        }))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PDF flashcard generation failed.');
    } finally {
      setGeneratingFromPdf(false);
    }
  };

  const handleSaveGeneratedDeck = async (startArenaImmediately: boolean) => {
    const cleanTitle = generatedTitle.trim();
    const validCards = generatedCards.filter((c) => c.front.trim() && c.back.trim());
    if (!cleanTitle) {
      setError('Please provide a deck title before saving.');
      return;
    }
    if (validCards.length === 0) {
      setError('Keep at least one valid flashcard before saving.');
      return;
    }
    setSavingGeneratedDeck(true);
    setError('');
    try {
      const items = validCards.slice(0, MAX_CARDS_PER_DECK).map((c) =>
        createFlashcardItem({
          front: c.front,
          back: c.back,
          hint: c.hint,
        })
      );
      const created = await createFlashcardDeck(currentUser.id, {
        title: cleanTitle,
        subject: generatedSubject || pdfSubject,
        description: generatedDescription.trim(),
        cards: items,
      });
      setPdfFile(null);
      setPdfFocusTopic('');
      setGeneratedCards([]);
      setGeneratedTitle('');
      setGeneratedDescription('');
      setPdfCreateOpen(false);
      setMode(
        startArenaImmediately
          ? { kind: 'arena', deckId: created.id }
          : { kind: 'edit', deckId: created.id }
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save generated flashcard deck.');
    } finally {
      setSavingGeneratedDeck(false);
    }
  };

  if (mode.kind === 'arena' && activeDeck) {
    return (
      <InteractiveFlashcardArena
        currentUser={currentUser}
        deck={activeDeck}
        appLang={appLang}
        onBack={() => setMode({ kind: 'library' })}
        onOpenSm2Study={() => setMode({ kind: 'study', deckId: activeDeck.id, studyType: 'all' })}
      />
    );
  }

  if (mode.kind === 'study' && activeDeck) {
    return (
      <FlashcardStudySession
        currentUser={currentUser}
        deck={activeDeck}
        studyType={mode.studyType}
        onBack={() => setMode({ kind: 'library' })}
        onOpenEditor={() => setMode({ kind: 'edit', deckId: activeDeck.id })}
        onSwitchToAll={() => setMode({ kind: 'study', deckId: activeDeck.id, studyType: 'all' })}
        onStartArena={() => setMode({ kind: 'arena', deckId: activeDeck.id })}
      />
    );
  }

  if (mode.kind === 'edit' && activeDeck) {
    return (
      <FlashcardDeckEditor
        currentUser={currentUser}
        deck={activeDeck}
        onBack={() => setMode({ kind: 'library' })}
        onStartStudy={(studyType) =>
          setMode({ kind: 'study', deckId: activeDeck.id, studyType })
        }
        onStartArena={() => setMode({ kind: 'arena', deckId: activeDeck.id })}
      />
    );
  }

  return (
    <section className="space-y-5">
      {/* Overview Metrics */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Custom Decks</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{aggregateStats.totalDecks}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Total Cards</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{aggregateStats.totalCards}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Due for Review</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
            {aggregateStats.totalDue}
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4">
          <p className="text-xs text-zinc-500">Mastered (6d+)</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
            {aggregateStats.totalMastered}
          </p>
        </div>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[220px]">
          <div className="relative flex-1 max-w-xs">
            <Search className="h-3.5 w-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search your flashcard decks..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>

          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            aria-label="Filter decks by subject"
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
          >
            {availableSubjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub === 'All' ? 'All Subjects' : sub}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setError('');
              setCreateOpen(false);
              setPdfCreateOpen((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/20 transition-colors"
          >
            <FileUp className="h-3.5 w-3.5" />
            <span>
              {pdfCreateOpen
                ? tLabel(appLang, 'Close PDF Generator', 'PDF জেনারেটর বন্ধ করুন')
                : tLabel(appLang, 'Generate from PDF', 'PDF থেকে ফ্ল্যাশকার্ড')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setError('');
              setPdfCreateOpen(false);
              setCreateOpen((v) => !v);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>
              {createOpen
                ? tLabel(appLang, 'Close Creator', 'ক্রিয়েটর বন্ধ করুন')
                : tLabel(appLang, 'New Flashcard Deck', 'নতুন ফ্ল্যাশকার্ড ডেক')}
            </span>
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* PDF-to-Flashcards AI Generator Panel */}
      {pdfCreateOpen && (
        <div className="rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-gradient-to-br from-violet-50/60 via-white to-sky-50/40 dark:from-violet-950/25 dark:via-zinc-950 dark:to-slate-950 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {tLabel(appLang, 'PDF to Interactive Flashcards', 'PDF থেকে ইন্টারেক্টিভ ফ্ল্যাশকার্ড তৈরি করুন')}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {tLabel(
                    appLang,
                    'Upload lecture notes, board chapters, or PDF handouts (max 20 MB) to auto-build study cards & launch the Quiz Challenge.',
                    'লেকচার নোট বা অধ্যায়ের PDF আপলোড করুন (সর্বোচ্চ ২০ MB) — স্বয়ংক্রিয়ভাবে ফ্ল্যাশকার্ড তৈরি হয়ে কুইজ চ্যালেঞ্জে খেলা যাবে।'
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPdfCreateOpen(false)}
              aria-label="Close PDF generator"
              className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {generatedCards.length === 0 ? (
            <form onSubmit={handleGenerateFromPdf} className="space-y-4">
              {/* Dropzone / File Picker */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  handlePdfFileSelect(e.dataTransfer.files?.[0]);
                }}
                onClick={() => pdfInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pdfInputRef.current?.click();
                  }
                }}
                className="cursor-pointer rounded-2xl border-2 border-dashed border-violet-300 dark:border-violet-800 bg-white/70 dark:bg-zinc-900/50 p-5 text-center hover:border-violet-500 transition-colors"
              >
                <input
                  ref={pdfInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  className="hidden"
                  onChange={(e) => handlePdfFileSelect(e.target.files?.[0])}
                />
                {pdfFile ? (
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-400">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div className="text-left">
                      <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                        {pdfFile.name}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
                        {formatFileSize(pdfFile.size)} · Click to swap PDF
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <FileUp className="h-6 w-6 text-violet-500 mx-auto" />
                    <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                      {tLabel(
                        appLang,
                        'Click or drop an HSC PDF file here (up to 20 MB)',
                        'এখানে PDF ফাইল সিলেক্ট বা ড্রপ করুন (সর্বোচ্চ ২০ MB)'
                      )}
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Formulas, definitions, biology diagrams text, board notes, or chapter sheets
                    </p>
                  </div>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {tLabel(appLang, 'Subject', 'বিষয়')}
                  </label>
                  <select
                    value={pdfSubject}
                    onChange={(e) => setPdfSubject(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                  >
                    {FLASHCARD_SUBJECT_PRESETS.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {tLabel(appLang, 'Card Count', 'কার্ড সংখ্যা')}
                  </label>
                  <select
                    value={pdfCardCount}
                    onChange={(e) => setPdfCardCount(Number(e.target.value))}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                  >
                    {[6, 10, 12, 16, 20].map((count) => (
                      <option key={count} value={count}>
                        {count} Flashcards
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                    {tLabel(appLang, 'Card Language', 'কার্ডের ভাষা')}
                  </label>
                  <select
                    value={pdfLang}
                    onChange={(e) => setPdfLang(e.target.value === 'bn' ? 'bn' : 'en')}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                  >
                    <option value="en">English</option>
                    <option value="bn">বাংলা (Bangla)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                  {tLabel(appLang, 'Topic Focus (optional)', 'নির্দিষ্ট টপিক ফোকাস (ঐচ্ছিক)')}
                </label>
                <input
                  type="text"
                  maxLength={160}
                  value={pdfFocusTopic}
                  onChange={(e) => setPdfFocusTopic(e.target.value)}
                  placeholder="e.g. Organic reaction mechanisms, or only formulas & SI units"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPdfCreateOpen(false);
                    setPdfFile(null);
                  }}
                  className="rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  {tLabel(appLang, 'Cancel', 'বাতিল')}
                </button>
                <button
                  type="submit"
                  disabled={!pdfFile || generatingFromPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  {generatingFromPdf ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>{tLabel(appLang, 'Extracting Flashcards...', 'ফ্ল্যাশকার্ড তৈরি হচ্ছে...')}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{tLabel(appLang, 'Generate Flashcards', 'ফ্ল্যাশকার্ড তৈরি করুন')}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Preview & Edit Generated Cards before Saving */
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                    Deck Title
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={generatedTitle}
                    onChange={(e) => setGeneratedTitle(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold focus:border-violet-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                    Subject
                  </label>
                  <select
                    value={generatedSubject}
                    onChange={(e) => setGeneratedSubject(e.target.value)}
                    className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                  >
                    {FLASHCARD_SUBJECT_PRESETS.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                  {generatedCards.length} cards extracted from {pdfFile?.name || 'PDF'} — review or edit below:
                </span>
                <button
                  type="button"
                  onClick={() => setGeneratedCards([])}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                >
                  Choose Different PDF
                </button>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                {generatedCards.map((card, idx) => (
                  <div
                    key={card.tempId}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400">
                        CARD #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGeneratedCards((prev) => prev.filter((c) => c.tempId !== card.tempId))
                        }
                        aria-label="Remove generated card"
                        className="text-zinc-400 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        maxLength={600}
                        value={card.front}
                        onChange={(e) =>
                          setGeneratedCards((prev) =>
                            prev.map((c) =>
                              c.tempId === card.tempId ? { ...c, front: e.target.value } : c
                            )
                          )
                        }
                        placeholder="Front prompt"
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                      />
                      <input
                        type="text"
                        maxLength={1200}
                        value={card.back}
                        onChange={(e) =>
                          setGeneratedCards((prev) =>
                            prev.map((c) =>
                              c.tempId === card.tempId ? { ...c, back: e.target.value } : c
                            )
                          )
                        }
                        placeholder="Back answer"
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-2.5 py-1.5 text-xs focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    {card.hint && (
                      <p className="text-[11px] text-zinc-400">Hint: {card.hint}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={savingGeneratedDeck || generatedCards.length === 0}
                  onClick={() => void handleSaveGeneratedDeck(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:border-violet-400 disabled:opacity-50"
                >
                  <span>{savingGeneratedDeck ? 'Saving...' : 'Save to Library'}</span>
                </button>
                <button
                  type="button"
                  disabled={savingGeneratedDeck || generatedCards.length === 0}
                  onClick={() => void handleSaveGeneratedDeck(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                >
                  <Gamepad2 className="h-3.5 w-3.5" />
                  <span>
                    {savingGeneratedDeck
                      ? 'Saving...'
                      : tLabel(appLang, 'Save & Play Quiz Challenge', 'সেভ করে কুইজ খেলুন')}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* New Deck Creator Panel */}
      {createOpen && (
        <form
          onSubmit={handleCreateDeck}
          className="rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/20 p-5 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                Create Custom Flashcard Deck
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Synced to your HSC account with SM-2 spaced repetition intervals.
              </p>
            </div>
            <Layers className="h-4 w-4 text-violet-500 shrink-0" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Deck Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={120}
                value={newDeckTitle}
                onChange={(e) => setNewDeckTitle(e.target.value)}
                placeholder="e.g. Organic Chemistry Reactions / English Vocab"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Subject
              </label>
              <select
                value={newDeckSubject}
                onChange={(e) => setNewDeckSubject(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
              >
                {FLASHCARD_SUBJECT_PRESETS.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
              Short Description (optional)
            </label>
            <input
              type="text"
              maxLength={300}
              value={newDeckDescription}
              onChange={(e) => setNewDeckDescription(e.target.value)}
              placeholder="e.g. Key formulas and definitions for Chapter 3 revision"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
              Quick Starter Cards (optional — one per line as <code className="font-mono">Front :: Back</code>)
            </label>
            <textarea
              rows={3}
              value={newDeckBulk}
              onChange={(e) => setNewDeckBulk(e.target.value)}
              placeholder={'Ohm’s Law :: V = I × R\nSnell’s Law :: n₁ sin θ₁ = n₂ sin θ₂'}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none font-mono"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className="rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={creatingDeck}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              {creatingDeck ? 'Creating...' : 'Create Deck'}
            </button>
          </div>
        </form>
      )}

      {/* Deck Grid */}
      {loading ? (
        <p className="py-10 text-center text-xs text-zinc-500">Loading your flashcard decks...</p>
      ) : filteredDecks.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center space-y-3">
          <Layers className="h-7 w-7 text-violet-500 mx-auto" />
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {decks.length === 0
                ? 'No custom flashcard decks yet'
                : 'No flashcard decks match your filter'}
            </p>
            <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto">
              {decks.length === 0
                ? 'Build custom decks for formulas, Bangla/English vocabulary, definitions, and equations. Spaced repetition schedules each card right before you forget it.'
                : 'Try clearing your search query or selecting All Subjects.'}
            </p>
          </div>
          {decks.length === 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setPdfCreateOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <FileUp className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Generate from PDF', 'PDF থেকে ফ্ল্যাশকার্ড')}</span>
              </button>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:border-violet-400"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Create Manually', 'নিজে ডেক বানান')}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {filteredDecks.map((deck) => {
            const stats = getDeckStats(deck);
            const isDeleting = confirmDeleteDeckId === deck.id;
            return (
              <article
                key={deck.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col justify-between gap-4 hover:border-violet-400 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="inline-block rounded-lg bg-violet-500/10 px-2 py-0.5 text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                        {deck.subject || 'General'}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-zinc-950 dark:text-zinc-50 truncate">
                        {deck.title}
                      </h3>
                      {deck.description && (
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                          {deck.description}
                        </p>
                      )}
                    </div>

                    {stats.due > 0 ? (
                      <span className="shrink-0 rounded-lg bg-amber-500/15 px-2 py-1 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                        {stats.due} due
                      </span>
                    ) : stats.total > 0 ? (
                      <span className="shrink-0 rounded-lg bg-emerald-500/15 px-2 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        Caught up
                      </span>
                    ) : null}
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5">
                      <span className="font-mono tabular-nums">
                        {stats.total} {stats.total === 1 ? 'card' : 'cards'} · {stats.mastered} mastered
                      </span>
                      <span className="font-mono tabular-nums">{stats.masteryPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all duration-300"
                        style={{ width: `${stats.masteryPercent}%` }}
                      />
                    </div>
                    {stats.total > 0 && stats.due === 0 && (
                      <p className="mt-1.5 text-[11px] text-zinc-400">
                        {formatNextDueCountdown(deck)}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                  <div className="flex flex-wrap items-center gap-2">
                    {stats.total === 0 ? (
                      <button
                        type="button"
                        onClick={() => setMode({ kind: 'edit', deckId: deck.id })}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Cards</span>
                      </button>
                    ) : stats.due > 0 ? (
                      <button
                        type="button"
                        onClick={() => setMode({ kind: 'study', deckId: deck.id, studyType: 'due' })}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                      >
                        <Flame className="h-3.5 w-3.5" />
                        <span>Study Due ({stats.due})</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setMode({ kind: 'study', deckId: deck.id, studyType: 'all' })}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Practice All</span>
                      </button>
                    )}

                    {stats.total > 0 && (
                      <button
                        type="button"
                        onClick={() => setMode({ kind: 'arena', deckId: deck.id })}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20"
                      >
                        <Gamepad2 className="h-3.5 w-3.5" />
                        <span>{tLabel(appLang, 'Quiz Challenge', 'কুইজ চ্যালেঞ্জ')}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setMode({ kind: 'edit', deckId: deck.id })}
                      className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      <span>Edit Cards</span>
                    </button>
                  </div>

                  {isDeleting ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={deletingDeckId === deck.id}
                        onClick={() => void handleDeleteDeck(deck.id)}
                        className="rounded-xl bg-red-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                      >
                        {deletingDeckId === deck.id ? 'Deleting...' : 'Confirm'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteDeckId(null)}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-[11px] font-medium text-zinc-500"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteDeckId(deck.id)}
                      aria-label={`Delete deck ${deck.title}`}
                      title="Delete deck"
                      className="flex h-8 w-8 items-center justify-center rounded-xl text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

// -----------------------------------------------------------------------------
// Deck & Card Editor
// -----------------------------------------------------------------------------
function FlashcardDeckEditor({
  currentUser,
  deck,
  onBack,
  onStartStudy,
  onStartArena,
}: {
  currentUser: User;
  deck: FlashcardDeck;
  onBack: () => void;
  onStartStudy: (studyType: 'due' | 'all') => void;
  onStartArena: () => void;
}) {
  const [title, setTitle] = useState(deck.title);
  const [subject, setSubject] = useState(deck.subject || 'General');
  const [description, setDescription] = useState(deck.description || '');
  const [savingMeta, setSavingMeta] = useState(false);
  const [savedMetaTick, setSavedMetaTick] = useState(false);

  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [hint, setHint] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [savingCards, setSavingCards] = useState(false);

  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editFront, setEditFront] = useState('');
  const [editBack, setEditBack] = useState('');
  const [editHint, setEditHint] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setTitle(deck.title);
    setSubject(deck.subject || 'General');
    setDescription(deck.description || '');
  }, [deck.id, deck.title, deck.subject, deck.description]);

  const stats = useMemo(() => getDeckStats(deck), [deck]);

  const persistDeck = async (nextTitle: string, nextSubject: string, nextDesc: string, nextCards: FlashcardItem[]) => {
    await updateFlashcardDeck(currentUser.id, deck.id, {
      title: nextTitle,
      subject: nextSubject,
      description: nextDesc,
      cards: nextCards,
    });
  };

  const handleSaveMeta = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Deck title cannot be empty.');
      return;
    }
    setSavingMeta(true);
    setError('');
    try {
      await persistDeck(title.trim(), subject, description.trim(), deck.cards);
      setSavedMetaTick(true);
      window.setTimeout(() => setSavedMetaTick(false), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update deck info.');
    } finally {
      setSavingMeta(false);
    }
  };

  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) {
      setError('Both front prompt and back answer are required.');
      return;
    }
    if (deck.cards.length >= MAX_CARDS_PER_DECK) {
      setError(`Maximum ${MAX_CARDS_PER_DECK} cards per deck reached.`);
      return;
    }
    setSavingCards(true);
    setError('');
    try {
      const nextCard = createFlashcardItem({ front, back, hint });
      await persistDeck(deck.title, deck.subject, deck.description, [nextCard, ...deck.cards]);
      setFront('');
      setBack('');
      setHint('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add card.');
    } finally {
      setSavingCards(false);
    }
  };

  const handleBulkImport = async () => {
    const parsed = parseBulkFlashcards(bulkText);
    if (parsed.length === 0) {
      setError('No valid lines found. Use "Front :: Back" or "Front | Back" on each line.');
      return;
    }
    const remainingSlots = MAX_CARDS_PER_DECK - deck.cards.length;
    if (remainingSlots <= 0) {
      setError(`Maximum ${MAX_CARDS_PER_DECK} cards per deck reached.`);
      return;
    }
    setSavingCards(true);
    setError('');
    try {
      const newItems = parsed.slice(0, remainingSlots).map((p) => createFlashcardItem(p));
      await persistDeck(deck.title, deck.subject, deck.description, [...newItems, ...deck.cards]);
      setBulkText('');
      setBulkOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not import cards.');
    } finally {
      setSavingCards(false);
    }
  };

  const startEditCard = (card: FlashcardItem) => {
    setEditingCardId(card.id);
    setEditFront(card.front);
    setEditBack(card.back);
    setEditHint(card.hint);
    setError('');
  };

  const handleSaveCardEdit = async (cardId: string) => {
    if (!editFront.trim() || !editBack.trim()) {
      setError('Front and back cannot be empty.');
      return;
    }
    setSavingCards(true);
    setError('');
    try {
      const nextCards = deck.cards.map((c) =>
        c.id === cardId
          ? {
              ...c,
              front: editFront.trim().slice(0, 600),
              back: editBack.trim().slice(0, 1200),
              hint: editHint.trim().slice(0, 240),
            }
          : c
      );
      await persistDeck(deck.title, deck.subject, deck.description, nextCards);
      setEditingCardId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save card changes.');
    } finally {
      setSavingCards(false);
    }
  };

  const handleResetCard = async (cardId: string) => {
    setSavingCards(true);
    setError('');
    try {
      const nextCards = deck.cards.map((c) => (c.id === cardId ? resetCardProgress(c) : c));
      await persistDeck(deck.title, deck.subject, deck.description, nextCards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reset card progress.');
    } finally {
      setSavingCards(false);
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    setSavingCards(true);
    setError('');
    try {
      const nextCards = deck.cards.filter((c) => c.id !== cardId);
      await persistDeck(deck.title, deck.subject, deck.description, nextCards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete card.');
    } finally {
      setSavingCards(false);
    }
  };

  return (
    <section className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Decks</span>
        </button>

        {deck.cards.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onStartArena}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-400"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>Quiz Challenge</span>
            </button>
            {stats.due > 0 && (
              <button
                type="button"
                onClick={() => onStartStudy('due')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>Study Due ({stats.due})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onStartStudy('all')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold hover:border-violet-400"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Practice All ({deck.cards.length})</span>
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* Deck Info Form */}
      <form
        onSubmit={handleSaveMeta}
        className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold">Deck Settings</h2>
          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
            {deck.cards.length}/{MAX_CARDS_PER_DECK} cards
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            required
            maxLength={120}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Deck title"
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
          />
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
          >
            {FLASHCARD_SUBJECT_PRESETS.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            maxLength={300}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description (optional)"
            className="flex-1 min-w-[200px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
          />
          <button
            type="submit"
            disabled={savingMeta}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-semibold hover:border-violet-400 disabled:opacity-50"
          >
            {savedMetaTick ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Saved</span>
              </>
            ) : (
              <span>{savingMeta ? 'Saving...' : 'Save Info'}</span>
            )}
          </button>
        </div>
      </form>

      {/* Add Card + Bulk Import */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-sm font-bold">Add Flashcards</h3>
          <button
            type="button"
            onClick={() => setBulkOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:border-violet-400"
          >
            <ListPlus className="h-3.5 w-3.5 text-violet-500" />
            <span>{bulkOpen ? 'Single Card Form' : 'Bulk Paste Cards'}</span>
          </button>
        </div>

        {bulkOpen ? (
          <div className="space-y-3">
            <p className="text-xs text-zinc-500">
              Paste one card per line separated by <code className="font-mono">::</code> or{' '}
              <code className="font-mono">|</code> (optional 3rd segment for hint):
            </p>
            <textarea
              rows={5}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={'Work-Energy Theorem :: W = ΔK = ½mv² − ½mu² :: Mechanics\nAvogadro Constant :: 6.022 × 10²³ mol⁻¹'}
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs font-mono focus:border-violet-500 focus:outline-none"
            />
            <div className="flex justify-end">
              <button
                type="button"
                disabled={savingCards || !bulkText.trim()}
                onClick={() => void handleBulkImport()}
                className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
              >
                {savingCards ? 'Importing...' : 'Import Lines'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleAddCard} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  Front (Question / Term / Formula)
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={600}
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  placeholder="e.g. State Kirchhoff’s Voltage Law (KVL)"
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-1">
                  Back (Answer / Derivation / Explanation)
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={1200}
                  value={back}
                  onChange={(e) => setBack(e.target.value)}
                  placeholder="e.g. The algebraic sum of all potential differences around any closed loop equals zero (ΣV = 0)."
                  className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                maxLength={240}
                value={hint}
                onChange={(e) => setHint(e.target.value)}
                placeholder="Optional hint (e.g. Closed circuit loop)"
                className="flex-1 min-w-[200px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={savingCards}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{savingCards ? 'Adding...' : 'Add Card'}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Card List */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-sm font-bold">Cards in Deck ({deck.cards.length})</h3>
          {deck.updated_at && (
            <span className="text-[11px] text-zinc-400">
              Updated {formatRelativeTime(deck.updated_at)}
            </span>
          )}
        </div>

        {deck.cards.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
            No cards in this deck yet. Add your first card above to start spaced repetition.
          </div>
        ) : (
          deck.cards.map((card) => {
            const status = getCardStatusLabel(card);
            const isEditing = editingCardId === card.id;
            const toneClasses =
              status.tone === 'mastered'
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : status.tone === 'due'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : status.tone === 'new'
                    ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300';

            return (
              <div
                key={card.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3"
              >
                {isEditing ? (
                  <div className="space-y-2.5">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <textarea
                        rows={2}
                        maxLength={600}
                        value={editFront}
                        onChange={(e) => setEditFront(e.target.value)}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        maxLength={1200}
                        value={editBack}
                        onChange={(e) => setEditBack(e.target.value)}
                        className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      maxLength={240}
                      value={editHint}
                      onChange={(e) => setEditHint(e.target.value)}
                      placeholder="Optional hint"
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setEditingCardId(null)}
                        className="rounded-xl px-3 py-1.5 text-xs text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={savingCards}
                        onClick={() => void handleSaveCardEdit(card.id)}
                        className="rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                      >
                        Save Card
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="grid gap-3 sm:grid-cols-2 flex-1 min-w-0">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Front
                        </p>
                        <p className="mt-1 text-xs font-medium text-zinc-900 dark:text-zinc-100 whitespace-pre-wrap break-words">
                          {card.front}
                        </p>
                        {card.hint && (
                          <p className="mt-1 text-[11px] text-zinc-400">Hint: {card.hint}</p>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Back
                        </p>
                        <p className="mt-1 text-xs text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap break-words">
                          {card.back}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`rounded-lg px-2 py-0.5 font-mono text-[10px] font-semibold ${toneClasses}`}>
                        {status.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEditCard(card)}
                        aria-label="Edit card"
                        title="Edit card"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-700 dark:hover:text-zinc-200"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={savingCards}
                        onClick={() => void handleResetCard(card.id)}
                        aria-label="Reset spaced-repetition progress"
                        title="Reset card progress"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-amber-500"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={savingCards}
                        onClick={() => void handleDeleteCard(card.id)}
                        aria-label="Delete card"
                        title="Delete card"
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

// -----------------------------------------------------------------------------
// 3D Flip + SM-2 Spaced-Repetition Study Session
// -----------------------------------------------------------------------------
function FlashcardStudySession({
  currentUser,
  deck,
  studyType,
  onBack,
  onOpenEditor,
  onSwitchToAll,
  onStartArena,
}: {
  currentUser: User;
  deck: FlashcardDeck;
  studyType: 'due' | 'all';
  onBack: () => void;
  onOpenEditor: () => void;
  onSwitchToAll: () => void;
  onStartArena: () => void;
}) {
  const [queue, setQueue] = useState<string[]>(() => {
    const nowMs = Date.now();
    const candidates =
      studyType === 'due'
        ? deck.cards.filter((c) => isCardDue(c, nowMs))
        : [...deck.cards];
    return candidates
      .sort((a, b) => Date.parse(a.dueAt || '') - Date.parse(b.dueAt || ''))
      .map((c) => c.id);
  });

  const [flipped, setFlipped] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [ratingCounts, setRatingCounts] = useState<Record<FlashcardRating, number>>({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
  });
  const [savingReview, setSavingReview] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Rebuild queue if studyType changes cleanly
  useEffect(() => {
    const nowMs = Date.now();
    const candidates =
      studyType === 'due'
        ? deck.cards.filter((c) => isCardDue(c, nowMs))
        : [...deck.cards];
    setQueue(
      candidates
        .sort((a, b) => Date.parse(a.dueAt || '') - Date.parse(b.dueAt || ''))
        .map((c) => c.id)
    );
    setFlipped(false);
    setHintShown(false);
    setReviewedCount(0);
    setRatingCounts({ again: 0, hard: 0, good: 0, easy: 0 });
  }, [deck.id, studyType]);

  const currentCardId = queue[0] || null;
  const currentCard = useMemo(
    () => (currentCardId ? deck.cards.find((c) => c.id === currentCardId) || null : null),
    [deck.cards, currentCardId]
  );

  const handleFlip = useCallback(() => {
    if (!currentCard) return;
    setFlipped((f) => !f);
  }, [currentCard]);

  const handleRate = useCallback(
    async (rating: FlashcardRating) => {
      if (!currentCard || savingReview) return;
      const updatedCard = applySm2Review(currentCard, rating);
      const nextCards = deck.cards.map((c) => (c.id === currentCard.id ? updatedCard : c));

      setFlipped(false);
      setHintShown(false);
      setReviewedCount((n) => n + 1);
      setRatingCounts((prev) => ({ ...prev, [rating]: prev[rating] + 1 }));

      setQueue((prev) => {
        const rest = prev.slice(1);
        if (rating === 'again') {
          const insertAt = Math.min(rest.length, 3);
          const nextQueue = [...rest];
          nextQueue.splice(insertAt, 0, currentCard.id);
          return nextQueue;
        }
        return rest;
      });

      setSavingReview(true);
      setSaveError('');
      try {
        await updateFlashcardDeck(currentUser.id, deck.id, {
          title: deck.title,
          subject: deck.subject,
          description: deck.description,
          cards: nextCards,
        });
      } catch (err) {
        setSaveError(err instanceof Error ? err.message : 'Failed to sync review progress.');
      } finally {
        setSavingReview(false);
      }
    },
    [currentCard, savingReview, deck, currentUser.id]
  );

  const handleShuffleQueue = () => {
    setFlipped(false);
    setHintShown(false);
    setQueue((prev) => {
      const copy = [...prev];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === ' ' || e.code === 'Space') {
        if (target?.tagName !== 'BUTTON') {
          e.preventDefault();
          handleFlip();
        }
        return;
      }
      if ((e.key === 'h' || e.key === 'H') && currentCard?.hint) {
        e.preventDefault();
        setHintShown((v) => !v);
        return;
      }
      if (!flipped) return;
      if (e.key === '1') void handleRate('again');
      else if (e.key === '2') void handleRate('hard');
      else if (e.key === '3') void handleRate('good');
      else if (e.key === '4') void handleRate('easy');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [flipped, handleFlip, handleRate, currentCard?.hint]);

  const remaining = queue.length;
  const totalSessionSteps = reviewedCount + remaining;
  const sessionPercent = totalSessionSteps > 0 ? Math.round((reviewedCount / totalSessionSteps) * 100) : 100;

  return (
    <section className="space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Decks</span>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="font-display text-base font-bold truncate">{deck.title}</h2>
              <span className="rounded-lg bg-violet-500/10 px-2 py-0.5 text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                {studyType === 'due' ? 'Spaced Repetition' : 'Practice All'}
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              {deck.subject} · {remaining} remaining in queue
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {deck.cards.length > 0 && (
            <button
              type="button"
              onClick={onStartArena}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-300 dark:border-amber-800/70 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/20"
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>Quiz Challenge</span>
            </button>
          )}
          {remaining > 1 && (
            <button
              type="button"
              onClick={handleShuffleQueue}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:border-violet-400"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-xs font-medium hover:border-violet-400"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
        </div>
      </div>

      {/* Session Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-mono tabular-nums">
            Reviewed {reviewedCount} · Remaining {remaining}
          </span>
          <span className="font-mono tabular-nums">{sessionPercent}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-violet-500 transition-all duration-300"
            style={{ width: `${sessionPercent}%` }}
          />
        </div>
      </div>

      {saveError && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {saveError}
        </div>
      )}

      {/* Active 3D Flip Card Stage OR Session Complete */}
      {!currentCard ? (
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 sm:p-10 text-center space-y-5 bg-zinc-50/60 dark:bg-zinc-900/30">
          <Sparkles className="h-8 w-8 text-violet-500 mx-auto" />
          <div>
            <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
              {reviewedCount > 0 ? 'Session Complete!' : 'All Cards Caught Up'}
            </h3>
            <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto">
              {reviewedCount > 0
                ? `You completed ${reviewedCount} review${reviewedCount === 1 ? '' : 's'}. ${formatNextDueCountdown(deck)}.`
                : `No cards are due right now. ${formatNextDueCountdown(deck)}.`}
            </p>
          </div>

          {reviewedCount > 0 && (
            <div className="grid grid-cols-4 gap-2 max-w-md mx-auto text-xs">
              <div className="rounded-xl border border-red-200 dark:border-red-900/40 bg-red-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-red-600 dark:text-red-400 tabular-nums">
                  {ratingCounts.again}
                </p>
                <p className="text-[11px] text-zinc-500">Again</p>
              </div>
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                  {ratingCounts.hard}
                </p>
                <p className="text-[11px] text-zinc-500">Hard</p>
              </div>
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/40 bg-emerald-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {ratingCounts.good}
                </p>
                <p className="text-[11px] text-zinc-500">Good</p>
              </div>
              <div className="rounded-xl border border-sky-200 dark:border-sky-900/40 bg-sky-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-sky-600 dark:text-sky-400 tabular-nums">
                  {ratingCounts.easy}
                </p>
                <p className="text-[11px] text-zinc-500">Easy</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {deck.cards.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={onStartArena}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-400"
                >
                  <Gamepad2 className="h-3.5 w-3.5" />
                  <span>Play Quiz Challenge</span>
                </button>
                <button
                  type="button"
                  onClick={onSwitchToAll}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Practice All Cards</span>
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onBack}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              Back to Decks
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {/* 3D Perspective Flip Card */}
          <div className="perspective-[1200px]">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped}
              aria-label={flipped ? 'Flashcard answer shown. Press to flip back to prompt.' : 'Flashcard prompt shown. Press to reveal answer.'}
              onClick={handleFlip}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleFlip();
                }
              }}
              className={`relative w-full min-h-[290px] sm:min-h-[340px] cursor-pointer select-none transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] transform-3d focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-3xl ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div
                aria-hidden={flipped}
                className="absolute inset-0 backface-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 sm:p-8 flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    Prompt
                  </span>
                  <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                    {currentCard.repetitions > 0
                      ? `Streak ${currentCard.repetitions} · Interval ${currentCard.intervalDays}d`
                      : 'New Card'}
                  </span>
                </div>

                <div className="my-auto py-4 overflow-y-auto max-h-[190px] text-center">
                  <p className="font-display text-lg sm:text-2xl font-bold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words">
                    {currentCard.front}
                  </p>

                  {currentCard.hint && (
                    <div className="mt-4">
                      {hintShown ? (
                        <p className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500/10 px-3 py-1.5 text-xs text-amber-700 dark:text-amber-300">
                          <Lightbulb className="h-3.5 w-3.5 shrink-0" />
                          <span>{currentCard.hint}</span>
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setHintShown(true);
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-[11px] font-medium text-zinc-500 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-300"
                        >
                          <Lightbulb className="h-3 w-3" />
                          <span>Show Hint (H)</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <p className="text-center text-xs text-zinc-400">
                  Click card or press <kbd className="font-mono rounded border border-zinc-300 dark:border-zinc-700 px-1.5 py-0.5 text-[10px]">Space</kbd> to flip
                </p>
              </div>

              {/* Back Face */}
              <div
                aria-hidden={!flipped}
                className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-violet-300 dark:border-violet-800/80 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/50 dark:from-violet-950/35 dark:via-zinc-950 dark:to-slate-950 p-6 sm:p-8 flex flex-col justify-between shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Answer
                  </span>
                  <span className="text-[11px] text-zinc-400 truncate max-w-[60%]">
                    {currentCard.front}
                  </span>
                </div>

                <div className="my-auto py-4 overflow-y-auto max-h-[200px] text-center">
                  <p className="text-base sm:text-xl font-semibold leading-relaxed text-zinc-950 dark:text-zinc-50 whitespace-pre-wrap break-words">
                    {currentCard.back}
                  </p>
                </div>

                <p className="text-center text-xs text-zinc-400">
                  Rate how well you remembered to schedule your next review
                </p>
              </div>
            </div>
          </div>

          {/* Action / Spaced-Repetition Rating Dock */}
          {!flipped ? (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleFlip}
                className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-500 transition-colors"
              >
                <Eye className="h-4 w-4" />
                <span>Show Answer (Space)</span>
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(
                  [
                    {
                      rating: 'again' as FlashcardRating,
                      keyNum: '1',
                      label: 'Again',
                      sub: previewNextIntervalLabel(currentCard, 'again'),
                      cls: 'border-red-200 dark:border-red-900/60 bg-red-500/10 text-red-700 dark:text-red-300 hover:bg-red-500/20',
                    },
                    {
                      rating: 'hard' as FlashcardRating,
                      keyNum: '2',
                      label: 'Hard',
                      sub: previewNextIntervalLabel(currentCard, 'hard'),
                      cls: 'border-amber-200 dark:border-amber-900/60 bg-amber-500/10 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20',
                    },
                    {
                      rating: 'good' as FlashcardRating,
                      keyNum: '3',
                      label: 'Good',
                      sub: previewNextIntervalLabel(currentCard, 'good'),
                      cls: 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20',
                    },
                    {
                      rating: 'easy' as FlashcardRating,
                      keyNum: '4',
                      label: 'Easy',
                      sub: previewNextIntervalLabel(currentCard, 'easy'),
                      cls: 'border-sky-200 dark:border-sky-900/60 bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20',
                    },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.rating}
                    type="button"
                    disabled={savingReview}
                    onClick={() => void handleRate(btn.rating)}
                    className={`rounded-2xl border px-3 py-3 text-center transition-colors disabled:opacity-50 ${btn.cls}`}
                  >
                    <span className="block text-xs font-bold">
                      {btn.keyNum} · {btn.label}
                    </span>
                    <span className="mt-0.5 block font-mono text-[11px] opacity-80 tabular-nums">
                      {btn.sub}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-center text-[11px] text-zinc-400">
                Keyboard: Space to flip · 1–4 to rate recall
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
