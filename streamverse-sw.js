/* Shell cache only. Public catalogue uses its integrity-checked IndexedDB cache separately. */
const CACHE = "streamverse-shell-377aa8cb6a44e05ee923";
const SHELL = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/brand-symbol.svg",
  "/vueflux-symbol.svg",
  "/vueflux-horizontal.svg",
  "/vueflux-favicon.svg",
  "/icons/vueflux-icon-192.png",
  "/icons/vueflux-icon-512.png",
  "/icons/vueflux-maskable-512.png",
  "/icons/vueflux-apple-touch-icon.png",
  "/brand-horizontal.svg",
  "/favicon.svg",
  "/favicon.ico",
  "/social-preview.png",
  "/brand-wordmark.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/maskable-512.png",
  "/icons/apple-touch-icon.png", "/assets/BrandingJourney-YSJc4j1r.js", "/assets/ChannelBranding-Ba_7Oxda.css", "/assets/ChannelBranding-D0m1SfRu.js", "/assets/ConnectionEmblem-BQaSMrr6.js", "/assets/EventPlayer-9Ioe0GA_.js", "/assets/EventPlayer-DTd2dFdv.css", "/assets/MediaJourney-Fv_PVFFd.js", "/assets/OrientationJourney-oy5TtMhQ.js", "/assets/SourceJourney-BuH2Wkz_.js", "/assets/VerifiedYouTubePlayer-CQNF5kve.js", "/assets/Viewer-BvHonbzd.css", "/assets/Viewer-tRCsSwlH.js", "/assets/YouTubePagePlayer-COflomRR.js", "/assets/YouTubePagePlayer-DgU-Y2lg.css", "/assets/branding.worker-CqmUICFU.js", "/assets/browser-media--I9lyL9d.js", "/assets/catalogue-client-Z61YsfRz.js", "/assets/discovery.worker-BEwgPMOe.js", "/assets/framework-CXnKph_e.js", "/assets/index-CzE63KDv.css", "/assets/index-aLjyvL1z.js", "/assets/layout-segment-context-BWqfybI8.js", "/assets/media-journey-C9gpGNwX.css", "/assets/playback-recovery-CkWJNgFf.js", "/assets/playback-session-BQmz-lvb.js", "/assets/premium-layout-Cv5mX-Yf.js", "/assets/premium-layout-M3nIZ8U3.css", "/assets/rolldown-runtime-S-ySWqyJ.js", "/assets/runtime-playback-C8lN4A9e.js", "/assets/shaka-player.compiled-D9u3wLNA.js", "/assets/youtube-Ci1x5ica.js", "/fonts/Inter-Variable.ttf", "/fonts/Manrope-Variable.ttf", "/fonts/geist-cyrillic-ext.woff2", "/fonts/geist-cyrillic.woff2", "/fonts/geist-latin-ext.woff2", "/fonts/geist-latin.woff2", "/fonts/geist-mono-cyrillic-ext.woff2", "/fonts/geist-mono-cyrillic.woff2", "/fonts/geist-mono-latin-ext.woff2", "/fonts/geist-mono-latin.woff2", "/fonts/geist-mono-symbols2.woff2", "/fonts/geist-mono-vietnamese.woff2", "/fonts/geist-vietnamese.woff2",
];
const origin = self.location.origin;
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  // Deliberately wait for all old tabs to close. Never force an active playback update.
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) => key.startsWith("streamverse-shell-") && key !== CACHE,
            )
            .map((key) => caches.delete(key)),
        ),
      ),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request,
    url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== origin ||
    url.search ||
    request.headers.has("Authorization") ||
    request.headers.has("Range")
  )
    return;
  if (request.mode === "navigate" && url.pathname === "/") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          return await fetch(request);
        } catch {
          return (
            (await cache.match("/")) ||
            (await cache.match("/offline.html")) ||
            new Response("You are offline.", { status: 503 })
          );
        }
      })(),
    );
  } else if (
    (url.pathname !== "/" && SHELL.includes(url.pathname)) ||
    /^\/assets\/[^/]+-[a-zA-Z0-9_-]{8,}\.(js|css|woff2)$/.test(url.pathname)
  ) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE),
          saved = await cache.match(request);
        if (saved) return saved;
        const response = await fetch(request);
        if (
          response.ok &&
          response.type !== "opaque" &&
          !/no-store/i.test(response.headers.get("Cache-Control") || "") &&
          Number(response.headers.get("Content-Length") || 0) <= 3 * 1024 * 1024
        ) {
          await cache.put(request, response.clone()).catch(() => {});
          const keys = await cache.keys();
          await Promise.all(
            keys
              .slice(0, Math.max(0, keys.length - 160))
              .map((key) => cache.delete(key)),
          );
        }
        return response;
      })(),
    );
  }
});
