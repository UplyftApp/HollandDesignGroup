// Cal.com popup helper — used by booking CTAs (client-side only).
// Public booking link only; no API key. The embed script loads lazily (on idle
// warmup or first click) so it never blocks first paint / the hero shader.
import { CAL_LINK } from "./brand.js";

const CAL_UI = { theme: "light", styles: { branding: { brandColor: "#F26522" } }, hideEventTypeDetails: false, layout: "month_view" };
const CAL_CONFIG = { layout: "month_view", theme: "light" };

// Define Cal's queue stub (cheap — no network). The first Cal(...) call appends
// embed.js, after which the queued actions (init/ui/modal) are processed in order.
function ensureStub() {
  if (typeof window === "undefined" || window.Cal) return;
  (function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal, ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api = function () { p(api, arguments); };
        const namespace = ar[1];
        api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
        else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
}

// Initialize once (idempotent). Triggers the embed.js load via Cal("init").
export function initCal() {
  if (typeof window === "undefined") return;
  ensureStub();
  if (window.__calInited) return;
  window.__calInited = true;
  window.Cal("init", { origin: "https://cal.com" });
  window.Cal("ui", CAL_UI);
}

// Open the booking popup overlay. Safe to call before embed.js has loaded — the
// action queues and fires as soon as the script is ready (no full-page navigation).
export function openCal() {
  initCal();
  window.Cal("modal", { calLink: CAL_LINK, config: CAL_CONFIG });
}
