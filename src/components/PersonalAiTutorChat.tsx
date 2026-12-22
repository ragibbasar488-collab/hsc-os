import {
  Check,
  Copy,
  ExternalLink,
  Folder,
  Headphones,
  History,
  ImagePlus,
  Layers,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  Plus,
  Printer,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import { containsBanglaScript, tLabel, type AppLanguage } from '../lib/i18n';
import { printStudySheet } from '../lib/printSheet';
import { isNativeCapacitor } from '../lib/runtimeOrigin';
import { createFlashcardDeck } from '../lib/store';
import { generateAiTts, streamPersonalAiChat, type PersonalChatMessage } from '../lib/studyApi';
import type { FlashcardItem, User } from '../types';
import { RichMathText, stripLatexToPlainText } from './RichMathText';
import { VoiceSearchButton } from './VoiceSearchButton';

interface PersonalAiTutorChatProps {
  currentUser: User;
  lang: AppLanguage;
}

interface ChatThread {
  id: string;
  title: string;
  subject: string;
  updatedAt: string;
  messages: PersonalChatMessage[];
}

const MAX_THREADS = 25;
const GEMINI_WEB_URL = 'https://gemini.google.com/app';
const CHATGPT_WEB_URL = 'https://chatgpt.com';

const CHAT_SUBJECTS: Array<{ id: string; en: string; bn: string }> = [
  { id: 'Auto / General HSC', en: 'Auto / General', bn: 'অটো / সাধারণ' },
  { id: 'Physics', en: 'Physics', bn: 'পদার্থবিজ্ঞান' },
  { id: 'Chemistry', en: 'Chemistry', bn: 'রসায়ন' },
  { id: 'Higher Math', en: 'Higher Math', bn: 'উচ্চতর গণিত' },
  { id: 'Biology', en: 'Biology', bn: 'জীববিজ্ঞান' },
  { id: 'ICT', en: 'ICT', bn: 'আইসিটি' },
  { id: 'Bangla', en: 'Bangla', bn: 'বাংলা' },
  { id: 'English', en: 'English', bn: 'ইংরেজি' },
  { id: 'Accounting', en: 'Accounting', bn: 'হিসাববিজ্ঞান' },
  { id: 'Economics', en: 'Economics', bn: 'অর্থনীতি' },
];

const STARTER_PROMPTS: Array<{
  subject: string;
  labelEn: string;
  labelBn: string;
  promptEn: string;
  promptBn: string;
}> = [
  {
    subject: 'Physics',
    labelEn: 'Explain Projectile Motion',
    labelBn: 'প্রাসের গতি সহজ ব্যাখ্যা',
    promptEn: 'Explain Projectile Motion formulas (T, H, R) with one quick HSC board example.',
    promptBn: 'প্রাসের গতির সূত্রগুলো (T, H, R) একটি সহজ HSC বোর্ড উদাহরণসহ বুঝিয়ে দাও।',
  },
  {
    subject: 'Chemistry',
    labelEn: 'Buffer pH Shortcut',
    labelBn: 'বাফার দ্রবণের pH শর্টকাট',
    promptEn: 'Teach me the Henderson-Hasselbalch shortcut for acidic buffer pH with a numerical.',
    promptBn: 'অম্লীয় বাফার দ্রবণের pH বের করার হেন্ডারসন-হ্যাসেলবাল্ক শর্টকাট একটি অঙ্কসহ শেখাও।',
  },
  {
    subject: 'ICT',
    labelEn: 'Logic Gate Truth Table',
    labelBn: 'লজিক গেট সত্যক সারণি',
    promptEn: 'Compare NAND and NOR universal gates with Boolean expressions and truth tables.',
    promptBn: 'NAND এবং NOR সর্বজনীন গেটের বুলিয়ান সমীকরণ ও সত্যক সারণি সহজভাবে তুলনা করে দাও।',
  },
  {
    subject: 'English',
    labelEn: 'Completing Sentence Rules',
    labelBn: 'Completing Sentence নিয়ম',
    promptEn: 'Give me the 5 most repeated HSC Completing Sentence rules with examples.',
    promptBn: 'HSC পরীক্ষায় সবচেয়ে বেশি আসা ৫টি Completing Sentence নিয়ম উদাহরণসহ দাও।',
  },
];

function storageKeyForUser(userId: string): string {
  return `hsc_os_personal_ai_chats_v1_${userId}`;
}

function makeThreadId(): string {
  return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function makeMsgId(prefix: 'u' | 'a'): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
}

function loadUserThreads(userId: string): ChatThread[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(storageKeyForUser(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is ChatThread => {
        if (!item || typeof item !== 'object') return false;
        const rec = item as Partial<ChatThread>;
        return typeof rec.id === 'string' && typeof rec.title === 'string' && Array.isArray(rec.messages);
      })
      .slice(0, MAX_THREADS);
  } catch {
    return [];
  }
}

function saveUserThreads(userId: string, threads: ChatThread[]): void {
  if (typeof window === 'undefined') return;
  try {
    // Strip large inline image data URLs if storage gets tight; keep messages safe
    const safeThreads = threads.slice(0, MAX_THREADS).map((th) => ({
      ...th,
      messages: th.messages.map((m) => ({
        ...m,
        imagePreview: m.imagePreview && m.imagePreview.length < 220_000 ? m.imagePreview : undefined,
      })),
    }));
    window.localStorage.setItem(storageKeyForUser(userId), JSON.stringify(safeThreads));
  } catch {
    try {
      const stripped = threads.slice(0, MAX_THREADS).map((th) => ({
        ...th,
        messages: th.messages.map(({ imagePreview: _ignored, ...rest }) => rest),
      }));
      window.localStorage.setItem(storageKeyForUser(userId), JSON.stringify(stripped));
    } catch {
      // ignore quota errors
    }
  }
}

function deriveThreadTitle(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return 'Photo Question';
  return clean.length > 46 ? `${clean.slice(0, 44)}…` : clean;
}

export function PersonalAiTutorChat({ currentUser, lang }: PersonalAiTutorChatProps) {
  const t = useCallback((en: string, bn: string) => tLabel(lang, en, bn), [lang]);
  const isNative = useMemo(() => isNativeCapacitor(), []);

  const [threads, setThreads] = useState<ChatThread[]>(() => loadUserThreads(currentUser.id));
  const [activeThreadId, setActiveThreadId] = useState<string | null>(() => {
    const initial = loadUserThreads(currentUser.id);
    return initial[0]?.id ?? null;
  });
  const [folderFilter, setFolderFilter] = useState<string>('ALL');
  const [subject, setSubject] = useState<string>(CHAT_SUBJECTS[0].id);
  const [replyLang, setReplyLang] = useState<'en' | 'bn' | 'bi'>(() => (lang === 'bn' ? 'bn' : 'en'));
  const [draft, setDraft] = useState('');
  const [attachedImage, setAttachedImage] = useState<{
    base64: string;
    mimeType: string;
    preview: string;
  } | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedCardMsgId, setSavedCardMsgId] = useState<string | null>(null);
  const [savingCardMsgId, setSavingCardMsgId] = useState<string | null>(null);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [handsFreeMode, setHandsFreeMode] = useState(false);
  const [voiceEngine, setVoiceEngine] = useState<'instant' | 'studio'>('instant');
  const [voicePhase, setVoicePhase] = useState<'idle' | 'listening' | 'thinking' | 'speaking'>('idle');
  const [handoffNotice, setHandoffNotice] = useState('');
  const [showMobileHistory, setShowMobileHistory] = useState(false);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const noticeTimerRef = useRef<number | null>(null);
  const autoListenTimerRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const voiceBaseDraftRef = useRef<string>('');
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const handsFreeRef = useRef(false);
  const streamingRef = useRef(false);
  const spokenCursorRef = useRef(0);
  const speechQueueRef = useRef<string[]>([]);
  const speechPumpActiveRef = useRef(false);
  const sendMessageRef = useRef<(text?: string, overrideSubject?: string) => Promise<void>>(
    async () => {}
  );
  const restartListeningRef = useRef<() => void>(() => {});

  useEffect(() => {
    handsFreeRef.current = handsFreeMode;
  }, [handsFreeMode]);

  useEffect(() => {
    streamingRef.current = streaming;
  }, [streaming]);

  const stopSpeech = useCallback(() => {
    if (autoListenTimerRef.current) {
      window.clearTimeout(autoListenTimerRef.current);
      autoListenTimerRef.current = null;
    }
    speechQueueRef.current = [];
    speechPumpActiveRef.current = false;
    if (audioElRef.current) {
      try {
        audioElRef.current.pause();
        audioElRef.current.src = '';
      } catch {
        // ignore
      }
      audioElRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    setSpeakingMsgId(null);
    setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
  }, []);

  const scheduleAutoListen = useCallback(() => {
    if (!handsFreeRef.current) return;
    if (autoListenTimerRef.current) {
      window.clearTimeout(autoListenTimerRef.current);
    }
    autoListenTimerRef.current = window.setTimeout(() => {
      autoListenTimerRef.current = null;
      if (handsFreeRef.current && !streamingRef.current) {
        restartListeningRef.current();
      }
    }, 480);
  }, []);

  const pumpSpeechQueue = useCallback(
    (msgId: string, onAllDone?: () => void) => {
      if (speechPumpActiveRef.current) return;
      const next = speechQueueRef.current.shift();
      if (!next) {
        if (!streamingRef.current) {
          setSpeakingMsgId(null);
          setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
          onAllDone?.();
        }
        return;
      }
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        speechQueueRef.current = [];
        return;
      }
      const clean = stripLatexToPlainText(next).trim();
      if (!clean) {
        pumpSpeechQueue(msgId, onAllDone);
        return;
      }
      speechPumpActiveRef.current = true;
      setSpeakingMsgId(msgId);
      setVoicePhase('speaking');
      const utter = new SpeechSynthesisUtterance(clean);
      utter.lang = containsBanglaScript(clean) ? 'bn-BD' : 'en-US';
      utter.rate = 1.03;
      const finishOne = () => {
        speechPumpActiveRef.current = false;
        if (speechQueueRef.current.length > 0) {
          pumpSpeechQueue(msgId, onAllDone);
        } else if (!streamingRef.current) {
          setSpeakingMsgId(null);
          setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
          onAllDone?.();
        }
      };
      utter.onend = finishOne;
      utter.onerror = finishOne;
      window.speechSynthesis.speak(utter);
    },
    []
  );

  const enqueueCompleteSentences = useCallback(
    (msgId: string, fullText: string, flushRemaining = false) => {
      const unread = fullText.slice(spokenCursorRef.current);
      if (!unread) {
        if (flushRemaining && !speechPumpActiveRef.current && speechQueueRef.current.length === 0) {
          setSpeakingMsgId(null);
          setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
          scheduleAutoListen();
        }
        return;
      }

      if (flushRemaining) {
        const tail = unread.trim();
        spokenCursorRef.current = fullText.length;
        if (tail) {
          speechQueueRef.current.push(tail);
          pumpSpeechQueue(msgId, scheduleAutoListen);
        } else if (!speechPumpActiveRef.current && speechQueueRef.current.length === 0) {
          setSpeakingMsgId(null);
          setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
          scheduleAutoListen();
        }
        return;
      }

      // Speak sentence-by-sentence as soon as punctuation arrives for instant voice-to-voice feel
      const boundaryRegex = /[।.!?]+(?:\s+|$)|\n+/g;
      let lastEnd = 0;
      let match: RegExpExecArray | null;
      while ((match = boundaryRegex.exec(unread)) !== null) {
        const end = match.index + match[0].length;
        const segment = unread.slice(lastEnd, end).trim();
        if (segment.length >= 10) {
          speechQueueRef.current.push(segment);
          lastEnd = end;
        }
      }
      if (lastEnd > 0) {
        spokenCursorRef.current += lastEnd;
        pumpSpeechQueue(msgId, scheduleAutoListen);
      }
    },
    [pumpSpeechQueue, scheduleAutoListen]
  );

  const handsFreeVoice = useVoiceSearch({
    appLang: replyLang === 'bn' ? 'bn' : 'en',
    onTranscript: (spoken) => {
      if (handsFreeRef.current) {
        setDraft(spoken);
      }
    },
    onFinalTranscript: (finalText) => {
      if (!handsFreeRef.current) return;
      const clean = finalText.trim();
      if (!clean) return;
      void sendMessageRef.current(clean);
    },
  });

  useEffect(() => {
    restartListeningRef.current = () => {
      if (!handsFreeRef.current || streamingRef.current) return;
      setVoicePhase('listening');
      handsFreeVoice.start();
    };
  }, [handsFreeVoice]);

  useEffect(() => {
    if (!handsFreeMode) return;
    if (handsFreeVoice.isListening) {
      setVoicePhase('listening');
    } else if (!streaming && !speakingMsgId && voicePhase === 'listening') {
      setVoicePhase('idle');
    }
  }, [handsFreeMode, handsFreeVoice.isListening, streaming, speakingMsgId, voicePhase]);

  const stopHandsFreeSession = useCallback(() => {
    handsFreeRef.current = false;
    setHandsFreeMode(false);
    handsFreeVoice.stop();
    stopSpeech();
    setVoicePhase('idle');
  }, [handsFreeVoice, stopSpeech]);

  const toggleHandsFreeMode = useCallback(() => {
    if (handsFreeMode) {
      stopHandsFreeSession();
      return;
    }
    if (!handsFreeVoice.isSupported) {
      setErrorMsg(
        t(
          'Hands-free voice input is not supported in this browser. Try Chrome or the Android app.',
          'এই ব্রাউজারে হ্যান্ডস-ফ্রি ভয়েস ইনপুট সাপোর্ট নেই। Chrome বা Android অ্যাপ ব্যবহার করুন।'
        )
      );
      return;
    }
    stopSpeech();
    handsFreeRef.current = true;
    setHandsFreeMode(true);
    setErrorMsg('');
    setVoicePhase('listening');
    handsFreeVoice.start();
  }, [handsFreeMode, handsFreeVoice, stopHandsFreeSession, stopSpeech, t]);

  // Reload isolated private threads whenever signed-in user changes
  useEffect(() => {
    abortRef.current?.abort();
    stopHandsFreeSession();
    const loaded = loadUserThreads(currentUser.id);
    setThreads(loaded);
    setActiveThreadId(loaded[0]?.id ?? null);
    setFolderFilter('ALL');
    setStreaming(false);
    setStreamingMsgId(null);
    setErrorMsg('');
    setConfirmClearAll(false);
    setAttachedImage(null);
  }, [currentUser.id, stopHandsFreeSession]);

  // Persist user-scoped threads
  useEffect(() => {
    saveUserThreads(currentUser.id, threads);
  }, [currentUser.id, threads]);

  // Cleanup active stream, speech & timers on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      handsFreeRef.current = false;
      stopSpeech();
      if (noticeTimerRef.current) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, [stopSpeech]);

  const activeThread = useMemo(
    () => threads.find((th) => th.id === activeThreadId) ?? null,
    [threads, activeThreadId]
  );

  // Distinct subject folders present in the student's chat history
  const folderCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const th of threads) {
      const key = th.subject || 'Auto / General HSC';
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [threads]);

  const visibleThreads = useMemo(() => {
    if (folderFilter === 'ALL') return threads;
    return threads.filter((th) => (th.subject || 'Auto / General HSC') === folderFilter);
  }, [threads, folderFilter]);

  // Sync subject picker when switching to an existing thread
  useEffect(() => {
    if (activeThread?.subject) {
      setSubject(activeThread.subject);
    }
  }, [activeThread?.id, activeThread?.subject]);

  // Keep latest streamed reply in view smoothly
  useEffect(() => {
    if (activeThread?.messages.length || streaming) {
      scrollEndRef.current?.scrollIntoView({ behavior: streaming ? 'auto' : 'smooth', block: 'end' });
    }
  }, [activeThread?.messages.length, streaming, activeThread?.messages[activeThread.messages.length - 1]?.text.length]);

  const showNotice = useCallback((msg: string) => {
    setHandoffNotice(msg);
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setHandoffNotice('');
    }, 3400);
  }, []);

  const copyTextSafe = useCallback(async (text: string): Promise<boolean> => {
    const clean = text.trim();
    if (!clean) return false;
    try {
      await navigator.clipboard.writeText(clean);
      return true;
    } catch {
      return false;
    }
  }, []);

  const getActiveHandoffPrompt = useCallback((): string => {
    const fromDraft = draft.trim();
    if (fromDraft) return fromDraft;
    const msgs = activeThread?.messages ?? [];
    for (let i = msgs.length - 1; i >= 0; i--) {
      if (msgs[i].role === 'user' && msgs[i].text.trim()) {
        return msgs[i].text.trim();
      }
    }
    return '';
  }, [draft, activeThread]);

  const handleExternalHandoff = useCallback(
    async (provider: 'gemini' | 'chatgpt', explicitPrompt?: string) => {
      const url = provider === 'gemini' ? GEMINI_WEB_URL : CHATGPT_WEB_URL;
      const label = provider === 'gemini' ? 'Gemini' : 'ChatGPT';
      const promptToCopy = (explicitPrompt ?? getActiveHandoffPrompt()).trim();

      if (promptToCopy) {
        const copied = await copyTextSafe(promptToCopy);
        if (copied) {
          showNotice(
            t(
              `Prompt copied! Paste it in ${label} (your own account).`,
              `প্রশ্ন কপি হয়েছে! ${label}-এ পেস্ট করুন (আপনার নিজের অ্যাকাউন্ট)।`
            )
          );
        } else {
          showNotice(t(`Opening ${label}…`, `${label} খোলা হচ্ছে…`));
        }
      } else {
        showNotice(
          t(`Opening ${label} with your own account…`, `আপনার নিজের অ্যাকাউন্টে ${label} খোলা হচ্ছে…`)
        );
      }

      if (isNative) {
        try {
          const { Browser } = await import('@capacitor/browser');
          await Browser.open({ url });
        } catch {
          showNotice(t(`Could not open ${label} right now.`, `এখন ${label} খোলা যায়নি।`));
        }
      }
    },
    [copyTextSafe, getActiveHandoffPrompt, isNative, showNotice, t]
  );

  const handleSelectPhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setErrorMsg(t('Select a JPEG, PNG, or WebP photo.', 'JPEG, PNG অথবা WebP ছবি দিন।'));
      return;
    }
    if (file.size > 2_500_000) {
      setErrorMsg(t('Photo must be smaller than 2.5 MB.', 'ছবির সাইজ ২.৫ MB-এর কম হতে হবে।'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.split(',')[1] || '';
      setAttachedImage({ base64, mimeType: file.type, preview: result });
      setErrorMsg('');
    };
    reader.readAsDataURL(file);
  };

  const handleCopyMessage = async (msg: PersonalChatMessage) => {
    const ok = await copyTextSafe(
      msg.role === 'assistant' ? stripLatexToPlainText(msg.text) : msg.text
    );
    if (ok) {
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === msg.id ? null : prev)), 1800);
    }
  };

  const playStudioOrFallbackSpeech = useCallback(
    async (msgId: string, rawText: string, onDone?: () => void) => {
      const clean = stripLatexToPlainText(rawText).slice(0, 1800).trim();
      if (!clean) {
        onDone?.();
        return;
      }
      setSpeakingMsgId(msgId);
      setVoicePhase('speaking');
      try {
        const res = await generateAiTts({ text: clean, voiceName: 'Kore' });
        if (!handsFreeRef.current && onDone) {
          // still fine if user manually tapped Listen
        }
        const audio = new Audio(res.audioDataUrl);
        audioElRef.current = audio;
        audio.onended = () => {
          audioElRef.current = null;
          setSpeakingMsgId(null);
          setVoicePhase((prev) => (prev === 'speaking' ? 'idle' : prev));
          onDone?.();
        };
        audio.onerror = () => {
          audioElRef.current = null;
          spokenCursorRef.current = 0;
          speechQueueRef.current = [clean];
          pumpSpeechQueue(msgId, onDone);
        };
        await audio.play();
      } catch {
        // Fallback immediately to instant device voice
        speechQueueRef.current = [clean];
        pumpSpeechQueue(msgId, onDone);
      }
    },
    [pumpSpeechQueue]
  );

  const handleToggleSpeak = (msg: PersonalChatMessage) => {
    if (speakingMsgId === msg.id) {
      stopSpeech();
      return;
    }
    stopSpeech();
    if (voiceEngine === 'studio') {
      void playStudioOrFallbackSpeech(msg.id, msg.text);
      return;
    }
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showNotice(t('Voice playback is unavailable on this device.', 'এই ডিভাইসে ভয়েস প্লেব্যাক নেই।'));
      return;
    }
    const clean = stripLatexToPlainText(msg.text).slice(0, 1800).trim();
    if (!clean) return;
    speechQueueRef.current = [clean];
    pumpSpeechQueue(msg.id);
  };

  const handleSaveReplyToFlashcard = async (
    msg: PersonalChatMessage,
    questionPrompt: string
  ) => {
    if (savingCardMsgId === msg.id) return;
    setSavingCardMsgId(msg.id);
    try {
      const now = new Date().toISOString();
      const cardFront = (questionPrompt || `${activeThread?.subject || subject} question`).slice(0, 260);
      const cardBack = stripLatexToPlainText(msg.text).slice(0, 1150);
      const cards: FlashcardItem[] = [
        {
          id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
          front: cardFront,
          back: cardBack,
          hint: `Subject: ${activeThread?.subject || subject}`,
          repetitions: 0,
          intervalDays: 0,
          easeFactor: 2.5,
          lapses: 0,
          dueAt: now,
          lastReviewedAt: '',
          createdAt: now,
        },
      ];
      await createFlashcardDeck(currentUser.id, {
        title: `AI Chat: ${cardFront}`.slice(0, 110),
        subject: activeThread?.subject || subject,
        description: 'Saved directly from Personal AI Chat for spaced-repetition revision.',
        cards,
      });
      setSavedCardMsgId(msg.id);
      showNotice(
        t(
          'Saved to Flashcards in Resource Library!',
          'রিসোর্স লাইব্রেরির ফ্ল্যাশকার্ডসে সেভ হয়েছে!'
        )
      );
      window.setTimeout(
        () => setSavedCardMsgId((prev) => (prev === msg.id ? null : prev)),
        2800
      );
    } catch {
      setErrorMsg(t('Could not save flashcard right now.', 'ফ্ল্যাশকার্ড সেভ করা যায়নি।'));
    } finally {
      setSavingCardMsgId(null);
    }
  };

  const handlePrintReply = (msg: PersonalChatMessage, questionPrompt: string) => {
    const cleanQ = questionPrompt.trim() || `${activeThread?.subject || subject} Study Question`;
    const cleanA = stripLatexToPlainText(msg.text);
    const ok = printStudySheet({
      title: activeThread?.title || `${activeThread?.subject || subject} Study Note`,
      subtitle: `${currentUser.full_name} · ${activeThread?.subject || subject} · ${new Date().toLocaleDateString()}`,
      sections: [
        { heading: t('Question', 'প্রশ্ন'), body: cleanQ },
        { heading: t('AI Tutor Explanation', 'AI টিউটরের ব্যাখ্যা'), body: cleanA },
      ],
      footer: 'HSC Ultimate OS — Personal Study Note Sheet',
    });
    if (!ok) {
      showNotice(t('Print preview is unavailable here.', 'এখানে প্রিন্ট প্রিভিউ পাওয়া যাচ্ছে না।'));
    }
  };

  const handleNewChat = () => {
    if (streaming) {
      abortRef.current?.abort();
      setStreaming(false);
      setStreamingMsgId(null);
    }
    stopSpeech();
    setActiveThreadId(null);
    setErrorMsg('');
    setDraft('');
    setAttachedImage(null);
    setShowMobileHistory(false);
    textareaRef.current?.focus();
  };

  const handleDeleteThread = (threadId: string) => {
    setThreads((prev) => {
      const next = prev.filter((th) => th.id !== threadId);
      if (activeThreadId === threadId) {
        setActiveThreadId(next[0]?.id ?? null);
      }
      return next;
    });
  };

  const handleClearAllThreads = () => {
    if (streaming) {
      abortRef.current?.abort();
      setStreaming(false);
      setStreamingMsgId(null);
    }
    stopSpeech();
    setThreads([]);
    setActiveThreadId(null);
    setFolderFilter('ALL');
    setConfirmClearAll(false);
    setErrorMsg('');
  };

  const handleStopStream = () => {
    abortRef.current?.abort();
    setStreaming(false);
    setStreamingMsgId(null);
  };

  const sendMessage = async (overrideText?: string, overrideSubject?: string) => {
    const text = (overrideText ?? draft).trim();
    const imgToSend = overrideText ? null : attachedImage;
    if ((!text && !imgToSend) || streaming) return;

    const chosenSubject = overrideSubject ?? subject;
    if (overrideSubject) {
      setSubject(overrideSubject);
    }

    stopSpeech();
    spokenCursorRef.current = 0;
    handsFreeVoice.stop();
    setErrorMsg('');
    setDraft('');
    setAttachedImage(null);
    voiceBaseDraftRef.current = '';

    if (handsFreeRef.current) {
      setVoicePhase('thinking');
    }

    const displayUserText = text || t('[Photo Question]', '[ছবি প্রশ্ন]');
    const now = new Date().toISOString();
    const userMsg: PersonalChatMessage = {
      id: makeMsgId('u'),
      role: 'user',
      text: displayUserText,
      createdAt: now,
      imagePreview: imgToSend?.preview,
    };
    const assistantMsgId = makeMsgId('a');
    const assistantPlaceholder: PersonalChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      text: '',
      createdAt: now,
    };

    const existingThread = threads.find((th) => th.id === activeThreadId) ?? null;
    const targetThreadId = existingThread?.id ?? makeThreadId();
    const priorHistory = (existingThread?.messages ?? [])
      .filter((m) => m.text.trim().length > 0)
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setThreads((prev) => {
      if (existingThread) {
        const updated = prev.map((th) =>
          th.id === targetThreadId
            ? {
                ...th,
                subject: chosenSubject,
                updatedAt: now,
                messages: [...th.messages, userMsg, assistantPlaceholder],
              }
            : th
        );
        const target = updated.find((th) => th.id === targetThreadId);
        return target ? [target, ...updated.filter((th) => th.id !== targetThreadId)] : updated;
      }
      const newThread: ChatThread = {
        id: targetThreadId,
        title: deriveThreadTitle(text),
        subject: chosenSubject,
        updatedAt: now,
        messages: [userMsg, assistantPlaceholder],
      };
      return [newThread, ...prev].slice(0, MAX_THREADS);
    });
    setActiveThreadId(targetThreadId);

    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming(true);
    streamingRef.current = true;
    setStreamingMsgId(assistantMsgId);

    let fullReply = '';
    try {
      const result = await streamPersonalAiChat(
        {
          message: text,
          history: priorHistory,
          subject: chosenSubject,
          language: replyLang,
          imageBase64: imgToSend?.base64,
          imageMimeType: imgToSend?.mimeType,
        },
        (delta) => {
          fullReply += delta;
          setThreads((prev) =>
            prev.map((th) =>
              th.id === targetThreadId
                ? {
                    ...th,
                    updatedAt: new Date().toISOString(),
                    messages: th.messages.map((m) =>
                      m.id === assistantMsgId ? { ...m, text: m.text + delta } : m
                    ),
                  }
                : th
            )
          );
          if (handsFreeRef.current && voiceEngine === 'instant') {
            enqueueCompleteSentences(assistantMsgId, fullReply, false);
          }
        },
        controller.signal
      );

      if (result.modelUsed) {
        setThreads((prev) =>
          prev.map((th) =>
            th.id === targetThreadId
              ? {
                  ...th,
                  messages: th.messages.map((m) =>
                    m.id === assistantMsgId ? { ...m, modelUsed: result.modelUsed } : m
                  ),
                }
              : th
          )
        );
      }

      streamingRef.current = false;
      if (handsFreeRef.current && fullReply.trim()) {
        if (voiceEngine === 'studio') {
          void playStudioOrFallbackSpeech(assistantMsgId, fullReply, scheduleAutoListen);
        } else {
          enqueueCompleteSentences(assistantMsgId, fullReply, true);
        }
      } else if (handsFreeRef.current) {
        scheduleAutoListen();
      }
    } catch (err) {
      streamingRef.current = false;
      if (controller.signal.aborted) return;
      const msg =
        err instanceof Error
          ? err.message
          : t(
              'Could not reach the tutor right now. Please try again.',
              'এখন টিউটরের সাথে সংযোগ করা যায়নি। আবার চেষ্টা করুন।'
            );
      setErrorMsg(msg);
      if (handsFreeRef.current) {
        setVoicePhase('idle');
      }
      setThreads((prev) =>
        prev.map((th) =>
          th.id === targetThreadId
            ? {
                ...th,
                messages: th.messages.filter((m) => !(m.id === assistantMsgId && !m.text.trim())),
              }
            : th
        )
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStreaming(false);
      streamingRef.current = false;
      setStreamingMsgId(null);
    }
  };

  sendMessageRef.current = sendMessage;

  const renderExternalButton = (
    provider: 'gemini' | 'chatgpt',
    options?: { compact?: boolean; promptText?: string; labelOverride?: string }
  ) => {
    const isGemini = provider === 'gemini';
    const url = isGemini ? GEMINI_WEB_URL : CHATGPT_WEB_URL;
    const label = options?.labelOverride ?? (isGemini ? 'Gemini' : 'ChatGPT');
    const compact = Boolean(options?.compact);

    const baseClasses = compact
      ? 'inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium border border-zinc-200 dark:border-zinc-700/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap'
      : isGemini
        ? 'inline-flex items-center gap-1.5 rounded-xl border border-violet-300/80 dark:border-violet-700/70 bg-violet-50/70 dark:bg-violet-950/40 px-3 py-1.5 text-xs font-semibold text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60 transition-colors cursor-pointer whitespace-nowrap'
        : 'inline-flex items-center gap-1.5 rounded-xl border border-emerald-300/80 dark:border-emerald-700/70 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors cursor-pointer whitespace-nowrap';

    const content = (
      <>
        <span>{compact ? label : t(`Open in ${label}`, `${label}-এ খুলুন`)}</span>
        <ExternalLink className={compact ? 'h-3 w-3 opacity-70' : 'h-3.5 w-3.5 opacity-80'} />
      </>
    );

    if (isNative) {
      return (
        <button
          type="button"
          onClick={() => void handleExternalHandoff(provider, options?.promptText)}
          className={baseClasses}
          title={t(
            `Copy question & open your own ${label} app/browser`,
            `প্রশ্ন কপি করে আপনার নিজের ${label}-এ খুলুন`
          )}
        >
          {content}
        </button>
      );
    }

    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => void handleExternalHandoff(provider, options?.promptText)}
        className={baseClasses}
        title={t(
          `Copy question & open ${label} in a new tab`,
          `প্রশ্ন কপি করে নতুন ট্যাবে ${label} খুলুন`
        )}
      >
        {content}
      </a>
    );
  };

  const renderThreadList = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200 dark:border-zinc-800">
        <button
          type="button"
          onClick={handleNewChat}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          {t('New Chat', 'নতুন চ্যাট')}
        </button>
        {showMobileHistory && (
          <button
            type="button"
            onClick={() => setShowMobileHistory(false)}
            className="lg:hidden rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label={t('Close history', 'ইতিহাস বন্ধ করুন')}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Subject Folder Filter */}
      {folderCounts.length > 0 && (
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 px-1">
            <Folder className="h-3 w-3" />
            <span>{t('Subject Folders', 'বিষয় ফোল্ডার')}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            <button
              type="button"
              onClick={() => setFolderFilter('ALL')}
              className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                folderFilter === 'ALL'
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
              }`}
            >
              {t('All', 'সব')} ({threads.length})
            </button>
            {folderCounts.map(([folderName, count]) => (
              <button
                key={folderName}
                type="button"
                onClick={() => setFolderFilter(folderName)}
                className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer truncate max-w-[140px] ${
                  folderFilter === folderName
                    ? 'bg-violet-600 text-white'
                    : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800'
                }`}
              >
                {folderName} ({count})
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 flex-1 overflow-y-auto space-y-1 pr-1 min-h-[120px] max-h-[380px]">
        {visibleThreads.length === 0 ? (
          <p className="px-2 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
            {t('Your private chats appear here.', 'আপনার ব্যক্তিগত চ্যাট এখানে দেখা যাবে।')}
          </p>
        ) : (
          visibleThreads.map((th) => {
            const active = th.id === activeThreadId;
            return (
              <div
                key={th.id}
                className={`group flex items-center gap-1.5 rounded-xl px-2.5 py-2 transition-colors ${
                  active
                    ? 'bg-violet-600/12 dark:bg-violet-500/20 text-violet-900 dark:text-violet-100 border border-violet-300/60 dark:border-violet-700/60'
                    : 'hover:bg-zinc-100 dark:hover:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-transparent'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveThreadId(th.id);
                    setErrorMsg('');
                    setShowMobileHistory(false);
                  }}
                  className="flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="truncate text-xs font-semibold">{th.title}</div>
                  <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {th.subject} · {th.messages.length} {t('msgs', 'টি মেসেজ')}
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteThread(th.id)}
                  aria-label={t('Delete chat', 'চ্যাট মুছুন')}
                  className="rounded-lg p-1 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {threads.length > 0 && (
        <div className="pt-3 mt-2 border-t border-zinc-200 dark:border-zinc-800">
          {confirmClearAll ? (
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-rose-600 dark:text-rose-400 font-medium">
                {t('Delete all?', 'সব মুছবেন?')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="rounded-lg px-2 py-1 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {t('No', 'না')}
                </button>
                <button
                  type="button"
                  onClick={handleClearAllThreads}
                  className="rounded-lg bg-rose-600 px-2 py-1 font-semibold text-white hover:bg-rose-500 cursor-pointer"
                >
                  {t('Yes', 'হ্যাঁ')}
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmClearAll(true)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-zinc-500 hover:text-rose-600 hover:bg-rose-500/10 transition-colors cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
              {t('Clear My History', 'আমার চ্যাট হিস্ট্রি মুছুন')}
            </button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Privacy & 1-Tap Official AI Handoff Header */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
            <ShieldCheck className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                {t('Personal Fast AI Chat', 'পার্সোনাল ফাস্ট AI চ্যাট')}
              </h3>
              <span className="truncate text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                {currentUser.email}
              </span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {t(
                'Private streaming chat with photo upload, voice playback, PDF note export, and one-tap flashcards. Or hand off any question to your own Gemini / ChatGPT.',
                'ছবি আপলোড, ভয়েসে শোনা, PDF নোট এক্সপোর্ট ও এক-ট্যাপ ফ্ল্যাশকার্ডসহ প্রাইভেট লাইভ চ্যাট। অথবা যেকোনো প্রশ্ন নিজের Gemini / ChatGPT-এ খুলুন।'
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {renderExternalButton('gemini')}
          {renderExternalButton('chatgpt')}
        </div>
      </div>

      {/* Inline Toast Notice */}
      {handoffNotice && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl border border-emerald-300/70 dark:border-emerald-700/70 bg-emerald-50/90 dark:bg-emerald-950/60 px-3.5 py-2 text-xs font-medium text-emerald-800 dark:text-emerald-200 flex items-center gap-2"
        >
          <Check className="h-3.5 w-3.5 shrink-0" />
          <span>{handoffNotice}</span>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Desktop History Rail */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 p-3.5 min-h-[540px]">
          {renderThreadList()}
        </aside>

        {/* Mobile History Drawer */}
        {showMobileHistory && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-xs"
              onClick={() => setShowMobileHistory(false)}
            />
            <div className="relative z-10 w-72 max-w-[82vw] h-full bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 p-4 shadow-2xl">
              {renderThreadList()}
            </div>
          </div>
        )}

        {/* Chat Workspace */}
        <section className="lg:col-span-9 flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/60 overflow-hidden min-h-[540px]">
          {/* Controls Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-zinc-200 dark:border-zinc-800 px-3.5 sm:px-4 py-2.5 bg-zinc-50/70 dark:bg-zinc-900/40">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMobileHistory(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 cursor-pointer"
              >
                <History className="h-3.5 w-3.5" />
                {t('Chats', 'চ্যাট')}
                {threads.length > 0 && (
                  <span className="text-[10px] font-mono text-zinc-500">({threads.length})</span>
                )}
              </button>

              <button
                type="button"
                onClick={handleNewChat}
                className="lg:hidden inline-flex items-center gap-1 rounded-xl bg-violet-600 px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {t('New', 'নতুন')}
              </button>

              <label className="sr-only" htmlFor="personal-chat-subject">
                {t('Subject focus', 'বিষয় নির্বাচন')}
              </label>
              <select
                id="personal-chat-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {CHAT_SUBJECTS.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {lang === 'bn' ? sub.bn : sub.en}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label={t('Reply language', 'উত্তরের ভাষা')}
                className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-0.5 text-[11px] font-semibold"
              >
                {(
                  [
                    { id: 'en', label: 'EN' },
                    { id: 'bn', label: 'বাংলা' },
                    { id: 'bi', label: 'Bi' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setReplyLang(opt.id)}
                    className={`rounded-lg px-2.5 py-1 transition-colors cursor-pointer ${
                      replyLang === opt.id
                        ? 'bg-violet-600 text-white'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleHandsFreeMode}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  handsFreeMode
                    ? 'bg-rose-600 text-white hover:bg-rose-500'
                    : 'border border-violet-300/80 dark:border-violet-700/70 bg-violet-50/80 dark:bg-violet-950/40 text-violet-700 dark:text-violet-200 hover:bg-violet-100 dark:hover:bg-violet-900/60'
                }`}
              >
                {handsFreeMode ? (
                  <>
                    <MicOff className="h-3.5 w-3.5" />
                    <span>{t('End Voice Mode', 'ভয়েস মোড বন্ধ')}</span>
                  </>
                ) : (
                  <>
                    <Headphones className="h-3.5 w-3.5" />
                    <span>{t('Hands-Free Voice', 'হ্যান্ডস-ফ্রি ভয়েস')}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Hands-Free Voice-to-Voice Live Bar */}
          {handsFreeMode && (
            <div className="border-b border-violet-200/80 dark:border-violet-800/70 bg-violet-50/80 dark:bg-violet-950/35 px-3.5 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 text-xs font-semibold text-violet-900 dark:text-violet-100">
                {voicePhase === 'listening' ? (
                  <Mic className="h-4 w-4 text-rose-500 animate-pulse shrink-0" />
                ) : voicePhase === 'thinking' ? (
                  <Loader2 className="h-4 w-4 text-violet-600 animate-spin shrink-0" />
                ) : voicePhase === 'speaking' ? (
                  <Volume2 className="h-4 w-4 text-emerald-500 animate-pulse shrink-0" />
                ) : (
                  <Headphones className="h-4 w-4 text-violet-500 shrink-0" />
                )}
                <span>
                  {voicePhase === 'listening'
                    ? handsFreeVoice.interimText
                      ? `“${handsFreeVoice.interimText}”`
                      : t('Listening — speak your question…', 'শুনছি — আপনার প্রশ্ন বলুন…')
                    : voicePhase === 'thinking'
                      ? t('Preparing instant audio reply…', 'তাৎক্ষণিক অডিও উত্তর তৈরি হচ্ছে…')
                      : voicePhase === 'speaking'
                        ? t('Speaking reply — auto-listening next…', 'উত্তর শোনানো হচ্ছে — এরপর নিজেই শুনবে…')
                        : t('Ready — tap Speak to continue', 'প্রস্তুত — কথা বলতে ট্যাপ করুন')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={voiceEngine}
                  onChange={(e) => setVoiceEngine(e.target.value as 'instant' | 'studio')}
                  aria-label={t('Voice reply engine', 'ভয়েস ইঞ্জিন')}
                  className="rounded-lg border border-violet-300/70 dark:border-violet-700 bg-white dark:bg-zinc-950 px-2 py-1 text-[11px] font-medium text-zinc-800 dark:text-zinc-100"
                >
                  <option value="instant">{t('Instant Voice', 'ইনস্ট্যান্ট ভয়েস')}</option>
                  <option value="studio">{t('Natural AI Voice', 'ন্যাচারাল AI ভয়েস')}</option>
                </select>

                <button
                  type="button"
                  onClick={() => {
                    stopSpeech();
                    setVoicePhase('listening');
                    handsFreeVoice.start();
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-violet-600 hover:bg-violet-500 px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                >
                  <Mic className="h-3 w-3" />
                  {voicePhase === 'speaking'
                    ? t('Interrupt & Speak', 'থামিয়ে বলুন')
                    : t('Speak Now', 'এখন বলুন')}
                </button>
              </div>
            </div>
          )}

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto px-3.5 sm:px-5 py-4 space-y-4 max-h-[460px]">
            {!activeThread || activeThread.messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-6 space-y-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600/12 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div className="space-y-1 max-w-md">
                  <h4 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {t(
                      `Hi ${currentUser.nickname || currentUser.full_name.split(' ')[0]}, ask anything HSC`,
                      `হ্যালো ${currentUser.nickname || currentUser.full_name.split(' ')[0]}, HSC নিয়ে যা খুশি জিজ্ঞাসা করো`
                    )}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {t(
                      'Type, speak, or attach a question photo. Replies stream live and can be saved as flashcards or printed as PDF notes.',
                      'লিখুন, বলুন বা প্রশ্নের ছবি যুক্ত করুন। উত্তর লাইভ স্ট্রিম হবে—ফ্ল্যাশকার্ড হিসেবে সেভ বা PDF প্রিন্ট করা যাবে।'
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-xl text-left">
                  {STARTER_PROMPTS.map((item) => (
                    <button
                      key={item.labelEn}
                      type="button"
                      onClick={() =>
                        void sendMessage(lang === 'bn' ? item.promptBn : item.promptEn, item.subject)
                      }
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 px-3.5 py-2.5 hover:border-violet-400 dark:hover:border-violet-600 hover:bg-violet-50/40 dark:hover:bg-violet-950/25 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Sparkles className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                        <span className="truncate">{lang === 'bn' ? item.labelBn : item.labelEn}</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                        {lang === 'bn' ? item.promptBn : item.promptEn}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              activeThread.messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const isCurrentlyStreaming = streaming && msg.id === streamingMsgId;
                const previousUserPrompt = !isUser
                  ? [...activeThread.messages.slice(0, idx)]
                      .reverse()
                      .find((m) => m.role === 'user')?.text ?? ''
                  : msg.text;

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                        isUser
                          ? 'bg-violet-600 text-white rounded-br-sm'
                          : 'border border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/70 text-zinc-900 dark:text-zinc-100 rounded-bl-sm'
                      }`}
                    >
                      {isUser && msg.imagePreview && (
                        <img
                          src={msg.imagePreview}
                          alt={t('Attached question', 'যুক্ত করা প্রশ্নের ছবি')}
                          className="max-h-48 rounded-xl border border-white/20 object-contain"
                        />
                      )}

                      {isUser ? (
                        <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                      ) : msg.text ? (
                        <div>
                          <RichMathText text={msg.text} />
                          {isCurrentlyStreaming && (
                            <span
                              aria-hidden="true"
                              className="inline-block ml-1 h-4 w-1.5 align-middle rounded-sm bg-violet-500 animate-pulse"
                            />
                          )}
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse" />
                          {t('Thinking…', 'চিন্তা করছি…')}
                        </span>
                      )}
                    </div>

                    {!isCurrentlyStreaming && msg.text.trim() && (
                      <div
                        className={`mt-1.5 flex flex-wrap items-center gap-1.5 ${
                          isUser ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => void handleCopyMessage(msg)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              <span className="text-emerald-600 dark:text-emerald-400">
                                {t('Copied', 'কপি হয়েছে')}
                              </span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{t('Copy', 'কপি')}</span>
                            </>
                          )}
                        </button>

                        {!isUser && (
                          <>
                            <button
                              type="button"
                              onClick={() => handleToggleSpeak(msg)}
                              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                speakingMsgId === msg.id
                                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300'
                                  : 'text-zinc-500 hover:text-violet-600 hover:bg-violet-500/10'
                              }`}
                            >
                              {speakingMsgId === msg.id ? (
                                <>
                                  <VolumeX className="h-3 w-3" />
                                  <span>{t('Stop', 'থামান')}</span>
                                </>
                              ) : (
                                <>
                                  <Volume2 className="h-3 w-3" />
                                  <span>{t('Listen', 'শুনুন')}</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              disabled={savingCardMsgId === msg.id}
                              onClick={() =>
                                void handleSaveReplyToFlashcard(msg, previousUserPrompt)
                              }
                              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-emerald-600 hover:bg-emerald-500/10 transition-colors cursor-pointer disabled:opacity-50"
                            >
                              {savedCardMsgId === msg.id ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-500" />
                                  <span className="text-emerald-600 dark:text-emerald-400">
                                    {t('Saved', 'সেভড')}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Layers className="h-3 w-3" />
                                  <span>{t('Flashcard', 'ফ্ল্যাশকার্ড')}</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => handlePrintReply(msg, previousUserPrompt)}
                              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                            >
                              <Printer className="h-3 w-3" />
                              <span>{t('PDF', 'PDF')}</span>
                            </button>

                            {previousUserPrompt && (
                              <>
                                {renderExternalButton('gemini', {
                                  compact: true,
                                  promptText: previousUserPrompt,
                                  labelOverride: 'Gemini',
                                })}
                                {renderExternalButton('chatgpt', {
                                  compact: true,
                                  promptText: previousUserPrompt,
                                  labelOverride: 'ChatGPT',
                                })}
                              </>
                            )}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="mx-3.5 sm:mx-5 mb-2 rounded-xl border border-rose-300/70 dark:border-rose-800/70 bg-rose-50/90 dark:bg-rose-950/50 px-3.5 py-2 text-xs text-rose-700 dark:text-rose-200 flex items-center justify-between gap-2">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => setErrorMsg('')}
                className="text-rose-500 hover:text-rose-700 cursor-pointer"
                aria-label={t('Dismiss error', 'বন্ধ করুন')}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 sm:p-4 space-y-2.5"
          >
            {attachedImage && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-violet-300/70 dark:border-violet-700/70 bg-white dark:bg-zinc-950 p-1.5 pr-2.5">
                <img
                  src={attachedImage.preview}
                  alt={t('Question preview', 'প্রশ্নের প্রিভিউ')}
                  className="h-11 w-11 rounded-lg object-cover"
                />
                <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-200">
                  {t('Photo ready to solve', 'ছবি পাঠানোর জন্য প্রস্তুত')}
                </span>
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  className="rounded-lg p-1 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                  aria-label={t('Remove photo', 'ছবি সরান')}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            <div className="flex items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleSelectPhoto}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title={t('Attach question photo', 'প্রশ্নের ছবি যুক্ত করুন')}
                aria-label={t('Attach question photo', 'প্রশ্নের ছবি যুক্ত করুন')}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:border-violet-400 hover:text-violet-600 transition-colors cursor-pointer"
              >
                <ImagePlus className="h-4 w-4" />
              </button>

              <div className="relative flex-1 min-w-0">
                <textarea
                  ref={textareaRef}
                  rows={2}
                  value={draft}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    voiceBaseDraftRef.current = e.target.value;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      void sendMessage();
                    }
                  }}
                  placeholder={t(
                    'Ask any HSC question, attach a photo, or dictate by voice…',
                    'HSC-এর যেকোনো প্রশ্ন লিখুন, ছবি যুক্ত করুন বা ভয়েসে বলুন…'
                  )}
                  className="w-full resize-none rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 pl-3.5 pr-20 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <div className="absolute right-2 bottom-2 flex items-center gap-1">
                  <VoiceSearchButton
                    appLang={replyLang === 'bn' ? 'bn' : 'en'}
                    showLangChip
                    size="sm"
                    onTranscript={(spoken, isFinal) => {
                      const base = voiceBaseDraftRef.current.trim();
                      const combined = base ? `${base} ${spoken}` : spoken;
                      setDraft(combined);
                      if (isFinal) {
                        voiceBaseDraftRef.current = combined;
                      }
                    }}
                  />
                </div>
              </div>

              {streaming ? (
                <button
                  type="button"
                  onClick={handleStopStream}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span className="hidden sm:inline">{t('Stop', 'থামান')}</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!draft.trim() && !attachedImage}
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{t('Send', 'পাঠান')}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-500 dark:text-zinc-400">
              <span>
                {t(
                  'Enter to send · Shift+Enter for new line',
                  'পাঠাতে Enter · নতুন লাইনের জন্য Shift+Enter'
                )}
              </span>
              <span className="inline-flex items-center gap-1.5">
                {t('Ask in your own account:', 'নিজের অ্যাকাউন্টে:')}
                {renderExternalButton('gemini', { compact: true, labelOverride: 'Gemini' })}
                {renderExternalButton('chatgpt', { compact: true, labelOverride: 'ChatGPT' })}
              </span>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
