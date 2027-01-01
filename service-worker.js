const CACHE_NAME = 'parti-kutusu-v6.2.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/icons.js',
  './js/tabooData.js',
  './js/draftData.js',
  './js/extraGamesData.js',
  './js/celebritiesData.js',
  './js/defaultData.js',
  './js/storage.js',
  './js/audio.js',
  './js/games.js',
  './js/gamesExtra.js',
  './js/editor.js',
  './js/app.js',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/covers/taboo.webp',
  './images/covers/wavelength.webp',
  './images/covers/vampireVillage.webp',
  './images/covers/blindRanking.webp',
  './images/covers/fiveSeconds.webp',
  './images/covers/fakeArtist.webp',
  './images/covers/headsUp.webp',
  './images/covers/charades.webp',
  './images/covers/draft20.webp',
  './images/covers/hotBomb.webp',
  './images/covers/timerImpostor.webp',
  './images/covers/whoIsSpy.webp',
  './images/covers/redGreenFlag.webp',
  './images/covers/truthOrDare.webp',
  './images/covers/thisOrThat.webp',
  './images/covers/mostLikelyTo.webp',
  './images/covers/wrongAnswers.webp',
  './images/covers/neverHaveIEver.webp'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) {
        return cached;
      }
      return fetch(event.request)
        .then((response) => {
          if (
            !response ||
            response.status !== 200 ||
            response.type !== 'basic'
          ) {
            return response;
          }
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => {
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Çevrimdışı içerik bulunamadı.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        });
    })
  );
});
