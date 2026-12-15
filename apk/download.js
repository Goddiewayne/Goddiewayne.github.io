// Resolves the newest VueFlux Android build from the release manifest the apps update from.
// Kept dependency-free: it runs in TV download apps and old browsers.
(function () {
  var page = document.documentElement.getAttribute("data-app");
  var ua = navigator.userAgent || "";
  // Must match TELEVISION_USER_AGENT in lib/streamverse/device-presentation.ts (a test checks).
  var TV = /smart[ -]?tv|android ?tv|googletv|google tv|hbbtv|tizen|web[o0]s|netcast|viera|bravia|aft[a-z0-9]+|roku|\bstb\b|\bshield\b|mibox|\bmitv|chromecast/i;
  function detect() {
    if (!/Android/i.test(ua)) return null;
    if (TV.test(ua)) return "tv";
    if ((navigator.maxTouchPoints || 0) === 0 && !/Mobile/i.test(ua)) return "tv";
    return "phone";
  }
  var app = page === "auto" ? detect() : page;
  var status = document.getElementById("status");
  function say(text) { if (status) status.textContent = text; }
  if (!app) { say("Choose the app for the device you are installing on."); return; }
  var name = app === "tv" ? "Android TV & Fire TV" : "Android phones & tablets";
  say("Finding the newest VueFlux for " + name + "…");
  var request = new XMLHttpRequest();
  request.open("GET", "https://goddiewayne.github.io/streamverse-data/release/version.json", true);
  request.setRequestHeader("Cache-Control", "no-cache");
  request.onload = function () {
    try {
      var entry = JSON.parse(request.responseText).apks[app];
      var url = entry && entry.url;
      if (typeof url !== "string" || !/^https:\/\/goddiewayne\.github\.io\/streamverse-data\/release\/[^?#]+\.apk$/i.test(url)) throw 0;
      var link = document.getElementById(app);
      if (link) link.href = url;
      say("Downloading VueFlux " + (entry.versionName || "") + " for " + name + ". When it finishes, open it to install.");
      window.location.href = url;
    } catch (e) { say("Could not reach the download. Try again in a moment."); }
  };
  request.onerror = function () { say("Could not reach the download. Check the connection and try again."); };
  request.send();
})();
