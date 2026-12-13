/* Shell cache only. Public catalogue uses its integrity-checked IndexedDB cache separately. */
const CACHE = "streamverse-shell-f4facd117b6362486ade";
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
  "/icons/apple-touch-icon.png", "/assets/BrandLaunch-CklxwmiS.css", "/assets/BrandLaunch-DSuvyreF.js", "/assets/BrandingJourney-C6OjcmZH.js", "/assets/ChannelBranding-C0Na8u8N.js", "/assets/ChannelBranding-DVMHrXeM.css", "/assets/ConnectionEmblem-B4MGM2C9.js", "/assets/ConnectionEmblem-B8xRllWI.css", "/assets/EventPlayer-CRCULtLy.js", "/assets/EventPlayer-DTd2dFdv.css", "/assets/MediaJourney-B5p0ufET.js", "/assets/OrientationJourney-CJBK0zjc.js", "/assets/SiteGuard-B9QhChea.js", "/assets/SourceJourney-XDXy1vOS.js", "/assets/VerifiedYouTubePlayer-CSgTO970.js", "/assets/Viewer-CBbDqR0u.js", "/assets/Viewer-rCDFQbOV.css", "/assets/YouTubePagePlayer-BjwTflwo.js", "/assets/YouTubePagePlayer-DgU-Y2lg.css", "/assets/branding.worker-CqmUICFU.js", "/assets/browser-media-TTVEpryN.js", "/assets/catalogue-client-Bf9LwBQk.js", "/assets/discovery.worker-BEwgPMOe.js", "/assets/framework-CXnKph_e.js", "/assets/index-BeA2__fx.js", "/assets/index-Dakedtuo.css", "/assets/layout-segment-context-BLjQAIB7.js", "/assets/media-journey-C9gpGNwX.css", "/assets/playback-recovery-DBfsc6He.js", "/assets/playback-session-D6yxGe5q.js", "/assets/premium-layout-CHwkDCht.css", "/assets/premium-layout-DQT9LIWv.js", "/assets/rolldown-runtime-S-ySWqyJ.js", "/assets/runtime-playback-WKhh6ZcO.js", "/assets/shaka-player.compiled-Ci1AvlkY.js", "/assets/youtube-BiADa-ky.js", "/fonts/Inter-Variable.ttf", "/fonts/Manrope-Variable.ttf", "/fonts/geist-cyrillic-ext.woff2", "/fonts/geist-cyrillic.woff2", "/fonts/geist-latin-ext.woff2", "/fonts/geist-latin.woff2", "/fonts/geist-mono-cyrillic-ext.woff2", "/fonts/geist-mono-cyrillic.woff2", "/fonts/geist-mono-latin-ext.woff2", "/fonts/geist-mono-latin.woff2", "/fonts/geist-mono-symbols2.woff2", "/fonts/geist-mono-vietnamese.woff2", "/fonts/geist-vietnamese.woff2",
];
const origin = self.location.origin;

/* ── Shared ad policy — the hosted site's AdGuard layer ──────────────────────────────
   A faithful port of the apps' AdBlocker.kt classifier (core/src/main/kotlin/com/streamverse/
   core/util/AdBlocker.kt). The curated domain sets are extracted from that Kotlin source at
   build time by tools/build-pwa.mjs — the same extraction the browser-helper extension uses —
   so one ad policy feeds the Android apps, the extension and this site. The decision order is
   the shared one and safety-first: media transport is NEVER blocked, then the allowlist, then
   ad domains, then — for sub-resources only — ad path patterns and the beacon heuristic.
   Beacon words catch first-party telemetry (jwplayer's ping.gif, /collect, mstat.php) that no
   ad domain list ever names. Main-frame navigations are judged by the domain list alone: the
   catalogue offers external handoffs to https sites the viewer deliberately chose, and a path
   pattern is too blunt a tool for a page the user asked for. */
const SV_AD_DOMAINS = [
  "adblade.com", "adbrite.com", "adbull.com", "adbutler.com", "adcash.com", "adf.ly", "adfoc.us", "adform.com", "adfox.ru", "adition.com", "adjust.com", "adlayer.com", "adlegend.com", "adlooxtracking.com", "admarketplace.net", "admedia.com", "admiral.com", "adnxs.com", "adotube.com", "adpulse.com", "adreactor.com", "adriver.ru", "ads.linkedin.com", "adsafeprotected.com", "adscale.de", "adsco.re", "adserver.com", "adservice.google.com", "adshort.co", "adshuffle.com", "adskeeper.co.uk", "adslid.com", "adsonar.com", "adspeed.net", "adspirit.net", "adsrvr.org", "adsymptotic.com", "adtaily.com", "adtech.com", "adtech.de", "adtechus.com", "adtegrity.com", "adtelligent.com", "adtrack.co", "adtracker.com", "adultadnetwork.com", "adultadworld.com", "adultadworld.net", "adversal.net", "advertise.com", "advertising.com", "adyoulike.com", "adzerk.com", "adzerk.net", "afilio.com", "amobee.com", "amplitude.com", "analytics.google.com", "analytics.yahoo.com", "aniview.com", "anyclip.com", "applifier.com", "applovin.com", "appnext.com", "appnexus.com", "appsflyer.com", "atdmt.com", "avantisvideo.com", "awebnetwork.com", "awempire.com", "bat.bing.com", "bc.vc", "bidease.com", "bidmachine.io", "bidr.io", "bids.io", "bidswitch.com", "bidvertiser.com", "blacklabelads.com", "blacklabelads.net", "bluekai.com", "branch.io", "bugsnag.com", "burstnet.com", "buysellads.com", "carbonads.com", "casalemedia.com", "chartbeat.com", "chartbeat.net", "clarity.ms", "clickadu.com", "clickadz.com", "clickaine.com", "clickfuse.com", "clickheat.com", "clickonometrics.com", "clicksor.com", "clickthru.net", "clickunder.net", "clicky.com", "clk.sh", "clkmein.com", "cogwayskerb.com", "comscore.com", "connatix.com", "connect.facebook.net", "contentabc.com", "contextweb.com", "contuselegator.com", "conversantmedia.com", "cpalead.com", "cpx24.com", "crakmedia.com", "crakrevenue.com", "crashlytics.com", "crazyegg.com", "criteo.com", "criteo.net", "crwdcntrl.net", "cxense.com", "d3mr7y154d2qg5.cloudfront.net", "datadoghq.com", "demdex.net", "direct-link.net", "displayvertising.com", "districtm.io", "doubleclick.net", "doubleverify.com", "dtscdn.com", "dtscout.com", "dtssrv.com", "eclick.vn", "effectivemeasure.net", "engageya.com", "ero-advertising.com", "eroads.net", "eroadvertising.com", "evadav.com", "evyy.net", "exdynsrv.com", "exelator.com", "exocir.com", "exoclick.com", "exosrv.com", "extremetracking.com", "fabric.io", "facebook.com", "facebook.net", "fastclick.com", "federatedmedia.net", "fifty.io", "flurry.com", "forensiq.com", "freewheel.tv", "fullstory.com", "gammae.com", "giraff.io", "google-analytics.com", "googleadservices.com", "googlesyndication.com", "googletagmanager.com", "googletagservices.com", "grapeshot.co.uk", "heap.io", "hilltopads.com", "hilltopads.net", "histats.com", "hotjar.com", "hybrid.ai", "impact-ad.com", "improvedigital.com", "indexexchange.com", "inmobi.com", "inmobicdn.com", "integralads.com", "intellipopup.com", "izooto.com", "juiceads.net", "juicyads.com", "juicysandbox.com", "justpremium.com", "kargo.com", "kixer.com", "kochava.com", "leanplum.com", "leechpremium.link", "ligatus.com", "link-protector.com", "link-to.net", "linkbucks.com", "linkvertise.com", "livenswhacked.com", "llvpn.com", "localytics.com", "lockerdome.com", "lotame.com", "luckyorange.com", "luugy.com", "mathtag.com", "matomo.org", "media.net", "mediapm.com", "mgcash.com", "millennialmedia.com", "mixpanel.com", "moat.com", "moatads.com", "mobfox.com", "monetate.com", "mouseflow.com", "mparticle.com", "mrktmtrcs.com", "mrktmtrcs.net", "nastydollars.com", "nativeads.com", "nativo.com", "nend.net", "newrelic.com", "newshinyd.com", "nielsen-online.com", "nielsen.com", "obtrckr.com", "onaudience.com", "openx.com", "openx.net", "optimizely.com", "outbrain.com", "owneriq.com", "pagead2.googlesyndication.com", "peer39.com", "pingdom.com", "pinterest.com", "piousshiners.com", "piwik.org", "pixalate.com", "pixel.facebook.com", "plista.com", "plugrush.com", "pointroll.com", "pop6.com", "popads.net", "popadscdn.net", "popadventure.com", "popadvert.com", "popadz.com", "popbubble.com", "popcash.net", "popcashjs.com", "popcheck.com", "popin.cc", "popinads.com", "popmedia.com", "popmoney.net", "poponclick.com", "poprule.com", "popub.net", "popunder.net", "popunder.ru", "popuptraffic.com", "portalfluently.com", "premiumtv.co.uk", "profitableratecpmnetwork.com", "propellerads.com", "propellerclick.com", "propellerpops.com", "proxad.net", "pubdirecte.com", "pubmatic.com", "pulsepoint.com", "pupibujisareni.com", "pushcrew.com", "pushengage.com", "quantcount.com", "quantserve.com", "realizationnewestfangs.com", "realsrv.com", "reklamport.com", "reportswop.net", "revcontent.com", "rlcdn.com", "rollbar.com", "rtbidder.net", "rtbimedia.com", "rubiconproject.com", "sabavision.com", "scorecardresearch.com", "segment.com", "segment.io", "sentry.io", "serving-sys.com", "sh.st", "shareasale.com", "sharethis.com", "sharethrough.com", "shorte.st", "shorturl.com", "shrinkme.io", "shrinkurl.org", "shrty.com", "simpli.fi", "skimlinks.com", "skimresources.com", "smartadserver.com", "smartclip.net", "smartyads.com", "snapads.com", "snapchat.com", "sociomantic.com", "sonobi.com", "sovrn.com", "specificmedia.com", "spotx.tv", "spotxchange.com", "stackadapt.com", "statcounter.com", "stfly.io", "stickeadstv.com", "supertop.ru", "switchadhub.com", "t2m.io", "taboola.com", "tapad.com", "teads.tv", "textcash.com", "thetradedesk.com", "tidaltv.com", "tinyurl.com", "trafficfactory.biz", "trafficfactory.com", "trafficforce.com", "trafficholder.com", "trafficholder.net", "trafficjunky.com", "trafficjunky.net", "trafficstars.com", "tremorhub.com", "tribalfusion.com", "tsyndicate.com", "tubemogul.com", "turn.com", "ucfunnel.com", "undertone.com", "unruly.com", "urlcash.com", "urlcash.net", "valueclick.com", "valueclickmedia.com", "veoxa.com", "vibrantmedia.com", "vidoomy.com", "wikia-ads.com", "woopra.com", "wpadmngr.com", "xadsmart.com", "xstats.st", "xstream.to", "yabidos.com", "yandexdirect.ru", "yieldbot.com", "yieldlab.net", "yieldmo.com", "yieldtraffic.com", "yourls.org", "zanox.com", "zdbb.net"
];
/* Hosts the shared policy always allows: the provider's own delivery and player
   infrastructure, plus this site's surfaces (the official YouTube player, the published
   catalogue, the playback worker). */
const SV_ALLOWED_HOSTS = [
  "dlhd.pk", "stmify.com", "cdn.stmify.com", "googleapis.com", "gstatic.com",
  "jsdelivr.net", "cdnjs.cloudflare.com", "fonts.googleapis.com", "fonts.gstatic.com",
  "jquery.com", "code.jquery.com", "hlsjs.video-dev-hls.xyz",
  "thedaddy.li", "thedaddy.pk", "ntv.cx", "dembed.st", "dlive.sx", "tiestep.top",
  "wideiptv.top", "waterera.net", "youtube.com", "youtu.be", "youtube-nocookie.com",
  "goddiewayne.github.io", "streamverse-web-playback.streamverse-tv.workers.dev",
];
const SV_AD_PATTERNS = [
  /\/(?:ad[s]?|banner|popup|popunder|popout)[\d]*\//i,
  /[?&](?:ad_id|ad_type|ad_zone|ad_slot|banner_id|bannerid|zoneid|campaignid)=/i,
  /\/tracking[\d]*\//i,
  /\/impression[\d]*\//i,
  /\/click[\d]*\//i,
  /\/pixel[\d]*\//i,
  /\/beacon[\d]*\//i,
  /\/analytics[\d]*\//i,
  /\/pagead\//i,
  /\/pubads\//i,
  /\/gampad\//i,
  /\/ddm\//i,
  /^https?:\/\/(?:[\w-]+\.)*?ad(?:[\d]+)?\./i,
  /^https?:\/\/(?:[\w-]+\.)*?ads(?:[\d]+)?\./i,
  /^https?:\/\/(?:[\w-]+\.)*?pop(?:up|under|out|in)[\d]*\./i,
  /\/serve?.*[?&]type=ad/i,
  /\/count(?:er)?\.(?:gif|png|jpg|php|aspx?)/i,
  /[?&]adid=/i,
  /\/banner[\d]*\./i,
  /\/aff(?:iliate)?[\d]*\//i,
  /\/cpm[\d]*\//i,
  /\/display\//i,
  /\/sponsor(?:ed)?[\d]*\//i,
  /\/promo[\d]*\//i,
  /\/prebid[\d]*\//i,
  /\/bid(?:der|ding|request|response)[\d]*\//i,
  /\/rtb[\d]*\//i,
  /[?&]pos=(?:top|bottom|left|right|middle|1|2|3|4|5)/i,
];
const SV_BEACON_ENDPOINT_WORDS = [
  "/pixel", "/beacon", "/analytics", "/tracking", "/counter",
  "/collect", "/telemetry", "/metric", "/pageview",
  "/openstat", "/mstat", "/_track",
];
const SV_BEACON_SUFFIXED_WORDS = [
  "ping.gif", "px.gif", "pt.js", "track.gif", "track.js", "hit.gif",
  "count.gif", "count.php", "event.gif", "event.php",
  "visit.gif", "log.gif", "stat.php", "stats.gif",
];
const SV_NON_MEDIA_SUFFIXES = [
  ".js", ".css", ".json", ".png", ".jpg", ".jpeg", ".gif", ".webp",
  ".woff", ".woff2", ".svg", ".ico", ".xml", ".txt",
];
const SV_MANIFEST_MARKERS = [
  ".m3u8", ".mpd", "/playlist.m3u", "/master.m3u", "/chunklist", "/index.m3u8",
];
const SV_PROGRESSIVE_MARKERS = ["/webm", ".webm", "/mp4", ".mp4", "/flv", ".flv"];

/* Lowercased path of a URL: no scheme, no query, no fragment — matching never looks at the
   query, because a beacon can carry the real manifest inside a parameter. */
function svPathOf(url) {
  const lower = url.toLowerCase();
  const cut = lower.search(/[?#]/);
  return cut < 0 ? lower : lower.slice(0, cut);
}
function svIsManifestUrl(url) {
  const path = svPathOf(url);
  if (SV_NON_MEDIA_SUFFIXES.some((s) => path.endsWith(s))) return false;
  return SV_MANIFEST_MARKERS.some((m) => path.includes(m));
}
function svIsMediaUrl(url) {
  const path = svPathOf(url);
  if (SV_NON_MEDIA_SUFFIXES.some((s) => path.endsWith(s))) return false;
  if (SV_MANIFEST_MARKERS.some((m) => path.includes(m))) return true;
  if (path.includes("/manifest")) return true;
  if (SV_PROGRESSIVE_MARKERS.some((m) => path.includes(m))) return true;
  const lower = url.toLowerCase();
  return (
    lower.includes("mime=video") ||
    lower.includes("video/webm") ||
    lower.includes("video/mp4")
  );
}
function svHostAllowed(url) {
  let host;
  try {
    host = new URL(url).hostname;
  } catch {
    return false;
  }
  return SV_ALLOWED_HOSTS.some((a) => host === a || host.endsWith("." + a));
}
function svIsAdHost(url) {
  let host;
  try {
    host = new URL(url).hostname;
  } catch {
    return false;
  }
  const parts = host.split(".");
  for (let i = 0; i < parts.length; i++) {
    if (SV_AD_DOMAINS.includes(parts.slice(i).join("."))) return true;
  }
  return false;
}
function svIsBeaconUrl(url) {
  const path = svPathOf(url);
  if (SV_BEACON_ENDPOINT_WORDS.some((w) => path.includes(w))) return true;
  return SV_BEACON_SUFFIXED_WORDS.some((w) => path.endsWith(w));
}
/* null = allow. "AD" or "BEACON" = blocked, with the reason. */
function svBlockClass(url, isMainFrame) {
  const lower = url.toLowerCase();
  /* 1. Media transport is sacred — the one invariant behind every downstream decision. */
  if (svIsManifestUrl(lower) || svIsMediaUrl(lower)) return null;
  /* 2. Allowlist, host-exact with subdomain tolerance. */
  if (svHostAllowed(lower)) return null;
  /* 3. Known ad/tracker domain — blocked for every request, navigations included. */
  if (svIsAdHost(lower)) return "AD";
  /* 4. Path patterns and beacons apply to sub-resources only. */
  if (isMainFrame) return null;
  if (SV_AD_PATTERNS.some((p) => p.test(lower))) return "AD";
  if (svIsBeaconUrl(lower)) return "BEACON";
  return null;
}
/* An Accept-appropriate empty stub prevents MIME-mismatch console noise. */
function svStubMediaType(accept) {
  if (!accept) return "text/plain";
  const first = accept.split(",")[0].trim();
  return [
    "text/javascript", "application/javascript", "application/x-javascript",
    "text/css", "image/gif", "image/png", "image/jpeg", "image/webp",
    "font/woff", "font/woff2", "application/x-font-ttf",
  ].includes(first)
    ? first
    : "text/plain";
}

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  // Deliberately wait for all old tabs to close. Never force an active playback update.
});
// The one exception: the viewer pressed "Update now", so the waiting version may take over.
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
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
  /* The advert-blocking check asks advert servers directly to learn whether the DEVICE blocks
     them (its DNS). Answering it from this worker's own filter would make every device look
     protected, so marked probes go straight to the network. */
  if (url.origin !== origin && url.searchParams.has("sv-ad-probe")) return;
  /* Cross-origin ad, pop-under and tracker filtering — the network half of the site's
     AdGuard layer. Same-origin requests and every non-GET, authorized or ranged request
     stay completely untouched below, exactly as before. A blocked request is answered
     locally with an empty stub and never touches the network. */
  if (
    url.origin !== origin &&
    request.method === "GET" &&
    !request.headers.has("Authorization") &&
    !request.headers.has("Range") &&
    svBlockClass(request.url, request.mode === "navigate")
  ) {
    event.respondWith(
      new Response("", {
        status: 200,
        headers: {
          "Content-Type":
            request.mode === "navigate"
              ? "text/html"
              : svStubMediaType(request.headers.get("Accept")),
        },
      }),
    );
    return;
  }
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
