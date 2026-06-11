import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { ORANGE, EASE } from "../lib/brand.js";

/* ============================================================
   Contact form island — "Talk to the team".
   ------------------------------------------------------------
   Delivery is wired for Web3Forms (https://web3forms.com — free, no login,
   you just register an email and get an access key). It also accepts a
   Formspree endpoint, which takes the same JSON POST.

   TODO(brad): paste your Web3Forms access key below to take the form live.
   Until then, Submit shows a clear "not connected yet" notice rather than
   pretending to send.
   ============================================================ */
const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE";
const ENDPOINT = "https://api.web3forms.com/submit";
const IS_CONFIGURED = WEB3FORMS_ACCESS_KEY !== "YOUR_ACCESS_KEY_HERE" && WEB3FORMS_ACCESS_KEY.length > 0;

const INTERESTS = [
  "Shopify / Ecommerce",
  "SaaS / Product",
  "Branding & Visual Identity",
  "UX/UI",
  "Design systems",
  "Not sure",
];

const inputClass =
  "w-full rounded-xl border border-[rgba(20,20,26,0.14)] bg-white px-4 py-3 text-gray-900 outline-none transition-colors duration-200 focus:border-[#F26522] focus:ring-2 focus:ring-[rgba(242,101,34,0.15)]";
const labelClass = "block font-mono uppercase tracking-widest text-gray-500 mb-2";

export default function ContactForm() {
  const [interests, setInterests] = useState([]);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | unconfigured

  const toggleInterest = (item) =>
    setInterests((cur) => (cur.includes(item) ? cur.filter((i) => i !== item) : [...cur, item]));

  async function handleSubmit(e) {
    e.preventDefault();
    if (!consent) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
      interested_in: interests.join(", ") || "—",
      subject: "New enquiry — Holland Design Group",
    };

    if (!IS_CONFIGURED) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: WEB3FORMS_ACCESS_KEY, ...payload }),
      });
      const json = await res.json();
      setStatus(json.success ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white p-8" style={{ border: "1px solid rgba(20,20,26,0.08)", boxShadow: "0 1px 2px rgba(20,20,26,0.06), 0 24px 48px -28px rgba(20,20,26,0.28)" }}>
        <span className="flex items-center justify-center w-12 h-12 rounded-full mb-5" style={{ background: "rgba(242,101,34,0.12)" }}>
          <Check size={22} style={{ color: ORANGE }} />
        </span>
        <h3 className="font-medium text-gray-900 mb-2" style={{ fontSize: 22, letterSpacing: "-0.02em" }}>Thanks — message received.</h3>
        <p className="text-gray-600" style={{ fontSize: 14, lineHeight: 1.6 }}>
          We'll get back to you within one business day. For anything urgent, email{" "}
          <a href="mailto:hello@hollanddesigngroup.com" className="text-gray-900 underline">hello@hollanddesigngroup.com</a>.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-6 sm:p-8"
      style={{ border: "1px solid rgba(20,20,26,0.08)", boxShadow: "0 1px 2px rgba(20,20,26,0.06), 0 24px 48px -28px rgba(20,20,26,0.28)" }}
    >
      <h3 className="font-medium text-gray-900 mb-1" style={{ fontSize: 20, letterSpacing: "-0.02em" }}>Talk to the team</h3>
      <p className="text-gray-500 mb-6" style={{ fontSize: 13, lineHeight: 1.6 }}>Tell us a little about your project and we'll be in touch.</p>

      <div className="mb-5">
        <label htmlFor="cf-name" className={labelClass} style={{ fontSize: 10 }}>Name</label>
        <input id="cf-name" name="name" required autoComplete="name" className={inputClass} style={{ fontSize: 14 }} />
      </div>

      <div className="mb-6">
        <label htmlFor="cf-email" className={labelClass} style={{ fontSize: 10 }}>Email</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" className={inputClass} style={{ fontSize: 14 }} />
      </div>

      <div className="mb-6">
        <p className={labelClass} style={{ fontSize: 10 }}>I'm interested in</p>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((item) => {
            const active = interests.includes(item);
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleInterest(item)}
                aria-pressed={active}
                className="rounded-full border px-3.5 py-2 transition-colors duration-200"
                style={{
                  fontSize: 12,
                  borderColor: active ? ORANGE : "rgba(20,20,26,0.16)",
                  color: active ? ORANGE : "#4b5563",
                  background: active ? "rgba(242,101,34,0.08)" : "#fff",
                }}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="cf-message" className={labelClass} style={{ fontSize: 10 }}>Message</label>
        <textarea id="cf-message" name="message" rows={4} placeholder="Type your message here" className={inputClass} style={{ fontSize: 14, resize: "vertical" }} />
      </div>

      <label className="flex items-start gap-3 mb-6 cursor-pointer select-none">
        <button
          type="button"
          role="checkbox"
          aria-checked={consent}
          onClick={() => setConsent((v) => !v)}
          className="flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 transition-colors duration-200"
          style={{ borderColor: consent ? ORANGE : "rgba(20,20,26,0.3)", background: consent ? ORANGE : "#fff" }}
        >
          {consent && <Check size={13} className="text-white" />}
        </button>
        <span className="text-gray-600" style={{ fontSize: 12.5, lineHeight: 1.5 }}>
          I understand that Holland Design Group will securely hold my data in accordance with their <span className="underline">privacy policy</span>.
        </span>
      </label>

      {status === "error" && (
        <p className="mb-4" style={{ fontSize: 13, color: "#b3402a" }}>
          Something went wrong. Please email <a href="mailto:hello@hollanddesigngroup.com" className="underline">hello@hollanddesigngroup.com</a> directly.
        </p>
      )}
      {status === "unconfigured" && (
        <p className="mb-4 rounded-lg px-3 py-2.5" style={{ fontSize: 12.5, lineHeight: 1.5, color: "#8a5a16", background: "rgba(242,101,34,0.08)", border: "1px solid rgba(242,101,34,0.25)" }}>
          Form isn't connected yet — add your Web3Forms access key in <code>ContactForm.jsx</code> to start receiving submissions.
        </p>
      )}

      <button
        type="submit"
        disabled={!consent || status === "submitting"}
        className="group relative inline-flex items-center gap-3 rounded-full pl-6 pr-2 py-2 text-white overflow-hidden transition-opacity disabled:opacity-45 disabled:cursor-not-allowed"
        style={{
          fontSize: 13,
          fontWeight: 500,
          background: "linear-gradient(115deg, #26262c 0%, #4b4b56 45%, #1b1b20 100%)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.5), 0 10px 24px -12px rgba(20,20,26,0.55)",
        }}
      >
        <span className="pointer-events-none absolute inset-0 rounded-full p-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: ORANGE, WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude", boxShadow: `0 0 16px -3px ${ORANGE}` }} />
        <span>{status === "submitting" ? "Sending…" : "Submit"}</span>
        <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-white transition-transform duration-500 group-hover:-rotate-45" style={{ transitionTimingFunction: EASE }}>
          <ArrowRight size={14} className="text-gray-900" />
        </span>
      </button>
    </form>
  );
}
