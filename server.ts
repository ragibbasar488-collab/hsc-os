import 'dotenv/config';
import express, { type Request } from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type Auth } from 'firebase-admin/auth';
import fs from 'fs';
import http from 'http';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import * as webpush from 'web-push';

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
  const configPath = resolveAppPath('firebase-applet-config.json');
  let projectId = process.env.GOOGLE_CLOUD_PROJECT || '';
  let firestoreDatabaseId = '(default)';
  if (fs.existsSync(configPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as {
        projectId?: string;
        firestoreDatabaseId?: string;
      };
      if (parsed.projectId && parsed.projectId !== 'remixed-project-id') {
        projectId = parsed.projectId;
      }
      if (parsed.firestoreDatabaseId) {
        firestoreDatabaseId = parsed.firestoreDatabaseId;
      }
    } catch {
      // ignore parse fallback
    }
  }
  return { projectId, firestoreDatabaseId };
}

function resolveBaseUrl(req: Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured !== 'MY_APP_URL') {
    return configured;
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host') || 'hsc-ultimate-os.run.app';
  return `${proto}://${host}`;
}

function initFirebaseTokenVerifier(projectId: string): Auth | null {
  try {
    const adminApp = getApps().length
      ? getApp()
      : initializeApp(projectId ? { projectId } : undefined);
    return getAuth(adminApp);
  } catch (err) {
    console.warn(
      'Firebase Admin Auth verifier initialization warning:',
      err instanceof Error ? err.message : 'unknown'
    );
    return null;
  }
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
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(self), geolocation=()');
    next();
  });

  app.get(['/api/health', '/healthz'], (_req, res) => {
    res.status(200).json({ ok: true });
  });

  const fbConfig = loadFirebaseAppletConfig();
  const adminAuth = initFirebaseTokenVerifier(fbConfig.projectId);
  const pushStore = await initPushStore();
  const vapidPublicKey = pushStore.publicKey;

  const vapidKeyLimiter = createRateLimiter(60_000, 60);
  const subLimiter = createRateLimiter(60_000, 20);
  const notifyLimiter = createRateLimiter(60_000, 30);

  const clientIp = (req: Request): string =>
    (req.ip || req.socket.remoteAddress || 'unknown').slice(0, 80);

  const verifyBearerAuth = async (req: Request): Promise<{ uid: string; token: string } | null> => {
    if (!adminAuth) return null;
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    const token = match[1].trim();
    if (!token || token.length > 4096) return null;
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      if (!decoded.uid || decoded.email_verified !== true) return null;
      return { uid: decoded.uid, token };
    } catch {
      return null;
    }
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

    const uidLimit = notifyLimiter(`notify_uid:${authCtx.uid}`);
    if (!uidLimit.allowed) {
      res.setHeader('Retry-After', String(uidLimit.retryAfterSec));
      res.status(429).json({ error: 'Too many notifications sent in a short window.' });
      return;
    }

    const rawKind = String(req.body?.kind || 'post').trim();
    const kind = VALID_NOTIFY_KINDS.has(rawKind) ? rawKind : 'post';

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

  app.get('/robots.txt', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = resolveBaseUrl(req);
    const lastMod = new Date().toISOString().split('T')[0];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
    res.type('application/xml').send(xml);
  });

  const distDir = resolveAppPath('dist');
  const distIndexFile = path.join(distDir, 'index.html');
  const hasDistBuild = fs.existsSync(distIndexFile);

  const isCloudRunProdService = Boolean(
    process.env.K_SERVICE && !process.env.K_SERVICE.startsWith('ais-dev-')
  );
  const isProd =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start' ||
    (process.env.NODE_ENV !== 'development' && isCloudRunProdService && hasDistBuild);

  const mountStaticDist = () => {
    app.use(express.static(distDir));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      if (fs.existsSync(distIndexFile)) {
        res.sendFile(distIndexFile);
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
  const PORT = Number(process.env.PORT) || 3000;
  server.on('error', (err) => {
    console.error('HTTP server error:', err instanceof Error ? err.message : 'unknown');
    process.exit(1);
  });
  server.listen(PORT, '0.0.0.0', () => {
    console.log(
      `HSC ULTIMATE OS server (${isProd ? 'production' : 'development'}, push=${pushStore.backend}) listening on http://0.0.0.0:${PORT}`
    );
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'startup failure');
  process.exit(1);
});
