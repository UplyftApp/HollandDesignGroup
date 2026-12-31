import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { HMark, MetalButton } from "./ui.jsx";

/* Phone menu: full black, services first. A native <dialog>, so focus stays
   inside, Escape closes it and the page behind can't be reached. The slide-in
   lives in global.css under .menu. */

const PAGES = [
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/services#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const isCurrent = (path, href) => {
  const here = path.replace(/\/$/, "") || "/";
  const page = href.split("#")[0];
  return here === page || (page === "/work" && here.startsWith("/work/"));
};

/* Every link is full strength. The page you're on gets the orange underline.
   `i` sets its place in the staggered entrance. */
function Item({ href, path, i, className, style, children }) {
  return (
    <li className="menu-in" style={{ "--i": i }}>
      <a href={href} aria-current={isCurrent(path, href) ? "page" : undefined} className={`menu-link flex items-center ${className}`} style={style}>
        <span>{children}</span>
      </a>
    </li>
  );
}

export default function MobileMenu({ open, onClose, path, services }) {
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // Turning a phone sideways, or widening the window, brings the full nav back.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => wide.matches && onClose();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  // Close on any link, so the booking popup is never trapped behind the menu.
  const onClick = (e) => e.target.closest("a") && onClose();

  return (
    <dialog ref={ref} className="menu" aria-label="Menu" onCancel={onClose} onClose={onClose} onClick={onClick}>
      <div className="min-h-full flex flex-col text-white">
        <div className="flex items-center justify-between" style={{ padding: "13px 13px 0" }}>
          <a href="/" aria-label="Holland Design Group, home" className="flex items-center justify-center w-11 h-11 rounded-full"><HMark size={26} /></a>
          <button type="button" autoFocus onClick={onClose} aria-label="Close menu" className="flex items-center justify-center w-11 h-11 orange-edge rounded-full bg-white text-gray-900"><X size={18} /></button>
        </div>
        <div className="flex-1 flex flex-col px-5 pb-5">
          <p className="menu-in font-mono uppercase tracking-widest text-gray-400 mt-7 mb-2" style={{ fontSize: 11, "--i": 0 }}>What I do</p>
          <ul>
            {services.map((s, i) => (
              <Item key={s.id} href={s.href} path={path} i={i + 1} className="min-h-[50px] font-medium" style={{ fontSize: "clamp(23px, 7.2vw, 30px)", letterSpacing: "-0.03em", lineHeight: 1.15 }}>{s.title}</Item>
            ))}
          </ul>
          <div className="menu-rule mt-6 mb-4" aria-hidden="true" />
          <ul className="grid grid-cols-2 gap-x-6">
            {PAGES.map((p, i) => (
              <Item key={p.href} href={p.href} path={path} i={i + 5} className="min-h-[46px] text-gray-200" style={{ fontSize: 18 }}>{p.label}</Item>
            ))}
          </ul>
          <div className="menu-in mt-auto pt-6" style={{ "--i": 9 }}><MetalButton>Book a strategy call</MetalButton></div>
        </div>
      </div>
    </dialog>
  );
}
