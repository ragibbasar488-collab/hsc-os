/* HSC Ultimate OS Service Worker — Push Alerts + Formula Vault & App Shell Offline Caching */

const SHELL_CACHE = 'hsc-os-shell-v4';
const FORMULA_CACHE = 'hsc-os-formula-vault-v4';
const FORMULA_API_CACHE = 'hsc-os-formula-api-v2';
const ALLOWED_CACHES = new Set([SHELL_CACHE, FORMULA_CACHE, FORMULA_API_CACHE]);

const SHELL_PRECACHE_URLS = ['/', '/manifest.webmanifest', '/hsc-logo.svg', '/pwa-192x192.png'];

function isAllowedFontOrigin(hostname) {
  return hostname === 'fonts.googleapis.com' || hostname === 'fonts.gstatic.com';
}

function isBypassPath(pathname) {
  return (
    pathname.startsWith('/@vite') ||
    pathname.startsWith('/@react-refresh') ||
    pathname.startsWith('/@fs/') ||
    pathname.startsWith('/node_modules/') ||
    pathname.startsWith('/ws/') ||
    pathname.startsWith('/api/ai/') ||
    pathname.startsWith('/api/push/') ||
    pathname.startsWith('/api/security/')
  );
}

function isFormulaVaultAsset(url) {
  if (isAllowedFontOrigin(url.hostname)) return true;
  if (url.origin !== self.location.origin) return false;
  const p = url.pathname;
  if (
    p.includes('FormulaVault') ||
    p.includes('hscFormulas') ||
    p.includes('hscBanglaTranslations') ||
    p.includes('AcademicHub') ||
    p.includes('OfflineQuiz') ||
    p.includes('offlineQuizDb') ||
    p.includes('HscProMockTest') ||
    p.includes('hscMockTestBank') ||
    p.includes('publicSeoCatalog') ||
    p.includes('i18n') ||
    p.includes('studyApi') ||
    p.includes('KaTeX')
  ) {
    return true;
  }
  if (/^\/assets\/.*\.(js|css|woff2?|ttf|svg|webp|png)$/i.test(p)) {
    return true;
  }
  if (p === '/hsc-logo.svg' || p === '/manifest.webmanifest') {
    return true;
  }
  return false;
}

function isImmutableAsset(url) {
  if (url.hostname === 'fonts.gstatic.com') return true;
  return url.origin === self.location.origin && url.pathname.startsWith('/assets/');
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const networkRes = await fetch(request);
    if (networkRes && networkRes.ok) {
      await cache.put(request, networkRes.clone());
    }
    return networkRes;
  } catch {
    return new Response('Offline resource unavailable', { status: 503, statusText: 'Offline' });
  }
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request)
    .then(async (networkRes) => {
      if (networkRes && networkRes.ok) {
        await cache.put(request, networkRes.clone());
      }
      return networkRes;
    })
    .catch(() => null);

  if (cached) {
    return cached;
  }
  const fresh = await networkPromise;
  if (fresh) return fresh;
  return new Response('Offline resource unavailable', { status: 503, statusText: 'Offline' });
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) =>
        Promise.allSettled(
          SHELL_PRECACHE_URLS.map(async (url) => {
            const res = await fetch(url, { credentials: 'same-origin' });
            if (res.ok) await cache.put(url, res);
          })
        )
      )
      .finally(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (!ALLOWED_CACHES.has(key)) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;

  if (data.type === 'CLEAR_FORMULA_API_CACHE') {
    event.waitUntil(caches.delete(FORMULA_API_CACHE));
    return;
  }

  if (data.type === 'CACHE_FORMULA_VAULT' || data.type === 'CACHE_ACADEMIC_HUB') {
    const rawUrls = Array.isArray(data.urls) ? data.urls : [];
    const safeUrls = rawUrls
      .filter((u) => typeof u === 'string' && u.length > 0)
      .map((u) => {
        try {
          return new URL(u, self.location.origin);
        } catch {
          return null;
        }
      })
      .filter(
        (u) =>
          u !== null &&
          (u.origin === self.location.origin || isAllowedFontOrigin(u.hostname)) &&
          !isBypassPath(u.pathname)
      )
      .map((u) => u.href);

    event.waitUntil(
      caches
        .open(FORMULA_CACHE)
        .then((cache) =>
          Promise.allSettled(
            safeUrls.map(async (href) => {
              const existing = await cache.match(href);
              if (existing) return;
              const u = new URL(href);
              const res = await fetch(href, {
                credentials: u.origin === self.location.origin ? 'same-origin' : 'omit',
              });
              if (res.ok) {
                await cache.put(href, res);
              }
            })
          )
        )
        .finally(() => {
          if (event.ports && event.ports[0]) {
            event.ports[0].postMessage({ ok: true });
          }
        })
    );
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !isAllowedFontOrigin(url.hostname)) {
    return;
  }
  if (sameOrigin && isBypassPath(url.pathname)) {
    return;
  }

  // Network-First for Formula Vault study summary API partitioned strictly per user scope
  if (sameOrigin && url.pathname === '/api/study/summary') {
    const rawScope = (request.headers.get('X-HSC-User-Scope') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
    const cacheKey = rawScope ? `/api/study/summary?scope=${rawScope}` : null;
    event.respondWith(
      caches.open(FORMULA_API_CACHE).then(async (cache) => {
        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok && cacheKey) {
            await cache.put(cacheKey, networkRes.clone());
          }
          return networkRes;
        } catch {
          if (cacheKey) {
            const cached = await cache.match(cacheKey);
            if (cached) return cached;
          }
          return new Response(
            JSON.stringify({
              sqlConfigured: false,
              savedFormulas: [],
              examAttempts: [],
              studyLogs: [],
              aiNotes: [],
              offlineFallback: true,
            }),
            {
              status: 200,
              headers: { 'Content-Type': 'application/json' },
            }
          );
        }
      })
    );
    return;
  }

  // Skip other /api/* requests so dynamic endpoints are never stale-cached
  if (sameOrigin && url.pathname.startsWith('/api/')) {
    return;
  }

  // Navigation requests: Network-First with timeout fallback to cached shell when network is slow or offline
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const shellCache = await caches.open(SHELL_CACHE);
        const cachedFallback =
          (await shellCache.match(request)) || (await shellCache.match('/'));

        const networkFetch = fetch(request)
          .then(async (networkRes) => {
            if (networkRes && networkRes.ok && url.pathname === '/') {
              await shellCache.put('/', networkRes.clone());
            }
            return networkRes;
          })
          .catch(() => null);

        if (cachedFallback) {
          const timeoutFallback = new Promise((resolve) => {
            setTimeout(() => resolve(cachedFallback), 4000);
          });
          const winner = await Promise.race([networkFetch, timeoutFallback]);
          return winner || cachedFallback;
        }

        const live = await networkFetch;
        return (
          live ||
          new Response('You are offline. Reconnect to load this page.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          })
        );
      })()
    );
    return;
  }

  // Formula Vault chunks, data modules, styles & fonts
  if (isFormulaVaultAsset(url)) {
    if (isImmutableAsset(url)) {
      event.respondWith(cacheFirst(request, FORMULA_CACHE));
    } else {
      event.respondWith(staleWhileRevalidate(request, FORMULA_CACHE));
    }
  }
});

self.addEventListener('push', (event) => {
  let payload = {
    title: 'HSC ULTIMATE OS',
    body: 'New activity in your HSC student community.',
    tag: `hsc_ultimate_os_${Date.now()}`,
    url: '/',
    tab: 'feed',
    peerId: '',
  };

  if (event.data) {
    try {
      const parsed = event.data.json();
      payload = { ...payload, ...parsed };
    } catch {
      const text = event.data.text();
      if (text) payload.body = text;
    }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      tag: payload.tag,
      renotify: true,
      vibrate: [160, 80, 160],
      data: {
        url: payload.url || '/',
        tab: payload.tab || 'feed',
        peerId: payload.peerId || '',
      },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data || {};
  const targetParams = new URLSearchParams();
  if (data.tab) targetParams.set('tab', data.tab);
  if (data.peerId) targetParams.set('peer', data.peerId);
  const query = targetParams.toString();
  const targetUrl = query ? `/?${query}` : data.url || '/';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({
            type: 'HSC_OS_NOTIFICATION_CLICK',
            tab: data.tab || 'feed',
            peerId: data.peerId || '',
          });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
