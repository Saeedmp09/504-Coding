const CACHE_NAME = 'coding504-v8.0.0';
const STREAK_STATE_URL = './__streak_state.json';
const APP_SHELL = [
  "./",
  "./bg-cafe.webp",
  "./bg-company.webp",
  "./bg-garage.webp",
  "./bg-home.webp",
  "./bg-kitchen.webp",
  "./bg-office.webp",
  "./bg-pool.webp",
  "./bg-rooftop.webp",
  "./bg-villa.webp",
  "./car-benz-amg.webp",
  "./car-benz-g.webp",
  "./car-benz-maybach.webp",
  "./car-veloster.webp",
  "./char-boy-blazer.webp",
  "./char-boy-blonde-tux.webp",
  "./char-boy-camel-coat.webp",
  "./char-boy-casual.webp",
  "./char-boy-curly-cardigan.webp",
  "./char-boy-doctor.webp",
  "./char-boy-iranian-navy.webp",
  "./char-boy-lawyer.webp",
  "./char-boy-leather-cool.webp",
  "./char-boy-linen-summer.webp",
  "./char-boy-olive.webp",
  "./char-boy-silver-varsity.webp",
  "./char-boy-suit.webp",
  "./char-girl-blonde-street.webp",
  "./char-girl-casual.webp",
  "./char-girl-doctor-hijab.webp",
  "./char-girl-doctor.webp",
  "./char-girl-dress.webp",
  "./char-girl-gala-crown.webp",
  "./char-girl-lawyer-intl.webp",
  "./char-girl-lawyer-ir.webp",
  "./char-girl-maghnaeh.webp",
  "./char-girl-manto-blue.webp",
  "./char-girl-manto-emerald.webp",
  "./char-girl-manto-spring.webp",
  "./char-girl-manto-terra.webp",
  "./char-girl-office.webp",
  "./char-girl-red-paris.webp",
  "./char-girl-silver-bob.webp",
  "./city-map-v7.webp",
  "./city-map.webp",
  "./data-504.js?v=8.0",
  "./data-city.js?v=8.0",
  "./data-conversations.js?v=8.0",
  "./data-stories.js?v=8.0",
  "./data-world.js?v=8.0",
  "./icon-192.png",
  "./icon-512.png",
  "./index.html",
  "./manifest.json",
  "./npc_accountant.webp",
  "./npc_architect.webp",
  "./npc_baker.webp",
  "./npc_barista.webp",
  "./npc_bookclerk.webp",
  "./npc_boutique.webp",
  "./npc_brother.webp",
  "./npc_critic.webp",
  "./npc_dad.webp",
  "./npc_designer.webp",
  "./npc_engineer.webp",
  "./npc_gamer.webp",
  "./npc_investor.webp",
  "./npc_it_help.webp",
  "./npc_legal_asst.webp",
  "./npc_legal_counsel.webp",
  "./npc_marketer.webp",
  "./npc_mom.webp",
  "./npc_photographer.webp",
  "./npc_prod_mgr.webp",
  "./npc_professor.webp",
  "./npc_receptionist.webp",
  "./npc_sales_dir.webp",
  "./npc_sister.webp",
  "./npc_student.webp",
  "./npc_translator.webp",
  "./npc_traveler.webp",
  "./npc_writer.webp",
  "./sheet-bedroom.webp",
  "./sheet-cafe-bt.webp",
  "./sheet-cafe-hl.webp",
  "./sheet-company.webp",
  "./sheet-garage-gym.webp",
  "./sheet-garage-pro.webp",
  "./sheet-garage.webp",
  "./sheet-home-bed-pro.webp",
  "./sheet-home-blue1.webp",
  "./sheet-home-blue2.webp",
  "./sheet-home-cozy.webp",
  "./sheet-home-kitchen-a.webp",
  "./sheet-home-kitchen-b.webp",
  "./sheet-home-living-lux.webp",
  "./sheet-home-living-pro.webp",
  "./sheet-kitchen.webp",
  "./sheet-living.webp",
  "./sheet-office-m.webp",
  "./sheet-office-p.webp",
  "./sheet-office-wc.webp",
  "./sheet-vehicles-pro.webp",
  "./sheet-villa.webp",
  "./wall-cafe.webp",
  "./wall-company.webp",
  "./wall-garage.webp",
  "./wall-home.webp",
  "./wall-kitchen.webp",
  "./wall-office.webp",
  "./wall-pool.webp",
  "./wall-villa.webp"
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
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname.includes('fonts.googleapis.com') || url.hostname.includes('fonts.gstatic.com')) {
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

  if (url.origin === self.location.origin) {
    const isCode = req.mode === 'navigate' ||
      url.pathname.endsWith('/') ||
      url.pathname.endsWith('.html') ||
      url.pathname.endsWith('.js') ||
      url.pathname.endsWith('.json');

    if (isCode) {
      // Network-First for code so GitHub Pages updates apply immediately with zero version mismatch!
      event.respondWith(
        fetch(req, { cache: 'no-cache' }).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        }).catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
      );
      return;
    }

    // Cache-First for images (WebP / PNG) for instant offline rendering
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        });
      })
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});

function getLocalDateStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function parseMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(':')) return null;
  const p = hhmm.split(':').map(Number);
  return (Number.isNaN(p[0]) || Number.isNaN(p[1])) ? null : p[0] * 60 + p[1];
}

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
      let slotToFire = null, title = '', body = '';
      if (t2 !== null && nowMin >= t2 && !sent.includes('slot2')) {
        slotToFire = 'slot2';
        title = '⏳ آخرین فرصت برای حفظ زنجیره روزانه!';
        body = snap.current > 0
          ? `زنجیره ${snap.current} روزه‌ات تا نیمه‌شب از بین می‌ره! همین الان یه مرور کوتاه انجام بده.`
          : 'قبل از پایان شب یک لغت یاد بگیر یا مرور سریع انجام بده!';
      } else if (t1 !== null && nowMin >= t1 && !sent.includes('slot1')) {
        slotToFire = 'slot1';
        title = '🔥 زنجیره روزانه‌ات در خطره!';
        body = snap.current > 0
          ? `هنوز امروز تمرین نکردی! برای حفظ زنجیره ${snap.current} روزه وارد ۵۰۴ با کدینگ شو.`
          : 'وقت مرور روزانه‌ست! همین الان زنجیره جدیدت رو در ۵۰۴ با کدینگ شروع کن.';
      }
      if (slotToFire) {
        await self.registration.showNotification(title, {
          body, icon: './icon-192.png', badge: './icon-192.png',
          tag: `streak-${today}-${slotToFire}`, dir: 'rtl', lang: 'fa', renotify: true
        });
        await cache.put(STREAK_STATE_URL, new Response(JSON.stringify({
          ...snap, sentDate: today, sentSlots: [...sent, slotToFire]
        }), { headers: { 'Content-Type': 'application/json' } }));
      }
    } catch (e) {}
  })());
});
