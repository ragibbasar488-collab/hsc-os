import Database from 'better-sqlite3';
import 'dotenv/config';
import express from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import * as webpush from 'web-push';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

function loadFirebaseAppletConfig(): FirebaseAppletConfig {
  const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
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

function resolveBaseUrl(req: express.Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured !== 'MY_APP_URL') {
    return configured;
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host') || 'localhost:3000';
  return `${proto}://${host}`;
}

function initFirebaseTokenVerifier(projectId: string) {
  const adminApp = getApps().length
    ? getApp()
    : initializeApp(projectId ? { projectId } : undefined);
  return getAuth(adminApp);
}

function initPushStore() {
  const dataDir = path.resolve(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  const sqlite = new Database(path.join(dataDir, 'push.sqlite'));
  // Checkpoint any existing WAL and use DELETE journal mode so VAPID keys stay flushed in the single file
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

  const envPub = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const envPriv = (process.env.VAPID_PRIVATE_KEY || '').trim();
  let publicKey = envPub;
  let privateKey = envPriv;

  if (!publicKey || !privateKey) {
    const pubRow = sqlite.prepare('SELECT value FROM kv WHERE key = ?').get('vapid_public') as
      | { value: string }
      | undefined;
    const privRow = sqlite.prepare('SELECT value FROM kv WHERE key = ?').get('vapid_private') as
      | { value: string }
      | undefined;

    if (pubRow?.value && privRow?.value) {
      publicKey = pubRow.value;
      privateKey = privRow.value;
    } else {
      const keys = webpush.generateVAPIDKeys();
      publicKey = keys.publicKey;
      privateKey = keys.privateKey;
      sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)').run('vapid_public', publicKey);
      sqlite.prepare('INSERT OR REPLACE INTO kv (key, value) VALUES (?, ?)').run('vapid_private', privateKey);
    }
  }

  webpush.setVapidDetails('mailto:ragibbasar488@gmail.com', publicKey, privateKey);

  return { sqlite, publicKey };
}

interface PushTargetRow {
  uid: string;
  endpoint: string;
  p256dh: string;
  auth: string;
  vapid_key?: string;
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
      const text = await resp.text().catch(() => '');
      console.warn('Firestore push_devices query notice:', resp.status, text.slice(0, 200));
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
    console.warn('Firestore push_devices fetch error:', err);
    return [];
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  const fbConfig = loadFirebaseAppletConfig();
  const adminAuth = initFirebaseTokenVerifier(fbConfig.projectId);
  const { sqlite, publicKey: vapidPublicKey } = initPushStore();

  const verifyBearerAuth = async (
    req: express.Request
  ): Promise<{ uid: string; token: string } | null> => {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    const token = match[1].trim();
    try {
      const decoded = await adminAuth.verifyIdToken(token);
      if (!decoded.uid) return null;
      return { uid: decoded.uid, token };
    } catch (err) {
      console.warn('verifyIdToken failed:', err instanceof Error ? err.message : err);
      return null;
    }
  };

  app.get('/api/push/vapid-key', (_req, res) => {
    res.json({ publicKey: vapidPublicKey });
  });

  app.post('/api/push/subscribe', async (req, res) => {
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

    if (!endpoint.startsWith('https://') || endpoint.length > 2048 || !p256dh || !auth) {
      res.status(400).json({ error: 'Invalid Web Push subscription payload.' });
      return;
    }

    sqlite
      .prepare(
        `INSERT INTO push_subscriptions (endpoint, uid, p256dh, auth, user_agent, updated_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(endpoint) DO UPDATE SET
           uid = excluded.uid,
           p256dh = excluded.p256dh,
           auth = excluded.auth,
           user_agent = excluded.user_agent,
           updated_at = excluded.updated_at`
      )
      .run(
        endpoint,
        authCtx.uid,
        p256dh,
        auth,
        String(req.headers['user-agent'] || '').slice(0, 200),
        new Date().toISOString()
      );

    res.json({ ok: true });
  });

  app.post('/api/push/unsubscribe', async (req, res) => {
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const endpoint = String(req.body?.endpoint || '').trim();
    if (endpoint) {
      sqlite
        .prepare('DELETE FROM push_subscriptions WHERE endpoint = ? AND uid = ?')
        .run(endpoint, authCtx.uid);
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
    const delStmt = sqlite.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?');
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
          const wpErr = err as { statusCode?: number; body?: string; message?: string };
          const statusCode = wpErr?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            delStmt.run(row.endpoint);
          }
          const detail = `${statusCode || 'ERR'}: ${wpErr?.body || wpErr?.message || 'Push send failed'}`;
          errors.push(detail.slice(0, 140));
          console.warn('webpush delivery error:', detail);
        }
      })
    );

    return { delivered, attempted: rows.length, errors };
  };

  app.post('/api/push/test', async (req, res) => {
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const localRows = sqlite
      .prepare('SELECT uid, endpoint, p256dh, auth FROM push_subscriptions WHERE uid = ?')
      .all(authCtx.uid) as PushTargetRow[];
    const cloudRows = await queryFirestorePushDevices(fbConfig, authCtx.token, authCtx.uid);

    const byEndpoint = new Map<string, PushTargetRow>();
    for (const r of [...cloudRows, ...localRows]) {
      if (r.vapid_key && r.vapid_key !== vapidPublicKey) continue;
      byEndpoint.set(r.endpoint, r);
    }

    const result = await dispatchWebPushToRows(Array.from(byEndpoint.values()), {
      title: 'HSC Ultimate OS Push Working!',
      body: 'Background notifications are connected to this device.',
      tag: `hsc_ultimate_test_${Date.now()}`,
      tab: 'feed',
      peerId: '',
      url: '/',
    });

    res.json(result);
  });

  app.post('/api/push/notify', async (req, res) => {
    const authCtx = await verifyBearerAuth(req);
    if (!authCtx) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const kind = String(req.body?.kind || 'post');
    const recipientUid = String(req.body?.recipientUid || '').trim();
    const title = String(req.body?.title || 'HSC ULTIMATE OS').slice(0, 140);
    const body = String(req.body?.body || 'New activity in HSC Batch 27.').slice(0, 240);
    const tag = String(req.body?.tag || `hsc_ultimate_${Date.now()}`).slice(0, 120);
    const tab = String(req.body?.tab || 'feed').slice(0, 40);
    const peerId = String(req.body?.peerId || '').slice(0, 128);

    const targetUidFilter = kind === 'dm' && recipientUid ? recipientUid : undefined;

    const localRows = targetUidFilter
      ? (sqlite
          .prepare('SELECT uid, endpoint, p256dh, auth FROM push_subscriptions WHERE uid = ?')
          .all(targetUidFilter) as PushTargetRow[])
      : (sqlite
          .prepare('SELECT uid, endpoint, p256dh, auth FROM push_subscriptions WHERE uid != ?')
          .all(authCtx.uid) as PushTargetRow[]);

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

  const server = http.createServer(app);

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`HSC ULTIMATE OS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
