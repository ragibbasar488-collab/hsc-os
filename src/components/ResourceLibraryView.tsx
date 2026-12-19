import {
  BookOpen,
  Bookmark,
  Crown,
  Download,
  ExternalLink,
  FileText,
  FileUp,
  FlaskConical,
  Globe,
  Layers,
  Paperclip,
  Search,
  X,
  Youtube,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { HSC_CURATED_PDF_PACKS } from '../data/hscPdfPacks';
import { HSC_PRACTICAL_PDFS } from '../data/hscPracticalPdfs';
import { formatFileSize, formatRelativeTime, validateSafeExternalUrl } from '../lib/api';
import { getDeckStats } from '../lib/flashcards';
import { tLabel, type AppLanguage } from '../lib/i18n';
import { FOCUS_RESOURCE_KIND_KEY } from '../lib/mistakeLinks';
import { downloadCloudMedia, getFileTypeBadge, isInlinePreviewableFile } from '../lib/media';
import {
  subscribeToSharedResourceDocuments,
  subscribeToUserFlashcardDecks,
  toggleResourceBookmark,
} from '../lib/store';
import type { FlashcardDeck, SharedStudyDocument, User } from '../types';
import { FilePreviewModal } from './FilePreviewModal';
import { FlashcardsTool } from './FlashcardsTool';
import { PdfPackDownloader } from './PdfPackDownloader';
import { PracticalPdfLibrary } from './PracticalPdfLibrary';
import { VoiceSearchButton } from './VoiceSearchButton';

interface EducationResource {
  id: string;
  title: string;
  detail: string;
  url: string;
  category: 'Official Bangladesh' | 'Learning';
  icon: typeof BookOpen;
}

const RAW_RESOURCES: EducationResource[] = [
  {
    id: 'res_nctb',
    title: 'National Curriculum & Textbook Board (NCTB)',
    detail: 'Official national curriculum, HSC textbooks, and curriculum circulars.',
    url: 'https://nctb.gov.bd/',
    category: 'Official Bangladesh',
    icon: BookOpen,
  },
  {
    id: 'res_educationboard',
    title: 'Education Board Bangladesh',
    detail: 'Board exam results, official notices, and central board portal.',
    url: 'https://educationboard.gov.bd/',
    category: 'Official Bangladesh',
    icon: Globe,
  },
  {
    id: 'res_moedu',
    title: 'Ministry of Education (SHED)',
    detail: 'Secondary & Higher Education Division circulars and academic calendar updates.',
    url: 'https://moedu.gov.bd/',
    category: 'Official Bangladesh',
    icon: FileText,
  },
  {
    id: 'res_khan_academy',
    title: 'Khan Academy',
    detail: 'Free interactive practice and concept videos across Physics, Chemistry, Math, Biology, and Economics.',
    url: 'https://www.khanacademy.org/',
    category: 'Learning',
    icon: Youtube,
  },
];

type ResourceFilter =
  | 'All'
  | 'Practical'
  | 'PDF Packs'
  | 'Official Bangladesh'
  | 'Learning'
  | 'Shared Documents'
  | 'Flashcards';

interface ResourceLibraryViewProps {
  currentUser: User;
  bookmarkedResourceIds: Set<string>;
  isPro?: boolean;
  appLang?: AppLanguage;
  onOpenMonetize?: () => void;
}

export function ResourceLibraryView({
  currentUser,
  bookmarkedResourceIds,
  isPro = false,
  appLang = 'en',
  onOpenMonetize = () => {},
}: ResourceLibraryViewProps) {
  const [filter, setFilter] = useState<ResourceFilter>('All');
  const [resourceQuery, setResourceQuery] = useState('');
  const [sharedDocs, setSharedDocs] = useState<SharedStudyDocument[]>([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [decks, setDecks] = useState<FlashcardDeck[]>([]);
  const [loadingDecks, setLoadingDecks] = useState(true);
  const [error, setError] = useState('');
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [pdfGeneratorTrigger, setPdfGeneratorTrigger] = useState(0);
  const [previewDoc, setPreviewDoc] = useState<SharedStudyDocument | null>(null);

  useEffect(() => {
    const applyKind = (kind?: string | null) => {
      if (kind === 'pdf_pack') setFilter('PDF Packs');
      else if (kind === 'practical') setFilter('Practical');
      else if (kind === 'notes') setFilter('All');
      try {
        window.sessionStorage.removeItem(FOCUS_RESOURCE_KIND_KEY);
      } catch {
        // ignore storage errors
      }
    };

    try {
      const pending = window.sessionStorage.getItem(FOCUS_RESOURCE_KIND_KEY);
      if (pending) applyKind(pending);
    } catch {
      // ignore storage errors
    }

    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ kind?: string }>).detail;
      applyKind(detail?.kind);
    };
    window.addEventListener('hsc-os-open-resources', onOpen);
    return () => {
      window.removeEventListener('hsc-os-open-resources', onOpen);
    };
  }, []);

  useEffect(() => {
    setLoadingDocs(true);
    const unsub = subscribeToSharedResourceDocuments(
      (docs) => {
        setSharedDocs(docs);
        setLoadingDocs(false);
      },
      (err) => {
        setError(err.message || 'Could not load shared study documents.');
        setLoadingDocs(false);
      }
    );
    return () => unsub();
  }, []);

  useEffect(() => {
    setLoadingDecks(true);
    const unsub = subscribeToUserFlashcardDecks(
      currentUser.id,
      (list) => {
        setDecks(list);
        setLoadingDecks(false);
      },
      (err) => {
        setError(err.message || 'Could not load flashcard decks.');
        setLoadingDecks(false);
      }
    );
    return () => unsub();
  }, [currentUser.id]);

  const totalDueFlashcards = useMemo(
    () => decks.reduce((sum, deck) => sum + getDeckStats(deck).due, 0),
    [decks]
  );

  const normalizedQuery = resourceQuery.trim().toLowerCase();

  const safeResources = RAW_RESOURCES.map((item) => ({
    ...item,
    safeUrl: validateSafeExternalUrl(item.url),
  })).filter((item): item is EducationResource & { safeUrl: string } => {
    if (!item.safeUrl) return false;
    if (filter !== 'All' && item.category !== filter) return false;
    if (!normalizedQuery) return true;
    return `${item.title} ${item.detail} ${item.category} ${item.url}`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const filteredSharedDocs = useMemo(() => {
    if (!normalizedQuery) return sharedDocs;
    return sharedDocs.filter((docItem) =>
      `${docItem.name} ${docItem.sender_name} ${docItem.sender_section || ''} ${docItem.mimeType}`
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [sharedDocs, normalizedQuery]);

  const showPractical = filter === 'Practical';
  const showPdfPacks = filter === 'PDF Packs';
  const showFlashcards = filter === 'Flashcards';
  const showCurated =
    filter !== 'Practical' &&
    filter !== 'Shared Documents' &&
    filter !== 'Flashcards' &&
    filter !== 'PDF Packs';
  const showSharedDocs = filter === 'All' || filter === 'Shared Documents';

  const handleBookmarkResource = async (res: {
    id: string;
    title: string;
    subtitle: string;
    snippet: string;
    url: string;
    attachmentName?: string;
    attachmentType?: string;
    attachmentSize?: number;
  }) => {
    if (togglingId === res.id) return;
    setTogglingId(res.id);
    setError('');
    try {
      await toggleResourceBookmark(currentUser.id, res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update bookmark.');
    } finally {
      setTogglingId(null);
    }
  };

  const handleDownloadDocument = async (docItem: SharedStudyDocument) => {
    if (downloadingId === docItem.id) return;
    setDownloadingId(docItem.id);
    setError('');
    try {
      await downloadCloudMedia(docItem.url, docItem.name, docItem.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download document.');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-violet-500">Learn and explore</p>
          <h1 className="mt-1 font-display text-2xl font-bold">Resource Library</h1>
          <p className="mt-1.5 text-sm text-zinc-500 max-w-2xl">
            Verified starting links to official Bangladesh education portals, open study platforms, and PDF/DOCX/PPTX documents shared by classmates. Save favorites to your Profile bookmarks.
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-1 text-xs">
          {(
            [
              'All',
              'Practical',
              'PDF Packs',
              'Official Bangladesh',
              'Learning',
              'Shared Documents',
              'Flashcards',
            ] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition-colors whitespace-nowrap ${
                filter === tab
                  ? 'bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 shadow-sm'
                  : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              {tab === 'Practical' && <FlaskConical className="h-3.5 w-3.5 text-emerald-500" />}
              {tab === 'PDF Packs' && <Crown className="h-3.5 w-3.5 text-amber-500" />}
              <span>
                {tab === 'All'
                  ? tLabel(appLang, 'All', 'সকল')
                  : tab === 'Practical'
                    ? tLabel(appLang, 'Practical PDF', 'ব্যবহারিক PDF')
                    : tab === 'PDF Packs'
                      ? tLabel(appLang, 'PDF Packs', 'PDF প্যাক')
                      : tab === 'Flashcards'
                        ? tLabel(appLang, 'Interactive Flashcards', 'ইন্টারেক্টিভ ফ্ল্যাশকার্ড')
                        : tab}
              </span>
              {tab === 'Practical' && (
                <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                  {HSC_PRACTICAL_PDFS.length}
                </span>
              )}
              {tab === 'PDF Packs' && (
                <span className="rounded-md bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                  {HSC_CURATED_PDF_PACKS.length}
                </span>
              )}
              {tab === 'Flashcards' && totalDueFlashcards > 0 && (
                <span className="rounded-md bg-violet-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white tabular-nums">
                  {totalDueFlashcards}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {(showCurated || showSharedDocs) && (
        <div className="relative max-w-lg">
          <Search className="h-4 w-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={resourceQuery}
            onChange={(e) => setResourceQuery(e.target.value)}
            placeholder={tLabel(
              appLang,
              'Search study notes, shared PDFs, or portals (voice supported)...',
              'স্টাডি নোটস, শেয়ারকৃত PDF বা পোর্টাল খুঁজুন (মাইকে বলুন বা লিখুন)...'
            )}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 pl-9 pr-24 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
            {resourceQuery && (
              <button
                type="button"
                onClick={() => setResourceQuery('')}
                aria-label={tLabel(appLang, 'Clear search', 'সার্চ মুছুন')}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <VoiceSearchButton
              appLang={appLang}
              showLangChip
              onTranscript={(txt) => setResourceQuery(txt)}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {filter === 'All' && (
        <div className="grid gap-3 lg:grid-cols-3">
          <section className="rounded-2xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <FlaskConical className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {tLabel(appLang, 'HSC Practical PDFs', 'HSC ব্যবহারিক (Practical) PDF')}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {tLabel(
                    appLang,
                    `${HSC_PRACTICAL_PDFS.length} NCTB lab sheets + Viva Q&A & classmate PDFs.`,
                    `${HSC_PRACTICAL_PDFS.length}টি NCTB ল্যাব শিট, ভাইভা ও সহপাঠীদের শেয়ারকৃত PDF।`
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFilter('Practical')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition-colors shrink-0"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Open Practicals', 'ব্যবহারিক খুলুন')}</span>
            </button>
          </section>

          <section className="rounded-2xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                <Crown className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {tLabel(appLang, 'HSC Pro PDF Study Packs', 'HSC প্রো PDF স্টাডি প্যাক')}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {HSC_CURATED_PDF_PACKS.length} curated exam notes &amp; formula sheets ready for{' '}
                  {isPro ? 'instant .pdf download.' : 'Pro pass holders.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setFilter('PDF Packs')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition-colors shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Browse PDF Packs', 'PDF প্যাক দেখুন')}</span>
            </button>
          </section>

          <section className="rounded-2xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/60 dark:bg-violet-950/20 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-white">
                <Layers className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                  {tLabel(appLang, 'Interactive Flashcards', 'ইন্টারেক্টিভ ফ্ল্যাশকার্ড')}
                </h2>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  {decks.length === 0
                    ? tLabel(
                        appLang,
                        'Upload any study PDF to auto-generate custom flashcards & test your knowledge in Quiz Arena.',
                        'যেকোনো স্টাডি PDF আপলোড করে ফ্ল্যাশকার্ড তৈরি করুন এবং কুইজ অ্যারেনায় নিজেকে যাচাই করুন।'
                      )
                    : `${decks.length} custom ${decks.length === 1 ? 'deck' : 'decks'} · ${totalDueFlashcards} card${totalDueFlashcards === 1 ? '' : 's'} due · PDF generator & Quiz Arena.`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setPdfGeneratorTrigger((n) => n + 1);
                  setFilter('Flashcards');
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 bg-white dark:bg-zinc-950 px-3 py-2 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-500/10 transition-colors"
              >
                <FileUp className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'PDF → Cards', 'PDF → কার্ড')}</span>
              </button>
              <button
                type="button"
                onClick={() => setFilter('Flashcards')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>{tLabel(appLang, 'Open Flashcards', 'ফ্ল্যাশকার্ড খুলুন')}</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {showPractical && (
        <PracticalPdfLibrary
          studentName={currentUser.full_name}
          sharedDocs={sharedDocs}
          appLang={appLang}
        />
      )}

      {showPdfPacks && (
        <PdfPackDownloader
          currentUser={currentUser}
          isPro={isPro}
          appLang={appLang}
          onOpenMonetize={onOpenMonetize}
        />
      )}

      {showFlashcards && (
        <FlashcardsTool
          currentUser={currentUser}
          decks={decks}
          loading={loadingDecks}
          appLang={appLang}
          openPdfGeneratorNonce={pdfGeneratorTrigger}
        />
      )}

      {showCurated && (
        <section className="space-y-3">
          {safeResources.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
              No verified resources match this filter.
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {safeResources.map(({ id, title, detail, safeUrl, category, icon: Icon }) => {
                const isSaved = bookmarkedResourceIds.has(id);
                return (
                  <article
                    key={id}
                    className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 hover:border-violet-400 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-500">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-medium text-zinc-400">{category}</span>
                          <button
                            type="button"
                            disabled={togglingId === id}
                            onClick={() =>
                              void handleBookmarkResource({
                                id,
                                title,
                                subtitle: category,
                                snippet: detail,
                                url: safeUrl,
                              })
                            }
                            aria-label={isSaved ? `Remove ${title} bookmark` : `Bookmark ${title}`}
                            aria-pressed={isSaved}
                            title={isSaved ? 'Saved in Profile Bookmarks' : 'Save to Profile Bookmarks'}
                            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors disabled:opacity-50 ${
                              isSaved
                                ? 'border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                                : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400'
                            }`}
                          >
                            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>

                      <h2 className="mt-4 font-display font-bold text-zinc-950 dark:text-zinc-50">{title}</h2>
                      <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400">{detail}</p>
                    </div>

                    <a
                      href={safeUrl}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline break-all"
                    >
                      <span>{safeUrl}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {showSharedDocs && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50">
                Shared Study Documents
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                PDFs, slides, spreadsheets, and notes uploaded by approved students in Study Group Chat.
              </p>
            </div>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {filteredSharedDocs.length}{' '}
              {filteredSharedDocs.length === 1 ? 'file' : 'files'}
            </span>
          </div>

          {loadingDocs ? (
            <p className="text-xs text-zinc-500 py-6 text-center">Loading shared documents...</p>
          ) : filteredSharedDocs.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center">
              <Paperclip className="h-5 w-5 text-zinc-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {normalizedQuery
                  ? tLabel(appLang, 'No matching documents', 'কোনো মিল পাওয়া যায়নি')
                  : tLabel(appLang, 'No shared documents yet', 'এখনো কোনো শেয়ারকৃত ডকুমেন্ট নেই')}
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                {normalizedQuery
                  ? tLabel(
                      appLang,
                      `No shared notes matched "${resourceQuery.trim()}". Try clearing the search.`,
                      `"${resourceQuery.trim()}" দিয়ে কোনো নোট পাওয়া যায়নি।`
                    )
                  : 'Upload PDF, DOCX, PPTX, XLSX, or TXT files in Group Chat to appear here for bookmarking.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {filteredSharedDocs.map((docItem) => {
                const isSaved = bookmarkedResourceIds.has(docItem.id);
                const badge = getFileTypeBadge(docItem.mimeType, docItem.name);
                const canPreview = isInlinePreviewableFile(docItem.mimeType, docItem.name);
                return (
                  <article
                    key={docItem.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-400 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400">
                          {badge}
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                            {docItem.name}
                          </h3>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 truncate">
                            Shared by {docItem.sender_name}
                            {docItem.sender_section ? ` · ${docItem.sender_section}` : ''}
                          </p>
                          <p className="text-[11px] font-mono text-zinc-400 tabular-nums mt-0.5">
                            {formatFileSize(docItem.size)}
                            {docItem.created_at ? ` · ${formatRelativeTime(docItem.created_at)}` : ''}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={togglingId === docItem.id}
                        onClick={() =>
                          void handleBookmarkResource({
                            id: docItem.id,
                            title: docItem.name,
                            subtitle: `${badge} Document · ${docItem.sender_name}`,
                            snippet: docItem.sender_section
                              ? `Shared in ${docItem.sender_section} study chat`
                              : 'Shared study document',
                            url: docItem.url,
                            attachmentName: docItem.name,
                            attachmentType: docItem.mimeType,
                            attachmentSize: docItem.size,
                          })
                        }
                        aria-label={isSaved ? `Remove ${docItem.name} bookmark` : `Bookmark ${docItem.name}`}
                        aria-pressed={isSaved}
                        title={isSaved ? 'Saved in Profile Bookmarks' : 'Save to Profile Bookmarks'}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors disabled:opacity-50 ${
                          isSaved
                            ? 'border-violet-500/40 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                            : 'border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-400'
                        }`}
                      >
                        <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      {canPreview && (
                        docItem.url.startsWith('/api/files/') ? (
                          <button
                            type="button"
                            onClick={() => setPreviewDoc(docItem)}
                            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400 cursor-pointer"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open</span>
                          </button>
                        ) : (
                          <a
                            href={docItem.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-violet-400"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open</span>
                          </a>
                        )
                      )}
                      <button
                        type="button"
                        disabled={downloadingId === docItem.id}
                        onClick={() => void handleDownloadDocument(docItem)}
                        className="inline-flex items-center gap-1 rounded-xl bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{downloadingId === docItem.id ? 'Saving...' : 'Download'}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
      {previewDoc && (
        <FilePreviewModal
          url={previewDoc.url}
          name={previewDoc.name}
          mimeType={previewDoc.mimeType}
          size={previewDoc.size}
          onClose={() => setPreviewDoc(null)}
        />
      )}
    </div>
  );
}
