/* Shell cache only. Public catalogue uses its integrity-checked IndexedDB cache separately. */
const CACHE = "streamverse-shell-d74f24a2b26ead854c4a";
const SHELL = [
  "/",
  "/offline.html",
  "/manifest.webmanifest",
  "/brand-symbol.svg",
  "/vueflux-symbol.svg",
  "/vueflux-launch.wav",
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
  "/icons/apple-touch-icon.png", "/assets/BrandLaunch-DeURK3zE.css", "/assets/BrandLaunch-IK3mOmZZ.js", "/assets/BrandingJourney-PFt40PIH.js", "/assets/ChannelBranding-B7eSTJM9.js", "/assets/ChannelBranding-jaKZnh3R.css", "/assets/ConnectionEmblem-yqxIx-h4.js", "/assets/EventPlayer-CbJnbKiI.js", "/assets/EventPlayer-DTd2dFdv.css", "/assets/MediaJourney-BKtsdisC.js", "/assets/OrientationJourney-DQn1bsv0.js", "/assets/SourceJourney-k31cPXhm.js", "/assets/VerifiedYouTubePlayer--NHPfj4Y.js", "/assets/Viewer-BeAUfAaM.js", "/assets/Viewer-C50bzzb9.css", "/assets/YouTubePagePlayer-CAx_WVIR.js", "/assets/YouTubePagePlayer-DgU-Y2lg.css", "/assets/branding.worker-CqmUICFU.js", "/assets/browser-media-DsCFOolu.js", "/assets/catalogue-client-B75X4otQ.js", "/assets/discovery.worker-BEwgPMOe.js", "/assets/framework-CXnKph_e.js", "/assets/index-Bm0-4KwA.css", "/assets/index-OjbccWgn.js", "/assets/layout-segment-context-BE6WH_Ef.js", "/assets/media-journey-C9gpGNwX.css", "/assets/playback-recovery-C6E8PhA6.js", "/assets/playback-session-DHjnYuQL.js", "/assets/premium-layout-Qamq6C23.css", "/assets/premium-layout-jG9hYdBf.js", "/assets/rolldown-runtime-S-ySWqyJ.js", "/assets/runtime-playback-BAfD-Em-.js", "/assets/shaka-player.compiled-Cda4Sqm0.js", "/assets/youtube-Ci1x5ica.js", "/fonts/Inter-Variable.ttf", "/fonts/Manrope-Variable.ttf", "/fonts/geist-cyrillic-ext.woff2", "/fonts/geist-cyrillic.woff2", "/fonts/geist-latin-ext.woff2", "/fonts/geist-latin.woff2", "/fonts/geist-mono-cyrillic-ext.woff2", "/fonts/geist-mono-cyrillic.woff2", "/fonts/geist-mono-latin-ext.woff2", "/fonts/geist-mono-latin.woff2", "/fonts/geist-mono-symbols2.woff2", "/fonts/geist-mono-vietnamese.woff2", "/fonts/geist-vietnamese.woff2",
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
