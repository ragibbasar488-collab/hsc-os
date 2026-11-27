/* HSC Ultimate OS Service Worker — Handles OS/Device Push & Notification Bar Alerts */

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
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
