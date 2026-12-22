const CACHE_NAME = 'coding504-v1.2.0';
const STREAK_STATE_URL = './__streak_state.json';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Cache Google Fonts (Vazirmatn) for offline Persian typography
  if (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com')
  ) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // App shell: Cache-first with background network refresh for same-origin
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetchPromise = fetch(req).then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const copy = networkRes.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return networkRes;
        }).catch(() => cached);

        return cached || fetchPromise;
      })
    );
  }
});

// Open/focus app when user taps a streak reminder notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow('./');
      }
    })
  );
});

function getLocalDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return null;
  const parts = hhmm.split(':').map(Number);
  if (Number.isNaN(parts[0]) || Number.isNaN(parts[1])) return null;
  return parts[0] * 60 + parts[1];
}

// Best-effort periodic background check (supported in installed Chromium Android PWAs)
self.addEventListener('periodicsync', (event) => {
  if (event.tag !== 'streak-reminder-check') return;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      const res = await cache.match(STREAK_STATE_URL);
      if (!res) return;
      const snap = await res.json();
      if (!snap || !snap.enabled) return;

      const now = new Date();
      const today = getLocalDateStr(now);
      if (snap.lastActiveDate === today) return;

      const nowMin = now.getHours() * 60 + now.getMinutes();
      const t1 = parseMinutes(snap.time1 || '20:00');
      const t2 = parseMinutes(snap.time2 || '22:00');
      const sent = Array.isArray(snap.sentSlots) && snap.sentDate === today ? snap.sentSlots : [];

      let slotToFire = null;
      let title = '';
      let body = '';

      if (t2 !== null && nowMin >= t2 && !sent.includes('slot2')) {
        slotToFire = 'slot2';
        title = '⏳ آخرین فرصت برای حفظ زنجیره روزانه!';
        body = snap.current > 0
          ? `زنجیره ${snap.current} روزه‌ات تا نیمه‌شب از بین می‌ره! همین الان یه مرور کوتاه انجام بده.`
          : 'قبل از پایان شب، یک لغت جدید یاد بگیر یا مرور سریع انجام بده!';
      } else if (t1 !== null && nowMin >= t1 && !sent.includes('slot1')) {
        slotToFire = 'slot1';
        title = '🔥 زنجیره روزانه‌ات در خطره!';
        body = snap.current > 0
          ? `هنوز امروز تمرین نکردی! برای حفظ زنجیره ${snap.current} روزه وارد ۵۰۴ با کدینگ شو.`
          : 'وقت مرور روزانه‌ست! همین الان زنجیره جدیدت رو در ۵۰۴ با کدینگ شروع کن.';
      }

      if (slotToFire) {
        await self.registration.showNotification(title, {
          body,
          icon: './icon-192.png',
          badge: './icon-192.png',
          tag: `streak-${today}-${slotToFire}`,
          dir: 'rtl',
          lang: 'fa',
          renotify: true
        });
        const updatedSnap = {
          ...snap,
          sentDate: today,
          sentSlots: [...sent, slotToFire]
        };
        await cache.put(
          STREAK_STATE_URL,
          new Response(JSON.stringify(updatedSnap), {
            headers: { 'Content-Type': 'application/json' }
          })
        );
      }
    } catch (e) {}
  })());
});
