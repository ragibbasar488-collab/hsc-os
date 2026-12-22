import 'dotenv/config';
import {
  GoogleGenAI,
  Modality,
  ThinkingLevel,
  Type,
  type Decisions,
  type LiveServerMessage,
} from '@google/genai';
import compression from 'compression';
import crypto from 'crypto';
import dns from 'dns/promises';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import multer from 'multer';
import net from 'net';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import * as webpush from 'web-push';
import { WebSocketServer, type WebSocket } from 'ws';
import {
  CANONICAL_ORIGIN,
  buildJsonLdGraph,
  buildSsrNoscriptSummary,
  escapeHtmlText,
  getNotFoundSeoRoute,
  isPrivateNoIndexRoute,
  matchPublicSeoRoute,
} from './src/data/publicSeoCatalog.ts';
import { generateRobotsTxt, generateSitemapXml } from './src/lib/seo.ts';
import { HSC_FORMULAS, HSC_SYLLABUS_CHAPTERS } from './src/data/hscFormulas.ts';
import { HSC_PRACTICAL_PDFS } from './src/data/hscPracticalPdfs.ts';
import { isSqlConfigured } from './src/db/index.ts';
import {
  addStudyLogForUid,
  listAiNotesForUid,
  listExamAttemptsForUid,
  listSavedFormulasForUid,
  listStudyLogsForUid,
  recordExamAttemptForUid,
  saveAiNoteForUid,
  toggleSavedFormulaForUid,
} from './src/db/studyRepo.ts';
import { adminAuth, firebaseAppletConfig } from './src/lib/firebase-admin.ts';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

interface PushTargetRow {
  uid: string;
  endpoint: string;
  p256dh: string;
  auth: string;
  vapid_key?: string;
}

interface PushSubscriptionRecord extends PushTargetRow {
  user_agent: string;
  updated_at: string;
}

interface PushStore {
  publicKey: string;
  backend: 'sqlite' | 'memory';
  upsertSubscription: (record: PushSubscriptionRecord) => void;
  deleteSubscriptionForUid: (endpoint: string, uid: string) => void;
  deleteSubscriptionByEndpoint: (endpoint: string) => void;
  listSubscriptionsForUid: (uid: string) => PushTargetRow[];
  listSubscriptionsExceptUid: (uid: string) => PushTargetRow[];
  getKv: (key: string) => string | null;
  setKv: (key: string, value: string) => void;
}

const VALID_NOTIFY_KINDS = new Set(['post', 'batch', 'dm', 'notice']);
const VALID_NOTIFY_TABS = new Set(['feed', 'messages', 'notices']);

const MODULE_DIR =
  typeof import.meta.dirname === 'string'
    ? import.meta.dirname
    : path.dirname(fileURLToPath(import.meta.url));

function resolveAppPath(...segments: string[]): string {
  const fromCwd = path.resolve(process.cwd(), ...segments);
  if (fs.existsSync(fromCwd)) return fromCwd;
  const fromModule = path.resolve(MODULE_DIR, ...segments);
  if (fs.existsSync(fromModule)) return fromModule;
  return fromCwd;
}

function loadFirebaseAppletConfig(): FirebaseAppletConfig {
  return {
    projectId: process.env.GOOGLE_CLOUD_PROJECT || firebaseAppletConfig.projectId || '',
    firestoreDatabaseId: firebaseAppletConfig.firestoreDatabaseId || '(default)',
  };
}

const cachedGeminiClients = new Map<string, { apiKey: string; client: GoogleGenAI }>();

function getGeminiClient(apiVersion: 'v1beta' | 'v1alpha' = 'v1beta'): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;
  const cached = cachedGeminiClients.get(apiVersion);
  if (cached && cached.apiKey === apiKey) {
    return cached.client;
  }
  const client = new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  cachedGeminiClients.set(apiVersion, { apiKey, client });
  return client;
}

function sleepMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isTransientGeminiError(err: unknown): boolean {
  const msg = String((err as { message?: unknown })?.message ?? err ?? '');
  return /\b(429|500|502|503|504)\b|UNAVAILABLE|RESOURCE_EXHAUSTED|DEADLINE_EXCEEDED|high demand|overloaded|ECONNRESET|ETIMEDOUT|fetch failed/i.test(
    msg
  );
}

function formatFriendlyAiError(err: unknown, fallback = 'AI tutor is temporarily busy. Please try again.'): string {
  const raw = err instanceof Error ? err.message : String(err ?? '');
  if (!raw) return fallback;
  if (/API_KEY_INVALID|PERMISSION_DENIED|403|key not valid/i.test(raw)) {
    return 'AI service key needs attention in Settings > Secrets.';
  }
  if (/503|UNAVAILABLE|high demand|overloaded/i.test(raw)) {
    return 'AI servers are experiencing temporary high demand. Please retry in a few seconds.';
  }
  if (/429|RESOURCE_EXHAUSTED|quota/i.test(raw)) {
    return 'AI rate limit reached briefly. Please wait a few seconds and try again.';
  }
  if (raw.trim().startsWith('{')) {
    try {
      const parsed = JSON.parse(raw) as { error?: { message?: string } };
      if (parsed?.error?.message) return parsed.error.message;
    } catch {
      // keep fallback below
    }
  }
  return raw.length > 260 ? `${raw.slice(0, 260)}...` : raw;
}

function latexToReadableSpeech(input: string): string {
  return input
    .replace(/```[\s\S]*?```/g, ' code snippet ')
    .replace(/\$\$([\s\S]*?)\$\$/g, ' $1 ')
    .replace(/\$([^$]+)\$/g, ' $1 ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'square root of $1')
    .replace(/\\implies/g, ' implies ')
    .replace(/\\cdot/g, ' times ')
    .replace(/\\theta/g, 'theta')
    .replace(/\\pi/g, 'pi')
    .replace(/\\alpha/g, 'alpha')
    .replace(/\\beta/g, 'beta')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[*_#`~{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Fast in-memory TTL cache for repeat deterministic AI requests (formula cards, derivations, translations)
const AI_CACHE_MAX = 300;
const AI_CACHE_TTL_MS = 30 * 60 * 1000;
const aiResponseCache = new Map<string, { value: unknown; expiresAt: number }>();

function makeAiCacheKey(scope: string, payload: unknown): string {
  const raw = `${scope}:${JSON.stringify(payload)}`;
  return crypto.createHash('sha256').update(raw).digest('hex');
}

function getCachedAi<T>(key: string): T | null {
  const entry = aiResponseCache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    aiResponseCache.delete(key);
    return null;
  }
  // Refresh insertion order for lightweight LRU behavior
  aiResponseCache.delete(key);
  aiResponseCache.set(key, entry);
  return entry.value as T;
}

function setCachedAi(key: string, value: unknown, ttlMs = AI_CACHE_TTL_MS): void {
  if (aiResponseCache.size >= AI_CACHE_MAX) {
    const oldestKey = aiResponseCache.keys().next().value;
    if (oldestKey) aiResponseCache.delete(oldestKey);
  }
  aiResponseCache.set(key, { value, expiresAt: Date.now() + ttlMs });
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
    promise.then(
      (res) => {
        clearTimeout(timer);
        resolve(res);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function generateContentWithFallback(
  ai: GoogleGenAI,
  params: {
    contents: unknown;
    systemInstruction?: string;
    thinkingLevel?: ThinkingLevel;
    responseMimeType?: string;
    responseSchema?: unknown;
    preferQuality?: boolean;
    timeoutMs?: number;
  }
) {
  const attempts: Array<{ model: string; useThinking: boolean; delayMs: number }> =
    params.preferQuality
      ? [
          { model: 'gemini-helium', useThinking: true, delayMs: 0 },
          { model: 'gemini-3.5-flash-lite', useThinking: false, delayMs: 200 },
        ]
      : [
          { model: 'gemini-helium', useThinking: false, delayMs: 0 },
          { model: 'gemini-3.5-flash-lite', useThinking: false, delayMs: 180 },
        ];

  const attemptTimeout = params.timeoutMs ?? 15000;
  let lastErr: unknown;
  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await sleepMs(attempt.delayMs);
    }
    try {
      const config: Record<string, unknown> = {};
      if (params.systemInstruction) config.systemInstruction = params.systemInstruction;
      if (params.responseMimeType) config.responseMimeType = params.responseMimeType;
      if (params.responseSchema) config.responseSchema = params.responseSchema;
      if (attempt.useThinking && params.thinkingLevel) {
        config.thinkingConfig = { thinkingLevel: params.thinkingLevel };
      }

      const response = await withTimeout(
        ai.models.generateContent({
          model: attempt.model,
          contents: params.contents as Parameters<typeof ai.models.generateContent>[0]['contents'],
          config: config as Parameters<typeof ai.models.generateContent>[0]['config'],
        }),
        attemptTimeout,
        attempt.model
      );
      return { response, modelUsed: attempt.model };
    } catch (err) {
      lastErr = err;
      const errMsg = err instanceof Error ? err.message : '';
      const isTimeout = errMsg.includes('timed out');
      if (!isTimeout && !isTransientGeminiError(err)) {
        throw err;
      }
      console.warn(`Gemini attempt failed on ${attempt.model}:`, formatFriendlyAiError(err));
    }
  }
  throw lastErr;
}

function sanitizeSvgMarkup(rawSvg: string): string | null {
  const match = rawSvg.match(/<svg[\s\S]*<\/svg>/i);
  if (!match) return null;
  const cleaned = match[0]
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(['"])[\s\S]*?\1/gi, '')
    .replace(/\son[a-z]+\s*=[^\s>]+/gi, '')
    .replace(/javascript:/gi, '');
  if (!cleaned.toLowerCase().includes('xmlns=')) {
    return cleaned.replace(/<svg/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return cleaned;
}

function configureVapid(publicKey: string, privateKey: string): boolean {
  const vapidSubject = (process.env.VAPID_SUBJECT || 'mailto:ragibbasar488@gmail.com').trim();
  try {
    webpush.setVapidDetails(vapidSubject, publicKey, privateKey);
    return true;
  } catch (err) {
    console.warn('Invalid VAPID configuration, falling back to generated keys:', err instanceof Error ? err.message : 'unknown');
    return false;
  }
}

interface SqliteDbInstance {
  pragma: (sql: string) => unknown;
  exec: (sql: string) => unknown;
  prepare: (sql: string) => {
    get: (...params: unknown[]) => unknown;
    all: (...params: unknown[]) => unknown[];
    run: (...params: unknown[]) => unknown;
  };
}

type SqliteConstructor = new (filename: string) => SqliteDbInstance;

async function initPushStore(): Promise<PushStore> {
  const envPub = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const envPriv = (process.env.VAPID_PRIVATE_KEY || '').trim();

  let DatabaseCtor: SqliteConstructor | undefined;

  try {
    const mod = (await import('better-sqlite3')) as { default?: unknown };
    if (typeof mod.default === 'function') {
      DatabaseCtor = mod.default as SqliteConstructor;
    }
  } catch (err) {
    console.warn(
      'better-sqlite3 unavailable, using in-memory push store:',
      err instanceof Error ? err.message : 'unknown'
    );
  }

  const candidateDirs = [
    path.resolve(process.cwd(), 'data'),
    path.join(os.tmpdir(), 'hsc-ultimate-os-data'),
  ];

  if (DatabaseCtor) {
    for (const dataDir of candidateDirs) {
      try {
        if (!fs.existsSync(dataDir)) {
          fs.mkdirSync(dataDir, { recursive: true });
        }
        const sqlite = new DatabaseCtor(path.join(dataDir, 'push.sqlite'));
        try {
          sqlite.pragma('wal_checkpoint(TRUNCATE)');
        } catch {
          // ignore if not previously WAL
        }
        sqlite.pragma('journal_mode = DELETE');

        sqlite.exec(`
          CREATE TABLE IF NOT EXISTS kv (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
          );
          CREATE TABLE IF NOT EXISTS push_subscriptions (
            endpoint TEXT PRIMARY KEY,
            uid TEXT NOT NULL,
            p256dh TEXT NOT NULL,
            auth TEXT NOT NULL,
            user_agent TEXT DEFAULT '',
            updated_at TEXT NOT NULL
          );
          CREATE INDEX IF NOT EXISTS idx_push_uid ON push_subscriptions(uid);
        `);

        // Probe writability so root-owned or read-only mounts fall back cleanly.
        sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)').run(
          'last_boot_at',
          new Date().toISOString()
        );

        let publicKey = envPub;
        let privateKey = envPriv;

        if (!publicKey || !privateKey || !configureVapid(publicKey, privateKey)) {
          const pubRow = sqlite.prepare('SELECT value FROM kv WHERE key = ?').get('vapid_public') as
            | { value: string }
            | undefined;
          const privRow = sqlite.prepare('SELECT value FROM kv WHERE key = ?').get('vapid_private') as
            | { value: string }
            | undefined;

          if (pubRow?.value && privRow?.value && configureVapid(pubRow.value, privRow.value)) {
            publicKey = pubRow.value;
            privateKey = privRow.value;
          } else {
            const keys = webpush.generateVAPIDKeys();
            publicKey = keys.publicKey;
            privateKey = keys.privateKey;
            sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)').run('vapid_public', publicKey);
            sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)').run('vapid_private', privateKey);
            configureVapid(publicKey, privateKey);
          }
        }

        const upsertStmt = sqlite.prepare(
          `INSERT INTO push_subscriptions (endpoint, uid, p256dh, auth, user_agent, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)
           ON CONFLICT(endpoint) DO UPDATE SET
             uid = excluded.uid,
             p256dh = excluded.p256dh,
             auth = excluded.auth,
             user_agent = excluded.user_agent,
             updated_at = excluded.updated_at`
        );
        const delForUidStmt = sqlite.prepare('DELETE FROM push_subscriptions WHERE endpoint = ? AND uid = ?');
        const delByEndpointStmt = sqlite.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?');
        const listForUidStmt = sqlite.prepare('SELECT uid, endpoint, p256dh, auth FROM push_subscriptions WHERE uid = ?');
        const listExceptUidStmt = sqlite.prepare(
          'SELECT uid, endpoint, p256dh, auth FROM push_subscriptions WHERE uid != ?'
        );

        const getKvStmt = sqlite.prepare('SELECT value FROM kv WHERE key = ?');
        const setKvStmt = sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)');

        return {
          publicKey,
          backend: 'sqlite',
          upsertSubscription: (rec) => {
            upsertStmt.run(rec.endpoint, rec.uid, rec.p256dh, rec.auth, rec.user_agent, rec.updated_at);
          },
          deleteSubscriptionForUid: (endpoint, uid) => {
            delForUidStmt.run(endpoint, uid);
          },
          deleteSubscriptionByEndpoint: (endpoint) => {
            delByEndpointStmt.run(endpoint);
          },
          listSubscriptionsForUid: (uid) => listForUidStmt.all(uid) as PushTargetRow[],
          listSubscriptionsExceptUid: (uid) => listExceptUidStmt.all(uid) as PushTargetRow[],
          getKv: (key) => {
            const row = getKvStmt.get(key) as { value?: string } | undefined;
            return typeof row?.value === 'string' ? row.value : null;
          },
          setKv: (key, value) => {
            setKvStmt.run(key, value);
          },
        };
      } catch (err) {
        console.warn(
          `SQLite push store unavailable at ${dataDir}:`,
          err instanceof Error ? err.message : 'unknown'
        );
      }
    }
  }

  let publicKey = envPub;
  let privateKey = envPriv;
  if (!publicKey || !privateKey || !configureVapid(publicKey, privateKey)) {
    const keys = webpush.generateVAPIDKeys();
    publicKey = keys.publicKey;
    privateKey = keys.privateKey;
    configureVapid(publicKey, privateKey);
  }

  const memorySubs = new Map<string, PushSubscriptionRecord>();
  const memoryKv = new Map<string, string>();
  return {
    publicKey,
    backend: 'memory',
    upsertSubscription: (rec) => {
      memorySubs.set(rec.endpoint, rec);
    },
    deleteSubscriptionForUid: (endpoint, uid) => {
      const existing = memorySubs.get(endpoint);
      if (existing && existing.uid === uid) {
        memorySubs.delete(endpoint);
      }
    },
    deleteSubscriptionByEndpoint: (endpoint) => {
      memorySubs.delete(endpoint);
    },
    listSubscriptionsForUid: (uid) =>
      Array.from(memorySubs.values())
        .filter((s) => s.uid === uid)
        .map(({ uid: u, endpoint, p256dh, auth }) => ({ uid: u, endpoint, p256dh, auth })),
    listSubscriptionsExceptUid: (uid) =>
      Array.from(memorySubs.values())
        .filter((s) => s.uid !== uid)
        .map(({ uid: u, endpoint, p256dh, auth }) => ({ uid: u, endpoint, p256dh, auth })),
    getKv: (key) => memoryKv.get(key) ?? null,
    setKv: (key, value) => {
      memoryKv.set(key, value);
    },
  };
}

function createRateLimiter(windowMs: number, maxRequests: number) {
  const hits = new Map<string, number[]>();

  return (key: string): { allowed: boolean; retryAfterSec: number } => {
    const now = Date.now();
    const cutoff = now - windowMs;
    const recent = (hits.get(key) || []).filter((ts) => ts > cutoff);
    if (recent.length >= maxRequests) {
      const oldest = recent[0] || now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      hits.set(key, recent);
      return { allowed: false, retryAfterSec };
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [k, list] of hits.entries()) {
        if (list.every((ts) => ts <= cutoff)) {
          hits.delete(k);
        }
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  };
}

function cleanPushText(raw: unknown, fallback: string, maxLen: number): string {
  const sanitized = String(raw ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return (sanitized || fallback).slice(0, maxLen);
}

async function queryFirestorePushDevices(
  fbConfig: FirebaseAppletConfig,
  idToken: string,
  targetUid?: string
): Promise<PushTargetRow[]> {
  if (!fbConfig.projectId || !fbConfig.firestoreDatabaseId) return [];

  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    fbConfig.projectId
  )}/databases/${encodeURIComponent(fbConfig.firestoreDatabaseId)}/documents:runQuery`;

  const structuredQuery: Record<string, unknown> = {
    from: [{ collectionId: 'push_devices' }],
    limit: 500,
  };

  if (targetUid) {
    structuredQuery.where = {
      fieldFilter: {
        field: { fieldPath: 'uid' },
        op: 'EQUAL',
        value: { stringValue: targetUid },
      },
    };
  }

  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ structuredQuery }),
    });
    if (!resp.ok) {
      console.warn('Firestore push_devices query status:', resp.status);
      return [];
    }

    const items = (await resp.json()) as Array<{
      document?: {
        fields?: Record<string, { stringValue?: string }>;
      };
    }>;

    const results: PushTargetRow[] = [];
    for (const item of items) {
      const f = item.document?.fields;
      if (!f) continue;
      const uid = f.uid?.stringValue || '';
      const endpoint = f.endpoint?.stringValue || '';
      const p256dh = f.p256dh?.stringValue || '';
      const auth = f.auth?.stringValue || '';
      const vapid_key = f.vapid_key?.stringValue || '';
      if (uid && endpoint.startsWith('https://') && p256dh && auth) {
        results.push({ uid, endpoint, p256dh, auth, vapid_key });
      }
    }
    return results;
  } catch (err) {
    console.warn('Firestore push_devices fetch error:', err instanceof Error ? err.message : 'unknown');
    return [];
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(
    compression({
      threshold: 512,
      filter: (req, res) => {
        if (req.headers['x-no-compression'] || req.headers.upgrade) return false;
        const ct = String(res.getHeader('Content-Type') || '').toLowerCase();
        if (ct.includes('text/event-stream')) return false;
        return compression.filter(req, res);
      },
    })
  );
  app.use('/api/ai', express.json({ limit: '4mb' }));
  app.use(
    express.json({
      limit: '64kb',
      type: ['application/json', 'application/csp-report', 'application/reports+json'],
    })
  );

  const allowedCorsOrigins = new Set<string>([
    'https://localhost',
    'http://localhost',
    'capacitor://localhost',
    'https://hsc-os.ai.studio',
    CANONICAL_ORIGIN,
    ...(process.env.CORS_EXTRA_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
  ]);

  const cspViolationsLog: Array<{
    at: string;
    blockedUri: string;
    violatedDirective: string;
    documentUri: string;
    disposition: string;
  }> = [];

  const buildCspHeader = (nonce: string, hostHeader: string): string => {
    const cleanHost = hostHeader.replace(/[^a-zA-Z0-9.:[\]-]/g, '');
    const wsSelfOrigins =
      cleanHost && /^(localhost|127\.0\.0\.1|\[::1\]|[a-z0-9.-]+)(:\d+)?$/i.test(cleanHost)
        ? `ws://${cleanHost} wss://${cleanHost}`
        : '';

    const directives = [
      `default-src 'self'`,
      `base-uri 'self'`,
      `form-action 'self'`,
      `object-src 'none'`,
      `frame-ancestors 'self' https://aistudio.google.com https://*.ai.studio https://makersuite.google.com`,
      `script-src 'self' 'nonce-${nonce}' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com https://adservice.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://maps.googleapis.com https://maps.gstatic.com https://apis.google.com https://www.gstatic.com https://www.google.com`,
      `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
      `font-src 'self' data: https://fonts.gstatic.com`,
      `img-src 'self' data: blob: https://lh3.googleusercontent.com https://*.googleusercontent.com https://firebasestorage.googleapis.com https://storage.googleapis.com https://maps.gstatic.com https://maps.googleapis.com https://www.google-analytics.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://www.gstatic.com`,
      `media-src 'self' blob: data: https://firebasestorage.googleapis.com https://storage.googleapis.com https://*.googleusercontent.com`,
      `connect-src 'self' wss://hsc-os.ai.studio wss://*.run.app ${wsSelfOrigins} https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firebaseinstallations.googleapis.com https://firebase.googleapis.com https://firebasestorage.googleapis.com https://storage.googleapis.com https://www.googleapis.com https://maps.googleapis.com https://places.googleapis.com https://routes.googleapis.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://pagead2.googlesyndication.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://googleads.g.doubleclick.net https://csi.gstatic.com https://fonts.googleapis.com https://fonts.gstatic.com`.replace(/\s+/g, ' '),
      `frame-src 'self' https://*.firebaseapp.com https://accounts.google.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://fundingchoicesmessages.google.com https://www.google.com https://ep2.adtrafficquality.google`,
      `worker-src 'self' blob:`,
      `report-uri /api/security/csp-report`,
    ];
    return directives.join('; ');
  };

  app.use((req, res, next) => {
    const origin = (req.headers.origin || '').trim();
    if (
      origin &&
      (allowedCorsOrigins.has(origin) ||
        /^https:\/\/[a-z0-9-]+\.run\.app$/i.test(origin) ||
        /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin))
    ) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, Accept, X-HSC-User-Scope');
      res.setHeader('Access-Control-Max-Age', '86400');
      if (req.method === 'OPTIONS') {
        res.status(204).end();
        return;
      }
    }

    const cspNonce = crypto.randomBytes(16).toString('base64');
    res.locals.cspNonce = cspNonce;

    const isHttpsReq =
      req.secure ||
      String(req.headers['x-forwarded-proto'] || '')
        .split(',')[0]
        .trim()
        .toLowerCase() === 'https';
    if (isHttpsReq) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(self), microphone=(self), geolocation=(self), payment=(), usb=(), accelerometer=(), gyroscope=(), magnetometer=()'
    );

    const cspMode = String(process.env.CSP_MODE || 'report-only').trim().toLowerCase();
    const cspHeaderName =
      cspMode === 'enforce'
        ? 'Content-Security-Policy'
        : 'Content-Security-Policy-Report-Only';
    res.setHeader(cspHeaderName, buildCspHeader(cspNonce, String(req.headers.host || '')));

    if (req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'private, no-store');
    } else if (/^\/assets\/.*\.(js|css|woff2?|ttf)$/i.test(req.path)) {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    } else if (/\.(webp|png|jpe?g|svg|ico|gif|avif)$/i.test(req.path)) {
      res.setHeader('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=86400');
    }
    next();
  });

  // Canonical URL 301 Normalization (trailing slash removal & lowercase paths for public SEO URLs)
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const rawPath = req.path || '/';
    if (
      rawPath === '/' ||
      rawPath.startsWith('/api/') ||
      rawPath.startsWith('/assets/') ||
      rawPath.startsWith('/ws/') ||
      rawPath.startsWith('/@') ||
      rawPath.startsWith('/__') ||
      rawPath.startsWith('/src/') ||
      rawPath.startsWith('/node_modules/') ||
      rawPath.startsWith('/.well-known/') ||
      path.extname(rawPath) !== ''
    ) {
      next();
      return;
    }

    let targetPath = rawPath.toLowerCase();
    if (targetPath.length > 1 && targetPath.endsWith('/')) {
      targetPath = targetPath.slice(0, -1);
    }

    if (targetPath !== rawPath) {
      const qIdx = req.originalUrl.indexOf('?');
      const querySuffix = qIdx >= 0 ? req.originalUrl.slice(qIdx) : '';
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.redirect(301, `${targetPath}${querySuffix}`);
      return;
    }
    next();
  });

  app.get(['/api/health', '/healthz'], (_req, res) => {
    res.status(200).json({ ok: true, sqlConfigured: isSqlConfigured() });
  });

  const fbConfig = loadFirebaseAppletConfig();
  const pushStore = await initPushStore();
  const vapidPublicKey = pushStore.publicKey;

  const vapidKeyLimiter = createRateLimiter(60_000, 60);
  const subLimiter = createRateLimiter(60_000, 20);
  const notifyLimiter = createRateLimiter(60_000, 30);
  const sqlLimiter = createRateLimiter(60_000, 60);
  const aiLimiter = createRateLimiter(60_000, 20);
  const fileUploadLimiter = createRateLimiter(60_000, 25);
  const boardResultLimiter = createRateLimiter(60_000, 30);

  const clientIp = (req: Request): string =>
    (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 80);

  const initStudentFileDir = (): string => {
    const candidates = [
      resolveAppPath('data', 'student-files'),
      path.join(os.tmpdir(), 'hsc-os-student-files'),
    ];
    for (const dir of candidates) {
      try {
        fs.mkdirSync(dir, { recursive: true });
        const probe = path.join(dir, `.probe_${process.pid}`);
        fs.writeFileSync(probe, 'ok');
        fs.unlinkSync(probe);
        return dir;
      } catch {
        // try fallback tmpdir
      }
    }
    return path.join(os.tmpdir(), 'hsc-os-student-files');
  };

  const studentFilesDir = initStudentFileDir();
  const MAX_CHAT_FILE_BYTES = 15 * 1024 * 1024;
  const ALLOWED_STUDENT_EXT_TO_MIME: Record<string, string> = {
    pdf: 'application/pdf',
    doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ppt: 'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    txt: 'text/plain; charset=utf-8',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
  };
  const studentFileMulter = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_CHAT_FILE_BYTES },
  });

  const verifyRawIdToken = async (
    token: string
  ): Promise<{ uid: string; email: string; name: string; token: string } | null> => {
    if (!adminAuth || !token || token.length > 4096) return null;
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      if (!decoded.uid || decoded.email_verified !== true) return null;
      return {
        uid: decoded.uid,
        email: typeof decoded.email === 'string' ? decoded.email : '',
        name: typeof decoded.name === 'string' ? decoded.name : '',
        token,
      };
    } catch {
      return null;
    }
  };

  const verifyBearerAuth = async (
    req: Request
  ): Promise<{ uid: string; email: string; name: string; token: string } | null> => {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    return verifyRawIdToken(match[1].trim());
  };

  const isPermanentFounderEmail = (email: string): boolean =>
    email.trim().toLowerCase() === 'ragibbasar488@gmail.com';

  const hasAdminDoc = async (authCtx: { uid: string; token: string }): Promise<boolean> => {
    if (!fbConfig.projectId || !fbConfig.firestoreDatabaseId) return false;
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        fbConfig.projectId
      )}/databases/${encodeURIComponent(fbConfig.firestoreDatabaseId)}/documents/admins/${encodeURIComponent(
        authCtx.uid
      )}`;
      const resp = await fetch(url, {
        headers: { Authorization: `Bearer ${authCtx.token}` },
      });
      return resp.ok;
    } catch {
      return false;
    }
  };

  interface CallerFirestoreContext {
    exists: boolean;
    isApproved: boolean;
    isAdmin: boolean;
    gender: 'male' | 'female' | '';
    genderVerifiedStatus: 'unverified' | 'pending' | 'verified' | 'flagged';
  }

  const fetchCallerFirestoreContext = async (authCtx: {
    uid: string;
    email: string;
    token: string;
  }): Promise<CallerFirestoreContext> => {
    const permanentAdmin = isPermanentFounderEmail(authCtx.email);
    const fallback: CallerFirestoreContext = {
      exists: false,
      isApproved: permanentAdmin,
      isAdmin: permanentAdmin,
      gender: '',
      genderVerifiedStatus: 'unverified',
    };
    if (!fbConfig.projectId || !fbConfig.firestoreDatabaseId) return fallback;
    try {
      const profileUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        fbConfig.projectId
      )}/databases/${encodeURIComponent(fbConfig.firestoreDatabaseId)}/documents/profiles/${encodeURIComponent(
        authCtx.uid
      )}`;
      const [profileResp, adminDocFlag] = await Promise.all([
        fetch(profileUrl, {
          headers: { Authorization: `Bearer ${authCtx.token}` },
        }),
        permanentAdmin ? Promise.resolve(true) : hasAdminDoc(authCtx),
      ]);
      if (!profileResp.ok) return fallback;
      const docJson = (await profileResp.json()) as {
        fields?: Record<string, { stringValue?: string; booleanValue?: boolean }>;
      };
      const fields = docJson.fields || {};
      const status = fields.status?.stringValue || '';
      const rawGender = fields.gender?.stringValue || '';
      const gender: 'male' | 'female' | '' =
        rawGender === 'male' || rawGender === 'female' ? rawGender : '';
      const rawVerified = fields.gender_verified_status?.stringValue || 'unverified';
      const genderVerifiedStatus: CallerFirestoreContext['genderVerifiedStatus'] =
        rawVerified === 'pending' || rawVerified === 'verified' || rawVerified === 'flagged'
          ? rawVerified
          : 'unverified';
      const effectiveAdmin =
        permanentAdmin || (adminDocFlag && status === 'approved');
      return {
        exists: true,
        isApproved: status === 'approved' || permanentAdmin,
        isAdmin: effectiveAdmin,
        gender,
        genderVerifiedStatus,
      };
    } catch {
      return fallback;
    }
  };

  const isCallerAdmin = async (authCtx: { uid: string; email: string; token: string }): Promise<boolean> => {
    if (isPermanentFounderEmail(authCtx.email)) return true;
    const ctx = await fetchCallerFirestoreContext(authCtx);
    return ctx.isAdmin;
  };

  const verifyFirestoreDmThreadMembership = async (
    authCtx: { uid: string; token: string },
    threadId: string
  ): Promise<boolean> => {
    if (!/^[a-zA-Z0-9_-]{1,128}__[a-zA-Z0-9_-]{1,128}$/.test(threadId)) {
      return false;
    }
    const parts = threadId.split('__');
    if (parts.length !== 2 || parts[0] === parts[1]) {
      return false;
    }
    if (!fbConfig.projectId || !fbConfig.firestoreDatabaseId) {
      return false;
    }
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
        fbConfig.projectId
      )}/databases/${encodeURIComponent(fbConfig.firestoreDatabaseId)}/documents/dm_threads/${encodeURIComponent(
        threadId
      )}`;
      const resp = await fetch(url, {
        headers: { Authorization: `Bearer ${authCtx.token}` },
      });
      if (!resp.ok) return false;
      const docJson = (await resp.json()) as {
        fields?: {
          participants?: {
            arrayValue?: {
              values?: Array<{ stringValue?: string }>;
            };
          };
        };
      };
      const rawValues = docJson.fields?.participants?.arrayValue?.values || [];
      const participants = rawValues
        .map((v) => String(v.stringValue || '').trim())
        .filter((v) => /^[a-zA-Z0-9_-]{1,128}$/.test(v));
      if (participants.length !== 2 || participants[0] === participants[1]) {
        return false;
      }
      const canonicalThreadId = [...participants].sort().join('__');
      if (canonicalThreadId !== threadId) {
        return false;
      }
      return participants.includes(authCtx.uid);
    } catch {
      return false;
    }
  };

  const isSafeUploadedMagicBytes = (ext: string, buf: Buffer): boolean => {
    if (!buf || buf.length === 0) return false;
    if (ext === 'pdf') {
      return buf.subarray(0, 5).toString('ascii') === '%PDF-';
    }
    if (ext === 'png') {
      return (
        buf.length >= 8 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a
      );
    }
    if (ext === 'jpg' || ext === 'jpeg') {
      return buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    }
    if (ext === 'webp') {
      return (
        buf.length >= 12 &&
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP'
      );
    }
    if (ext === 'docx' || ext === 'pptx' || ext === 'xlsx') {
      return (
        buf.length >= 4 &&
        buf[0] === 0x50 &&
        buf[1] === 0x4b &&
        ((buf[2] === 0x03 && buf[3] === 0x04) || (buf[2] === 0x05 && buf[3] === 0x06))
      );
    }
    if (ext === 'doc' || ext === 'ppt' || ext === 'xls') {
      return (
        buf.length >= 8 &&
        buf[0] === 0xd0 &&
        buf[1] === 0xcf &&
        buf[2] === 0x11 &&
        buf[3] === 0xe0 &&
        buf[4] === 0xa1 &&
        buf[5] === 0xb1 &&
        buf[6] === 0x1a &&
        buf[7] === 0xe1
      );
    }
    if (ext === 'txt') {
      const sample = buf.subarray(0, Math.min(buf.length, 4096));
      if (sample.includes(0x00)) return false;
      const headText = sample.toString('utf8');
      if (/<(script|svg|html|iframe|object|embed)\b|<!doctype\s+html/i.test(headText)) {
        return false;
      }
      return true;
    }
    return false;
  };

  app.get('/api/push/vapid-key', (req, res) => {
    const rate = vapidKeyLimiter(`vapid:${clientIp(req)}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ error: 'Too many requests. Please slow down.' });
      return;
    }
    res.json({ publicKey: vapidPublicKey });
  });

  app.post('/api/push/subscribe', async (req, res) => {
    const ipLimit = subLimiter(`sub_ip:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many push registration requests.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const sub = req.body?.subscription as
      | { endpoint?: string; keys?: { p256dh?: string; auth?: string } }
      | undefined;
    const endpoint = String(sub?.endpoint || '').trim();
    const p256dh = String(sub?.keys?.p256dh || '').trim();
    const auth = String(sub?.keys?.auth || '').trim();

    if (
      !endpoint.startsWith('https://') ||
      endpoint.length > 2048 ||
      !/^[A-Za-z0-9\-_=]+$/.test(p256dh) ||
      p256dh.length < 10 ||
      p256dh.length > 512 ||
      !/^[A-Za-z0-9\-_=]+$/.test(auth) ||
      auth.length < 4 ||
      auth.length > 256
    ) {
      res.status(400).json({ error: 'Invalid Web Push subscription payload.' });
      return;
    }

    pushStore.upsertSubscription({
      endpoint,
      uid: authCtx.uid,
      p256dh,
      auth,
      user_agent: cleanPushText(req.headers['user-agent'], '', 200),
      updated_at: new Date().toISOString(),
    });

    res.json({ ok: true });
  });

  app.post('/api/push/unsubscribe', async (req, res) => {
    const ipLimit = subLimiter(`unsub_ip:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const endpoint = String(req.body?.endpoint || '').trim();
    if (endpoint && endpoint.length <= 2048) {
      pushStore.deleteSubscriptionForUid(endpoint, authCtx.uid);
    }
    res.json({ ok: true });
  });

  const dispatchWebPushToRows = async (
    rows: PushTargetRow[],
    payloadObj: { title: string; body: string; tag: string; tab: string; peerId: string; url: string }
  ) => {
    if (rows.length === 0) {
      return { delivered: 0, attempted: 0, errors: [] as string[] };
    }

    const payload = JSON.stringify(payloadObj);
    let delivered = 0;
    const errors: string[] = [];

    await Promise.allSettled(
      rows.map(async (row) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: row.endpoint,
              keys: { p256dh: row.p256dh, auth: row.auth },
            },
            payload,
            { TTL: 86400, urgency: 'high' }
          );
          delivered += 1;
        } catch (err: unknown) {
          const wpErr = err as { statusCode?: number; message?: string };
          const statusCode = wpErr?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            pushStore.deleteSubscriptionByEndpoint(row.endpoint);
          }
          const detail = `${statusCode || 'ERR'}: ${wpErr?.message || 'Push send failed'}`;
          errors.push(detail.slice(0, 120));
        }
      })
    );

    return { delivered, attempted: rows.length, errors };
  };

  app.post('/api/push/test', async (req, res) => {
    const ipLimit = subLimiter(`test_ip:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many test push requests.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const localRows = pushStore.listSubscriptionsForUid(authCtx.uid);
    const cloudRows = await queryFirestorePushDevices(fbConfig, authCtx.token, authCtx.uid);

    const byEndpoint = new Map<string, PushTargetRow>();
    for (const r of [...cloudRows, ...localRows]) {
      if (r.vapid_key && r.vapid_key !== vapidPublicKey) continue;
      byEndpoint.set(r.endpoint, r);
    }

    const result = await dispatchWebPushToRows(Array.from(byEndpoint.values()), {
      title: 'HSC ULTIMATE OS Alerts Ready',
      body: 'Background study and message notifications are connected to this device.',
      tag: `hsc_os_test_${Date.now()}`,
      tab: 'feed',
      peerId: '',
      url: '/',
    });

    res.json(result);
  });

  app.post('/api/push/notify', async (req, res) => {
    const ipLimit = notifyLimiter(`notify_ip:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Notification rate limit exceeded.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const callerCtx = await fetchCallerFirestoreContext(authCtx);
    if (!callerCtx.isApproved && !callerCtx.isAdmin) {
      res.status(403).json({ error: 'Approved account required to trigger notifications.' });
      return;
    }

    const uidLimit = notifyLimiter(`notify_uid:${authCtx.uid}`);
    if (!uidLimit.allowed) {
      res.setHeader('Retry-After', String(uidLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many notifications sent in a short window.' });
      return;
    }

    const rawKind = String(req.body?.kind || 'post').trim();
    const kind = VALID_NOTIFY_KINDS.has(rawKind) ? rawKind : 'post';
    if (kind === 'notice' && !callerCtx.isAdmin) {
      res.status(403).json({ error: 'Admin permission required to broadcast official notices.' });
      return;
    }

    const rawRecipient = String(req.body?.recipientUid || '').trim();
    const recipientUid = /^[a-zA-Z0-9_-]{1,128}$/.test(rawRecipient) ? rawRecipient : '';
    if (kind === 'dm' && !recipientUid) {
      res.status(400).json({ error: 'Valid recipientUid is required for DM notifications.' });
      return;
    }

    const rawTab = String(req.body?.tab || 'feed').trim();
    const tab = VALID_NOTIFY_TABS.has(rawTab) ? rawTab : 'feed';

    const title = cleanPushText(req.body?.title, 'HSC ULTIMATE OS', 140);
    const body = cleanPushText(req.body?.body, 'New activity in HSC ULTIMATE OS.', 240);
    const tag = cleanPushText(req.body?.tag, `hsc_os_${Date.now()}`, 120).replace(
      /[^a-zA-Z0-9._-]/g,
      '_'
    );
    const rawPeerId = String(req.body?.peerId || '').trim();
    const peerId = /^[a-zA-Z0-9_-]{1,128}$/.test(rawPeerId) ? rawPeerId : '';

    const targetUidFilter = kind === 'dm' ? recipientUid : undefined;

    const localRows = targetUidFilter
      ? pushStore.listSubscriptionsForUid(targetUidFilter)
      : pushStore.listSubscriptionsExceptUid(authCtx.uid);

    const cloudRows = await queryFirestorePushDevices(fbConfig, authCtx.token, targetUidFilter);

    const byEndpoint = new Map<string, PushTargetRow>();
    for (const r of [...cloudRows, ...localRows]) {
      if (!targetUidFilter && r.uid === authCtx.uid) continue;
      if (r.vapid_key && r.vapid_key !== vapidPublicKey) continue;
      byEndpoint.set(r.endpoint, r);
    }

    const result = await dispatchWebPushToRows(Array.from(byEndpoint.values()), {
      title,
      body,
      tag,
      tab,
      peerId,
      url: '/',
    });

    res.json(result);
  });

  // ---------------------------------------------------------------------------
  // Support Us — Hidden-Number bKash / Nagad Hosted Payment Link Routing
  // ---------------------------------------------------------------------------
  const DEFAULT_SERVER_PAYOUT_WALLET = '01864434505';
  const supportLimiter = createRateLimiter(60_000, 30);

  const maskWalletNumber = (raw: string): string => {
    const digits = raw.replace(/\s+/g, '').trim();
    if (!digits) return '';
    if (digits.length <= 6) return '••••';
    return `${digits.slice(0, 3)}••••${digits.slice(-4)}`;
  };

  const getServerPayoutNumbers = (): {
    bkashNumber: string;
    nagadNumber: string;
    hostedBkashUrl: string;
    hostedNagadUrl: string;
  } => {
    const envBkash = (process.env.SUPPORT_BKASH_NUMBER || '').trim();
    const envNagad = (process.env.SUPPORT_NAGAD_NUMBER || '').trim();
    const kvBkash = pushStore.getKv('support_bkash_number');
    const kvNagad = pushStore.getKv('support_nagad_number');
    const kvHostedBkash = pushStore.getKv('support_hosted_bkash_url') || '';
    const kvHostedNagad = pushStore.getKv('support_hosted_nagad_url') || '';
    return {
      bkashNumber: envBkash || (kvBkash !== null ? kvBkash : DEFAULT_SERVER_PAYOUT_WALLET),
      nagadNumber: envNagad || (kvNagad !== null ? kvNagad : DEFAULT_SERVER_PAYOUT_WALLET),
      hostedBkashUrl: kvHostedBkash.startsWith('https://') ? kvHostedBkash : '',
      hostedNagadUrl: kvHostedNagad.startsWith('https://') ? kvHostedNagad : '',
    };
  };

  app.get('/api/support/status', async (req, res) => {
    const ipLimit = supportLimiter(`sup_status:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const { bkashNumber, nagadNumber, hostedBkashUrl, hostedNagadUrl } = getServerPayoutNumbers();
    res.json({
      bkashConfigured: Boolean(bkashNumber),
      nagadConfigured: Boolean(nagadNumber),
      bkashMasked: maskWalletNumber(bkashNumber),
      nagadMasked: maskWalletNumber(nagadNumber),
      hostedBkashReady: Boolean(hostedBkashUrl),
      hostedNagadReady: Boolean(hostedNagadUrl),
      numberHidden: true,
    });
  });

  app.post('/api/support/admin/payout', async (req, res) => {
    const ipLimit = supportLimiter(`sup_admin:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!(await isCallerAdmin(authCtx))) {
      res.status(403).json({ error: 'Admin permission required.' });
      return;
    }
    const bkashRaw = cleanPushText(req.body?.bkashNumber, '', 32);
    const nagadRaw = cleanPushText(req.body?.nagadNumber, '', 32);
    const hostedBkashUrl = cleanPushText(req.body?.hostedBkashUrl, '', 512);
    const hostedNagadUrl = cleanPushText(req.body?.hostedNagadUrl, '', 512);
    const adsenseClientId = cleanPushText(req.body?.adsenseClientId, '', 64);
    const adFeedUrl = cleanPushText(req.body?.adFeedUrl, '', 512);

    if (bkashRaw && !/^[0-9+\-\s]{6,20}$/.test(bkashRaw)) {
      res.status(400).json({ error: 'Invalid bKash number format.' });
      return;
    }
    if (nagadRaw && !/^[0-9+\-\s]{6,20}$/.test(nagadRaw)) {
      res.status(400).json({ error: 'Invalid Nagad number format.' });
      return;
    }
    if (hostedBkashUrl && !hostedBkashUrl.startsWith('https://')) {
      res.status(400).json({ error: 'Hosted bKash link must start with https://.' });
      return;
    }
    if (hostedNagadUrl && !hostedNagadUrl.startsWith('https://')) {
      res.status(400).json({ error: 'Hosted Nagad link must start with https://.' });
      return;
    }
    if (adFeedUrl && !isSafePublicHttpsFeedUrl(adFeedUrl)) {
      res.status(400).json({ error: 'Remote Ad Feed URL must be a public https:// URL.' });
      return;
    }
    if (typeof req.body?.bkashNumber === 'string') {
      pushStore.setKv('support_bkash_number', bkashRaw);
    }
    if (typeof req.body?.nagadNumber === 'string') {
      pushStore.setKv('support_nagad_number', nagadRaw);
    }
    if (typeof req.body?.hostedBkashUrl === 'string') {
      pushStore.setKv('support_hosted_bkash_url', hostedBkashUrl);
    }
    if (typeof req.body?.hostedNagadUrl === 'string') {
      pushStore.setKv('support_hosted_nagad_url', hostedNagadUrl);
    }
    if (typeof req.body?.adsenseClientId === 'string') {
      pushStore.setKv('adsense_client_id', adsenseClientId);
    }
    if (typeof req.body?.adFeedUrl === 'string') {
      pushStore.setKv('ads_remote_feed_url', adFeedUrl);
      remoteFeedCache = null;
    }
    const next = getServerPayoutNumbers();
    res.json({
      ok: true,
      bkashMasked: maskWalletNumber(next.bkashNumber),
      nagadMasked: maskWalletNumber(next.nagadNumber),
      hostedBkashReady: Boolean(next.hostedBkashUrl),
      hostedNagadReady: Boolean(next.hostedNagadUrl),
    });
  });

  function isPrivateOrReservedIp(ip: string): boolean {
    const clean = ip.replace(/^::ffff:/i, '').toLowerCase();
    if (!net.isIP(clean)) return true;
    if (clean === '::1' || clean === '::') return true;
    if (/^(fe80|fc|fd)/i.test(clean)) return true;
    const parts = clean.split('.').map((n) => Number(n));
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
      return false; // valid non-reserved public IPv6
    }
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }

  function isSafePublicHttpsFeedUrl(raw: string): boolean {
    try {
      const u = new URL(raw);
      if (u.protocol !== 'https:') return false;
      if (u.username || u.password) return false;
      const host = u.hostname.toLowerCase();
      if (
        !host ||
        host === 'localhost' ||
        host === '0.0.0.0' ||
        host.endsWith('.local') ||
        host.endsWith('.internal') ||
        host.includes(':')
      ) {
        return false;
      }
      if (net.isIP(host)) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  async function validateFeedUrlDnsAndFetch(
    rawUrl: string,
    signal: AbortSignal,
    maxRedirects = 2
  ): Promise<{ response: globalThis.Response; finalHost: string }> {
    let currentUrl = rawUrl;
    for (let hop = 0; hop <= maxRedirects; hop += 1) {
      if (!isSafePublicHttpsFeedUrl(currentUrl)) {
        throw new Error('Blocked unsafe remote feed destination.');
      }
      const parsed = new URL(currentUrl);
      const records = await dns.lookup(parsed.hostname, { all: true });
      if (!records.length || records.some((r) => isPrivateOrReservedIp(r.address))) {
        throw new Error('Blocked private or internal network destination.');
      }
      const upstream = await fetch(currentUrl, {
        signal,
        redirect: 'manual',
        headers: { Accept: 'application/json' },
      });
      if (upstream.status >= 300 && upstream.status < 400) {
        const location = upstream.headers.get('location') || '';
        if (!location || hop === maxRedirects) {
          throw new Error('Upstream redirect not permitted.');
        }
        currentUrl = new URL(location, parsed).toString();
        continue;
      }
      return { response: upstream, finalHost: parsed.hostname };
    }
    throw new Error('Exceeded maximum safe redirects.');
  }

  let remoteFeedCache: {
    url: string;
    fetchedAt: number;
    ads: Array<Record<string, unknown>>;
    sourceHost: string;
  } | null = null;

  app.get('/api/ads/remote-feed', async (req, res) => {
    const ipLimit = supportLimiter(`ads_feed:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const queryUrl = typeof req.query.url === 'string' ? req.query.url.trim() : '';
    let targetUrl = (pushStore.getKv('ads_remote_feed_url') || '').trim();
    if (queryUrl) {
      if (!(await isCallerAdmin(authCtx))) {
        res.status(403).json({ error: 'Only admin can test custom feed URLs.' });
        return;
      }
      targetUrl = queryUrl;
    }

    if (!targetUrl) {
      res.json({ ads: [], syncedAt: new Date().toISOString(), sourceHost: '' });
      return;
    }
    if (!isSafePublicHttpsFeedUrl(targetUrl)) {
      res.status(400).json({ error: 'Remote Ad Feed URL must be a public https:// endpoint.' });
      return;
    }

    const forceRefresh = req.query.refresh === '1';
    if (
      !forceRefresh &&
      remoteFeedCache &&
      remoteFeedCache.url === targetUrl &&
      Date.now() - remoteFeedCache.fetchedAt < 90_000
    ) {
      res.json({
        ads: remoteFeedCache.ads,
        syncedAt: new Date(remoteFeedCache.fetchedAt).toISOString(),
        sourceHost: remoteFeedCache.sourceHost,
      });
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const { response: upstream, finalHost } = await validateFeedUrlDnsAndFetch(
        targetUrl,
        controller.signal
      );
      if (!upstream.ok) {
        res.status(502).json({ error: `Remote ad feed responded with HTTP ${upstream.status}.` });
        return;
      }
      const raw = (await upstream.json()) as unknown;
      const rawItems = Array.isArray(raw)
        ? raw
        : raw && typeof raw === 'object' && Array.isArray((raw as { ads?: unknown[] }).ads)
          ? (raw as { ads: unknown[] }).ads
          : [];

      const validPlacements = new Set(['feed', 'rail', 'games', 'formulas', 'interstitial']);
      const validCategories = new Set(['Sponsor', 'Affiliate', 'Course', 'Video Spotlight']);
      const now = new Date().toISOString();
      const normalized: Array<Record<string, unknown>> = [];

      for (let idx = 0; idx < Math.min(rawItems.length, 20); idx += 1) {
        const item = rawItems[idx];
        if (!item || typeof item !== 'object') continue;
        const r = item as Record<string, unknown>;
        const sponsorName = cleanPushText(r.sponsor_name ?? r.sponsor, '', 80);
        const title = cleanPushText(r.title, '', 140);
        const description = cleanPushText(r.description, '', 320);
        const ctaUrl = cleanPushText(r.cta_url ?? r.url, '', 1024);
        const videoUrl = cleanPushText(r.video_url, '', 512);
        if (!sponsorName || !title || !description || !ctaUrl.startsWith('https://')) continue;
        const rawPlacement = String(r.placement || 'feed');
        const rawCategory = String(r.category || 'Sponsor');
        const idSlug = cleanPushText(r.id, `${idx}`, 48).replace(/[^a-zA-Z0-9_-]/g, '_');

        normalized.push({
          id: `remote_${idSlug}`,
          sponsor_name: sponsorName,
          title,
          description,
          cta_label: cleanPushText(r.cta_label, 'Learn More', 40),
          cta_url: ctaUrl,
          video_url: videoUrl.startsWith('https://') ? videoUrl : '',
          placement: validPlacements.has(rawPlacement) ? rawPlacement : 'feed',
          category: validCategories.has(rawCategory) ? rawCategory : 'Sponsor',
          price_badge: cleanPushText(r.price_badge, '', 40),
          active: r.active !== false,
          impressions: 0,
          clicks: 0,
          estimated_cpm_bdt: Math.max(0, Math.min(100000, Number(r.estimated_cpm_bdt || 0) || 0)),
          created_by: 'remote_sync',
          created_at: now,
          updated_at: now,
        });
      }

      remoteFeedCache = {
        url: targetUrl,
        fetchedAt: Date.now(),
        ads: normalized,
        sourceHost: finalHost,
      };
      res.json({
        ads: normalized,
        syncedAt: now,
        sourceHost: finalHost,
      });
    } catch (err) {
      console.error('Remote ad feed sync error:', err instanceof Error ? err.message : 'unknown');
      res.status(502).json({
        error: 'Failed to sync remote ad feed safely.',
      });
    } finally {
      clearTimeout(timeout);
    }
  });

  app.post('/api/support/initiate', async (req, res) => {
    const ipLimit = supportLimiter(`sup_init:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many payment requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const method = req.body?.method === 'Nagad' ? 'Nagad' : 'bKash';
    const amountBdt = Math.max(1, Math.min(500_000, Math.round(Number(req.body?.amountBdt || 0))));
    const referenceCode = cleanPushText(req.body?.referenceCode, `SUP-${Date.now().toString(36).toUpperCase()}`, 24);
    const { bkashNumber, nagadNumber, hostedBkashUrl, hostedNagadUrl } = getServerPayoutNumbers();
    const targetWallet = method === 'Nagad' ? nagadNumber : bkashNumber;
    const maskedDestination = maskWalletNumber(targetWallet);
    const configuredUrl = method === 'Nagad' ? hostedNagadUrl : hostedBkashUrl;
    const reqUrl = cleanPushText(req.body?.hostedUrl, '', 512);
    const checkoutUrl =
      configuredUrl || (reqUrl.startsWith('https://') ? reqUrl : '');

    if (!targetWallet && !checkoutUrl) {
      res.status(400).json({ error: `${method} receiving channel is not configured yet.` });
      return;
    }

    res.json({
      mode: checkoutUrl ? 'hosted_link' : 'verified_request',
      checkoutUrl: checkoutUrl || null,
      maskedDestination: maskedDestination || '018••••4505',
      referenceCode,
      amountBdt,
      message: checkoutUrl
        ? 'Hosted payment page ready. Complete payment in the hosted link, then submit your TrxID below for confirmation.'
        : 'Support request logged securely. The receiving number stays masked; submit your TrxID for confirmation.',
    });
  });

  // ---------------------------------------------------------------------------
  // Cloud SQL (PostgreSQL) — Student Study Analytics, Saved Formulas & Exams
  // ---------------------------------------------------------------------------
  app.get('/api/study/summary', async (req, res) => {
    const ipLimit = sqlLimiter(`sql_get:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isSqlConfigured()) {
      res.json({
        sqlConfigured: false,
        savedFormulas: [],
        examAttempts: [],
        studyLogs: [],
        aiNotes: [],
      });
      return;
    }
    try {
      const [savedFormulas, examAttempts, studyLogs, aiNotes] = await Promise.all([
        listSavedFormulasForUid(authCtx.uid, authCtx.email),
        listExamAttemptsForUid(authCtx.uid, authCtx.email),
        listStudyLogsForUid(authCtx.uid, authCtx.email),
        listAiNotesForUid(authCtx.uid, authCtx.email),
      ]);
      res.json({
        sqlConfigured: true,
        savedFormulas,
        examAttempts,
        studyLogs,
        aiNotes,
      });
    } catch (err) {
      console.error('SQL study summary read error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        error: 'Unable to load Cloud SQL study data.',
      });
    }
  });

  app.post('/api/study/formulas/toggle', async (req, res) => {
    const ipLimit = sqlLimiter(`sql_post:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isSqlConfigured()) {
      res.status(503).json({ error: 'Cloud SQL database is not configured in this environment.' });
      return;
    }
    const formulaId = cleanPushText(req.body?.formulaId, '', 120);
    const subject = cleanPushText(req.body?.subject, 'General', 80);
    const title = cleanPushText(req.body?.title, '', 200);
    const note = cleanPushText(req.body?.note, '', 400);
    if (!formulaId || !title) {
      res.status(400).json({ error: 'formulaId and title are required.' });
      return;
    }
    try {
      const result = await toggleSavedFormulaForUid(authCtx.uid, authCtx.email, {
        formulaId,
        subject,
        title,
        note,
      });
      res.json(result);
    } catch (err) {
      console.error('SQL toggle formula error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        error: 'Failed to toggle saved formula.',
      });
    }
  });

  app.post('/api/study/exams', async (req, res) => {
    const ipLimit = sqlLimiter(`sql_post:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isSqlConfigured()) {
      res.status(503).json({ error: 'Cloud SQL database is not configured in this environment.' });
      return;
    }
    const subject = cleanPushText(req.body?.subject, 'HSC Mixed', 80);
    const stream = cleanPushText(req.body?.stream, 'Science', 60);
    const totalQuestions = Math.max(1, Math.min(200, Math.round(Number(req.body?.totalQuestions || 0))));
    const correctCount = Math.max(0, Math.min(totalQuestions, Math.round(Number(req.body?.correctCount || 0))));
    const scorePercent = Math.max(0, Math.min(100, Math.round(Number(req.body?.scorePercent || 0))));
    const durationSec = Math.max(1, Math.min(14_400, Math.round(Number(req.body?.durationSec || 1))));
    try {
      const record = await recordExamAttemptForUid(authCtx.uid, authCtx.email, {
        subject,
        stream,
        totalQuestions,
        correctCount,
        scorePercent,
        durationSec,
      });
      res.json({ record });
    } catch (err) {
      console.error('SQL exam record error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        error: 'Failed to record mock exam attempt.',
      });
    }
  });

  app.post('/api/study/logs', async (req, res) => {
    const ipLimit = sqlLimiter(`sql_post:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many requests.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!isSqlConfigured()) {
      res.status(503).json({ error: 'Cloud SQL database is not configured in this environment.' });
      return;
    }
    const subject = cleanPushText(req.body?.subject, 'General', 80);
    const topic = cleanPushText(req.body?.topic, 'Focus Study Block', 160);
    const minutes = Math.max(1, Math.min(600, Math.round(Number(req.body?.minutes || 25))));
    const studyDate = cleanPushText(req.body?.studyDate, new Date().toISOString().slice(0, 10), 24);
    try {
      const record = await addStudyLogForUid(authCtx.uid, authCtx.email, {
        subject,
        topic,
        minutes,
        studyDate,
      });
      res.json({ record });
    } catch (err) {
      console.error('SQL study log error:', err instanceof Error ? err.message : 'unknown');
      res.status(500).json({
        error: 'Failed to save study log.',
      });
    }
  });

  // ---------------------------------------------------------------------------
  // Server-Side Gemini AI Study Studio (Free/Standard Models Only)
  // ---------------------------------------------------------------------------
  app.post('/api/ai/solve', async (req, res) => {
    const ipLimit = aiLimiter(`ai_solve:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const prompt = String(req.body?.prompt || '').trim().slice(0, 4000);
    const subject = cleanPushText(req.body?.subject, 'HSC Science / General', 80);
    const language = req.body?.language === 'bn' ? 'bn' : req.body?.language === 'bi' ? 'bi' : 'en';
    const rawMode = String(req.body?.mode || 'cq');
    const mode = ['cq', 'mcq', 'similar', 'essay'].includes(rawMode) ? rawMode : 'cq';
    const fastMode = Boolean(req.body?.fastMode);
    const saveToNotes = Boolean(req.body?.saveToNotes);
    const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
    const imageMimeType = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : '';

    if (!prompt && !imageBase64) {
      res.status(400).json({ error: 'Enter a question or upload an image problem.' });
      return;
    }

    const allowedImageMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    const parts: Array<{ text: string } | { inlineData: { data: string; mimeType: string } }> = [];

    if (imageBase64) {
      if (!allowedImageMimes.has(imageMimeType) || imageBase64.length > 3_500_000) {
        res.status(400).json({ error: 'Image must be JPEG, PNG, or WebP under 2.5 MB.' });
        return;
      }
      parts.push({ inlineData: { data: imageBase64, mimeType: imageMimeType } });
    }

    const langDirective =
      language === 'bn'
        ? 'Respond in clear, easy-to-understand Bangla (বাংলা) with standard English/math notation inside LaTeX ($...$ or $$...$$).'
        : language === 'bi'
          ? 'Respond bilingually: clear step-by-step explanation in English + crisp Bangla (বাংলা) summary & board tip.'
          : 'Respond in clear, concise English suitable for Bangladesh NCTB HSC board exams.';

    const modeDirective =
      mode === 'mcq'
        ? 'Mode: Admission & Board MCQ Shortcut. Give the fastest shortcut formula, plug in numbers cleanly, state the exact final answer clearly, and add a 1-line mental-check tip.'
        : mode === 'similar'
          ? 'Mode: Practice Board Question Generator. Based on the student problem/photo, create 2 new Bangladesh HSC Board-style practice questions (1 CQ গ/ঘ style + 1 tricky MCQ) WITH complete worked solutions.'
          : mode === 'essay'
            ? 'Mode: Bangla / English Writing & Grammar Coach. Evaluate, correct mistakes, upgrade vocabulary/structure, and provide a board-exam full-mark model answer.'
            : 'Mode: Full Step-by-Step Board Solution (CQ সৃজনশীল style). Use clear headings: 1. Given / প্রদত্ত তথ্য, 2. Formula / সূত্র, 3. Step-by-Step Derivation, 4. Final Answer / নির্ণেয় উত্তর, 5. Quick Board Tip.';

    parts.push({
      text: `Subject: ${subject}\n${langDirective}\n${modeDirective}\n\nStudent Question:\n${
        prompt || 'Read and solve the HSC problem shown in this image accurately, step by step.'
      }`,
    });

    const solveCacheKey =
      !imageBase64 && prompt
        ? makeAiCacheKey('solve', { prompt: prompt.toLowerCase(), subject, language, mode, fastMode })
        : '';
    if (solveCacheKey) {
      const cached = getCachedAi<{ text: string; modelUsed: string }>(solveCacheKey);
      if (cached) {
        let savedNote = null;
        if (saveToNotes && isSqlConfigured()) {
          savedNote = await saveAiNoteForUid(authCtx.uid, authCtx.email, {
            subject,
            prompt,
            responseText: cached.text.slice(0, 12000),
          });
        }
        res.json({ text: cached.text, savedNote, modelUsed: cached.modelUsed, cached: true });
        return;
      }
    }

    try {
      const { response, modelUsed } = await generateContentWithFallback(ai, {
        contents: [{ role: 'user', parts }],
        preferQuality: !fastMode && (Boolean(imageBase64) || mode === 'cq'),
        thinkingLevel: ThinkingLevel.LOW,
        timeoutMs: 18000,
        systemInstruction:
          'You are an expert, friendly Bangladesh NCTB HSC teacher across Science, Humanities, and Business Studies. Always verify calculations step-by-step before stating the final answer. Format math cleanly with $...$ (inline) and $$...$$ (display equations) — never write unmatched $ signs, and never use $ for regular words. Never fabricate illegible parts of an image; if a crop is cut off, note it honestly.',
      });

      const answerText = (response.text || '').trim();
      if (!answerText) {
        res.status(502).json({ error: 'AI returned an empty answer. Please try rephrasing.' });
        return;
      }

      if (solveCacheKey) {
        setCachedAi(solveCacheKey, { text: answerText, modelUsed });
      }

      let savedNote = null;
      if (saveToNotes && isSqlConfigured()) {
        savedNote = await saveAiNoteForUid(authCtx.uid, authCtx.email, {
          subject,
          prompt: prompt || '[Image Question]',
          responseText: answerText.slice(0, 12000),
        });
      }

      res.json({ text: answerText, savedNote, modelUsed });
    } catch (err) {
      console.error('Gemini solve failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'AI solver request failed. Please try again.'),
      });
    }
  });

  app.post('/api/ai/diagram', async (req, res) => {
    const ipLimit = aiLimiter(`ai_diagram:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const topic = cleanPushText(req.body?.topic, '', 300);
    const subject = cleanPushText(req.body?.subject, 'Physics / Biology', 80);
    const language = req.body?.language === 'bn' ? 'bn' : 'en';
    if (!topic) {
      res.status(400).json({ error: 'Please specify a diagram topic.' });
      return;
    }

    const diagramLangInstruction =
      language === 'bn'
        ? 'Write title, caption, and labels in clear Bangla (বাংলা) while keeping standard math/physics symbols (e.g. v_x, H, R, g) readable.'
        : 'Write title, caption, and labels in clear standard English.';

    try {
      const { response } = await generateContentWithFallback(ai, {
        contents: `Create an accurate, high-contrast dark-theme educational vector diagram (SVG) for Bangladesh HSC ${subject}: "${topic}".
${diagramLangInstruction}
Use viewBox="0 0 640 360", dark background #09090b, clean geometric shapes/arrows/vectors/circuits/cells/curves, crisp readable sans-serif labels (#f4f4f5), violet (#8b5cf6), cyan (#22d3ee), amber (#f59e0b), and emerald (#10b981) accents. Return ONLY valid JSON matching the schema.`,
        thinkingLevel: ThinkingLevel.LOW,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            caption: { type: Type.STRING },
            keyFormula: { type: Type.STRING },
            labels: { type: Type.ARRAY, items: { type: Type.STRING } },
            svgMarkup: { type: Type.STRING },
          },
          required: ['title', 'caption', 'keyFormula', 'labels', 'svgMarkup'],
        },
      });

      const rawJson = (response.text || '{}')
        .replace(/^```json\s*/i, '')
        .replace(/```\s*$/, '')
        .trim();
      const parsed = JSON.parse(rawJson) as {
        title?: string;
        caption?: string;
        keyFormula?: string;
        labels?: string[];
        svgMarkup?: string;
      };
      const cleanSvg = sanitizeSvgMarkup(parsed.svgMarkup || '');
      if (!cleanSvg) {
        res.status(502).json({ error: 'Generated diagram did not contain valid vector SVG.' });
        return;
      }
      const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(cleanSvg, 'utf-8').toString('base64')}`;
      res.json({
        title: parsed.title || topic,
        caption: parsed.caption || '',
        keyFormula: parsed.keyFormula || '',
        labels: Array.isArray(parsed.labels) ? parsed.labels.slice(0, 12) : [],
        svgDataUrl,
      });
    } catch (err) {
      console.error('Gemini diagram failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Diagram generation is temporarily busy. Please try again.'),
      });
    }
  });

  app.post('/api/ai/translate', async (req, res) => {
    const ipLimit = aiLimiter(`ai_translate:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const rawText = String(req.body?.text || '').trim().slice(0, 9000);
    const targetLang = req.body?.targetLang === 'bn' ? 'bn' : 'en';
    if (!rawText) {
      res.status(400).json({ error: 'Text to translate is required.' });
      return;
    }

    const translateCacheKey = makeAiCacheKey('translate', { rawText, targetLang });
    const cachedTranslation = getCachedAi<{ translatedText: string }>(translateCacheKey);
    if (cachedTranslation) {
      res.json({ translatedText: cachedTranslation.translatedText, cached: true });
      return;
    }

    const targetName = targetLang === 'bn' ? 'Bangla (বাংলা)' : 'English';
    try {
      const { response } = await generateContentWithFallback(ai, {
        contents: `Translate the following Bangladesh HSC study solution into natural, accurate ${targetName}.
CRITICAL RULES:
- Keep EVERY LaTeX math block ($...$ and $$...$$), variable name, number, SI unit, chemical formula, and Markdown structure verbatim.
- Only translate the prose, explanations, headings, and tips into ${targetName}.
- Do not add commentary or preambles; output ONLY the translated study text.\n\n---\n${rawText}`,
        timeoutMs: 12000,
      });
      const translatedText = (response.text || '').trim() || rawText;
      setCachedAi(translateCacheKey, { translatedText });
      res.json({ translatedText });
    } catch (err) {
      console.error('Gemini translate failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Translation is temporarily unavailable. Please try again.'),
      });
    }
  });

  app.post('/api/ai/tts', async (req, res) => {
    const ipLimit = aiLimiter(`ai_tts:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'TTS rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const rawText = String(req.body?.text || '').trim().slice(0, 1800);
    const text = latexToReadableSpeech(rawText);
    const allowedVoices = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
    const voiceName = allowedVoices.has(String(req.body?.voiceName))
      ? String(req.body.voiceName)
      : 'Kore';

    if (!text) {
      res.status(400).json({ error: 'Text to read aloud is required.' });
      return;
    }

    const ttsAttempts: Array<{ model: string; withSpeechConfig: boolean }> = [
      { model: 'gemini-3.8-flash-lite-tts', withSpeechConfig: true },
      { model: 'gemini-3.8-flash-lite-tts', withSpeechConfig: false },
      { model: 'gemini-3.8-flash-tts', withSpeechConfig: true },
    ];

    let lastErr: unknown;
    for (const attempt of ttsAttempts) {
      try {
        const config: Record<string, unknown> = {
          responseModalities: ['AUDIO'],
        };
        if (attempt.withSpeechConfig) {
          config.speechConfig = {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          };
        }
        const response = await ai.models.generateContent({
          model: attempt.model,
          contents: [{ role: 'user', parts: [{ text }] }],
          config: config as Parameters<typeof ai.models.generateContent>[0]['config'],
        });
        const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (base64Audio) {
          res.json({ audioDataUrl: `data:audio/wav;base64,${base64Audio}` });
          return;
        }
      } catch (err) {
        lastErr = err;
        console.warn(`TTS attempt (${attempt.model}, speechConfig=${attempt.withSpeechConfig}) failed:`, formatFriendlyAiError(err));
      }
    }

    console.error('Gemini TTS failed:', lastErr);
    res.status(502).json({
      error: formatFriendlyAiError(lastErr, 'Speech synthesis could not complete right now.'),
    });
  });

  app.post('/api/ai/formula-assist', async (req, res) => {
    const ipLimit = aiLimiter(`ai_formula:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI helper is taking a brief breather. Please retry in a few seconds.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const title = cleanPushText(req.body?.title, '', 160);
    const formula = cleanPushText(req.body?.formula, '', 400);
    const subject = cleanPushText(req.body?.subject, 'HSC Science', 80);
    const chapter = cleanPushText(req.body?.chapter, '', 120);
    const variables = cleanPushText(req.body?.variables, '', 500);
    const question = cleanPushText(req.body?.question, '', 800);
    const mode: 'explain' | 'solve' | 'derive' | 'generate' =
      req.body?.mode === 'solve'
        ? 'solve'
        : req.body?.mode === 'derive'
          ? 'derive'
          : req.body?.mode === 'generate'
            ? 'generate'
            : 'explain';
    const language = req.body?.language === 'bn' ? 'bn' : 'en';

    if (!title && !formula && !question) {
      res.status(400).json({ error: 'Please select a formula or enter a formula name, topic, or idea.' });
      return;
    }

    const langRule =
      language === 'bn'
        ? 'Respond in crisp, friendly Bangla (বাংলা) with clean math symbols and SI units.'
        : 'Respond in crisp, friendly English suitable for Bangladesh NCTB HSC students.';

    if (mode === 'generate') {
      const userIdea = (question || title || formula).trim();
      const subjectHint = subject && subject !== 'All' ? subject : 'Auto-detect best HSC subject';
      const genCacheKey = makeAiCacheKey('formula_gen', {
        q: userIdea.toLowerCase(),
        subject: subjectHint.toLowerCase(),
        language,
      });
      const cachedGen = getCachedAi<Record<string, unknown>>(genCacheKey);
      if (cachedGen) {
        res.json({ ...cachedGen, cached: true });
        return;
      }
      const generatePrompt = `Student Query (formula name, topic, or rough idea): "${userIdea}"
Preferred Subject Hint: ${subjectHint}

${langRule}
Generate one complete, accurate, textbook-ready HSC formula card matching the student's formula name, topic, or rough idea.
Rules:
- If the query is vague or describes an idea (e.g. "energy in a spring", "how far a kicked ball goes", "buffer pH"), pick the single most important matching formula for Bangladesh NCTB HSC students.
- Return pure, KaTeX-compatible LaTeX in formulaLatex, exampleSolutionLatex, and derivationSteps[].equationLatex WITHOUT surrounding $$ or $ delimiters.
- Return a concise readable plain version in formulaPlain (e.g. "U = (1/2) k x^2").
- Provide 2 to 6 variable entries (symbol, meaning in ${language === 'bn' ? 'Bangla' : 'English'}, unit).
- Provide 1 short worked example (exampleQuestion and exampleSolutionLatex showing substitution and final answer with unit).
- Provide 3 to 5 clear derivationSteps explaining where the formula comes from.
- Provide a short coreIdea (1-2 sentences) and 1 boardTip (common MCQ/CQ unit or sign trap).
- Double-check all physics/chemistry/math constants, signs, and units.`;

      const generateSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          banglaTitle: { type: Type.STRING },
          subject: { type: Type.STRING },
          chapter: { type: Type.STRING },
          formulaLatex: { type: Type.STRING },
          formulaPlain: { type: Type.STRING },
          siUnit: { type: Type.STRING },
          coreIdea: { type: Type.STRING },
          boardTip: { type: Type.STRING },
          exampleQuestion: { type: Type.STRING },
          exampleSolutionLatex: { type: Type.STRING },
          variables: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                symbol: { type: Type.STRING },
                meaning: { type: Type.STRING },
                unit: { type: Type.STRING },
              },
              required: ['symbol', 'meaning'],
            },
          },
          derivationSteps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                title: { type: Type.STRING },
                equationLatex: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['stepNumber', 'title', 'equationLatex', 'explanation'],
            },
          },
        },
        required: ['title', 'subject', 'formulaLatex', 'formulaPlain', 'coreIdea', 'variables'],
      };

      try {
        const { response, modelUsed } = await generateContentWithFallback(ai, {
          contents: [{ role: 'user', parts: [{ text: generatePrompt }] }],
          thinkingLevel: ThinkingLevel.LOW,
          responseMimeType: 'application/json',
          responseSchema: generateSchema,
          systemInstruction:
            'You are an accurate Bangladesh NCTB HSC professor creating structured Formula Vault cards from a student’s spoken or typed formula name, topic, or rough idea. Return valid JSON only. Use clean KaTeX-compatible LaTeX without surrounding $ delimiters.',
        });

        const rawText = (response.text || '').trim();
        if (!rawText) {
          res.status(502).json({ error: 'AI formula generator returned an empty response. Please try again.' });
          return;
        }

        let parsed: Record<string, unknown> | null = null;
        try {
          parsed = JSON.parse(rawText) as Record<string, unknown>;
        } catch {
          const jsonMatch = rawText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            try {
              parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
            } catch {
              parsed = null;
            }
          }
        }

        const stripDelims = (v: unknown, maxLen: number) =>
          String(v || '')
            .trim()
            .replace(/^\$\$|\$\$$/g, '')
            .replace(/^\$|\$$/g, '')
            .slice(0, maxLen);

        if (!parsed || (!parsed.formulaLatex && !parsed.formulaPlain)) {
          res.status(502).json({ error: 'Could not structure the formula cleanly. Try rephrasing the topic.' });
          return;
        }

        const rawVars = Array.isArray(parsed.variables) ? parsed.variables : [];
        const safeVars = rawVars
          .slice(0, 10)
          .map((item) => {
            const v = (item || {}) as Record<string, unknown>;
            return {
              symbol: stripDelims(v.symbol, 40),
              meaning: String(v.meaning || '').trim().slice(0, 160),
              unit: String(v.unit || '').trim().slice(0, 48),
            };
          })
          .filter((v) => v.symbol && v.meaning);

        const rawSteps = Array.isArray(parsed.derivationSteps) ? parsed.derivationSteps : [];
        const safeSteps = rawSteps
          .slice(0, 6)
          .map((item, idx) => {
            const s = (item || {}) as Record<string, unknown>;
            return {
              stepNumber:
                typeof s.stepNumber === 'number' && Number.isFinite(s.stepNumber)
                  ? s.stepNumber
                  : idx + 1,
              title: String(s.title || `Step ${idx + 1}`).trim().slice(0, 120),
              equationLatex: stripDelims(s.equationLatex, 400),
              explanation: String(s.explanation || '').trim().slice(0, 400),
            };
          })
          .filter((s) => s.title || s.equationLatex || s.explanation);

        const generatedFormula = {
          title: String(parsed.title || userIdea).trim().slice(0, 140),
          banglaTitle: String(parsed.banglaTitle || '').trim().slice(0, 140),
          subject: String(parsed.subject || subject || 'Physics').trim().slice(0, 60),
          chapter: String(parsed.chapter || 'General').trim().slice(0, 120),
          formulaLatex: stripDelims(parsed.formulaLatex || parsed.formulaPlain, 400),
          formulaPlain: String(parsed.formulaPlain || parsed.formulaLatex || '').trim().slice(0, 260),
          siUnit: String(parsed.siUnit || '—').trim().slice(0, 60),
          coreIdea: String(parsed.coreIdea || '').trim().slice(0, 600),
          boardTip: String(parsed.boardTip || '').trim().slice(0, 320),
          exampleQuestion: String(parsed.exampleQuestion || '').trim().slice(0, 360),
          exampleSolutionLatex: stripDelims(parsed.exampleSolutionLatex, 500),
          variables: safeVars,
          derivationSteps: safeSteps,
        };

        const genPayload = {
          text: `${generatedFormula.title}\n$$${generatedFormula.formulaLatex}$$\n${generatedFormula.coreIdea}`,
          generatedFormula,
          steps: safeSteps,
          modelUsed,
        };
        setCachedAi(genCacheKey, genPayload);
        res.json(genPayload);
      } catch (err) {
        console.error('Formula AI generation failed:', err);
        res.status(502).json({
          error: formatFriendlyAiError(err, 'Formula generator is busy right now. Please try again shortly.'),
        });
      }
      return;
    }

    if (mode === 'derive') {
      const deriveCacheKey = makeAiCacheKey('formula_derive', {
        title: title.toLowerCase(),
        formula,
        subject,
        chapter,
        language,
      });
      const cachedDerive = getCachedAi<Record<string, unknown>>(deriveCacheKey);
      if (cachedDerive) {
        res.json({ ...cachedDerive, cached: true });
        return;
      }
      const derivePrompt = `Subject: ${subject}${chapter ? ` · ${chapter}` : ''}
Formula to Derive: ${title} -> ${formula}
Variables & Context: ${variables}

${langRule}
Produce a rigorous, crystal-clear step-by-step mathematical derivation/proof (3 to 6 steps) suitable for a Bangladesh NCTB HSC Board CQ answer.
Rules:
- Start from the fundamental definition, physical law, or standard geometric/algebraic identity.
- Each step must have:
  - stepNumber (1, 2, 3, ...)
  - title (short label, 2-6 words, in ${language === 'bn' ? 'Bangla' : 'English'})
  - equationLatex (clean pure LaTeX WITHOUT surrounding $$ or $ delimiters, e.g. "\\frac{dv}{dt} = a")
  - explanation (1-2 short sentences explaining why this transition works in ${language === 'bn' ? 'Bangla' : 'English'})
- Include a concise keyCondition summarizing assumptions, validity domain, or sign convention (e.g. constant acceleration, ideal gas, small angle).
- Double-check every sign, constant, factor of 1/2, and derivative/integral limit.`;

      const deriveSchema = {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          keyCondition: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                stepNumber: { type: Type.INTEGER },
                title: { type: Type.STRING },
                equationLatex: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['stepNumber', 'title', 'equationLatex', 'explanation'],
            },
          },
        },
        required: ['steps'],
      };

      try {
        const { response, modelUsed } = await generateContentWithFallback(ai, {
          contents: [{ role: 'user', parts: [{ text: derivePrompt }] }],
          thinkingLevel: ThinkingLevel.LOW,
          responseMimeType: 'application/json',
          responseSchema: deriveSchema,
          systemInstruction:
            'You are a precise Bangladesh NCTB HSC physics, chemistry, math, and economics professor. Return valid JSON only with clean, KaTeX-compatible LaTeX equations (no surrounding $ delimiters). Verify every algebraic step.',
        });
        const rawText = (response.text || '').trim();
        if (!rawText) {
          res.status(502).json({ error: 'AI helper returned an empty derivation. Please try again.' });
          return;
        }
        let parsed: {
          summary?: string;
          keyCondition?: string;
          steps?: Array<{
            stepNumber?: number;
            title?: string;
            equationLatex?: string;
            explanation?: string;
          }>;
        } | null = null;
        try {
          parsed = JSON.parse(rawText);
        } catch {
          const jsonMatch = rawText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            try {
              parsed = JSON.parse(jsonMatch[0]);
            } catch {
              parsed = null;
            }
          }
        }
        const safeSteps = Array.isArray(parsed?.steps)
          ? parsed!.steps
              .slice(0, 8)
              .map((s, idx) => ({
                stepNumber:
                  typeof s?.stepNumber === 'number' && Number.isFinite(s.stepNumber)
                    ? s.stepNumber
                    : idx + 1,
                title: String(s?.title || `Step ${idx + 1}`).trim().slice(0, 120),
                equationLatex: String(s?.equationLatex || '')
                  .trim()
                  .replace(/^\$\$|\$\$$/g, '')
                  .replace(/^\$|\$$/g, '')
                  .slice(0, 500),
                explanation: String(s?.explanation || '').trim().slice(0, 500),
              }))
              .filter((s) => s.title || s.equationLatex || s.explanation)
          : [];

        if (safeSteps.length === 0) {
          res.json({
            text: rawText,
            steps: [],
            keyCondition: '',
            modelUsed,
          });
          return;
        }

        const formattedText = safeSteps
          .map(
            (s) =>
              `**${language === 'bn' ? 'ধাপ' : 'Step'} ${s.stepNumber}: ${s.title}**\n${
                s.equationLatex ? `$$${s.equationLatex}$$\n` : ''
              }${s.explanation}`
          )
          .join('\n\n');

        const derivePayload = {
          text: formattedText,
          summary: typeof parsed?.summary === 'string' ? parsed.summary.trim().slice(0, 280) : '',
          keyCondition:
            typeof parsed?.keyCondition === 'string' ? parsed.keyCondition.trim().slice(0, 280) : '',
          steps: safeSteps,
          modelUsed,
        };
        setCachedAi(deriveCacheKey, derivePayload);
        res.json(derivePayload);
      } catch (err) {
        console.error('Formula AI derivation failed:', err);
        res.status(502).json({
          error: formatFriendlyAiError(err, 'AI derivation helper is busy right now. Please try again shortly.'),
        });
      }
      return;
    }

    const promptText =
      mode === 'solve'
        ? `Subject: ${subject}${chapter ? ` · ${chapter}` : ''}
Formula Reference: ${title} -> ${formula}
Variables: ${variables}
Student's Question / Numbers: ${question}

${langRule}
Solve the student's question accurately in 3-5 short, easy-to-scan lines:
1. Given values & unit conversions
2. Substitution into ${formula || 'the relevant HSC formula'}
3. Final calculated answer with correct SI unit.`
        : `Subject: ${subject}${chapter ? ` · ${chapter}` : ''}
Formula: ${title} -> ${formula}
Details: ${variables}

${langRule}
Keep it concise (under 140 words) with 3 crisp sections:
- **Core Idea:** 1-2 sentences explaining why this formula works intuitively.
- **Worked Board Example:** 1 tiny realistic HSC numerical problem with given values, substitution, and final answer with unit.
- **Exam Trap to Avoid:** 1 common unit/sign mistake students make in board MCQs/CQs.`;

    const explainCacheKey =
      mode === 'explain'
        ? makeAiCacheKey('formula_explain', { title, formula, subject, chapter, language })
        : '';
    if (explainCacheKey) {
      const cachedExplain = getCachedAi<{ text: string; modelUsed: string }>(explainCacheKey);
      if (cachedExplain) {
        res.json({ text: cachedExplain.text, modelUsed: cachedExplain.modelUsed, cached: true });
        return;
      }
    }

    try {
      const { response, modelUsed } = await generateContentWithFallback(ai, {
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        timeoutMs: 12000,
        systemInstruction:
          'You are a calm, encouraging Bangladesh NCTB HSC tutor helping inside a quick-reference Formula Vault. Be concise, accurate with units and signs, and easy to read on a phone screen. Avoid filler or long walls of text.',
      });
      const answerText = (response.text || '').trim();
      if (!answerText) {
        res.status(502).json({ error: 'AI helper returned an empty response. Please try again.' });
        return;
      }
      if (explainCacheKey) {
        setCachedAi(explainCacheKey, { text: answerText, modelUsed });
      }
      res.json({ text: answerText, modelUsed });
    } catch (err) {
      console.error('Formula AI assist failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'AI helper is busy right now. Please try again shortly.'),
      });
    }
  });

  // Fast server-side caching + on-demand Chapter-Wise AI MCQ Exam Generator
  app.post('/api/ai/chapter-mcq', async (req, res) => {
    const ipLimit = aiLimiter(`ai_chapter_mcq:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI quiz generator is taking a brief breather. Please retry in a few seconds.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const subject = cleanPushText(req.body?.subject, 'Physics', 80);
    const paper = cleanPushText(req.body?.paper, '1st Paper', 40);
    const chapterName = cleanPushText(req.body?.chapterName, '', 160);
    const rawCount = Number(req.body?.count);
    const count = Number.isFinite(rawCount) ? Math.min(30, Math.max(1, Math.round(rawCount))) : 10;
    const rawDiff = String(req.body?.difficulty || 'board');
    const difficulty: 'easy' | 'board' | 'admission' =
      rawDiff === 'easy' || rawDiff === 'admission' ? rawDiff : 'board';
    const language: 'en' | 'bn' | 'bi' =
      req.body?.language === 'bn' ? 'bn' : req.body?.language === 'bi' ? 'bi' : 'en';

    if (!chapterName) {
      res.status(400).json({ error: 'Please select a chapter to generate MCQs.' });
      return;
    }

    const diffLabel =
      difficulty === 'easy'
        ? 'Core concepts & direct recall (Easy / Foundation)'
        : difficulty === 'admission'
          ? 'Tricky multi-step calculation & BUET/DU/Medical Admission standard (Hard)'
          : 'Official Bangladesh NCTB HSC Board Exam standard (Medium)';

    const langDirective =
      language === 'bn'
        ? 'Write every question, all 4 options, and every explanation in clear, natural Bangla (বাংলা). Keep math/formulas clean in LaTeX ($...$).'
        : language === 'bi'
          ? 'Write every question, all 4 options, and every explanation in clear English with concise Bangla keywords in parentheses where helpful. Keep math clean in LaTeX ($...$).'
          : 'Write every question, all 4 options, and every explanation in clear, concise English suitable for Bangladesh NCTB HSC students. Keep math clean in LaTeX ($...$).';

    const prompt = `Generate EXACTLY ${count} unique, high-accuracy multiple choice questions (MCQs) strictly from:
Subject: ${subject} (${paper})
Chapter: ${chapterName}
Curriculum: Bangladesh NCTB HSC
Difficulty: ${diffLabel}

${langDirective}

Rules:
- Return exactly ${count} distinct questions covering different concepts/formulas inside this chapter (no duplicates).
- Each question must have exactly 4 plausible, unambiguous options (only ONE strictly correct).
- Double-check every calculation, sign, SI unit, and fact before picking correctIndex (0, 1, 2, or 3).
- Keep explanations crisp (1-2 sentences showing the key formula or reason).
- Put a short searchable formulaHint (2-4 English keywords, e.g. "projectile range" or "ohm law") when relevant.`;

    const mcqSchema = {
      type: Type.OBJECT,
      properties: {
        questions: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
              formulaHint: { type: Type.STRING },
            },
            required: ['question', 'options', 'correctIndex', 'explanation'],
          },
        },
      },
      required: ['questions'],
    };

    try {
      const { response, modelUsed } = await generateContentWithFallback(ai, {
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        responseMimeType: 'application/json',
        responseSchema: mcqSchema,
        timeoutMs: count > 15 ? 28000 : 18000,
        systemInstruction:
          'You are a senior Bangladesh NCTB HSC exam setter. Return strictly valid JSON matching the schema. Verify all numbers, units, and correctIndex values accurately.',
      });

      const rawText = (response.text || '').trim();
      let parsed: { questions?: unknown[] } | null = null;
      try {
        parsed = JSON.parse(rawText) as { questions?: unknown[] };
      } catch {
        const match = rawText.match(/\{[\s\S]*\}/);
        if (match) {
          try {
            parsed = JSON.parse(match[0]) as { questions?: unknown[] };
          } catch {
            parsed = null;
          }
        }
      }

      const rawList = Array.isArray(parsed?.questions) ? parsed!.questions : [];
      const sanitized = rawList
        .slice(0, count)
        .map((item, idx) => {
          const q = (item || {}) as Record<string, unknown>;
          const opts = Array.isArray(q.options)
            ? q.options.slice(0, 4).map((o) => String(o || '').trim().slice(0, 260))
            : [];
          if (opts.length !== 4 || opts.some((o) => !o)) return null;
          const rawIdx = typeof q.correctIndex === 'number' ? Math.round(q.correctIndex) : 0;
          const correctIndex = (rawIdx >= 0 && rawIdx <= 3 ? rawIdx : 0) as 0 | 1 | 2 | 3;
          const question = String(q.question || '').trim().slice(0, 600);
          if (!question) return null;
          return {
            id: `ai_${Date.now().toString(36)}_${idx}`,
            question,
            options: [opts[0], opts[1], opts[2], opts[3]] as [string, string, string, string],
            correctIndex,
            explanation: String(q.explanation || '').trim().slice(0, 600),
            formulaHint: String(q.formulaHint || '').trim().slice(0, 80),
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      if (sanitized.length === 0) {
        res.status(502).json({ error: 'Could not generate valid MCQs for this chapter. Please try again.' });
        return;
      }

      res.json({
        subject,
        paper,
        chapterName,
        difficulty,
        language,
        questions: sanitized,
        modelUsed,
      });
    } catch (err) {
      console.error('Chapter AI MCQ generation failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'AI MCQ generator is briefly busy. Please try again.'),
      });
    }
  });

  // Word-by-word SSE streaming AI Solver (supports text + question photos, all modes, cache, and Cloud SQL note save)
  app.post('/api/ai/solve-stream', async (req, res) => {
    const ipLimit = aiLimiter(`ai_solve_stream:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const prompt = String(req.body?.prompt || '').trim().slice(0, 4000);
    const subject = cleanPushText(req.body?.subject, 'Physics', 80);
    const language: 'en' | 'bn' | 'bi' =
      req.body?.language === 'bn' ? 'bn' : req.body?.language === 'bi' ? 'bi' : 'en';
    const rawMode = String(req.body?.mode || 'formula');
    const mode = ['cq', 'mcq', 'similar', 'essay', 'formula'].includes(rawMode)
      ? rawMode
      : 'formula';
    const fastMode = Boolean(req.body?.fastMode);
    const saveToNotes = Boolean(req.body?.saveToNotes);
    const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
    const imageMimeType = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : '';

    if (!prompt && !imageBase64) {
      res.status(400).json({ error: 'Enter a question or upload an image problem.' });
      return;
    }

    const allowedImageMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (imageBase64 && (!allowedImageMimes.has(imageMimeType) || imageBase64.length > 3_500_000)) {
      res.status(400).json({ error: 'Image must be JPEG, PNG, or WebP under 2.5 MB.' });
      return;
    }

    const langDirective =
      language === 'bn'
        ? 'Respond in clear, friendly Bangla (বাংলা) with standard English/math notation inside LaTeX ($...$ or $$...$$).'
        : language === 'bi'
          ? 'Respond bilingually: clear step-by-step explanation in English + crisp Bangla (বাংলা) summary & board tip.'
          : 'Respond in clear, concise English suitable for Bangladesh NCTB HSC board exams with clean LaTeX math ($...$ / $$...$$).';

    const modeRule =
      mode === 'mcq'
        ? 'Mode: Admission & Board MCQ Shortcut. Give the fastest shortcut formula, plug in numbers cleanly, state the exact final answer with unit, and add a 1-line mental-check tip.'
        : mode === 'similar'
          ? 'Mode: Practice Board Question Generator. Based on the student problem/photo, create 2 new Bangladesh HSC Board-style practice questions (1 CQ গ/ঘ style + 1 tricky MCQ) WITH complete worked solutions.'
          : mode === 'essay'
            ? 'Mode: Bangla / English Writing & Grammar Coach. Evaluate, correct mistakes, upgrade vocabulary/structure, and provide a board-exam full-mark model answer.'
            : mode === 'cq'
              ? 'Mode: Full Step-by-Step Board Solution (CQ সৃজনশীল style). Use clear headings: 1. Given / প্রদত্ত তথ্য, 2. Formula / সূত্র, 3. Step-by-Step Derivation, 4. Final Answer / নির্ণেয় উত্তর, 5. Quick Board Tip.'
              : 'Solve clearly in 3-5 short lines: Given & unit conversions, substitution into the right formula, final answer with unit, and 1 short exam tip.';

    const promptText = `Subject: ${subject}\n${langDirective}\n${modeRule}\n\nStudent Question:\n${
      prompt || 'Read and solve the HSC problem shown in this image accurately, step by step.'
    }`;

    const systemInstruction =
      'You are an expert, friendly Bangladesh NCTB HSC teacher across Science, Humanities, and Business Studies. Always verify calculations step-by-step before stating the final answer. Format math cleanly with $...$ (inline) and $$...$$ (display equations) — never write unmatched $ signs, and never use $ for regular words. Never fabricate illegible parts of an image; if a crop is cut off, note it honestly.';

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (closed || res.writableEnded) return;
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    const solveCacheKey =
      !imageBase64 && prompt
        ? makeAiCacheKey('solve', { prompt: prompt.toLowerCase(), subject, language, mode, fastMode })
        : '';

    if (solveCacheKey) {
      const cached = getCachedAi<{ text: string; modelUsed: string }>(solveCacheKey);
      if (cached) {
        writeEvent({ delta: cached.text });
        let savedNote = null;
        if (saveToNotes && isSqlConfigured()) {
          savedNote = await saveAiNoteForUid(authCtx.uid, authCtx.email, {
            subject,
            prompt,
            responseText: cached.text.slice(0, 12000),
          }).catch(() => null);
        }
        writeEvent({ done: true, modelUsed: cached.modelUsed, cached: true, savedNote });
        if (!res.writableEnded) res.end();
        return;
      }
    }

    let fullText = '';
    let modelUsed = 'gemini-helium';

    try {
      const interactionInput = imageBase64
        ? [
            {
              type: 'image' as const,
              data: imageBase64,
              mime_type: imageMimeType,
            },
            {
              type: 'text' as const,
              text: promptText,
            },
          ]
        : promptText;

      try {
        const stream = await ai.interactions.create({
          model: 'gemini-helium',
          input: interactionInput,
          system_instruction: systemInstruction,
          generation_config: {
            thinking_level: fastMode || mode === 'formula' || mode === 'mcq' ? 'minimal' : 'low',
          },
          stream: true,
          store: false,
        });

        for await (const event of stream) {
          if (closed) break;
          if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
            fullText += event.delta.text;
            writeEvent({ delta: event.delta.text });
          }
        }
      } catch (primaryErr) {
        if (closed || fullText.length > 0) {
          throw primaryErr;
        }
        console.warn('Primary solve-stream failed before first token, falling back:', primaryErr);
        modelUsed = 'gemini-3.5-flash-lite';
        const fallbackParts: Array<
          { text: string } | { inlineData: { data: string; mimeType: string } }
        > = imageBase64
          ? [{ inlineData: { data: imageBase64, mimeType: imageMimeType } }, { text: promptText }]
          : [{ text: promptText }];
        const fallbackStream = await ai.models.generateContentStream({
          model: modelUsed,
          contents: [{ role: 'user', parts: fallbackParts }],
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        for await (const chunk of fallbackStream) {
          if (closed) break;
          const chunkText = chunk.text || '';
          if (chunkText) {
            fullText += chunkText;
            writeEvent({ delta: chunkText });
          }
        }
      }

      if (closed) return;
      const trimmed = fullText.trim();
      if (!trimmed) {
        writeEvent({ error: 'AI returned an empty answer. Please try again.' });
        return;
      }

      if (solveCacheKey) {
        setCachedAi(solveCacheKey, { text: trimmed, modelUsed });
      }

      let savedNote = null;
      if (saveToNotes && isSqlConfigured()) {
        savedNote = await saveAiNoteForUid(authCtx.uid, authCtx.email, {
          subject,
          prompt: prompt || '[Image Question]',
          responseText: trimmed.slice(0, 12000),
        }).catch(() => null);
      }

      writeEvent({ done: true, modelUsed, savedNote });
    } catch (err) {
      console.error('Streaming AI solve failed:', err);
      writeEvent({
        error: formatFriendlyAiError(err, 'Streaming solver is busy right now. Please try again.'),
      });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // Creative CQ (সৃজনশীল) Question Generator (ক:1, খ:2, গ:3, ঘ:4)
  app.post('/api/ai/cq-generate', async (req, res) => {
    const ipLimit = aiLimiter(`ai_cq_gen:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'CQ generator is taking a brief breather. Please retry shortly.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const subject = cleanPushText(req.body?.subject, 'Physics', 80);
    const paper = cleanPushText(req.body?.paper, '1st Paper', 40);
    const chapterName = cleanPushText(req.body?.chapterName, '', 160);
    const language: 'en' | 'bn' = req.body?.language === 'bn' ? 'bn' : 'en';
    const difficulty = req.body?.difficulty === 'hard' ? 'hard' : 'board';

    if (!chapterName) {
      res.status(400).json({ error: 'Please choose a chapter for the Creative CQ.' });
      return;
    }

    const langRule =
      language === 'bn'
        ? 'Write the stem (উদ্দীপক), all 4 questions (ক, খ, গ, ঘ), and key points in natural Bangladesh NCTB HSC Bangla (বাংলা). Keep math clean in LaTeX ($...$).'
        : 'Write the stem, all 4 parts (a, b, c, d), and key points in clear Bangladesh NCTB HSC English. Keep math clean in LaTeX ($...$).';

    const prompt = `Create ONE authentic Bangladesh NCTB HSC Creative Question (সৃজনশীল প্রশ্ন — Total 10 marks) for:
Subject: ${subject} (${paper})
Chapter: ${chapterName}
Level: ${difficulty === 'hard' ? 'Challenging Board / Admission conceptual depth' : 'Official HSC Board standard'}

${langRule}

Structure strictly:
- title: Short descriptive title (4-8 words)
- stem: Realistic উদ্দীপক / scenario with clear given values (for Science/Commerce/Math) or concise passage/case (for Humanities/ICT/Bangla)
- partK: 1-mark knowledge question (ক — জ্ঞানমূলক)
- partKh: 2-mark comprehension question (খ — অনুধাবনমূলক)
- partG: 3-mark application question based on stem (গ — প্রয়োগমূলক)
- partGh: 4-mark higher-order analysis/decision question based on stem (ঘ — উচ্চতর দক্ষতামূলক)
- formulaHint: Concise key formula or concept tag (e.g. "R = u^2 sin(2θ) / g" or "Break-even point")
- keyAnswerG: Short 2-line worked numerical / key-point answer for গ
- keyAnswerGh: Short 2-line conclusion / evaluation answer for ঘ`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are a senior Bangladesh NCTB HSC board paper setter. Double-check every number, unit, and scenario so all 4 CQ parts are fully solvable and realistic.',
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              stem: { type: 'string' },
              partK: { type: 'string' },
              partKh: { type: 'string' },
              partG: { type: 'string' },
              partGh: { type: 'string' },
              formulaHint: { type: 'string' },
              keyAnswerG: { type: 'string' },
              keyAnswerGh: { type: 'string' },
            },
            required: ['title', 'stem', 'partK', 'partKh', 'partG', 'partGh'],
          },
        },
        store: false,
      });

      const rawText = (interaction.output_text || '').trim();
      const parsed = JSON.parse(rawText) as Record<string, unknown>;
      res.json({
        cq: {
          id: `cq_ai_${Date.now().toString(36)}`,
          subject,
          paper,
          chapterName,
          boardTag: language === 'bn' ? 'AI বোর্ড স্ট্যান্ডার্ড' : 'AI Board Standard',
          title: String(parsed.title || chapterName).slice(0, 140),
          stem: String(parsed.stem || '').slice(0, 1400),
          partK: String(parsed.partK || '').slice(0, 400),
          partKh: String(parsed.partKh || '').slice(0, 400),
          partG: String(parsed.partG || '').slice(0, 500),
          partGh: String(parsed.partGh || '').slice(0, 500),
          formulaHint: String(parsed.formulaHint || '').slice(0, 200),
          keyAnswerG: String(parsed.keyAnswerG || '').slice(0, 600),
          keyAnswerGh: String(parsed.keyAnswerGh || '').slice(0, 600),
        },
        modelUsed: 'gemini-helium',
      });
    } catch (err) {
      console.error('CQ generate failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Creative CQ generator is briefly busy. Please try again.'),
      });
    }
  });

  // Creative CQ AI Marking (strict NCTB rubric: ক=1, খ=2, গ=3, ঘ=4 → Total/10)
  app.post('/api/ai/cq-grade', async (req, res) => {
    const ipLimit = aiLimiter(`ai_cq_grade:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI examiner is briefly busy. Please retry in a few seconds.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const subject = cleanPushText(req.body?.subject, 'Physics', 80);
    const stem = cleanPushText(req.body?.stem, '', 1600);
    const partK = cleanPushText(req.body?.partK, '', 400);
    const partKh = cleanPushText(req.body?.partKh, '', 400);
    const partG = cleanPushText(req.body?.partG, '', 500);
    const partGh = cleanPushText(req.body?.partGh, '', 500);
    const ansK = String(req.body?.ansK || '').trim().slice(0, 800);
    const ansKh = String(req.body?.ansKh || '').trim().slice(0, 1200);
    const ansG = String(req.body?.ansG || '').trim().slice(0, 2000);
    const ansGh = String(req.body?.ansGh || '').trim().slice(0, 2400);
    const language: 'en' | 'bn' = req.body?.language === 'bn' ? 'bn' : 'en';

    if (!ansK && !ansKh && !ansG && !ansGh) {
      res.status(400).json({ error: 'Write at least one part answer (ক, খ, গ, or ঘ) before grading.' });
      return;
    }

    const langRule =
      language === 'bn'
        ? 'Give all feedback, strengths, missing points, and model answers in clear Bangla (বাংলা).'
        : 'Give all feedback, strengths, missing points, and model answers in crisp English.';

    const prompt = `Grade this Bangladesh NCTB HSC Creative Question (সৃজনশীল) strictly and fairly using the official 10-mark rubric (ক=1, খ=2, গ=3, ঘ=4).
Subject: ${subject}
Stem (উদ্দীপক): ${stem}

Questions:
- ক (1 mark): ${partK}
- খ (2 marks): ${partKh}
- গ (3 marks): ${partG}
- ঘ (4 marks): ${partGh}

Student Answers (if blank, score 0 for that part and show concise model hint):
- Student ক: ${ansK || '[Not attempted]'}
- Student খ: ${ansKh || '[Not attempted]'}
- Student গ: ${ansG || '[Not attempted]'}
- Student ঘ: ${ansGh || '[Not attempted]'}

${langRule}
Be encouraging but accurate like a real board examiner. Penalize missing units, wrong formulas, or skipped conclusions.`;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are an experienced, fair Bangladesh NCTB HSC Board CQ head examiner. Return strictly valid JSON matching the schema.',
        generation_config: { thinking_level: 'low' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              totalScore: { type: 'integer' },
              maxScore: { type: 'integer' },
              verdict: { type: 'string' },
              parts: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    part: { type: 'string' },
                    score: { type: 'integer' },
                    max: { type: 'integer' },
                    feedback: { type: 'string' },
                    missingPoints: { type: 'string' },
                    modelAnswer: { type: 'string' },
                  },
                  required: ['part', 'score', 'max', 'feedback', 'modelAnswer'],
                },
              },
              overallTip: { type: 'string' },
            },
            required: ['totalScore', 'maxScore', 'verdict', 'parts'],
          },
        },
        store: false,
      });

      const parsed = JSON.parse((interaction.output_text || '').trim()) as Record<string, unknown>;
      const rawParts = Array.isArray(parsed.parts) ? parsed.parts : [];
      const safeParts = rawParts.slice(0, 4).map((p, idx) => {
        const obj = (p || {}) as Record<string, unknown>;
        const defaults = [
          { label: language === 'bn' ? 'ক (জ্ঞানমূলক)' : 'a (Knowledge)', max: 1 },
          { label: language === 'bn' ? 'খ (অনুধাবন)' : 'b (Comprehension)', max: 2 },
          { label: language === 'bn' ? 'গ (প্রয়োগ)' : 'c (Application)', max: 3 },
          { label: language === 'bn' ? 'ঘ (উচ্চতর দক্ষতা)' : 'd (Higher-Order)', max: 4 },
        ][idx] || { label: String(obj.part || `Part ${idx + 1}`), max: 1 };
        const max = typeof obj.max === 'number' && obj.max > 0 ? Math.min(4, Math.round(obj.max)) : defaults.max;
        const score =
          typeof obj.score === 'number'
            ? Math.max(0, Math.min(max, Math.round(obj.score)))
            : 0;
        return {
          part: String(obj.part || defaults.label).slice(0, 40),
          score,
          max,
          feedback: String(obj.feedback || '').slice(0, 500),
          missingPoints: String(obj.missingPoints || '').slice(0, 400),
          modelAnswer: String(obj.modelAnswer || '').slice(0, 900),
        };
      });

      const computedTotal = safeParts.reduce((sum, p) => sum + p.score, 0);
      res.json({
        grade: {
          totalScore: computedTotal,
          maxScore: 10,
          verdict: String(parsed.verdict || '').slice(0, 200),
          overallTip: String(parsed.overallTip || '').slice(0, 400),
          parts: safeParts,
        },
        modelUsed: 'gemini-helium',
      });
    } catch (err) {
      console.error('CQ grading failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'AI examiner is briefly busy. Please try again.'),
      });
    }
  });

  // Streaming AI Writing Checker for Bangla & English Essays / Paragraphs / Applications / Reports
  app.post('/api/ai/writing-check-stream', async (req, res) => {
    const ipLimit = aiLimiter(`ai_writing:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Writing checker is taking a brief breather. Please retry.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const writingType = cleanPushText(req.body?.writingType, 'Paragraph', 80);
    const topic = cleanPushText(req.body?.topic, '', 200);
    const writingLang: 'en' | 'bn' = req.body?.language === 'bn' ? 'bn' : 'en';
    const text = String(req.body?.text || '').trim().slice(0, 7000);

    if (text.length < 15) {
      res.status(400).json({ error: 'Please write or paste at least a couple of sentences to check.' });
      return;
    }

    const feedbackRule =
      writingLang === 'bn'
        ? 'Provide ALL feedback, scores, spelling/grammar corrections, vocabulary upgrades, and improved model text in crisp, accurate Bangladesh NCTB Bangla (বাংলা).'
        : 'Provide ALL feedback, scores, grammar corrections, vocabulary upgrades, and improved model text in crisp Bangladesh NCTB HSC English.';

    const prompt = `Evaluate this Bangladesh NCTB HSC student writing submission.
Task Type: ${writingType}
Topic / Title: ${topic || '(Auto-detect from text)'}

Student Draft:
"""
${text}
"""

${feedbackRule}

Format clearly with these short Markdown headings:
### 1. Estimated Board Score: X / 10
Break down: Content & Structure, Grammar & Spelling, Vocabulary & Tone.
### 2. Specific Corrections (Original → Better)
Bullet 3 to 6 concrete fixes found in the student's text.
### 3. Vocabulary & Expression Upgrades
Suggest 3 to 5 higher-scoring HSC board words/phrases.
### 4. Upgraded Model Version
Write a crisp, full-mark upgraded version preserving the student's core ideas.`;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (closed || res.writableEnded) return;
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const stream = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are an expert Bangladesh NCTB HSC Bangla & English board examiner. Give actionable, encouraging, easy-to-scan feedback with accurate grammar and spelling fixes.',
        generation_config: { thinking_level: 'minimal' },
        stream: true,
        store: false,
      });

      let totalChars = 0;
      for await (const event of stream) {
        if (closed) break;
        if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
          totalChars += event.delta.text.length;
          writeEvent({ delta: event.delta.text });
        }
      }

      if (totalChars === 0 && !closed) {
        writeEvent({ error: 'Checker returned empty feedback. Please try again.' });
      } else {
        writeEvent({ done: true, modelUsed: 'gemini-helium' });
      }
    } catch (err) {
      console.error('Writing check stream failed:', err);
      writeEvent({
        error: formatFriendlyAiError(err, 'Writing checker is briefly busy. Please try again.'),
      });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // Multi-turn streaming Personal HSC AI Chat (supports text + photo uploads; per-user history kept privately on device)
  app.post('/api/ai/chat-stream', async (req, res) => {
    const ipLimit = aiLimiter(`ai_chat:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Chat is taking a brief breather. Please retry in a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'AI service is not configured right now.' });
      return;
    }

    const message = String(req.body?.message || '').trim().slice(0, 4000);
    const imageBase64 = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64.trim() : '';
    const imageMimeType = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType.trim() : '';

    if (!message && !imageBase64) {
      res.status(400).json({ error: 'Please enter a message or attach a photo.' });
      return;
    }

    const allowedImageMimes = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (imageBase64 && (!allowedImageMimes.has(imageMimeType) || imageBase64.length > 3_500_000)) {
      res.status(400).json({ error: 'Image must be JPEG, PNG, or WebP under 2.5 MB.' });
      return;
    }

    const subject = cleanPushText(req.body?.subject, 'General HSC', 100);
    const chatLang: 'en' | 'bn' | 'bi' =
      req.body?.language === 'bn' ? 'bn' : req.body?.language === 'bi' ? 'bi' : 'en';

    const rawHistory: unknown[] = Array.isArray(req.body?.history) ? req.body.history : [];
    const historyTurns: string[] = rawHistory
      .slice(-10)
      .map((item: unknown): string | null => {
        if (!item || typeof item !== 'object') return null;
        const rec = item as { role?: unknown; text?: unknown };
        const role = rec.role === 'assistant' ? 'Tutor' : rec.role === 'user' ? 'Student' : null;
        const text = String(rec.text || '').trim().slice(0, 1600);
        if (!role || !text) return null;
        return `${role}: ${text}`;
      })
      .filter((line): line is string => Boolean(line));

    const langInstruction =
      chatLang === 'bn'
        ? 'Reply strictly in crisp, clear Bangladesh NCTB Bangla (বাংলা), keeping scientific formulas/symbols in standard LaTeX ($...$ or $$...$$).'
        : chatLang === 'bi'
          ? 'Reply in friendly bilingual Banglish/Bangla+English mix matching how the student wrote their message, keeping formulas in LaTeX ($...$ or $$...$$).'
          : 'Reply in crisp, clear English tailored to Bangladesh NCTB HSC students, keeping math/science formulas in standard LaTeX ($...$ or $$...$$).';

    const studentPrompt =
      message || 'Read the question/diagram in this attached photo carefully and solve it step by step.';

    const inputPrompt =
      historyTurns.length > 0
        ? `Subject Focus: ${subject}\n\nRecent conversation (for context):\n${historyTurns.join('\n')}\n\nStudent: ${studentPrompt}\nTutor:`
        : `Subject Focus: ${subject}\n\nStudent: ${studentPrompt}`;

    const systemInstruction = `You are a fast, friendly, accurate personal AI tutor inside HSC Ultimate OS for Bangladesh NCTB HSC students. Answer directly and concisely like a modern chat assistant. Use clean Markdown headings/bullets and LaTeX for formulas when helpful. Never fabricate illegible text in a photo. ${langInstruction}`;

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (closed || res.writableEnded) return;
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    let fullText = '';
    let modelUsed = 'gemini-helium';

    try {
      const interactionInput = imageBase64
        ? [
            { type: 'image' as const, data: imageBase64, mime_type: imageMimeType },
            { type: 'text' as const, text: inputPrompt },
          ]
        : inputPrompt;

      try {
        const stream = await ai.interactions.create({
          model: 'gemini-helium',
          input: interactionInput,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: 'minimal' },
          stream: true,
          store: false,
        });

        for await (const event of stream) {
          if (closed) break;
          if (event.event_type === 'step.delta' && event.delta.type === 'text' && event.delta.text) {
            fullText += event.delta.text;
            writeEvent({ delta: event.delta.text });
          }
        }
      } catch (primaryErr) {
        if (closed || fullText.length > 0) {
          throw primaryErr;
        }
        console.warn('Primary chat-stream failed before first token, falling back:', primaryErr);
        modelUsed = 'gemini-3.5-flash-lite';
        const fallbackParts: Array<
          { text: string } | { inlineData: { data: string; mimeType: string } }
        > = imageBase64
          ? [{ inlineData: { data: imageBase64, mimeType: imageMimeType } }, { text: inputPrompt }]
          : [{ text: inputPrompt }];
        const fallbackStream = await ai.models.generateContentStream({
          model: modelUsed,
          contents: [{ role: 'user', parts: fallbackParts }],
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });
        for await (const chunk of fallbackStream) {
          if (closed) break;
          const chunkText = chunk.text || '';
          if (chunkText) {
            fullText += chunkText;
            writeEvent({ delta: chunkText });
          }
        }
      }

      if (!fullText.trim() && !closed) {
        writeEvent({ error: 'The tutor returned an empty reply. Please try again.' });
      } else {
        writeEvent({ done: true, modelUsed });
      }
    } catch (err) {
      console.error('Personal AI chat stream failed:', err);
      writeEvent({
        error: formatFriendlyAiError(err, 'AI chat is briefly busy. Please try again.'),
      });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  app.post('/api/ai/pro-pack', async (req, res) => {
    const ipLimit = aiLimiter(`ai_pro_pack:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const mode = req.body?.mode === 'pdf_pack' ? 'pdf_pack' : 'mock';
    const subject = cleanPushText(req.body?.subject, 'Physics 1st Paper', 80);
    const chapter = cleanPushText(req.body?.chapter, 'Full NCTB Board High-Yield', 120);
    const difficulty = cleanPushText(req.body?.difficulty, 'Board Standard', 40);
    const language = req.body?.language === 'bn' ? 'bn' : 'en';
    const langInstruction =
      language === 'bn'
        ? 'Write ALL questions, options, explanations, headings, and tips in clear natural Bangla (বাংলা) with clean math/chemical formulas.'
        : 'Write ALL content in crisp academic English aligned with Bangladesh NCTB HSC curriculum.';

    try {
      if (mode === 'pdf_pack') {
        const { response } = await generateContentWithFallback(ai, {
          contents: `Create a high-yield printable Bangladesh HSC Study & Formula Pack for Subject: "${subject}", Topic/Chapter: "${chapter}".
${langInstruction}
Return ONLY valid JSON matching the schema with 5-6 essential formulas, 4 common board exam pitfalls, and 4 short-answer practice questions with concise model answers.`,
          thinkingLevel: ThinkingLevel.LOW,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subject: { type: Type.STRING },
              chapter: { type: Type.STRING },
              overview: { type: Type.STRING },
              keyFormulas: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    formula: { type: Type.STRING },
                    variables: { type: Type.STRING },
                    tip: { type: Type.STRING },
                  },
                  required: ['name', 'formula', 'variables', 'tip'],
                },
              },
              boardPitfalls: { type: Type.ARRAY, items: { type: Type.STRING } },
              practiceQuestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    q: { type: Type.STRING },
                    a: { type: Type.STRING },
                  },
                  required: ['q', 'a'],
                },
              },
            },
            required: ['title', 'subject', 'chapter', 'overview', 'keyFormulas', 'boardPitfalls', 'practiceQuestions'],
          },
        });
        const rawJson = (response.text || '{}')
          .replace(/^```json\s*/i, '')
          .replace(/```\s*$/, '')
          .trim();
        res.json({ mode: 'pdf_pack', pack: JSON.parse(rawJson) });
        return;
      }

      const { response } = await generateContentWithFallback(ai, {
        contents: `Generate an 8-question timed Bangladesh HSC MCQ Mock Test for Subject: "${subject}", Chapter Focus: "${chapter}", Difficulty: "${difficulty}".
${langInstruction}
Each question must have exactly 4 plausible options and correctIndex (0..3). Return ONLY valid JSON matching the schema.`,
        thinkingLevel: ThinkingLevel.LOW,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            subject: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: ['title', 'subject', 'questions'],
        },
      });
      const rawJson = (response.text || '{}')
        .replace(/^```json\s*/i, '')
        .replace(/```\s*$/, '')
        .trim();
      res.json({ mode: 'mock', mock: JSON.parse(rawJson) });
    } catch (err) {
      console.error('Gemini pro-pack failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Pro AI Mock / PDF Pack generator is temporarily busy. Please try again.'),
      });
    }
  });

  // ---------------------------------------------------------------------------
  // Sort, Score & Decide (gemini-decision-1 via ai.decisions.create)
  // ---------------------------------------------------------------------------
  app.post('/api/ai/decision', async (req, res) => {
    const ipLimit = aiLimiter(`ai_decision:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const rawTask = String(req.body?.task || 'grade_answer');
    const task = (['grade_answer', 'categorize_question', 'verify_claim'] as const).includes(
      rawTask as 'grade_answer' | 'categorize_question' | 'verify_claim'
    )
      ? (rawTask as 'grade_answer' | 'categorize_question' | 'verify_claim')
      : 'grade_answer';
    const text = String(req.body?.text || '').trim().slice(0, 6000);
    const subject = cleanPushText(req.body?.subject, 'HSC General', 80);
    const referencePrompt = String(req.body?.referencePrompt || '').trim().slice(0, 2000);

    if (!text || text.length < 3) {
      res.status(400).json({ error: 'Please enter text, an answer, or a claim to evaluate.' });
      return;
    }

    let input = text;
    let questions: Record<string, Decisions.Question> = {};

    if (task === 'grade_answer') {
      input = referencePrompt
        ? `Subject: ${subject}\nQuestion: ${referencePrompt}\nStudent Answer:\n${text}`
        : `Subject: ${subject}\nStudent Answer:\n${text}`;
      questions = {
        rubric_score: {
          type: 'score',
          instructions: 'Score the student answer on a 0 to 4 Bangladesh HSC exam quality scale.',
          criteria: [
            '0 - Blank, off-topic, or fundamentally incorrect',
            '1 - Minimal attempt with major conceptual or formula errors',
            '2 - Partial understanding missing key derivation steps or units',
            '3 - Solid, mostly accurate answer with minor presentation gaps',
            '4 - Complete, rigorous, board-exam top-mark answer',
          ],
        },
        accurate_logic: {
          type: 'noul',
          instructions: 'Is the scientific or academic reasoning in this answer factually accurate?',
        },
        focus_area: {
          type: 'choice',
          instructions: 'Which aspect most needs improvement in this response?',
          criteria: {
            Concepts: 'Core concepts, definitions, or governing formulas need correction',
            Derivation: 'Intermediate steps, calculations, or units are incomplete',
            Strong: 'Conceptually sound and well-structured with minimal gaps',
          },
        },
      };
    } else if (task === 'categorize_question') {
      input = `HSC Academic Question / Topic:\n${text}`;
      questions = {
        stream_subject: {
          type: 'choice',
          instructions: 'Which Bangladesh HSC subject group best fits this question or note?',
          criteria: {
            Physics: 'Mechanics, waves, optics, thermodynamics, electricity, or modern physics',
            Chemistry: 'Atomic structure, bonding, reactions, stoichiometry, or organic chemistry',
            Math: 'Calculus, vectors, matrices, conics, trigonometry, or probability',
            Biology: 'Cell biology, genetics, plant/animal physiology, or biotechnology',
            ICT: 'Number systems, digital logic, HTML, C programming, or SQL databases',
            Humanities: 'Bangla, English, Economics, Accounting, Finance, or Civics',
          },
        },
        difficulty: {
          type: 'score',
          instructions: 'Rate the cognitive difficulty level for an HSC board examinee (0 to 3).',
          criteria: [
            '0 - Knowledge recall (CQ-a / basic definition)',
            '1 - Comprehension (CQ-b / direct understanding)',
            '2 - Application (CQ-c / multi-step problem)',
            '3 - Higher-order analysis (CQ-d / admission synthesis)',
          ],
        },
        needs_math: {
          type: 'noul',
          instructions: 'Does solving this item require numerical calculation or symbolic derivation?',
        },
      };
    } else {
      input = `Subject Context: ${subject}\nClaim to Verify:\n${text}`;
      questions = {
        is_true: {
          type: 'noul',
          instructions:
            'Is this statement scientifically or factually accurate according to standard HSC textbooks?',
        },
        rigor_score: {
          type: 'score',
          instructions: 'Rate the factual precision and completeness of this claim (0 to 3).',
          criteria: [
            '0 - False or contradicts established textbook science',
            '1 - Misleading or omits essential boundary conditions',
            '2 - Mostly accurate with minor imprecision',
            '3 - Completely accurate and exam-safe',
          ],
        },
        exam_verdict: {
          type: 'choice',
          instructions: 'How should a student handle this claim in an HSC board exam?',
          criteria: {
            Accept: 'Accurate textbook principle — safe to state directly',
            Qualify: 'Conditionally true — must specify assumptions or constraints',
            Reject: 'Contains a misconception — rewrite before using in an answer',
          },
        },
      };
    }

    try {
      const result = await ai.decisions.create({
        model: 'gemini-decision-1',
        input,
        questions,
      });

      const answerMap = result?.answers ?? {};
      const entries = Object.keys(questions)
        .filter((qId) => Boolean(answerMap[qId]))
        .map((qId) => ({
          questionId: qId,
          ...answerMap[qId],
        }));

      if (entries.length === 0) {
        res.status(502).json({ error: 'Decision model returned no calibrated answers.' });
        return;
      }

      res.json({
        modelUsed: 'gemini-decision-1',
        task,
        answers: entries,
      });
    } catch (err) {
      console.error('Gemini decision failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Calibrated Decision engine could not evaluate this input.'),
      });
    }
  });

  // ---------------------------------------------------------------------------
  // Document & File Analyzer (gemini-4-hydrogen: PDF, DOCX, XLSX, PPTX)
  // ---------------------------------------------------------------------------
  const ALLOWED_DOC_MIMES = new Set([
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ]);
  const EXT_TO_MIME: Record<string, string> = {
    '.pdf': 'application/pdf',
    '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  };
  const docUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 20 * 1024 * 1024 },
  });

  app.post('/api/ai/analyze-doc', async (req, res) => {
    const ipLimit = aiLimiter(`ai_doc:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    try {
      await new Promise<void>((resolve, reject) => {
        docUpload.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    } catch (uploadErr) {
      const msg =
        uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE'
          ? 'File exceeds the 20 MB upload limit.'
          : uploadErr instanceof Error
            ? uploadErr.message
            : 'Invalid multipart upload.';
      res.status(400).json({ error: msg });
      return;
    }

    const file = req.file;
    if (!file || !file.buffer || file.buffer.length === 0) {
      res.status(400).json({ error: 'Please upload a PDF, DOCX, XLSX, or PPTX file.' });
      return;
    }

    const originalName = cleanPushText(file.originalname, 'document.pdf', 140);
    const ext = path.extname(originalName).toLowerCase();
    const resolvedMime =
      ALLOWED_DOC_MIMES.has(file.mimetype) ? file.mimetype : EXT_TO_MIME[ext] || '';

    if (!ALLOWED_DOC_MIMES.has(resolvedMime) || !(ext in EXT_TO_MIME)) {
      res.status(400).json({
        error: 'Unsupported document type. Upload only .pdf, .docx, .xlsx, or .pptx files.',
      });
      return;
    }

    const rawMode = String(req.body?.mode || 'summary');
    const mode = (['summary', 'extract', 'qa'] as const).includes(
      rawMode as 'summary' | 'extract' | 'qa'
    )
      ? (rawMode as 'summary' | 'extract' | 'qa')
      : 'summary';
    const language = req.body?.language === 'bn' ? 'bn' : 'en';
    const question = String(req.body?.question || '').trim().slice(0, 2000);

    if (mode === 'qa' && !question) {
      res.status(400).json({ error: 'Enter a question to ask about your uploaded document.' });
      return;
    }

    const langLine =
      language === 'bn'
        ? 'Write your response in clear, academic Bangla (বাংলা) with equations formatted in LaTeX ($...$ / $$...$$).'
        : 'Write your response in clear, well-structured English with equations formatted in LaTeX ($...$ / $$...$$).';

    const taskLine =
      mode === 'extract'
        ? 'Extract all key tables, formulas, numerical datasets, definitions, and structured revision points from this document cleanly.'
        : mode === 'qa'
          ? `Answer the student's specific question strictly grounded in this document:\n${question}`
          : 'Provide an executive HSC study summary: 1) Core Topic Overview, 2) Key Points & Formulas, 3) Important Exam Takeaways, 4) Quick Self-Check Questions.';

    let uploadedFileName: string | null = null;
    try {
      let filePart:
        | { inlineData: { data: string; mimeType: string } }
        | { fileData: { fileUri: string; mimeType: string } };

      if (file.buffer.length <= 12 * 1024 * 1024) {
        filePart = {
          inlineData: {
            mimeType: resolvedMime,
            data: file.buffer.toString('base64'),
          },
        };
      } else {
        const uploaded = await ai.files.upload({
          file: new Blob([new Uint8Array(file.buffer)], { type: resolvedMime }),
          config: { mimeType: resolvedMime, displayName: originalName },
        });
        if (!uploaded.uri) {
          throw new Error('File upload service did not return a valid file URI.');
        }
        uploadedFileName = uploaded.name || null;
        filePart = {
          fileData: {
            fileUri: uploaded.uri,
            mimeType: uploaded.mimeType || resolvedMime,
          },
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            role: 'user',
            parts: [
              filePart,
              {
                text: `File Name: ${originalName}\n${langLine}\n\n${taskLine}${
                  mode !== 'qa' && question ? `\n\nAdditional Focus Request: ${question}` : ''
                }`,
              },
            ],
          },
        ],
        config: {
          systemInstruction:
            'You are an academic document analyst for HSC students. Stay strictly grounded in the uploaded file content; do not invent facts not supported by the file. Use clean markdown headings, bullet lists, and valid LaTeX ($...$ / $$...$$) where needed.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const answer = (response.text || '').trim();
      if (!answer) {
        res.status(502).json({ error: 'The document analyzer returned an empty response.' });
        return;
      }

      res.json({
        answer,
        fileName: originalName,
        mimeType: resolvedMime,
        sizeBytes: file.buffer.length,
        modelUsed: 'gemini-4-hydrogen',
      });
    } catch (err) {
      console.error('Gemini analyze-doc failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Could not analyze the uploaded document. Please try again.'),
      });
    } finally {
      if (uploadedFileName) {
        await ai.files.delete({ name: uploadedFileName }).catch(() => {});
      }
    }
  });

  // Word-by-word SSE streaming Document Analyzer (PDF, DOCX, XLSX, PPTX up to 20 MB)
  app.post('/api/ai/analyze-doc-stream', async (req, res) => {
    const ipLimit = aiLimiter(`ai_doc_stream:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    try {
      await new Promise<void>((resolve, reject) => {
        docUpload.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    } catch (uploadErr) {
      const msg =
        uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE'
          ? 'File exceeds the 20 MB upload limit.'
          : uploadErr instanceof Error
            ? uploadErr.message
            : 'Invalid multipart upload.';
      res.status(400).json({ error: msg });
      return;
    }

    const file = req.file;
    if (!file || !file.buffer || file.buffer.length === 0) {
      res.status(400).json({ error: 'Please upload a PDF, DOCX, XLSX, or PPTX file.' });
      return;
    }

    const originalName = cleanPushText(file.originalname, 'document.pdf', 140);
    const ext = path.extname(originalName).toLowerCase();
    const resolvedMime =
      ALLOWED_DOC_MIMES.has(file.mimetype) ? file.mimetype : EXT_TO_MIME[ext] || '';

    if (!ALLOWED_DOC_MIMES.has(resolvedMime) || !(ext in EXT_TO_MIME)) {
      res.status(400).json({
        error: 'Unsupported document type. Upload only .pdf, .docx, .xlsx, or .pptx files.',
      });
      return;
    }

    const rawMode = String(req.body?.mode || 'summary');
    const mode = (['summary', 'extract', 'qa'] as const).includes(
      rawMode as 'summary' | 'extract' | 'qa'
    )
      ? (rawMode as 'summary' | 'extract' | 'qa')
      : 'summary';
    const language = req.body?.language === 'bn' ? 'bn' : 'en';
    const question = String(req.body?.question || '').trim().slice(0, 2000);

    if (mode === 'qa' && !question) {
      res.status(400).json({ error: 'Enter a question to ask about your uploaded document.' });
      return;
    }

    const langLine =
      language === 'bn'
        ? 'Write your response in clear, academic Bangla (বাংলা) with equations formatted in LaTeX ($...$ / $$...$$).'
        : 'Write your response in clear, well-structured English with equations formatted in LaTeX ($...$ / $$...$$).';

    const taskLine =
      mode === 'extract'
        ? 'Extract all key tables, formulas, numerical datasets, definitions, and structured revision points from this document cleanly.'
        : mode === 'qa'
          ? `Answer the student's specific question strictly grounded in this document:\n${question}`
          : 'Provide an executive HSC study summary: 1) Core Topic Overview, 2) Key Points & Formulas, 3) Important Exam Takeaways, 4) Quick Self-Check Questions.';

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    let closed = false;
    req.on('close', () => {
      closed = true;
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (closed || res.writableEnded) return;
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    let uploadedFileName: string | null = null;
    try {
      let filePart:
        | { inlineData: { data: string; mimeType: string } }
        | { fileData: { fileUri: string; mimeType: string } };

      if (file.buffer.length <= 12 * 1024 * 1024) {
        filePart = {
          inlineData: {
            mimeType: resolvedMime,
            data: file.buffer.toString('base64'),
          },
        };
      } else {
        const uploaded = await ai.files.upload({
          file: new Blob([new Uint8Array(file.buffer)], { type: resolvedMime }),
          config: { mimeType: resolvedMime, displayName: originalName },
        });
        if (!uploaded.uri) {
          throw new Error('File upload service did not return a valid file URI.');
        }
        uploadedFileName = uploaded.name || null;
        filePart = {
          fileData: {
            fileUri: uploaded.uri,
            mimeType: uploaded.mimeType || resolvedMime,
          },
        };
      }

      const stream = await ai.models.generateContentStream({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            role: 'user',
            parts: [
              filePart,
              {
                text: `File Name: ${originalName}\n${langLine}\n\n${taskLine}${
                  mode !== 'qa' && question ? `\n\nAdditional Focus Request: ${question}` : ''
                }`,
              },
            ],
          },
        ],
        config: {
          systemInstruction:
            'You are an academic document analyst for HSC students. Stay strictly grounded in the uploaded file content; do not invent facts not supported by the file. Use clean markdown headings, bullet lists, and valid LaTeX ($...$ / $$...$$) where needed.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      let totalChars = 0;
      for await (const chunk of stream) {
        if (closed) break;
        const delta = chunk.text || '';
        if (delta) {
          totalChars += delta.length;
          writeEvent({ delta });
        }
      }

      if (totalChars === 0 && !closed) {
        writeEvent({ error: 'The document analyzer returned an empty response.' });
      } else {
        writeEvent({
          done: true,
          fileName: originalName,
          mimeType: resolvedMime,
          sizeBytes: file.buffer.length,
          modelUsed: 'gemini-4-hydrogen',
        });
      }
    } catch (err) {
      console.error('Gemini analyze-doc-stream failed:', err);
      writeEvent({
        error: formatFriendlyAiError(err, 'Could not analyze the uploaded document. Please try again.'),
      });
    } finally {
      if (uploadedFileName) {
        await ai.files.delete({ name: uploadedFileName }).catch(() => {});
      }
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // ---------------------------------------------------------------------------
  // PDF to Custom Flashcard Deck Generator (gemini-4-hydrogen)
  // ---------------------------------------------------------------------------
  app.post('/api/ai/pdf-flashcards', async (req, res) => {
    const ipLimit = aiLimiter(`ai_pdf_cards:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'AI rate limit reached. Please wait a moment.' });
      return;
    }
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    try {
      await new Promise<void>((resolve, reject) => {
        docUpload.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    } catch (uploadErr) {
      const msg =
        uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE'
          ? 'PDF exceeds the 20 MB upload limit.'
          : uploadErr instanceof Error
            ? uploadErr.message
            : 'Invalid multipart upload.';
      res.status(400).json({ error: msg });
      return;
    }

    const file = req.file;
    if (!file || !file.buffer || file.buffer.length === 0) {
      res.status(400).json({ error: 'Please upload a .pdf file to generate flashcards.' });
      return;
    }

    const originalName = cleanPushText(file.originalname, 'study-notes.pdf', 140);
    const ext = path.extname(originalName).toLowerCase();
    const isPdf = file.mimetype === 'application/pdf' || ext === '.pdf';
    if (!isPdf) {
      res.status(400).json({ error: 'Only .pdf files are supported for PDF flashcard generation.' });
      return;
    }

    const rawCount = Number(req.body?.cardCount ?? 12);
    const cardCount = Number.isFinite(rawCount) ? Math.max(4, Math.min(25, Math.round(rawCount))) : 12;
    const subjectHint = cleanPushText(req.body?.subject, 'General', 80);
    const language = req.body?.language === 'bn' ? 'bn' : 'en';
    const focusTopic = cleanPushText(req.body?.focusTopic, '', 240);

    const langDirective =
      language === 'bn'
        ? 'Write the deck title, description, fronts, backs, and hints in clear Bangla (বাংলা), keeping scientific symbols and formulas accurate.'
        : 'Write the deck title, description, fronts, backs, and hints in clear, concise English.';

    let uploadedFileName: string | null = null;
    try {
      let filePart:
        | { inlineData: { data: string; mimeType: string } }
        | { fileData: { fileUri: string; mimeType: string } };

      if (file.buffer.length <= 12 * 1024 * 1024) {
        filePart = {
          inlineData: {
            mimeType: 'application/pdf',
            data: file.buffer.toString('base64'),
          },
        };
      } else {
        const uploaded = await ai.files.upload({
          file: new Blob([new Uint8Array(file.buffer)], { type: 'application/pdf' }),
          config: { mimeType: 'application/pdf', displayName: originalName },
        });
        if (!uploaded.uri) {
          throw new Error('PDF upload service did not return a valid file URI.');
        }
        uploadedFileName = uploaded.name || null;
        filePart = {
          fileData: {
            fileUri: uploaded.uri,
            mimeType: 'application/pdf',
          },
        };
      }

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          {
            role: 'user',
            parts: [
              filePart,
              {
                text: `Source PDF: ${originalName}
Preferred Subject Context: ${subjectHint}
${focusTopic ? `Specific Chapter / Focus: ${focusTopic}\n` : ''}${langDirective}

Generate exactly ${cardCount} high-yield interactive study flashcards directly grounded in the uploaded PDF.
Each card must have:
- front: A crisp question, term, concept, or formula prompt (max 220 characters; distinct across cards so they work well in quiz mode)
- back: A concise, accurate answer or definition (max 280 characters)
- hint: A short memory clue (max 100 characters, without giving away the answer)
Return valid JSON matching the requested schema.`,
              },
            ],
          },
        ],
        config: {
          systemInstruction:
            'You create crisp, accurate HSC study flashcards grounded strictly in the uploaded PDF. Avoid overly long paragraphs on card backs so cards stay sharp for flashcard flip and timed recall quiz modes.',
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              subject: { type: Type.STRING },
              description: { type: Type.STRING },
              cards: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    front: { type: Type.STRING },
                    back: { type: Type.STRING },
                    hint: { type: Type.STRING },
                  },
                  required: ['front', 'back', 'hint'],
                },
              },
            },
            required: ['title', 'subject', 'description', 'cards'],
          },
        },
      });

      const rawJson = (response.text || '{}')
        .replace(/^```json\s*/i, '')
        .replace(/```\s*$/, '')
        .trim();
      const parsed = JSON.parse(rawJson) as {
        title?: unknown;
        subject?: unknown;
        description?: unknown;
        cards?: Array<{ front?: unknown; back?: unknown; hint?: unknown }>;
      };

      const rawCards = Array.isArray(parsed.cards) ? parsed.cards : [];
      const cards = rawCards
        .slice(0, 25)
        .map((c) => ({
          front: cleanPushText(typeof c.front === 'string' ? c.front : '', '', 600),
          back: cleanPushText(typeof c.back === 'string' ? c.back : '', '', 1200),
          hint: cleanPushText(typeof c.hint === 'string' ? c.hint : '', '', 240),
        }))
        .filter((c) => c.front.length > 0 && c.back.length > 0);

      if (cards.length === 0) {
        res.status(502).json({ error: 'Could not extract any flashcards from this PDF.' });
        return;
      }

      res.json({
        title: cleanPushText(
          typeof parsed.title === 'string' ? parsed.title : '',
          originalName.replace(/\.pdf$/i, ''),
          120
        ),
        subject: cleanPushText(
          typeof parsed.subject === 'string' ? parsed.subject : '',
          subjectHint,
          80
        ),
        description: cleanPushText(
          typeof parsed.description === 'string' ? parsed.description : '',
          `Generated from ${originalName}`,
          300
        ),
        cards,
        fileName: originalName,
        modelUsed: 'gemini-4-hydrogen',
      });
    } catch (err) {
      console.error('Gemini pdf-flashcards failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Could not generate flashcards from this PDF. Please try again.'),
      });
    } finally {
      if (uploadedFileName) {
        await ai.files.delete({ name: uploadedFileName }).catch(() => {});
      }
    }
  });

  // ---------------------------------------------------------------------------
  // Multimodal Semantic Study Search via Gemini Embedding 2
  // ---------------------------------------------------------------------------
  type SemanticCategory = 'formula' | 'practical' | 'syllabus' | 'lab3d' | 'feature';
  interface SemanticCorpusDoc {
    id: string;
    category: SemanticCategory;
    subject: string;
    title: string;
    banglaTitle?: string;
    subtitle: string;
    targetTab: 'formulas' | 'resources' | 'lab3d' | 'hub' | 'results' | 'ai-studio' | 'games' | 'messages';
    extra?: string;
    embedText: string;
  }

  const normalizeEmbeddingVec = (values: number[]): number[] => {
    let normSq = 0;
    for (let i = 0; i < values.length; i += 1) {
      normSq += values[i] * values[i];
    }
    const inv = normSq > 0 ? 1 / Math.sqrt(normSq) : 0;
    if (inv === 0) return values;
    return values.map((v) => v * inv);
  };

  const dotProductVec = (a: number[], b: number[]): number => {
    const len = Math.min(a.length, b.length);
    let sum = 0;
    for (let i = 0; i < len; i += 1) {
      sum += a[i] * b[i];
    }
    return sum;
  };

  const buildSemanticCorpusDocs = (): SemanticCorpusDoc[] => {
    const docs: SemanticCorpusDoc[] = [];

    for (const f of HSC_FORMULAS) {
      docs.push({
        id: f.id,
        category: 'formula',
        subject: f.subject,
        title: f.title,
        banglaTitle: f.banglaTitle,
        subtitle: `${f.subject} · ${f.chapter} — ${f.formula}`,
        targetTab: 'formulas',
        extra: f.formula,
        embedText: [
          `HSC Formula (${f.stream}, ${f.subject}, ${f.chapter})`,
          `Title: ${f.title}${f.banglaTitle ? ` / ${f.banglaTitle}` : ''}`,
          `Equation: ${f.formula}`,
          `Variables & Details: ${f.variables}`,
          `Board Tip: ${f.boardTip}`,
        ].join('\n'),
      });
    }

    for (const s of HSC_SYLLABUS_CHAPTERS) {
      docs.push({
        id: s.id,
        category: 'syllabus',
        subject: s.subject,
        title: s.chapter,
        subtitle: `${s.subject} · ${s.weightage}`,
        targetTab: 'formulas',
        embedText: `HSC Syllabus (${s.stream}, ${s.subject}): ${s.chapter}. Weightage: ${s.weightage}. ${s.explanation || ''}`,
      });
    }

    for (const p of HSC_PRACTICAL_PDFS) {
      docs.push({
        id: p.id,
        category: 'practical',
        subject: p.subject,
        title: p.title,
        banglaTitle: p.titleBn,
        subtitle: `${p.code} · ${p.paper} — ${p.formula}`,
        targetTab: 'resources',
        extra: p.code,
        embedText: [
          `HSC Practical Experiment (${p.subject} / ${p.subjectBn}, ${p.code})`,
          `Title: ${p.title} / ${p.titleBn}`,
          `Theory: ${p.theory} ${p.theoryBn}`,
          `Formula: ${p.formula}`,
          `Apparatus: ${p.apparatus.join(', ')}`,
        ].join('\n'),
      });
    }

    const staticEntries: SemanticCorpusDoc[] = [
      {
        id: 'lab3d-dna',
        category: 'lab3d',
        subject: 'Biology 3D Lab',
        title: 'DNA Double Helix (3D Model)',
        banglaTitle: 'DNA দ্বিসূত্রক হেলিক্স (3D মডেল)',
        subtitle: 'Watson-Crick B-DNA structure, hydrogen base pairs A=T and G=C, major/minor groove',
        targetTab: 'lab3d',
        extra: 'DNA',
        embedText: '3D Biology DNA double helix model, nucleotide base pairing Adenine Thymine Guanine Cytosine helix structure.',
      },
      {
        id: 'lab3d-cell',
        category: 'lab3d',
        subject: 'Biology 3D Lab',
        title: 'Eukaryotic Animal Cell (3D Model)',
        banglaTitle: 'প্রকৃতকোষী প্রাণিকোষ (3D মডেল)',
        subtitle: 'Interactive organelles: Nucleus, Rough ER, Golgi apparatus, Centrioles, Mitochondria',
        targetTab: 'lab3d',
        extra: 'CELL',
        embedText: '3D Eukaryotic animal cell anatomy nucleus nucleolus golgi body endoplasmic reticulum lysosomes ribosomes.',
      },
      {
        id: 'lab3d-mito',
        category: 'lab3d',
        subject: 'Biology 3D Lab',
        title: 'Mitochondrion Cutaway (3D Model)',
        banglaTitle: 'মাইটোকন্ড্রিয়া প্রস্থচ্ছেদ (3D মডেল)',
        subtitle: 'Inner membrane cristae folds, matrix, ATP synthase oxysomes, circular mtDNA',
        targetTab: 'lab3d',
        extra: 'MITO',
        embedText: '3D Mitochondria organelle cellular respiration ATP synthesis cristae inner membrane powerhouse of cell.',
      },
      {
        id: 'lab3d-phage',
        category: 'lab3d',
        subject: 'Biology 3D Lab',
        title: 'Bacteriophage T4 Virus (3D Model)',
        banglaTitle: 'ব্যাকটেরিওফাজ T4 ভাইরাস (3D মডেল)',
        subtitle: 'Icosahedral protein capsid head, collar, contractile sheath, baseplate, 6 tail fibers',
        targetTab: 'lab3d',
        extra: 'PHAGE',
        embedText: '3D Bacteriophage T4 virus microbiology lytic cycle capsid head tail fibers DNA injection E. coli.',
      },
      {
        id: 'lab3d-neuron',
        category: 'lab3d',
        subject: 'Biology 3D Lab',
        title: 'Multipolar Motor Neuron (3D Model)',
        banglaTitle: 'মাল্টিপোলার মোটর নিউরন (3D মডেল)',
        subtitle: 'Soma, dendrites, Schwann myelin sheath, Nodes of Ranvier, axon terminals',
        targetTab: 'lab3d',
        extra: 'NEURON',
        embedText: '3D Motor neuron nerve cell signal transmission synapse myelin sheath axon dendrite nervous system.',
      },
      {
        id: 'feat-board-result',
        category: 'feature',
        subject: 'Official Board Results',
        title: 'Official HSC & SSC Board Result + Marksheet PDF',
        banglaTitle: 'অফিসিয়াল HSC ও SSC বোর্ড রেজাল্ট ও মার্কশিট PDF',
        subtitle: 'Lookup Bangladesh Education Board GPA & subject grades by Roll, Reg, Year & download PDF marksheet',
        targetTab: 'results',
        embedText: 'Check official Bangladesh HSC Alim SSC Dakhil exam result marksheet download roll number registration board Dhaka Rajshahi GPA.',
      },
      {
        id: 'feat-offline-quiz',
        category: 'feature',
        subject: 'Academic Hub',
        title: 'Offline Quiz & Pre-Cached MCQ Practice',
        banglaTitle: 'অফলাইন কুইজ ও প্রি-ক্যাশড MCQ অনুশীলন',
        subtitle: 'Timed HSC MCQs cached locally for offline exam practice without internet',
        targetTab: 'hub',
        embedText: 'Offline quiz practice test without internet cached HSC MCQ drill Pomodoro timer countdown.',
      },
      {
        id: 'feat-ai-studio',
        category: 'feature',
        subject: 'AI Study Studio',
        title: 'AI CQ/MCQ Solver, Photo Problem & PDF Flashcards',
        banglaTitle: 'AI সৃজনশীল/MCQ সমাধান ও PDF ফ্ল্যাশকার্ড',
        subtitle: 'Snap math/physics photo, generate vector diagrams, turn chapter PDFs into flip flashcards',
        targetTab: 'ai-studio',
        embedText: 'Gemini AI study tutor solve creative question CQ MCQ snap math physics photo diagram PDF flashcards Bangla English.',
      },
    ];

    docs.push(...staticEntries);
    return docs;
  };

  interface IndexedSemanticDoc {
    doc: SemanticCorpusDoc;
    vector: number[];
  }

  let semanticCorpusCache: IndexedSemanticDoc[] | null = null;
  let semanticIndexPromise: Promise<IndexedSemanticDoc[]> | null = null;

  const ensureSemanticIndex = async (ai: GoogleGenAI): Promise<IndexedSemanticDoc[]> => {
    if (semanticCorpusCache && semanticCorpusCache.length > 0) {
      return semanticCorpusCache;
    }
    if (semanticIndexPromise) {
      return semanticIndexPromise;
    }

    semanticIndexPromise = (async () => {
      const docs = buildSemanticCorpusDocs();
      const indexed: IndexedSemanticDoc[] = [];
      const batchSize = 6;

      for (let i = 0; i < docs.length; i += batchSize) {
        const chunk = docs.slice(i, i + batchSize);
        const results = await Promise.allSettled(
          chunk.map(async (doc) => {
            const resp = await ai.models.embedContent({
              model: 'gemini-embedding-2',
              contents: doc.embedText,
            });
            const raw = resp.embeddings?.[0]?.values;
            if (!Array.isArray(raw) || raw.length === 0) {
              throw new Error(`Empty embedding for ${doc.id}`);
            }
            return {
              doc,
              vector: normalizeEmbeddingVec(raw),
            };
          })
        );
        for (const r of results) {
          if (r.status === 'fulfilled') {
            indexed.push(r.value);
          }
        }
      }

      if (indexed.length > 0) {
        semanticCorpusCache = indexed;
      }
      return indexed;
    })().finally(() => {
      semanticIndexPromise = null;
    });

    return semanticIndexPromise;
  };

  app.post('/api/ai/semantic-search', async (req, res) => {
    const ipLimit = aiLimiter(`ai_semantic:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ error: 'Search rate limit reached. Please wait a moment.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const ai = getGeminiClient('v1beta');
    if (!ai) {
      res.status(503).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
      return;
    }

    const queryText = String(req.body?.query || '').trim().slice(0, 1000);
    const mediaBase64 = typeof req.body?.mediaBase64 === 'string' ? req.body.mediaBase64.trim() : '';
    const mediaMimeType =
      typeof req.body?.mediaMimeType === 'string' ? req.body.mediaMimeType.trim() : '';
    const rawCategory = String(req.body?.category || 'all');
    const topK = Math.max(1, Math.min(15, Number(req.body?.topK || 8) || 8));

    if (!queryText && !mediaBase64) {
      res.status(400).json({ error: 'Enter a search concept, question, image, or audio clip.' });
      return;
    }

    const allowedMediaMimes = new Set([
      'image/jpeg',
      'image/png',
      'image/webp',
      'audio/mp3',
      'audio/mpeg',
      'audio/wav',
      'audio/webm',
      'audio/ogg',
    ]);

    const queryContents: Array<string | { inlineData: { data: string; mimeType: string } }> = [];
    if (queryText) {
      queryContents.push(queryText);
    }
    if (mediaBase64) {
      if (!allowedMediaMimes.has(mediaMimeType) || mediaBase64.length > 4_000_000) {
        res.status(400).json({
          error: 'Attached photo or audio must be JPEG/PNG/WebP/MP3/WAV/WebM under 3 MB.',
        });
        return;
      }
      queryContents.push({
        inlineData: {
          data: mediaBase64,
          mimeType: mediaMimeType,
        },
      });
    }

    try {
      const [corpus, queryEmbedResp] = await Promise.all([
        ensureSemanticIndex(ai),
        ai.models.embedContent({
          model: 'gemini-embedding-2',
          contents: queryContents.length === 1 && typeof queryContents[0] === 'string'
            ? queryContents[0]
            : queryContents,
        }),
      ]);

      const rawQueryVec = queryEmbedResp.embeddings?.[0]?.values;
      if (!Array.isArray(rawQueryVec) || rawQueryVec.length === 0) {
        res.status(502).json({ error: 'Semantic embedding returned empty vector.' });
        return;
      }
      if (corpus.length === 0) {
        res.status(502).json({ error: 'Study search index is warming up. Please try again.' });
        return;
      }

      const queryVec = normalizeEmbeddingVec(rawQueryVec);
      const filteredCorpus =
        rawCategory === 'all'
          ? corpus
          : corpus.filter((item) => item.doc.category === rawCategory);

      const scored = filteredCorpus
        .map((item) => ({
          id: item.doc.id,
          category: item.doc.category,
          subject: item.doc.subject,
          title: item.doc.title,
          banglaTitle: item.doc.banglaTitle,
          subtitle: item.doc.subtitle,
          targetTab: item.doc.targetTab,
          extra: item.doc.extra,
          score: Number(dotProductVec(queryVec, item.vector).toFixed(4)),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, topK);

      res.json({
        matches: scored,
        modelUsed: 'gemini-embedding-2',
        corpusSize: filteredCorpus.length,
      });
    } catch (err) {
      console.error('Gemini semantic search failed:', err);
      res.status(502).json({
        error: formatFriendlyAiError(err, 'Smart semantic search failed. Please retry.'),
      });
    }
  });

  app.post('/api/files/upload', async (req, res) => {
    const rate = fileUploadLimiter(`upload:${clientIp(req)}`);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSec));
      res.status(429).json({ error: 'Too many file uploads. Please wait a moment.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required before uploading files.' });
      return;
    }

    try {
      await new Promise<void>((resolve, reject) => {
        studentFileMulter.single('file')(req, res, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    } catch (uploadErr) {
      const isTooBig =
        uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE';
      res.status(isTooBig ? 413 : 400).json({
        error: isTooBig
          ? 'File exceeds the 15 MB maximum attachment limit.'
          : uploadErr instanceof Error
            ? uploadErr.message
            : 'Invalid multipart file upload.',
      });
      return;
    }

    const file = req.file;
    if (!file || !file.buffer || file.buffer.length === 0) {
      res.status(400).json({ error: 'No file selected or uploaded file is empty.' });
      return;
    }
    if (file.buffer.length > MAX_CHAT_FILE_BYTES) {
      res.status(413).json({ error: 'File exceeds the 15 MB maximum attachment limit.' });
      return;
    }

    const rawOriginalName = cleanPushText(file.originalname, 'attachment.pdf', 120);
    const cleanedDisplayName = rawOriginalName.replace(/[/\\:*?"<>|]/g, '_');
    const safeUrlName = cleanedDisplayName.replace(/[^a-zA-Z0-9._-]/g, '_') || 'attachment.pdf';
    const dotIdx = safeUrlName.lastIndexOf('.');
    const ext = dotIdx >= 0 ? safeUrlName.slice(dotIdx + 1).toLowerCase() : '';
    const resolvedMime = ALLOWED_STUDENT_EXT_TO_MIME[ext];

    if (!resolvedMime) {
      res.status(400).json({
        error: 'Unsupported file format. Allowed: PDF, DOC, DOCX, PPT, PPTX, XLS, XLSX, TXT, JPG, PNG, WEBP.',
      });
      return;
    }

    // Reject script/SVG/HTML disguised uploads
    const rawClientMime = (file.mimetype || '').toLowerCase();
    if (
      rawClientMime.includes('html') ||
      rawClientMime.includes('svg') ||
      rawClientMime.includes('javascript')
    ) {
      res.status(400).json({ error: 'Executable or SVG/HTML uploads are blocked for security.' });
      return;
    }

    if (!isSafeUploadedMagicBytes(ext, file.buffer)) {
      res.status(400).json({
        error: 'Uploaded file signature does not match its declared extension.',
      });
      return;
    }

    const rawVisibility = String(req.body?.visibility || '').trim();
    const rawScope = String(req.body?.scope || '').trim();
    const rawThreadId = String(req.body?.threadId || '').trim();
    const purpose = cleanPushText(req.body?.purpose, 'chat', 40);

    const isPrivateUpload = rawVisibility === 'private' || rawScope === 'private';
    const scope: 'batch' | 'male_group' | 'female_group' | 'dm' | 'private' = isPrivateUpload
      ? 'private'
      : rawScope === 'dm' || rawScope === 'male_group' || rawScope === 'female_group'
        ? rawScope
        : 'batch';

    const callerCtx = await fetchCallerFirestoreContext(authCtx);
    if (!isPrivateUpload) {
      if (!callerCtx.isApproved && !callerCtx.isAdmin) {
        res.status(403).json({ error: 'Approved membership required before uploading chat files.' });
        return;
      }
      if (
        scope === 'male_group' &&
        !callerCtx.isAdmin &&
        (!callerCtx.isApproved ||
          callerCtx.gender !== 'male' ||
          callerCtx.genderVerifiedStatus !== 'verified')
      ) {
        res.status(403).json({
          error: 'Male group access is strictly restricted to approved, gender-verified Male members.',
        });
        return;
      }
      if (
        scope === 'female_group' &&
        !callerCtx.isAdmin &&
        (!callerCtx.isApproved ||
          callerCtx.gender !== 'female' ||
          callerCtx.genderVerifiedStatus !== 'verified')
      ) {
        res.status(403).json({
          error: 'Female group access is strictly restricted to approved, gender-verified Female members.',
        });
        return;
      }
    }

    let threadId = '';
    if (scope === 'dm') {
      if (
        !/^[a-zA-Z0-9_-]{1,128}__[a-zA-Z0-9_-]{1,128}$/.test(rawThreadId) ||
        !rawThreadId.split('__').includes(authCtx.uid)
      ) {
        res.status(403).json({ error: 'Forbidden: invalid DM conversation thread.' });
        return;
      }
      const isDmParticipant =
        callerCtx.isAdmin || (await verifyFirestoreDmThreadMembership(authCtx, rawThreadId));
      if (!isDmParticipant) {
        res.status(403).json({
          error: 'Forbidden: you are not a verified participant in this DM conversation.',
        });
        return;
      }
      threadId = rawThreadId;
    }

    const fileId = `f_${Date.now()}_${crypto.randomBytes(6).toString('hex')}`;
    const dataPath = path.join(studentFilesDir, `${fileId}.bin`);
    const metaPath = path.join(studentFilesDir, `${fileId}.json`);
    const visibility = isPrivateUpload ? 'private' : 'scoped';

    try {
      fs.writeFileSync(dataPath, file.buffer);
      fs.writeFileSync(
        metaPath,
        JSON.stringify({
          fileId,
          ownerUid: authCtx.uid,
          visibility,
          scope,
          threadId,
          purpose,
          name: cleanedDisplayName,
          safeUrlName,
          mimeType: resolvedMime,
          size: file.buffer.length,
          createdAt: new Date().toISOString(),
        })
      );
    } catch (writeErr) {
      console.error('Failed to persist student attachment:', writeErr);
      res.status(500).json({ error: 'Server failed to store attachment. Please retry.' });
      return;
    }

    const cleanMimeBase = resolvedMime.split(';')[0].trim();
    res.status(200).json({
      url: `/api/files/${fileId}/${safeUrlName}`,
      name: cleanedDisplayName,
      mimeType: cleanMimeBase,
      size: file.buffer.length,
    });
  });

  app.get('/api/files/:fileId/:safeName', async (req, res) => {
    const fileId = String(req.params.fileId || '');
    const safeName = String(req.params.safeName || '');
    if (!/^f_[0-9]+_[a-fA-F0-9]+$/.test(fileId) || !/^[a-zA-Z0-9._-]+$/.test(safeName)) {
      res.status(400).json({ error: 'Invalid file identifier.' });
      return;
    }

    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required to access student files.' });
      return;
    }

    const dataPath = path.join(studentFilesDir, `${fileId}.bin`);
    const metaPath = path.join(studentFilesDir, `${fileId}.json`);
    if (!fs.existsSync(dataPath) || !fs.existsSync(metaPath)) {
      res.status(404).json({ error: 'Attachment not found.' });
      return;
    }

    try {
      const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')) as {
        ownerUid?: string;
        visibility?: 'public' | 'private' | 'scoped';
        scope?: 'batch' | 'male_group' | 'female_group' | 'dm' | 'private';
        threadId?: string;
        mimeType?: string;
        name?: string;
        safeUrlName?: string;
      };

      const callerCtx = await fetchCallerFirestoreContext(authCtx);
      const effectiveScope =
        meta.visibility === 'private' || meta.scope === 'private'
          ? 'private'
          : meta.scope || 'batch';

      let allowed = false;
      if (effectiveScope === 'private') {
        allowed = authCtx.uid === meta.ownerUid || callerCtx.isAdmin;
      } else if (effectiveScope === 'dm') {
        if (callerCtx.isAdmin) {
          allowed = true;
        } else if (callerCtx.isApproved && meta.threadId) {
          allowed = await verifyFirestoreDmThreadMembership(authCtx, meta.threadId);
        }
      } else if (effectiveScope === 'male_group') {
        allowed =
          callerCtx.isAdmin ||
          (callerCtx.isApproved &&
            callerCtx.gender === 'male' &&
            callerCtx.genderVerifiedStatus === 'verified');
      } else if (effectiveScope === 'female_group') {
        allowed =
          callerCtx.isAdmin ||
          (callerCtx.isApproved &&
            callerCtx.gender === 'female' &&
            callerCtx.genderVerifiedStatus === 'verified');
      } else {
        allowed = callerCtx.isAdmin || callerCtx.isApproved;
      }

      if (!allowed) {
        res.status(403).json({ error: 'Forbidden: You do not have permission to access this file.' });
        return;
      }

      const ext = (safeName.split('.').pop() || '').toLowerCase();
      const mimeType = meta.mimeType || ALLOWED_STUDENT_EXT_TO_MIME[ext] || 'application/octet-stream';
      const downloadName = (meta.safeUrlName || safeName).replace(/["\r\n]/g, '_');
      const disposition = req.query.download === '1' ? 'attachment' : 'inline';

      res.setHeader('Content-Type', mimeType);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('Content-Disposition', `${disposition}; filename="${downloadName}"`);
      res.sendFile(dataPath);
    } catch {
      res.status(500).json({ error: 'Could not read stored attachment.' });
    }
  });

  // Official Bangladesh Education Board Result Proxy (live educationboardresults.gov.bd / eboardresults.com)
  const OFFICIAL_BOARD_ORIGINS = [
    'https://www.educationboardresults.gov.bd',
    'https://eboardresults.com',
  ] as const;
  const ALLOWED_BOARD_CODES = new Set([
    'barisal',
    'chittagong',
    'comilla',
    'dhaka',
    'dinajpur',
    'jessore',
    'madrasah',
    'mymensingh',
    'rajshahi',
    'sylhet',
    'tec',
  ]);
  const ALLOWED_EXAM_CODES = new Set(['hsc', 'ssc', 'jsc', 'dibs']);
  const BOARD_SESSION_TTL_MS = 10 * 60_000;
  const boardSessions = new Map<
    string,
    { origin: string; cookieHeader: string; createdAt: number }
  >();

  const pruneBoardSessions = () => {
    const now = Date.now();
    for (const [key, entry] of boardSessions.entries()) {
      if (now - entry.createdAt > BOARD_SESSION_TTL_MS) {
        boardSessions.delete(key);
      }
    }
    if (boardSessions.size > 2000) {
      const oldestKeys = Array.from(boardSessions.keys()).slice(0, boardSessions.size - 1500);
      for (const key of oldestKeys) boardSessions.delete(key);
    }
  };

  const extractSessionCookies = (headers: Headers, existingCookie = ''): string => {
    const map = new Map<string, string>();
    for (const part of existingCookie.split(';')) {
      const idx = part.indexOf('=');
      if (idx > 0) {
        map.set(part.slice(0, idx).trim(), part.slice(idx + 1).trim());
      }
    }
    const rawSetCookies =
      typeof (headers as unknown as { getSetCookie?: () => string[] }).getSetCookie === 'function'
        ? (headers as unknown as { getSetCookie: () => string[] }).getSetCookie()
        : headers.get('set-cookie')
          ? [headers.get('set-cookie') as string]
          : [];
    for (const line of rawSetCookies) {
      const firstPair = String(line).split(';')[0] || '';
      const eq = firstPair.indexOf('=');
      if (eq > 0) {
        map.set(firstPair.slice(0, eq).trim(), firstPair.slice(eq + 1).trim());
      }
    }
    return Array.from(map.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  };

  const fetchBoardCaptchaDataUrl = async (
    origin: string,
    cookieHeader: string
  ): Promise<{ captchaDataUrl: string; cookieHeader: string }> => {
    const res = await fetch(`${origin}/v2/captcha?t=${Date.now()}`, {
      method: 'GET',
      headers: {
        Cookie: cookieHeader,
        Referer: `${origin}/v2/home`,
        'User-Agent': 'Mozilla/5.0 (compatible; HSC-Ultimate-OS/1.0)',
      },
      signal: AbortSignal.timeout(12_000),
    });
    if (!res.ok) {
      throw new Error(`CAPTCHA HTTP ${res.status}`);
    }
    const updatedCookie = extractSessionCookies(res.headers, cookieHeader);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 100) {
      throw new Error('Empty CAPTCHA image from board server');
    }
    return {
      captchaDataUrl: `data:image/jpeg;base64,${buf.toString('base64')}`,
      cookieHeader: updatedCookie,
    };
  };

  const parseSameOriginBoardUrl = (origin: string, relativePath: unknown): URL | null => {
    if (typeof relativePath !== 'string' || !relativePath.trim()) return null;
    try {
      const resolved = new URL(relativePath.trim(), `${origin}/v2/home`);
      if (resolved.origin !== origin || !resolved.pathname.startsWith('/v2/')) {
        return null;
      }
      return resolved;
    } catch {
      return null;
    }
  };

  interface BoardSubjectRow {
    code: string;
    name: string;
    theory: string;
    practical: string;
    mcq: string;
    total: string;
    grade: string;
  }

  const parseDisplayDetailsBlock = (
    displayDetails: string,
    showMarks: boolean,
    totalOnly: boolean,
    hideFailed: boolean
  ): { rows: BoardSubjectRow[]; codes: string[][]; subs: string[] } => {
    const entries = displayDetails
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const rows: BoardSubjectRow[] = [];
    const codes: string[][] = [];
    const subs: string[] = [];

    for (const item of entries) {
      const colonIdx = item.indexOf(':');
      if (colonIdx <= 0) continue;
      const rawCode = item.slice(0, colonIdx).trim();
      const rawResult = item.slice(colonIdx + 1).trim();
      if (!rawCode) continue;

      const resultParts = rawResult.split('=');
      const count = resultParts.length;
      const grade = (resultParts[count - 1] || '').trim();
      let mrksDtls = '';
      let total = '';
      if (count > 2) {
        mrksDtls = (resultParts[0] || '').trim();
        total = (resultParts[1] || '').trim();
      } else if (count > 1) {
        total = (resultParts[0] || '').trim();
      }

      if (hideFailed && grade === 'F') {
        mrksDtls = '';
        total = '';
      }

      let theory = '';
      let practical = '';
      let mcq = '';
      if (showMarks && !totalOnly && mrksDtls) {
        const papers = mrksDtls.split('-');
        const tParts: string[] = [];
        const pParts: string[] = [];
        const mParts: string[] = [];
        for (const p of papers) {
          const cols = p.split('+');
          if (cols[0]) tParts.push(cols[0].trim());
          if (cols[1]) pParts.push(cols[1].trim());
          if (cols[2]) mParts.push(cols[2].trim());
        }
        theory = tParts.join(' / ');
        practical = pParts.join(' / ');
        mcq = mParts.join(' / ');
      }

      const splitCodes = rawCode.split(/[+-]/).map((c) => c.trim()).filter(Boolean);
      const subDisplayCode = splitCodes.join(' / ');
      codes.push(splitCodes);
      subs.push(splitCodes.join('<br>'));

      rows.push({
        code: subDisplayCode || rawCode,
        name: '',
        theory,
        practical,
        mcq,
        total: showMarks ? total : '',
        grade,
      });
    }

    return { rows, codes, subs };
  };

  app.get('/api/board-result/session', async (req, res) => {
    const ipLimit = boardResultLimiter(`board_sess:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ ok: false, error: 'Too many requests. Please wait a minute.' });
      return;
    }
    pruneBoardSessions();

    const refreshId = String(req.query.refreshSession || '').trim();
    if (/^[a-f0-9]{16,64}$/.test(refreshId)) {
      const existing = boardSessions.get(refreshId);
      if (existing) {
        try {
          const cap = await fetchBoardCaptchaDataUrl(existing.origin, existing.cookieHeader);
          existing.cookieHeader = cap.cookieHeader;
          existing.createdAt = Date.now();
          res.json({
            ok: true,
            sessionId: refreshId,
            captchaDataUrl: cap.captchaDataUrl,
            officialOrigin: existing.origin,
          });
          return;
        } catch {
          boardSessions.delete(refreshId);
        }
      }
    }

    for (const origin of OFFICIAL_BOARD_ORIGINS) {
      try {
        const homeRes = await fetch(`${origin}/v2/home`, {
          method: 'GET',
          headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; HSC-Ultimate-OS/1.0)',
          },
          signal: AbortSignal.timeout(12_000),
        });
        if (!homeRes.ok) continue;
        const cookieHeader = extractSessionCookies(homeRes.headers);
        if (!cookieHeader) continue;

        const cap = await fetchBoardCaptchaDataUrl(origin, cookieHeader);
        const sessionId = crypto.randomBytes(16).toString('hex');
        boardSessions.set(sessionId, {
          origin,
          cookieHeader: cap.cookieHeader,
          createdAt: Date.now(),
        });

        res.json({
          ok: true,
          sessionId,
          captchaDataUrl: cap.captchaDataUrl,
          officialOrigin: origin,
        });
        return;
      } catch {
        // try mirror origin
      }
    }

    res.status(503).json({
      ok: false,
      error:
        'Official Bangladesh Education Board servers are currently busy or unreachable. Please try again in a moment.',
    });
  });

  app.post('/api/board-result/lookup', async (req, res) => {
    const ipLimit = boardResultLimiter(`board_lookup:${clientIp(req)}`);
    if (!ipLimit.allowed) {
      res.setHeader('Retry-After', String(ipLimit.retryAfterSec));
      res.status(429).json({ ok: false, error: 'Too many result lookups. Please wait a minute.' });
      return;
    }
    pruneBoardSessions();

    const sessionId = String(req.body?.sessionId || '').trim();
    const board = String(req.body?.board || '').trim().toLowerCase();
    const exam = String(req.body?.exam || '').trim().toLowerCase();
    const yearRaw = String(req.body?.year || '').trim();
    const roll = String(req.body?.roll || '').trim();
    const reg = String(req.body?.reg || '').trim();
    const captcha = String(req.body?.captcha || '').trim();

    if (!/^[a-f0-9]{16,64}$/.test(sessionId)) {
      res.status(400).json({ ok: false, error: 'Verification session expired. Refresh CAPTCHA and try again.' });
      return;
    }
    const sess = boardSessions.get(sessionId);
    if (!sess) {
      res.status(400).json({ ok: false, error: 'CAPTCHA session expired. Please reload CAPTCHA.' });
      return;
    }

    if (!ALLOWED_BOARD_CODES.has(board)) {
      res.status(400).json({ ok: false, error: 'Please select a valid Bangladesh Education Board.' });
      return;
    }
    if (!ALLOWED_EXAM_CODES.has(exam)) {
      res.status(400).json({ ok: false, error: 'Please select a valid examination (HSC/SSC/JSC/DIBS).' });
      return;
    }
    const yearNum = Number(yearRaw);
    const maxYear = new Date().getFullYear();
    if (!/^\d{4}$/.test(yearRaw) || !Number.isInteger(yearNum) || yearNum < 1996 || yearNum > maxYear) {
      res.status(400).json({ ok: false, error: `Passing year must be between 1996 and ${maxYear}.` });
      return;
    }
    if (!/^\d{4,12}$/.test(roll)) {
      res.status(400).json({ ok: false, error: 'Enter a valid numeric Roll Number (4–12 digits).' });
      return;
    }
    if (reg && !/^\d{4,16}$/.test(reg)) {
      res.status(400).json({ ok: false, error: 'Registration Number must contain 4–16 digits.' });
      return;
    }
    if (!/^[a-zA-Z0-9]{3,10}$/.test(captcha)) {
      res.status(400).json({ ok: false, error: 'Enter the CAPTCHA characters shown in the image.' });
      return;
    }

    try {
      const formBody = new URLSearchParams({
        board,
        exam,
        year: yearRaw,
        result_type: '1',
        roll,
        reg,
        eiin: '',
        dcode: '',
        ccode: '',
        captcha,
      });

      const boardRes = await fetch(`${sess.origin}/v2/getres`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          Cookie: sess.cookieHeader,
          Origin: sess.origin,
          Referer: `${sess.origin}/v2/home`,
          'X-Requested-With': 'XMLHttpRequest',
          'User-Agent': 'Mozilla/5.0 (compatible; HSC-Ultimate-OS/1.0)',
        },
        body: formBody.toString(),
        signal: AbortSignal.timeout(15_000),
      });

      sess.cookieHeader = extractSessionCookies(boardRes.headers, sess.cookieHeader);
      const rawText = await boardRes.text();
      let payload: Record<string, unknown> = {};
      try {
        payload = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        let nextCaptcha: string | undefined;
        try {
          const cap = await fetchBoardCaptchaDataUrl(sess.origin, sess.cookieHeader);
          sess.cookieHeader = cap.cookieHeader;
          nextCaptcha = cap.captchaDataUrl;
        } catch {
          // ignore
        }
        res.status(502).json({
          ok: false,
          error: 'Official board server returned an unexpected response. Please try again.',
          captchaDataUrl: nextCaptcha,
        });
        return;
      }

      let nextCaptchaDataUrl: string | undefined;
      try {
        const cap = await fetchBoardCaptchaDataUrl(sess.origin, sess.cookieHeader);
        sess.cookieHeader = cap.cookieHeader;
        sess.createdAt = Date.now();
        nextCaptchaDataUrl = cap.captchaDataUrl;
      } catch {
        // ignore refresh failure if result succeeded
      }

      if (Number(payload.status) !== 0 || !payload.res || typeof payload.res !== 'object') {
        const rawMsg =
          typeof payload.msg === 'string' && payload.msg.trim()
            ? payload.msg.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220)
            : 'No matching official result found or CAPTCHA mismatch.';
        res.status(404).json({
          ok: false,
          error: rawMsg,
          captchaDataUrl: nextCaptchaDataUrl,
        });
        return;
      }

      const rawCandidate = payload.res as Record<string, unknown>;
      const strField = (val: unknown, fallback = ''): string =>
        typeof val === 'string' || typeof val === 'number' ? String(val).trim() || fallback : fallback;

      let genderLabel = strField(rawCandidate.stud_sex);
      if (!genderLabel) {
        const rawSex = strField(rawCandidate.sex).toUpperCase().charAt(0);
        if (rawSex === '0' || rawSex === 'M') genderLabel = 'Male';
        else if (rawSex === '1' || rawSex === 'F') genderLabel = 'Female';
        else genderLabel = 'N/A';
      }

      const rawResultDetail = strField(rawCandidate.res_detail);
      const formattedResult = rawResultDetail === 'P' ? 'Passed' : rawResultDetail || 'N/A';
      const showMarks = Number(payload.showmarks) === 1;
      const totalOnly = Number(payload.totalonly) === 1;
      const hideFailed = Number(payload.hidefailed) === 1;

      const parsedPrimary = parseDisplayDetailsBlock(
        strField(rawCandidate.display_details),
        showMarks,
        totalOnly,
        hideFailed
      );
      const parsedCa = parseDisplayDetailsBlock(
        strField(rawCandidate.display_details_ca),
        showMarks,
        totalOnly,
        hideFailed
      );

      // Resolve official subject names via embedded sub_details or validated same-origin endpoint
      const subjectNameMap = new Map<string, string>();
      const ingestSubArray = (arr: unknown) => {
        if (!Array.isArray(arr)) return;
        for (const entry of arr) {
          if (entry && typeof entry === 'object') {
            const code = strField((entry as Record<string, unknown>).SUB_CODE);
            const name = strField((entry as Record<string, unknown>).SUB_NAME);
            if (code && name) subjectNameMap.set(code, name);
          }
        }
      };

      if (Array.isArray(payload.sub_details)) {
        ingestSubArray(payload.sub_details);
      } else if (typeof payload.sub === 'string' && parsedPrimary.codes.length > 0) {
        const subUrl = parseSameOriginBoardUrl(sess.origin, payload.sub);
        if (subUrl) {
          try {
            const allCodes = [...parsedPrimary.codes, ...parsedCa.codes];
            const allSubs = [...parsedPrimary.subs, ...parsedCa.subs];
            allCodes.forEach((group, idx) => {
              group.forEach((c) => subUrl.searchParams.append(`codes[${idx}][]`, c));
            });
            allSubs.forEach((s) => subUrl.searchParams.append('subs[]', s));
            const subRes = await fetch(subUrl.toString(), {
              method: 'GET',
              headers: {
                Cookie: sess.cookieHeader,
                Referer: `${sess.origin}/v2/home`,
                'X-Requested-With': 'XMLHttpRequest',
              },
              signal: AbortSignal.timeout(8_000),
            });
            if (subRes.ok) {
              const subJson = (await subRes.json()) as unknown;
              if (Array.isArray(subJson)) {
                ingestSubArray(subJson);
              } else if (subJson && typeof subJson === 'object') {
                const obj = subJson as Record<string, unknown>;
                ingestSubArray(obj.sub ?? obj.sub_details ?? obj.data);
              }
            }
          } catch {
            // Keep subject codes visible even if secondary subject lookup times out
          }
        }
      }

      const applySubjectNames = (rows: BoardSubjectRow[]) =>
        rows.map((row) => {
          const codesForRow = row.code.split('/').map((s) => s.trim()).filter(Boolean);
          const resolvedNames = codesForRow
            .map((c) => subjectNameMap.get(c))
            .filter((n): n is string => Boolean(n));
          return {
            ...row,
            name: resolvedNames.join(' / ') || `Subject ${row.code}`,
          };
        });

      let instituteName = strField(rawCandidate.inst_name);
      const eiin = strField(rawCandidate.eiin);
      if (!instituteName && eiin && typeof payload.eiin_url === 'string') {
        const eiinUrl = parseSameOriginBoardUrl(sess.origin, payload.eiin_url);
        if (eiinUrl) {
          try {
            eiinUrl.searchParams.set('eiin', eiin);
            const eiinRes = await fetch(eiinUrl.toString(), {
              method: 'GET',
              headers: {
                Cookie: sess.cookieHeader,
                Referer: `${sess.origin}/v2/home`,
                'X-Requested-With': 'XMLHttpRequest',
              },
              signal: AbortSignal.timeout(6_000),
            });
            if (eiinRes.ok) {
              const eiinJson = (await eiinRes.json()) as Record<string, unknown>;
              instituteName = strField(eiinJson.i_name || eiinJson.inst_name);
            }
          } catch {
            // fallback to EIIN code below
          }
        }
      }

      const cleanNotice =
        typeof payload.notice === 'string'
          ? payload.notice.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
          : '';

      res.json({
        ok: true,
        officialOrigin: sess.origin,
        captchaDataUrl: nextCaptchaDataUrl,
        notice: cleanNotice,
        record: {
          exam,
          year: yearRaw,
          boardCode: board,
          boardName: strField(rawCandidate.board_name, board.toUpperCase()),
          rollNo: strField(rawCandidate.roll_no, roll),
          regNo: strField(rawCandidate.regno, reg || 'N/A'),
          name: strField(rawCandidate.name, 'N/A'),
          fatherName: strField(rawCandidate.fname),
          motherName: strField(rawCandidate.mname),
          group: strField(rawCandidate.stud_group, 'N/A'),
          studentType: strField(rawCandidate.stud_type, 'Regular'),
          gender: genderLabel,
          result: formattedResult,
          gpa: strField(rawCandidate.gpa),
          dob: strField(rawCandidate.dob, 'N/A'),
          session: strField(rawCandidate.session, 'N/A'),
          instituteName: instituteName || (eiin ? `EIIN: ${eiin}` : 'N/A'),
          eiin,
          showMarks,
          totalOnly,
          subjects: applySubjectNames(parsedPrimary.rows),
          continuousAssessment: applySubjectNames(parsedCa.rows),
          fetchedAt: new Date().toISOString(),
        },
      });
    } catch {
      res.status(504).json({
        ok: false,
        error: 'Official Education Board server timed out. Please refresh CAPTCHA and retry.',
      });
    }
  });

  app.get('/ads.txt', (_req, res) => {
    const rawId = (
      pushStore.getKv('adsense_client_id') ||
      process.env.ADSENSE_CLIENT_ID ||
      'ca-pub-2880234657225511'
    ).trim();
    const pubMatch = rawId.match(/^(?:ca-)?(pub-\d{10,20})$/);
    if (!pubMatch) {
      res
        .type('text/plain')
        .send('google.com, pub-2880234657225511, DIRECT, f08c47fec0942fa0\n');
      return;
    }
    res
      .type('text/plain')
      .send(`google.com, ${pubMatch[1]}, DIRECT, f08c47fec0942fa0\n`);
  });

  app.get('/robots.txt', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Robots-Tag', 'all');
    res.status(200).type('text/plain').send(generateRobotsTxt(CANONICAL_ORIGIN));
  });

  app.get('/sitemap.xml', (_req, res) => {
    const xml = generateSitemapXml(CANONICAL_ORIGIN);
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    res.setHeader('X-Robots-Tag', 'all');
    res.status(200).type('application/xml').send(xml);
  });

  app.get('/googled014308013e62c59.html', (_req, res) => {
    res
      .type('text/html')
      .send('google-site-verification: googled014308013e62c59.html');
  });

  app.get('/llms.txt', (_req, res) => {
    const filePath = resolveAppPath('public', 'llms.txt');
    if (!fs.existsSync(filePath)) {
      res.status(404).type('text/plain').send('Not found');
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Robots-Tag', 'all');
    res.status(200).type('text/markdown; charset=utf-8').send(fs.readFileSync(filePath, 'utf8'));
  });

  const DEFAULT_GITHUB_APK_URL =
    'https://github.com/ragibbasar488-collab/hsc-os/releases/latest/download/hsc-ultimate-os.apk';
  const GITHUB_LATEST_RELEASE_API =
    'https://api.github.com/repos/ragibbasar488-collab/hsc-os/releases/latest';

  interface ReleaseVersionMeta {
    versionName: string;
    versionCode: number;
    publishedAt: string | null;
    apkSizeBytes: number | null;
    releaseNotes: string;
    releasePageUrl: string;
    fetchedAt: number;
  }

  let cachedGithubReleaseMeta: ReleaseVersionMeta | null = null;

  const parseGithubReleaseTag = (tag: string, name: string): { versionName: string; versionCode: number } => {
    const cleanTag = tag.trim().replace(/^v/i, '');
    const dashMatch = cleanTag.match(/^(\d+\.\d+\.\d+)-(\d+)$/);
    if (dashMatch) {
      return { versionName: dashMatch[1], versionCode: Math.max(1, Number(dashMatch[2]) || 1) };
    }
    const semverMatch = cleanTag.match(/(\d+\.\d+\.\d+)/);
    const buildInName = name.match(/Build\s+(\d+)/i);
    return {
      versionName: semverMatch ? semverMatch[1] : '1.0.0',
      versionCode: buildInName ? Math.max(1, Number(buildInName[1]) || 1) : 1,
    };
  };

  const fetchLatestReleaseMeta = async (): Promise<ReleaseVersionMeta | null> => {
    const now = Date.now();
    if (cachedGithubReleaseMeta && now - cachedGithubReleaseMeta.fetchedAt < 10 * 60_000) {
      return cachedGithubReleaseMeta;
    }
    try {
      const resp = await fetch(GITHUB_LATEST_RELEASE_API, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'hsc-ultimate-os-server',
        },
        signal: AbortSignal.timeout(2500),
      });
      if (!resp.ok) {
        return cachedGithubReleaseMeta;
      }
      const data = (await resp.json()) as {
        tag_name?: string;
        name?: string;
        body?: string;
        published_at?: string;
        html_url?: string;
        assets?: Array<{ name?: string; size?: number }>;
      };
      const parsed = parseGithubReleaseTag(data.tag_name || '', data.name || '');
      const apkAsset = Array.isArray(data.assets)
        ? data.assets.find((a) => String(a.name || '').toLowerCase().endsWith('.apk'))
        : undefined;
      const cleanedNotes = String(data.body || '')
        .replace(/^Installable Android APK.*$/gim, '')
        .replace(/^Signing mode:.*$/gim, '')
        .replace(/^Direct download URL:.*$/gim, '')
        .trim()
        .slice(0, 600);
      cachedGithubReleaseMeta = {
        versionName: parsed.versionName,
        versionCode: parsed.versionCode,
        publishedAt: typeof data.published_at === 'string' ? data.published_at : null,
        apkSizeBytes: typeof apkAsset?.size === 'number' && apkAsset.size > 0 ? apkAsset.size : null,
        releaseNotes: cleanedNotes,
        releasePageUrl:
          typeof data.html_url === 'string' && /^https?:\/\//i.test(data.html_url)
            ? data.html_url
            : 'https://github.com/ragibbasar488-collab/hsc-os/releases/latest',
        fetchedAt: now,
      };
      return cachedGithubReleaseMeta;
    } catch {
      return cachedGithubReleaseMeta;
    }
  };

  const resolveLocalApkFile = (): string | null => {
    const candidates = [
      resolveAppPath('public', 'hsc-ultimate-os.apk'),
      resolveAppPath('data', 'hsc-ultimate-os.apk'),
    ];
    for (const candidate of candidates) {
      try {
        if (fs.existsSync(candidate) && fs.statSync(candidate).size > 100_000) {
          return candidate;
        }
      } catch {
        // ignore stat errors
      }
    }
    return null;
  };

  interface NativeAuthHandoffEntry {
    googleIdToken: string | null;
    googleAccessToken: string | null;
    challenge: string;
    state: string;
    uid: string;
    expiresAt: number;
  }

  const NATIVE_AUTH_TTL_MS = 2 * 60 * 1000;
  const NATIVE_AUTH_MAX_ENTRIES = 500;
  const NATIVE_AUTH_STATE_RE = /^[A-Za-z0-9_-]{16,128}$/;
  const NATIVE_AUTH_CHALLENGE_RE = /^[A-Za-z0-9_-]{43}$/;
  const NATIVE_AUTH_CODE_RE = /^[A-Za-z0-9_-]{24,64}$/;
  const NATIVE_AUTH_VERIFIER_RE = /^[A-Za-z0-9_-]{43,128}$/;
  const nativeAuthHandoffs = new Map<string, NativeAuthHandoffEntry>();
  const nativeAuthRateBuckets = new Map<string, number[]>();

  const pruneNativeAuthMaps = (now: number) => {
    for (const [k, v] of nativeAuthHandoffs.entries()) {
      if (v.expiresAt <= now) nativeAuthHandoffs.delete(k);
    }
    if (nativeAuthHandoffs.size > NATIVE_AUTH_MAX_ENTRIES) {
      const overflow = nativeAuthHandoffs.size - NATIVE_AUTH_MAX_ENTRIES;
      let removed = 0;
      for (const k of nativeAuthHandoffs.keys()) {
        nativeAuthHandoffs.delete(k);
        removed += 1;
        if (removed >= overflow) break;
      }
    }
    for (const [ip, hits] of nativeAuthRateBuckets.entries()) {
      const recent = hits.filter((t) => now - t < 5 * 60 * 1000);
      if (recent.length === 0) nativeAuthRateBuckets.delete(ip);
      else nativeAuthRateBuckets.set(ip, recent);
    }
  };

  const allowNativeAuthRate = (req: Request, maxHits = 25): boolean => {
    const now = Date.now();
    pruneNativeAuthMaps(now);
    const ip = String(req.ip || req.socket.remoteAddress || 'unknown').slice(0, 80);
    const recent = (nativeAuthRateBuckets.get(ip) || []).filter((t) => now - t < 5 * 60 * 1000);
    if (recent.length >= maxHits) return false;
    recent.push(now);
    nativeAuthRateBuckets.set(ip, recent);
    return true;
  };

  const timingSafeUtf8Equal = (a: string, b: string): boolean => {
    const bufA = Buffer.from(a, 'utf8');
    const bufB = Buffer.from(b, 'utf8');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  };

  const verifyGoogleTokenOwnership = async (opts: {
    expectedEmail: string;
    googleIdToken: string | null;
    googleAccessToken: string | null;
  }): Promise<boolean> => {
    const expectedEmail = opts.expectedEmail.trim().toLowerCase();
    const expectedAud = String(
      (firebaseAppletConfig as { oAuthClientId?: string }).oAuthClientId || ''
    ).trim();
    if (!expectedEmail) return false;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      if (opts.googleIdToken) {
        const url = `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(
          opts.googleIdToken
        )}`;
        const resp = await fetch(url, { signal: controller.signal });
        if (!resp.ok) return false;
        const info = (await resp.json()) as {
          email?: string;
          email_verified?: string | boolean;
          aud?: string;
        };
        const tokenEmail = String(info.email || '').trim().toLowerCase();
        const verified = info.email_verified === true || info.email_verified === 'true';
        const audOk = !expectedAud || info.aud === expectedAud;
        return verified && tokenEmail === expectedEmail && audOk;
      }

      if (opts.googleAccessToken) {
        const url = `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(
          opts.googleAccessToken
        )}`;
        const resp = await fetch(url, { signal: controller.signal });
        if (!resp.ok) return false;
        const info = (await resp.json()) as {
          email?: string;
          email_verified?: string | boolean;
          aud?: string;
          azp?: string;
        };
        const tokenEmail = String(info.email || '').trim().toLowerCase();
        const verified = info.email_verified === true || info.email_verified === 'true';
        const audOk = !expectedAud || info.aud === expectedAud || info.azp === expectedAud;
        return verified && tokenEmail === expectedEmail && audOk;
      }

      return false;
    } catch {
      return false;
    } finally {
      clearTimeout(timer);
    }
  };

  app.post('/api/auth/native-handoff', async (req, res) => {
    if (!allowNativeAuthRate(req)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please wait a minute and try again.' });
      return;
    }

    const body = (req.body || {}) as {
      firebaseIdToken?: unknown;
      googleIdToken?: unknown;
      googleAccessToken?: unknown;
      state?: unknown;
      challenge?: unknown;
    };

    const firebaseIdToken = typeof body.firebaseIdToken === 'string' ? body.firebaseIdToken.trim() : '';
    const googleIdToken =
      typeof body.googleIdToken === 'string' && body.googleIdToken.trim()
        ? body.googleIdToken.trim()
        : null;
    const googleAccessToken =
      typeof body.googleAccessToken === 'string' && body.googleAccessToken.trim()
        ? body.googleAccessToken.trim()
        : null;
    const state = typeof body.state === 'string' ? body.state.trim() : '';
    const challenge = typeof body.challenge === 'string' ? body.challenge.trim() : '';

    if (
      !firebaseIdToken ||
      !NATIVE_AUTH_STATE_RE.test(state) ||
      !NATIVE_AUTH_CHALLENGE_RE.test(challenge) ||
      (!googleIdToken && !googleAccessToken) ||
      (googleIdToken && googleIdToken.length > 4096) ||
      (googleAccessToken && googleAccessToken.length > 4096)
    ) {
      res.status(400).json({ error: 'Invalid sign-in handoff request.' });
      return;
    }

    const verifiedCaller = await verifyRawIdToken(firebaseIdToken);
    if (!verifiedCaller) {
      res.status(401).json({ error: 'Firebase identity verification failed.' });
      return;
    }

    const ownershipOk = await verifyGoogleTokenOwnership({
      expectedEmail: verifiedCaller.email,
      googleIdToken,
      googleAccessToken,
    });
    if (!ownershipOk) {
      res.status(401).json({ error: 'Google token verification failed.' });
      return;
    }

    const code = crypto.randomBytes(24).toString('base64url');
    nativeAuthHandoffs.set(code, {
      googleIdToken,
      googleAccessToken,
      challenge,
      state,
      uid: verifiedCaller.uid,
      expiresAt: Date.now() + NATIVE_AUTH_TTL_MS,
    });

    const redirectUrl = `com.ragibbasar.hscultimateos://auth-callback?code=${encodeURIComponent(
      code
    )}&state=${encodeURIComponent(state)}`;

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ code, state, redirectUrl });
  });

  app.post('/api/auth/native-exchange', (req, res) => {
    if (!allowNativeAuthRate(req)) {
      res.status(429).json({ error: 'Too many sign-in attempts. Please wait a minute and try again.' });
      return;
    }

    const body = (req.body || {}) as {
      code?: unknown;
      codeVerifier?: unknown;
      state?: unknown;
    };

    const code = typeof body.code === 'string' ? body.code.trim() : '';
    const codeVerifier = typeof body.codeVerifier === 'string' ? body.codeVerifier.trim() : '';
    const state = typeof body.state === 'string' ? body.state.trim() : '';

    if (
      !NATIVE_AUTH_CODE_RE.test(code) ||
      !NATIVE_AUTH_VERIFIER_RE.test(codeVerifier) ||
      !NATIVE_AUTH_STATE_RE.test(state)
    ) {
      res.status(400).json({ error: 'Invalid sign-in exchange request.' });
      return;
    }

    const entry = nativeAuthHandoffs.get(code);
    nativeAuthHandoffs.delete(code);

    if (!entry || entry.expiresAt <= Date.now()) {
      res.status(400).json({ error: 'Sign-in session expired. Please try again.' });
      return;
    }

    const computedChallenge = crypto.createHash('sha256').update(codeVerifier).digest('base64url');
    if (
      !timingSafeUtf8Equal(computedChallenge, entry.challenge) ||
      !timingSafeUtf8Equal(state, entry.state)
    ) {
      res.status(403).json({ error: 'Invalid sign-in verification code.' });
      return;
    }

    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      googleIdToken: entry.googleIdToken,
      googleAccessToken: entry.googleAccessToken,
    });
  });

  app.get('/api/app/apk-info', async (_req, res) => {
    const localApk = resolveLocalApkFile();
    const localSizeBytes = localApk ? fs.statSync(localApk).size : null;
    const envUrl = (process.env.ANDROID_APK_DOWNLOAD_URL || '').trim();
    const directRemoteUrl = /^https?:\/\//i.test(envUrl) ? envUrl : DEFAULT_GITHUB_APK_URL;
    const remoteMeta = await fetchLatestReleaseMeta();

    const envVersionName = (process.env.ANDROID_LATEST_VERSION_NAME || '').trim();
    const envVersionCodeRaw = Number.parseInt((process.env.ANDROID_LATEST_VERSION_CODE || '').trim(), 10);
    const envMinCodeRaw = Number.parseInt((process.env.ANDROID_MIN_VERSION_CODE || '').trim(), 10);
    const envReleaseNotes = (process.env.ANDROID_RELEASE_NOTES || '').trim();
    const envReleaseNotesBn = (process.env.ANDROID_RELEASE_NOTES_BN || '').trim();
    const forceUpdate = (process.env.ANDROID_FORCE_UPDATE || '').trim().toLowerCase() === 'true';

    const latestVersionName = envVersionName || remoteMeta?.versionName || '1.0.0';
    const latestVersionCode =
      Number.isFinite(envVersionCodeRaw) && envVersionCodeRaw > 0
        ? envVersionCodeRaw
        : remoteMeta?.versionCode || 1;
    const minVersionCode =
      Number.isFinite(envMinCodeRaw) && envMinCodeRaw > 0 ? envMinCodeRaw : 1;

    res.setHeader('Cache-Control', 'public, max-age=120');
    res.status(200).json({
      appName: 'HSC Ultimate OS',
      appId: 'com.ragibbasar.hscultimateos',
      hasLocalApk: Boolean(localApk),
      localSizeBytes,
      apkSizeBytes: localSizeBytes ?? remoteMeta?.apkSizeBytes ?? null,
      downloadPath: '/download/android',
      remoteFallbackUrl: directRemoteUrl,
      latestVersionName,
      latestVersionCode,
      minVersionCode,
      forceUpdate,
      releaseNotes:
        envReleaseNotes ||
        remoteMeta?.releaseNotes ||
        'Performance improvements, faster AI tools, and smoother HSC study experience.',
      releaseNotesBn:
        envReleaseNotesBn ||
        'দ্রুত পারফরম্যান্স, উন্নত AI স্টাডি টুলস এবং নতুন HSC প্রস্তুতি ফিচার যুক্ত হয়েছে।',
      publishedAt: remoteMeta?.publishedAt || null,
      releasePageUrl:
        remoteMeta?.releasePageUrl ||
        'https://github.com/ragibbasar488-collab/hsc-os/releases/latest',
    });
  });

  app.get(['/download/android', '/hsc-ultimate-os.apk'], (_req, res) => {
    const localApk = resolveLocalApkFile();
    if (localApk) {
      res.setHeader('Content-Type', 'application/vnd.android.package-archive');
      res.setHeader('Content-Disposition', 'attachment; filename="hsc-ultimate-os.apk"');
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.sendFile(localApk);
      return;
    }
    const envUrl = (process.env.ANDROID_APK_DOWNLOAD_URL || '').trim();
    const targetUrl = /^https?:\/\//i.test(envUrl) ? envUrl : DEFAULT_GITHUB_APK_URL;
    res.setHeader('Cache-Control', 'no-store');
    res.redirect(302, targetUrl);
  });

  app.get('/.well-known/ard.json', (_req, res) => {
    const filePath = resolveAppPath('public', '.well-known', 'ard.json');
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('X-Robots-Tag', 'all');
    res.status(200).type('application/json; charset=utf-8').send(fs.readFileSync(filePath, 'utf8'));
  });

  const cspReportLimiter = createRateLimiter(60_000, 30);

  app.post('/api/security/csp-report', (req, res) => {
    const rate = cspReportLimiter(`csp:${clientIp(req)}`);
    if (!rate.allowed) {
      res.status(204).end();
      return;
    }
    const body = (req.body || {}) as Record<string, unknown>;
    const legacy = (body['csp-report'] as Record<string, unknown> | undefined) || body;
    const blockedUri = cleanPushText(
      legacy['blocked-uri'] ?? legacy.blockedURL ?? '',
      'unknown',
      240
    );
    const violatedDirective = cleanPushText(
      legacy['violated-directive'] ?? legacy['effective-directive'] ?? legacy.effectiveDirective ?? '',
      'unknown',
      120
    );
    const documentUri = cleanPushText(
      legacy['document-uri'] ?? legacy.documentURL ?? '',
      '/',
      240
    );
    const disposition = cleanPushText(legacy.disposition ?? 'enforce', 'enforce', 32);
    cspViolationsLog.push({
      at: new Date().toISOString(),
      blockedUri,
      violatedDirective,
      documentUri,
      disposition,
    });
    if (cspViolationsLog.length > 100) {
      cspViolationsLog.shift();
    }
    res.status(204).end();
  });

  app.get('/api/security/csp-reports', async (req, res) => {
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    if (!(await isCallerAdmin(authCtx))) {
      res.status(403).json({ error: 'Admin privileges required.' });
      return;
    }
    res.status(200).json({
      count: cspViolationsLog.length,
      reports: [...cspViolationsLog].reverse(),
    });
  });

  const applyNonceToHtmlScripts = (html: string, nonce: string): string => {
    if (!nonce) return html;
    return html.replace(/<script\b([^>]*)>/gi, (full, attrs: string) => {
      if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) {
        return full;
      }
      if (/\bnonce\s*=/i.test(attrs)) {
        return full;
      }
      return `<script nonce="${nonce}"${attrs}>`;
    });
  };

  const injectSeoIntoHtml = (
    rawHtml: string,
    pathname: string,
    nonce = ''
  ): { html: string; noindex: boolean; statusCode: number } => {
    const isPrivate = isPrivateNoIndexRoute(pathname);
    const matched = isPrivate ? null : matchPublicSeoRoute(pathname);
    const route = matched || getNotFoundSeoRoute(pathname);

    if (isPrivate) {
      const noindexHtml = applyNonceToHtmlScripts(
        rawHtml
          .replace(/<title>[\s\S]*?<\/title>/i, '<title>HSC Ultimate OS — Private Workspace</title>')
          .replace(/<link\s+rel="canonical"[\s\S]*?\/>/gi, '')
          .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[\s\S]*?\/>/gi, '')
          .replace(/<link\s+rel="preload"\s+as="image"[^>]*hsc-students-study[^>]*\/>/gi, '')
          .replace(
            /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
            '<meta name="robots" content="noindex, nofollow" />'
          ),
        nonce
      );
      return { html: noindexHtml, noindex: true, statusCode: 200 };
    }

    const safeTitle = escapeHtmlText(route.title);
    const safeDesc = escapeHtmlText(route.description);
    const safeKeywords = escapeHtmlText(route.keywords.join(', '));
    const safeCanonical = escapeHtmlText(route.canonicalUrl);
    const safeOgImage = escapeHtmlText(`${CANONICAL_ORIGIN}/hsc-students-study.png`);
    const jsonLdText = JSON.stringify(buildJsonLdGraph(route)).replace(/<\/script/gi, '<\\/script');
    const noscriptSummary = buildSsrNoscriptSummary(route);

    let html = rawHtml
      .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"[\s\S]*?\/>/i,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+name="keywords"[\s\S]*?\/>/i,
        `<meta name="keywords" content="${safeKeywords}" />`
      )
      .replace(
        /<meta\s+name="robots"[\s\S]*?\/>/i,
        `<meta name="robots" content="${
          matched ? 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' : 'noindex, follow'
        }" />`
      )
      .replace(
        /<meta\s+property="og:title"[\s\S]*?\/>/i,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+property="og:description"[\s\S]*?\/>/i,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+property="og:image"[\s\S]*?\/>/i,
        `<meta property="og:image" content="${safeOgImage}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
        `<meta name="twitter:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
        `<meta name="twitter:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
        `<meta name="twitter:image" content="${safeOgImage}" />`
      )
      .replace(
        /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
        `<script type="application/ld+json">${jsonLdText}</script>`
      )
      .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[\s\S]*?\/>/gi, '');

    if (route.kind !== 'home') {
      html = html.replace(/<link\s+rel="preload"\s+as="image"[^>]*hsc-students-study[^>]*\/>/gi, '');
    }

    if (matched) {
      if (/<link\s+rel="canonical"/i.test(html)) {
        html = html.replace(
          /<link\s+rel="canonical"[\s\S]*?\/>/i,
          `<link rel="canonical" href="${safeCanonical}" />`
        );
      } else {
        html = html.replace(
          /<\/head>/i,
          `  <link rel="canonical" href="${safeCanonical}" />\n  </head>`
        );
      }
      html = html.replace(
        /<\/head>/i,
        `  <link rel="alternate" hreflang="x-default" href="${safeCanonical}" />\n  </head>`
      );
      if (/<meta\s+property="og:url"/i.test(html)) {
        html = html.replace(
          /<meta\s+property="og:url"[\s\S]*?\/>/i,
          `<meta property="og:url" content="${safeCanonical}" />`
        );
      } else {
        html = html.replace(
          /<\/head>/i,
          `  <meta property="og:url" content="${safeCanonical}" />\n  </head>`
        );
      }
    } else {
      html = html.replace(/<link\s+rel="canonical"[\s\S]*?\/>/gi, '');
    }

    html = html.replace('<div id="root"></div>', `<div id="root">${noscriptSummary}</div>`);
    html = applyNonceToHtmlScripts(html, nonce);

    return { html, noindex: !matched, statusCode: matched ? 200 : 404 };
  };

  const distDir = resolveAppPath('dist');
  const distIndexFile = path.join(distDir, 'index.html');
  const rootIndexFile = resolveAppPath('index.html');
  const hasDistBuild = fs.existsSync(distIndexFile);

  const isCloudRunProdService = Boolean(
    process.env.K_SERVICE && !process.env.K_SERVICE.startsWith('ais-dev-')
  );
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (process.env.NODE_ENV !== 'development' && isCloudRunProdService && hasDistBuild);

  const mountStaticDist = () => {
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          const normalized = filePath.replace(/\\/g, '/');
          if (normalized.includes('/assets/') && /\.(js|css|woff2?|ttf)$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(webp|png|jpe?g|svg|ico|gif|avif)$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=2592000, stale-while-revalidate=86400');
          } else if (/\.html$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
          }
        },
      })
    );
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      if (fs.existsSync(distIndexFile)) {
        const rawHtml = fs.readFileSync(distIndexFile, 'utf8');
        const nonce = typeof res.locals.cspNonce === 'string' ? res.locals.cspNonce : '';
        const { html, noindex, statusCode } = injectSeoIntoHtml(rawHtml, req.path, nonce);
        if (noindex) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
        res.status(statusCode).type('text/html').send(html);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  };

  if (!isProd) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.get('*', async (req, res, next) => {
        const accept = String(req.headers.accept || '');
        if (
          req.path.startsWith('/api/') ||
          req.path.startsWith('/@') ||
          req.path.startsWith('/__') ||
          req.path.startsWith('/src/') ||
          req.path.startsWith('/node_modules/') ||
          path.extname(req.path) ||
          (!accept.includes('text/html') && !accept.includes('*/*') && accept !== '')
        ) {
          next();
          return;
        }
        try {
          const template = fs.readFileSync(rootIndexFile, 'utf8');
          const transformed = await vite.transformIndexHtml(req.originalUrl, template);
          const nonce = typeof res.locals.cspNonce === 'string' ? res.locals.cspNonce : '';
          const { html, noindex, statusCode } = injectSeoIntoHtml(transformed, req.path, nonce);
          if (noindex) {
            res.setHeader('X-Robots-Tag', 'noindex, nofollow');
          }
          res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
          res.status(statusCode).setHeader('Content-Type', 'text/html').end(html);
        } catch (err) {
          next(err);
        }
      });
      app.use(vite.middlewares);
    } catch (err) {
      if (hasDistBuild) {
        console.warn(
          'Vite middleware unavailable, serving built dist/ output:',
          err instanceof Error ? err.message : 'unknown'
        );
        mountStaticDist();
      } else {
        throw err;
      }
    }
  } else {
    mountStaticDist();
  }

  const server = http.createServer(app);

  // Real-Time Gemini Live Voice Tutor (/ws/live) & Live Speech Translator (/ws/translate)
  const wss = new WebSocketServer({ noServer: true });
  const translateWss = new WebSocketServer({ noServer: true });
  const allowedLiveVoices = new Set(['Zephyr', 'Kore', 'Puck', 'Charon', 'Fenrir']);
  const allowedTranslateLangs = new Set([
    'en',
    'bn',
    'hi',
    'ar',
    'es',
    'fr',
    'de',
    'ja',
    'ko',
    'zh',
    'ur',
  ]);

  server.on('upgrade', async (req, socket, head) => {
    try {
      const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      if (url.pathname !== '/ws/live' && url.pathname !== '/ws/translate') {
        return;
      }
      const token = url.searchParams.get('token') || '';
      const authCtx = await verifyRawIdToken(token);
      if (!authCtx) {
        socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
        socket.destroy();
        return;
      }

      if (url.pathname === '/ws/translate') {
        const rawTarget = (url.searchParams.get('targetLang') || 'bn').trim().toLowerCase();
        const targetLang = allowedTranslateLangs.has(rawTarget) ? rawTarget : 'bn';
        const echoTarget = url.searchParams.get('echoTarget') === '1';
        translateWss.handleUpgrade(req, socket, head, (ws: WebSocket) => {
          translateWss.emit('connection', ws, req, { authCtx, targetLang, echoTarget });
        });
        return;
      }

      const subject = cleanPushText(url.searchParams.get('subject'), 'HSC Science & Math', 80);
      const rawVoice = url.searchParams.get('voice') || 'Zephyr';
      const voiceName = allowedLiveVoices.has(rawVoice) ? rawVoice : 'Zephyr';
      const lang = url.searchParams.get('lang') === 'bn' ? 'bn' : 'en';

      wss.handleUpgrade(req, socket, head, (ws: WebSocket) => {
        wss.emit('connection', ws, req, { authCtx, subject, voiceName, lang });
      });
    } catch {
      socket.destroy();
    }
  });

  translateWss.on(
    'connection',
    async (
      clientWs: WebSocket,
      _req: http.IncomingMessage,
      meta: { authCtx: { uid: string; name: string }; targetLang: string; echoTarget?: boolean }
    ) => {
      const ai = getGeminiClient('v1beta');
      if (!ai) {
        clientWs.send(JSON.stringify({ error: 'GEMINI_API_KEY is not configured on the server.' }));
        clientWs.close();
        return;
      }

      let session: Awaited<ReturnType<typeof ai.live.connect>> | null = null;
      let closed = false;
      const keepAliveTimer = setInterval(() => {
        if (clientWs.readyState === 1) {
          try {
            clientWs.ping();
          } catch {
            // ignore
          }
        }
      }, 20_000);

      const closeUpstreamSession = () => {
        try {
          session?.close();
        } catch {
          // ignore close errors
        }
        session = null;
      };

      clientWs.on('close', () => {
        closed = true;
        clearInterval(keepAliveTimer);
        closeUpstreamSession();
      });

      const translateCallbacks = {
        onmessage: (message: LiveServerMessage) => {
          if (closed || clientWs.readyState !== 1) return;
          const content = message.serverContent;
          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ inputTranscript: content.inputTranscription.text })
            );
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ outputTranscript: content.outputTranscription.text })
            );
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              const mime = part.inlineData.mimeType || '';
              const rateMatch = mime.match(/rate=(\d+)/i);
              const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
              clientWs.send(
                JSON.stringify({
                  audio: part.inlineData.data,
                  sampleRate: Number.isFinite(sampleRate) && sampleRate >= 8000 ? sampleRate : 24000,
                })
              );
            } else if (part.text && !content?.outputTranscription?.text) {
              clientWs.send(JSON.stringify({ outputTranscript: part.text }));
            }
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }
          if (content?.turnComplete) {
            clientWs.send(JSON.stringify({ turnComplete: true }));
          }
        },
        onerror: (err: unknown) => {
          console.error('Gemini Live Translate stream error:', err);
          closed = true;
          clearInterval(keepAliveTimer);
          closeUpstreamSession();
          if (clientWs.readyState === 1) {
            clientWs.send(
              JSON.stringify({
                error: formatFriendlyAiError(err, 'Live translation stream was interrupted. Please restart.'),
              })
            );
            clientWs.close();
          }
        },
        onclose: () => {
          clearInterval(keepAliveTimer);
          if (!closed && clientWs.readyState === 1) {
            clientWs.close();
          }
        },
      };

      try {
        try {
          session = await ai.live.connect({
            model: 'gemini-4-live-translate',
            config: {
              responseModalities: [Modality.AUDIO],
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              translationConfig: {
                targetLanguageCode: meta.targetLang,
                echoTargetLanguage: Boolean(meta.echoTarget),
              },
            } as unknown as Record<string, unknown>,
            callbacks: translateCallbacks,
          });
        } catch (primaryErr) {
          console.warn(
            'Live Translate primary config failed, retrying minimal config:',
            formatFriendlyAiError(primaryErr)
          );
          session = await ai.live.connect({
            model: 'gemini-4-live-translate',
            config: {
              responseModalities: [Modality.AUDIO],
              translationConfig: {
                targetLanguageCode: meta.targetLang,
              },
            } as unknown as Record<string, unknown>,
            callbacks: translateCallbacks,
          });
        }

        if (closed || clientWs.readyState !== 1) {
          closeUpstreamSession();
          return;
        }
        clientWs.send(JSON.stringify({ ready: true }));
      } catch (err) {
        clearInterval(keepAliveTimer);
        console.error('Gemini Live Translate connect failed:', err);
        if (clientWs.readyState === 1) {
          clientWs.send(
            JSON.stringify({
              error: formatFriendlyAiError(
                err,
                'Unable to connect Live Speech Translation right now.'
              ),
            })
          );
          clientWs.close();
        }
        return;
      }

      clientWs.on('message', (raw) => {
        if (!session || closed) return;
        try {
          const parsed = JSON.parse(raw.toString()) as {
            audio?: string;
            audioStreamEnd?: boolean;
          };
          if (typeof parsed.audio === 'string' && parsed.audio.length > 0) {
            session.sendRealtimeInput({
              audio: { data: parsed.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          } else if (parsed.audioStreamEnd) {
            session.sendRealtimeInput({ audioStreamEnd: true });
          }
        } catch {
          // ignore malformed audio frames
        }
      });
    }
  );

  wss.on(
    'connection',
    async (
      clientWs: WebSocket,
      _req: http.IncomingMessage,
      meta: { authCtx: { uid: string; name: string }; subject: string; voiceName: string; lang: 'en' | 'bn' }
    ) => {
      const ai = getGeminiClient('v1beta');
      if (!ai) {
        clientWs.send(JSON.stringify({ error: 'GEMINI_API_KEY is not configured on the server.' }));
        clientWs.close();
        return;
      }

      let session: Awaited<ReturnType<typeof ai.live.connect>> | null = null;
      let closed = false;
      const keepAliveTimer = setInterval(() => {
        if (clientWs.readyState === 1) {
          try {
            clientWs.ping();
          } catch {
            // ignore
          }
        }
      }, 20_000);

      const liveCallbacks = {
        onmessage: (message: LiveServerMessage) => {
          if (closed || clientWs.readyState !== 1) return;
          const content = message.serverContent;
          if (content?.inputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ inputTranscript: content.inputTranscription.text })
            );
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(
              JSON.stringify({ outputTranscript: content.outputTranscription.text })
            );
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              const mime = part.inlineData.mimeType || '';
              const rateMatch = mime.match(/rate=(\d+)/i);
              const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
              clientWs.send(
                JSON.stringify({
                  audio: part.inlineData.data,
                  sampleRate: Number.isFinite(sampleRate) && sampleRate >= 8000 ? sampleRate : 24000,
                })
              );
            } else if (part.text && !content?.outputTranscription?.text) {
              clientWs.send(JSON.stringify({ outputTranscript: part.text }));
            }
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }
          if (content?.turnComplete) {
            clientWs.send(JSON.stringify({ turnComplete: true }));
          }
        },
        onerror: (err: unknown) => {
          console.error('Gemini Live stream error:', err);
          if (!closed && clientWs.readyState === 1) {
            clientWs.send(
              JSON.stringify({
                error: formatFriendlyAiError(err, 'Live tutor stream error.'),
              })
            );
          }
        },
        onclose: () => {
          clearInterval(keepAliveTimer);
          if (!closed && clientWs.readyState === 1) {
            clientWs.close();
          }
        },
      };

      const langNote =
        meta.lang === 'bn'
          ? 'Speak primarily in clear, natural Bangla (বাংলা) while pronouncing standard English scientific terms cleanly, unless the student speaks in English.'
          : 'Speak primarily in clear English, and switch to Bangla if the student speaks or asks in Bangla.';

      const systemInstruction = `You are an encouraging, concise Bangladesh HSC private tutor helping ${
        meta.authCtx.name || 'a student'
      } with ${meta.subject}. ${langNote} Speak naturally in conversational sentences. Never read raw LaTeX, dollar signs, backslashes, or markdown symbols aloud—always pronounce equations in plain spoken words (e.g., say "x squared" instead of "x^2", "a over b" instead of "\\frac{a}{b}"). Keep spoken replies crisp, steady, and interactive.`;

      try {
        try {
          session = await ai.live.connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: meta.voiceName } },
              },
              systemInstruction,
            },
            callbacks: liveCallbacks,
          });
        } catch (primaryErr) {
          console.warn('Live connect with transcription failed, retrying core audio config:', primaryErr);
          session = await ai.live.connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: meta.voiceName } },
              },
              systemInstruction,
            },
            callbacks: liveCallbacks,
          });
        }

        if (clientWs.readyState === 1) {
          clientWs.send(JSON.stringify({ ready: true }));
        }
      } catch (err) {
        clearInterval(keepAliveTimer);
        console.error('Gemini Live connect failed:', err);
        if (clientWs.readyState === 1) {
          clientWs.send(
            JSON.stringify({
              error: formatFriendlyAiError(err, 'Unable to connect Gemini Live Tutor right now.'),
            })
          );
          clientWs.close();
        }
        return;
      }

      clientWs.on('message', (raw) => {
        if (!session || closed) return;
        try {
          const parsed = JSON.parse(raw.toString()) as { audio?: string; text?: string };
          if (typeof parsed.audio === 'string' && parsed.audio.length > 0) {
            session.sendRealtimeInput({
              audio: { data: parsed.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          } else if (typeof parsed.text === 'string' && parsed.text.trim()) {
            const cleanText = parsed.text.trim().slice(0, 1000);
            const liveSession = session as unknown as {
              sendClientContent?: (p: unknown) => void;
              sendRealtimeInput: (p: unknown) => void;
            };
            if (typeof liveSession.sendClientContent === 'function') {
              try {
                liveSession.sendClientContent({
                  turns: [{ role: 'user', parts: [{ text: cleanText }] }],
                  turnComplete: true,
                });
              } catch {
                liveSession.sendRealtimeInput({ text: cleanText });
              }
            } else {
              liveSession.sendRealtimeInput({ text: cleanText });
            }
          }
        } catch {
          // ignore malformed client frame
        }
      });

      clientWs.on('close', () => {
        closed = true;
        clearInterval(keepAliveTimer);
        try {
          session?.close();
        } catch {
          // ignore close errors
        }
      });
    }
  );

  const PORT = Number(process.env.PORT) || 3000;
  server.on('error', (err) => {
    console.error('HTTP server error:', err instanceof Error ? err.message : 'unknown');
    process.exit(1);
  });
  server.listen(PORT, '0.0.0.0', () => {
    console.log(
      `HSC ULTIMATE OS server (${isProd ? 'production' : 'development'}, push=${pushStore.backend}, sql=${isSqlConfigured()}) listening on http://0.0.0.0:${PORT}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'startup failure');
  process.exit(1);
});
