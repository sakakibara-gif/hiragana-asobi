// オフラインでも遊べるようにするサービスワーカー
// index.html などを更新したら VERSION の数字を上げてください
const VERSION = 'hiragana-v6';
const FONT_CACHE = 'hiragana-fonts';
const SHELL = [
  './',
  './index.html',
  './illust.js',
  './voice.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION).then(async (c) => {
      // HTTPキャッシュに残った古いファイルをつかまないよう、必ずサーバーから取り直す
      await c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })));
      // 音声ファイルもまとめて保存（オフラインで声が出るように）。失敗しても本体は動く
      try {
        const list = await (await fetch('./audio/files.json', { cache: 'reload' })).json();
        for (let i = 0; i < list.length; i += 20) await c.addAll(list.slice(i, i + 20).map((f) => new Request('./audio/' + f, { cache: 'reload' })));
      } catch (_) {}
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== FONT_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: キャッシュ優先＋裏で更新
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(FONT_CACHE).then(async (c) => {
        const hit = await c.match(req);
        const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // ページ本体: ネット優先（更新を反映）→ オフラインならキャッシュ
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => { const cp = res.clone(); caches.open(VERSION).then((c) => c.put('./index.html', cp)); return res; })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // そのほか: キャッシュ優先
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const cp = res.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); return res;
    }))
  );
});
