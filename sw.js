/* Azubi Pro Studio V5.2 — Fresh Network-First Service Worker (Zero Stale Cache) */
const CACHE_NAME = "azubi-pro-studio-v5.2.0";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.svg",
  "./sync_engine.js",
  "./study_tools.js",
  "./netzplan_lab.js",
  "./network_lab.js",
  "./course_lf03_netzwerk.js",
  "./course_skwil_ausbildung.js",
  "./course_lf02_netzplan.js",
  "./course_skwil_extended.js",
  "./course_lf02_full.js",
  "./course_lf1_exam.js",
  "./course_lf1_full.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) =>
        Promise.allSettled(
          CORE_ASSETS.map((url) =>
            fetch(new Request(url, { cache: "no-store" }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => null)
          )
        )
      )
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  // Never intercept GitHub API or cross-origin auth/sync requests
  if (url.origin !== self.location.origin) return;

  const isCodeOrDoc =
    req.mode === "navigate" ||
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".json");

  const netReq = isCodeOrDoc
    ? new Request(req.url, { cache: "no-store" })
    : req;

  // Always Network-First (bypassing HTTP disk cache for HTML/JS) with offline cache fallback
  event.respondWith(
    fetch(netReq)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === "basic") {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (req.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", { status: 503, statusText: "Offline" });
        })
      )
  );
});
