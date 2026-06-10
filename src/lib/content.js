/* ============================================================
   CONTENT LAYER
   Pages import from here. Today it returns local data so the site
   runs with zero CMS setup. When Sanity is connected, flip
   USE_SANITY to true and the same functions fetch from Sanity —
   no page or component changes needed.
   ============================================================ */

import { getSanityContent } from "./sanity.js";

const USE_SANITY = false; // flip to true once Sanity is configured (see sanity.js)

/* ---------------- LOCAL FALLBACK DATA ---------------- */

const SERVICES = [
  { id: "shopify", title: "Premium Shopify ecommerce", desc: "Theme architecture, PDP and CRO design, and scalable design systems built for high-AOV brands.", meta: "Themes · PDP · CRO" },
  { id: "saas", title: "SaaS marketing sites", desc: "Conversion-focused marketing sites and product pages that make complex software feel obvious.", meta: "Marketing · Product UI" },
  { id: "systems", title: "Design systems", desc: "Tokenized, documented component systems your team can ship with — Figma to production.", meta: "Tokens · Components" },
  { id: "handoff", title: "Design-to-code handoff", desc: "Pixel-faithful HTML/CSS builds and annotated specs so nothing gets lost between design and dev.", meta: "Figma → HTML" },
];

const RETAINER_TIERS = [
  { name: "Sprint", price: "$3,500", unit: "/mo", blurb: "One active request at a time. Built for focused Shopify or landing-page work.", features: ["1 active request", "48–72h turnaround", "Shopify + landing pages", "Pause or cancel anytime"], featured: false },
  { name: "Studio", price: "$6,000", unit: "/mo", blurb: "Two parallel tracks across ecommerce and SaaS. Our most common engagement.", features: ["2 active requests", "Full Shopify + SaaS scope", "Weekly strategy call", "Design system upkeep"], featured: true },
  { name: "Embedded", price: "$9,500", unit: "/mo", blurb: "A senior designer embedded with your team, end to end through dev handoff.", features: ["Dedicated senior designer", "Slack access", "Figma + HTML handoff", "Quarterly roadmap input"], featured: false },
];

const CREDIT_TIERS = [
  { name: "20 credits", price: "$2,400", unit: "pack", blurb: "Try the studio on a contained scope — an audit, a PDP, a landing page.", features: ["1 credit ≈ 1 design hour", "Valid for 90 days", "Roll into a retainer", "Async delivery in Figma"], featured: false },
  { name: "50 credits", price: "$5,500", unit: "pack", blurb: "Enough runway for a full PDP system or a complete SaaS marketing site.", features: ["Priority queue", "Valid for 120 days", "Weekly progress notes", "Dev-ready specs included"], featured: true },
  { name: "120 credits", price: "$12,000", unit: "pack", blurb: "A flexible bank for teams that ship continuously across multiple surfaces.", features: ["Top queue priority", "Valid for 6 months", "Strategy calls included", "Transferable across projects"], featured: false },
];

const CREDIT_MENU = [["Design audit", "6 credits"], ["Landing page", "12 credits"], ["PDP redesign", "10 credits"], ["Email template", "4 credits"]];

const CASE_STUDIES = [
  { id: "meno", slug: "menosupplements", title: "MenoSupplements", desc: "Full DTC redesign for a women's supplement brand — OKLCH design system, subscribe & save flows, conversion-first PDP.", tags: ["Shopify", "Design system"], tone: ["#1c2230", "#2e4a5e", "#57d7ff"], wide: true, image: null, video: null },
  { id: "thrive", slug: "thrive", title: "Thrive", desc: "Theme audit and PDP rebuild on a customized Shopify stack, untangling years of merchant overrides.", tags: ["Shopify", "CRO"], tone: ["#23201c", "#4a3c2e", "#d8b057"], wide: false, image: null, video: null },
  { id: "uplyft", slug: "uplyft", title: "Uplyft", desc: "Product and marketing design for a subscription SaaS — from positioning to a shippable component library.", tags: ["SaaS", "Product"], tone: ["#1a1d2e", "#3a2e5e", "#8b7dff"], wide: false, image: null, video: null },
  { id: "momentum", slug: "momentum", title: "Momentum", desc: "Editorial identity and growth site for a founder-stories newsletter, built to read fast and convert subscribers.", tags: ["Brand", "Editorial"], tone: ["#161a18", "#2e4a3a", "#6fe2a8"], wide: true, image: null, video: null },
];

const LOCAL = { services: SERVICES, retainerTiers: RETAINER_TIERS, creditTiers: CREDIT_TIERS, creditMenu: CREDIT_MENU, caseStudies: CASE_STUDIES };

/* ---------------- PUBLIC ACCESSORS ---------------- */
// Pages call these. They return local data now; Sanity later.

export async function getContent() {
  if (USE_SANITY) {
    const remote = await getSanityContent();
    return { ...LOCAL, ...remote }; // remote overrides local where present
  }
  return LOCAL;
}

export async function getCaseStudies() {
  return (await getContent()).caseStudies;
}

export async function getCaseStudy(slug) {
  return (await getCaseStudies()).find((c) => c.slug === slug) || null;
}
