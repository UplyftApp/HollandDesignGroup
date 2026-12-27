import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Menu, X } from "lucide-react";
import { ORANGE, EASE, CAL_URL } from "../lib/brand.js";
import { initCal, openCal } from "../lib/cal.js";

/* Booking CTAs (href === CAL_URL) open the Cal.com popup overlay. The click
   handler preventDefaults and opens the popup via the Cal API, so it never
   falls through to a full-page navigation; the href is only a no-JS fallback.
   Page-link buttons (other hrefs) behave as normal links. */
function bookingProps(href) {
  if (href !== CAL_URL) return {};
  return {
    onClick: (e) => {
      e.preventDefault();
      openCal();
    },
  };
}

/* ============================================================
   Reusable UI islands for the HDG site.
   Hydrate these from .astro pages with client:load / client:visible.
   ============================================================ */

/* Traced H outline — single closed path so the orange runs the whole letter */
export const H_PATH =
  "M 16 92 Q 13 92 13 89 L 13 12 Q 13 9 15.68 10.34 L 35.21 20.11 Q 37 21 37 23 L 37 34 Q 37 42 45 42 L 55 42 Q 63 42 63 34 L 63 23 Q 63 21 64.79 20.11 L 84.32 10.34 Q 87 9 87 12 L 87 89 Q 87 92 84 92 L 66 92 Q 63 92 63 89 L 63 66 Q 63 58 55 58 L 45 58 Q 37 58 37 66 L 37 89 Q 37 92 34 92 Z";

/* Static mark: the orange corner at the foot of the left leg. */
const H_CORNER = "M 13 79 L 13 89 Q 13 92 16 92 L 24.7 92";

/* Renders the static mark (white outline, orange corner). Once the page is
   running, the corner is swapped for the moving orange trace, unless the
   visitor has reduced motion on, in which case the static mark stays. */
export function HMark({ size = 40, stroke = "#fff", trace = true }) {
  const traceRef = useRef(null);
  const cornerRef = useRef(null);
  useEffect(() => {
    const p = traceRef.current;
    const corner = cornerRef.current;
    if (!p || !corner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = p.getTotalLength();
    const dash = len * 0.14;
    p.style.strokeDasharray = `${dash} ${len - dash}`;
    p.style.visibility = "visible";
    corner.style.visibility = "hidden";
    const anim = p.animate(
      [{ strokeDashoffset: 0 }, { strokeDashoffset: -len }],
      { duration: 4200, iterations: Infinity, easing: "linear" }
    );
    return () => {
      anim.cancel();
      p.style.visibility = "hidden";
      corner.style.visibility = "visible";
    };
  }, [trace]);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Holland Design Group">
      <path d={H_PATH} fill="none" stroke={stroke} strokeWidth={4.9} strokeLinecap="round" strokeLinejoin="round" />
      {trace && (
        <>
          <path ref={cornerRef} d={H_CORNER} fill="none" stroke={ORANGE} strokeWidth={4.9} strokeLinejoin="round" />
          <path ref={traceRef} d={H_PATH} fill="none" stroke={ORANGE} strokeWidth={5.3} strokeLinecap="round" strokeLinejoin="round"
            style={{ visibility: "hidden", filter: "drop-shadow(0 0 3px rgba(242,101,34,0.6))" }} />
        </>
      )}
    </svg>
  );
}

function RollText({ children }) {
  return (
    <span className="relative block overflow-hidden" style={{ height: 20, lineHeight: "20px" }}>
      <span className="flex flex-col transition-transform duration-500 group-hover:-translate-y-1/2" style={{ transitionTimingFunction: EASE }}>
        <span>{children}</span>
        <span>{children}</span>
      </span>
    </span>
  );
}

export function MetalButton({ children, href = CAL_URL }) {
  return (
    <a href={href} {...bookingProps(href)}
      className="group relative inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full pl-6 pr-2 py-2 text-white overflow-hidden"
      style={{ fontSize: 13, fontWeight: 500,
        background: "linear-gradient(115deg, #26262c 0%, #4b4b56 45%, #1b1b20 100%)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.5), 0 10px 24px -12px rgba(20,20,26,0.55)" }}>
      <span className="pointer-events-none absolute inset-0 rounded-full p-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: ORANGE,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude",
          boxShadow: `0 0 16px -3px ${ORANGE}` }} />
      <RollText>{children}</RollText>
      <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white transition-transform duration-500 group-hover:-rotate-45" style={{ transitionTimingFunction: EASE }}>
        <ArrowRight size={14} className="text-gray-900" />
      </span>
    </a>
  );
}

export function NeonButton({ children, href = "#work" }) {
  return (
    <a href={href} {...bookingProps(href)}
      className="group relative inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full pl-6 pr-2 py-2 overflow-hidden border transition-[border-color,box-shadow] duration-500"
      style={{ fontSize: 13, fontWeight: 500, color: "#16161a", borderColor: "rgba(22,22,26,0.18)",
        background: "rgba(255,255,255,0.94)", transitionTimingFunction: EASE, boxShadow: "0 0 0 rgba(242,101,34,0)" }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = ORANGE; e.currentTarget.style.boxShadow = `0 6px 24px -8px ${ORANGE}66`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(22,22,26,0.18)"; e.currentTarget.style.boxShadow = "0 0 0 rgba(242,101,34,0)"; }}>
      <RollText>{children}</RollText>
      <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gray-900 transition-transform duration-500 group-hover:-rotate-45" style={{ transitionTimingFunction: EASE }}>
        <ArrowRight size={14} className="text-white" />
      </span>
    </a>
  );
}

/* Phones only: a booking button pinned to the bottom of the screen once the
   page's hero (marked data-hero) has scrolled out of view. */
export function StickyBook({ children = "Start a project" }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector("[data-hero]");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting));
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div data-sticky-book className="md:hidden fixed inset-x-0 bottom-0 z-20 px-5"
      style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))",
        pointerEvents: "none",
        visibility: show ? "visible" : "hidden",
        transform: show ? "none" : "translateY(100%)",
        transition: `transform 0.4s ${EASE}, visibility 0.4s` }}>
      <div className="rounded-full" style={{ pointerEvents: "auto", boxShadow: "0 0 0 1px rgba(255,255,255,0.14), 0 14px 32px -10px rgba(20,20,26,0.55)" }}>
        <MetalButton>{children}</MetalButton>
      </div>
    </div>
  );
}

/* Site nav links — real page routes (the pages themselves come in a later step). */
const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/* Is `href` the active route for the current pathname? Matches the route and any nested page. */
function routeActive(currentPath, href) {
  if (href === "/") return currentPath === "/";
  return currentPath === href || currentPath.startsWith(href + "/");
}

/* Full nav with mobile sheet — one island so menu state stays self-contained.
   `currentPath` comes from Astro.url.pathname (via SiteHeader) to drive active states. */
export function Nav({ currentPath = "/" }) {
  const [open, setOpen] = useState(false);

  // Fetch the booking popup's code on the visitor's first scroll, tap or key
  // press, so it never competes with the page itself while it loads.
  useEffect(() => {
    const events = ["pointerdown", "pointermove", "scroll", "keydown"];
    const warm = () => {
      events.forEach((e) => window.removeEventListener(e, warm));
      initCal();
    };
    events.forEach((e) => window.addEventListener(e, warm, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, warm));
  }, []);

  return (
    <>
      <nav className="flex items-center justify-between rounded-full bg-white"
        style={{ padding: 5, boxShadow: "0 1px 2px rgba(20,20,26,0.06), 0 12px 32px -20px rgba(20,20,26,0.35)" }}>
        <div className="flex items-center gap-6">
          <a href="/" aria-label="Holland Design Group, home" className="flex items-center justify-center w-11 h-11 rounded-full bg-gray-900"><HMark size={26} stroke="#fff" /></a>
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => {
              const active = routeActive(currentPath, l.href);
              return (
                <a key={l.href} href={l.href} aria-current={active ? "page" : undefined}
                  className={`group/nav relative inline-block transition-colors duration-300 ${active ? "text-gray-900" : "text-gray-500 hover:text-gray-900"}`}
                  style={{ fontSize: 14 }}>
                  {l.label}
                  {/* Orange underline: static for the active link; draws left→right on hover for the rest. */}
                  <span aria-hidden="true"
                    className={`absolute left-0 block h-[2px] w-full origin-left transition-transform duration-300 ${active ? "scale-x-100" : "scale-x-0 group-hover/nav:scale-x-100"}`}
                    style={{ bottom: -4, background: ORANGE, transitionTimingFunction: EASE }} />
                </a>
              );
            })}
          </div>
        </div>
        <div className="hidden md:flex items-center pr-1">
          <MetalButton>Book a strategy call</MetalButton>
        </div>
        <button onClick={() => setOpen(true)} className="md:hidden flex items-center gap-2 rounded-full bg-gray-900 text-white px-4 py-2.5" style={{ fontSize: 13 }} aria-label="Open menu">
          <Menu size={15} /> Menu
        </button>
      </nav>

      {open && typeof document !== "undefined" && createPortal(
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/80" onClick={() => setOpen(false)} />
          <div className="relative bg-white rounded-2xl mx-3 mb-3 p-6" style={{ animation: "sheetUp 0.5s cubic-bezier(0.32,0.72,0,1)" }}>
            <style>{`@keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
            <div className="flex items-center justify-end mb-8">
              <button onClick={() => setOpen(false)} className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 text-white" aria-label="Close menu"><X size={16} /></button>
            </div>
            <div className="flex flex-col gap-4 mb-8">
              {NAV_LINKS.map((l) => {
                const active = routeActive(currentPath, l.href);
                return (
                  <a key={l.href} href={l.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                    className={`font-medium ${active ? "text-gray-900" : "text-gray-400"}`}
                    style={{ fontSize: 28, ...(active ? { textDecoration: "underline", textUnderlineOffset: 6, textDecorationColor: ORANGE, textDecorationThickness: 2 } : {}) }}>{l.label}</a>
                );
              })}
            </div>
            <MetalButton>Book a strategy call</MetalButton>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

/* Engagement toggle (retainer <-> credits) — interactive island */
export function EngagementTiers({ retainer, credits, creditMenu }) {
  const [mode, setMode] = useState("retainer");
  const tiers = mode === "retainer" ? retainer : credits;
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8 sm:mb-10">
        <h3 className="font-medium" style={{ fontSize: "clamp(1.3rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}>Ways to work together</h3>
        <div className="inline-flex self-start rounded-full bg-white p-1" style={{ border: "1px solid rgba(20,20,26,0.1)" }}>
          {[["retainer", "Monthly retainer"], ["credits", "Credit packs"]].map(([key, label]) => (
            <button key={key} onClick={() => setMode(key)} className="rounded-full px-4 py-2 font-medium transition-colors duration-300"
              style={{ fontSize: 13, background: mode === key ? "#16161a" : "transparent", color: mode === key ? "#fff" : "#16161a" }}>{label}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {tiers.map((t) => (
          <div key={t.name} className="relative rounded-2xl p-7 flex flex-col"
            style={t.featured
              ? { background: "linear-gradient(150deg, #1d1d22 0%, #34343e 55%, #17171b 100%)", color: "#fff", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.16), 0 30px 60px -30px rgba(20,20,26,0.6)" }
              : { background: "rgba(255,255,255,0.7)", backdropFilter: "blur(10px)", border: "1px solid rgba(20,20,26,0.08)" }}>
            {t.featured && (
              <span className="absolute top-5 right-5 rounded-full px-2.5 py-1 font-mono uppercase tracking-widest"
                style={{ fontSize: 9, background: "rgba(242,101,34,0.15)", color: ORANGE, border: "1px solid rgba(242,101,34,0.45)" }}>Most booked</span>
            )}
            <p className="font-mono uppercase tracking-widest mb-4" style={{ fontSize: 11, opacity: 0.6 }}>{t.name}</p>
            <p className="mb-1"><span className="font-medium" style={{ fontSize: 34, letterSpacing: "-0.02em" }}>{t.price}</span><span style={{ fontSize: 13, opacity: 0.55 }}> {t.unit}</span></p>
            <p className="mb-6" style={{ fontSize: 13, lineHeight: 1.6, opacity: 0.75 }}>{t.blurb}</p>
            <ul className="flex flex-col gap-2.5 mb-8" style={{ fontSize: 13 }}>
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: t.featured ? ORANGE : "#16161a" }} />
                  <span style={{ opacity: 0.85 }}>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto">{t.featured ? <MetalButton>Book a call</MetalButton> : <NeonButton href={CAL_URL}>Book a call</NeonButton>}</div>
          </div>
        ))}
      </div>

      {mode === "credits" && creditMenu && (
        <div className="mt-8 rounded-2xl bg-white p-6" style={{ border: "1px solid rgba(20,20,26,0.08)" }}>
          <p className="font-mono uppercase tracking-widest text-gray-500 mb-4" style={{ fontSize: 10 }}>What credits buy</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {creditMenu.map(([item, cost]) => (
              <div key={item} className="flex items-baseline justify-between gap-3 border-b pb-2" style={{ borderColor: "rgba(20,20,26,0.08)" }}>
                <span style={{ fontSize: 13 }}>{item}</span><span className="font-mono text-gray-500" style={{ fontSize: 11 }}>{cost}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
