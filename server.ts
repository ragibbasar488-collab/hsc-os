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

function resolveBaseUrl(req: express.Request): string {
  const configured = (process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && configured !== 'MY_APP_URL') {
    return configured;
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host') || 'ragverse-27.ai.studio';
  return `${proto}://${host}`;
}

function initFirebaseTokenVerifier() {
  const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  let projectId = process.env.GOOGLE_CLOUD_PROJECT || '';
  if (fs.existsSync(configPath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as { projectId?: string };
      if (parsed.projectId && parsed.projectId !== 'remixed-project-id') {
        projectId = parsed.projectId;
      }
    } catch {
      // ignore parse fallback
    }
  }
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
  sqlite.pragma('journal_mode = WAL');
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

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  const adminAuth = initFirebaseTokenVerifier();
  const { sqlite, publicKey: vapidPublicKey } = initPushStore();

  const verifyBearerUid = async (req: express.Request): Promise<string | null> => {
    const header = req.headers.authorization || '';
    const match = header.match(/^Bearer\s+(.+)$/i);
    if (!match) return null;
    try {
      const decoded = await adminAuth.verifyIdToken(match[1]);
      return decoded.uid || null;
    } catch {
      return null;
    }
  };

  app.get('/api/push/vapid-key', (_req, res) => {
    res.json({ publicKey: vapidPublicKey });
  });

  app.post('/api/push/subscribe', async (req, res) => {
    const uid = await verifyBearerUid(req);
    if (!uid) {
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
        uid,
        p256dh,
        auth,
        String(req.headers['user-agent'] || '').slice(0, 200),
        new Date().toISOString()
      );

    res.json({ ok: true });
  });

  app.post('/api/push/unsubscribe', async (req, res) => {
    const uid = await verifyBearerUid(req);
    if (!uid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }
    const endpoint = String(req.body?.endpoint || '').trim();
    if (endpoint) {
      sqlite.prepare('DELETE FROM push_subscriptions WHERE endpoint = ? AND uid = ?').run(endpoint, uid);
    }
    res.json({ ok: true });
  });

  app.post('/api/push/notify', async (req, res) => {
    const senderUid = await verifyBearerUid(req);
    if (!senderUid) {
      res.status(401).json({ error: 'Authentication required.' });
      return;
    }

    const kind = String(req.body?.kind || 'post');
    const recipientUid = String(req.body?.recipientUid || '').trim();
    const title = String(req.body?.title || 'RAGVERSE 27').slice(0, 140);
    const body = String(req.body?.body || 'New activity in HSC Batch 27.').slice(0, 240);
    const tag = String(req.body?.tag || `ragverse27_${Date.now()}`).slice(0, 120);
    const tab = String(req.body?.tab || 'feed').slice(0, 40);
    const peerId = String(req.body?.peerId || '').slice(0, 128);

    type SubRow = { endpoint: string; p256dh: string; auth: string };
    let rows: SubRow[] = [];
    if (kind === 'dm' && recipientUid) {
      rows = sqlite
        .prepare('SELECT endpoint, p256dh, auth FROM push_subscriptions WHERE uid = ?')
        .all(recipientUid) as SubRow[];
    } else {
      rows = sqlite
        .prepare('SELECT endpoint, p256dh, auth FROM push_subscriptions WHERE uid != ?')
        .all(senderUid) as SubRow[];
    }

    if (rows.length === 0) {
      res.json({ delivered: 0 });
      return;
    }

    const payload = JSON.stringify({
      title,
      body,
      tag,
      tab,
      peerId,
      url: '/',
    });

    const delStmt = sqlite.prepare('DELETE FROM push_subscriptions WHERE endpoint = ?');
    let delivered = 0;

    await Promise.allSettled(
      rows.map(async (row) => {
        try {
          await webpush.sendNotification(
            {
              endpoint: row.endpoint,
              keys: { p256dh: row.p256dh, auth: row.auth },
            },
            payload,
            { TTL: 86400 }
          );
          delivered += 1;
        } catch (err: unknown) {
          const statusCode = (err as { statusCode?: number })?.statusCode;
          if (statusCode === 404 || statusCode === 410) {
            delStmt.run(row.endpoint);
          }
        }
      })
    );

    res.json({ delivered });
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
    console.log(`RAGVERSE 27 server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
