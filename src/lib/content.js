/* ============================================================
   CONTENT LAYER
   Pages import from here. Today it returns local data so the site
   runs with zero CMS setup. When Sanity is connected, flip
   USE_SANITY to true and the same functions fetch from Sanity —
   no page or component changes needed.
   ============================================================ */

import { getImage } from "astro:assets";
import { getSanityContent } from "./sanity.js";

const USE_SANITY = false; // flip to true once Sanity is configured (see sanity.js)

/* ---------------- LOCAL FALLBACK DATA ---------------- */

const SERVICES = [
  { id: "shopify", title: "Premium Shopify ecommerce", desc: "Strategy, CRO and design for product pages, carts and checkout, built to raise your conversion rate.", meta: "Themes · PDP · CRO" },
  { id: "saas", title: "SaaS marketing sites", desc: "Marketing sites and product pages that make complex software clear and turn more visitors into signups.", meta: "Marketing · CRO" },
  { id: "systems", title: "Design systems", desc: "Tokenized, documented component systems your team can ship with, from Figma to production.", meta: "Tokens · Components" },
  { id: "handoff", title: "Design-to-code handoff", desc: "Pixel-faithful HTML/CSS builds and annotated specs so nothing gets lost between design and dev.", meta: "Figma → HTML" },
];

const RETAINER_TIERS = [
  { name: "Sprint", price: "$3,500", unit: "/mo", blurb: "One active request at a time. Built for focused Shopify or landing-page work.", features: ["1 active request", "48–72h turnaround", "Shopify + landing pages", "Pause or cancel anytime"], featured: false },
  { name: "Studio", price: "$6,000", unit: "/mo", blurb: "Two parallel tracks across ecommerce and SaaS. Our most common engagement.", features: ["2 active requests", "Full Shopify + SaaS scope", "Weekly strategy call", "Design system upkeep"], featured: true },
  { name: "Embedded", price: "$9,500", unit: "/mo", blurb: "A senior designer embedded with your team, end to end through dev handoff.", features: ["Dedicated senior designer", "Slack access", "Figma + HTML handoff", "Quarterly roadmap input"], featured: false },
];

const CREDIT_TIERS = [
  { name: "20 credits", price: "$2,400", unit: "pack", blurb: "Try the studio on a contained scope, such as an audit, a PDP, or a landing page.", features: ["1 credit ≈ 1 design hour", "Valid for 90 days", "Roll into a retainer", "Async delivery in Figma"], featured: false },
  { name: "50 credits", price: "$5,500", unit: "pack", blurb: "Enough runway for a full PDP system or a complete SaaS marketing site.", features: ["Priority queue", "Valid for 120 days", "Weekly progress notes", "Dev-ready specs included"], featured: true },
  { name: "120 credits", price: "$12,000", unit: "pack", blurb: "A flexible bank for teams that ship continuously across multiple surfaces.", features: ["Top queue priority", "Valid for 6 months", "Strategy calls included", "Transferable across projects"], featured: false },
];

const CREDIT_MENU = [["Design audit", "6 credits"], ["Landing page", "12 credits"], ["PDP redesign", "10 credits"], ["Email template", "4 credits"]];

// Project images live in src/assets/work, at the size they were uploaded to
// Dribbble (1600px wide). The build makes smaller WebP copies, so phones only
// download what they need. 1600 is the largest size we ever show.
const FILES = import.meta.glob("../assets/work/*.png", { eager: true, import: "default" });
const WIDTHS = [400, 800, 1200, 1600];
async function picture(name) {
  const src = FILES[`../assets/work/${name}`];
  if (!src) throw new Error(`Missing project image: src/assets/work/${name}`);
  const sizes = await Promise.all(WIDTHS.map((width) => getImage({ src, width, format: "webp", quality: 80 })));
  return {
    src: sizes[3].src,
    small: sizes[0].src,
    srcset: sizes.map((s, i) => `${s.src} ${WIDTHS[i]}w`).join(", "),
  };
}
// Fallback gradient shown in the clay frame behind/while the image loads.
const DEFAULT_TONE = ["#16161a", "#2c2c36"];

// Real projects, seeded from Dribbble. Every project is an internal case study
// at /work/<slug>. `category` drives the card badge and the /work filter; `tags`
// are shown on the case study page. `source` is the original Dribbble shot,
// kept for reference only (cards never link out).
const WORK = [
  {
    id: "xero", title: "Xero", slug: "xero", category: "SaaS",
    img: "xero.png",
    source: "https://dribbble.com/shots/27870476", tags: ["SaaS", "Web design", "Navigation"],
    desc: "A homepage concept and a rebuilt global navigation for Xero.com.",
    body: [
      { heading: "Homepage concept", text: [
        "Redesigned the Xero.com homepage as the first application of a brand new visual toolkit, with no existing precedent for how the system should scale on a high-traffic marketing page. I built the direction from the toolkit up, making independent calls on hierarchy, type, and rhythm.",
        "The real problem was storytelling. Most people landing here don't know Xero yet (at least in the US), so the page had to introduce the company, show the benefits and features, and do it without overwhelming anyone. I leaned into space and balance, lots of white space and an easy layout, and chose every component and section for a reason. Each one moves you through the story of the company and the software and positions Xero as a leader in the category.",
        "Praised by the Creative Director, presented to Xero's C-suite, and showcased at XeroVision, the company-wide annual event broadcast live to 1,000+ employees globally.",
      ] },
      { heading: "Global navigation", text: [
        "Rebuilt the global navigation and IA for Xero.com. The old nav had real problems. The expanded menu dropped below the fold, so users couldn't see the full set of products and features without scrolling, and discoverability suffered because of it.",
      ] },
      { image: "xero-2.png", alt: "Xero's previous navigation menus", caption: "Before: the old navigation" },
      { text: "The IA was a genuinely collaborative effort. I worked with the CRO team, the design team, project managers, and sales to look at what was actually getting clicked, what wasn't, and where the company wanted to steer people. That data shaped the structure before I touched the UI." },
      { image: "xero-3.png", alt: "Figma canvas with Xero desktop and mobile navigation states", caption: "In Figma: desktop and mobile states" },
      { text: "On the design side I led the homepage UI and the nav itself. Sticky header on scroll so navigation stays available. Hover to activate rather than click, which makes exploring faster. And a darkened background blur overlay behind the expanded menu so the navigation reads cleanly and the focus goes where it should." },
      { image: "xero-4.png", alt: "Xero's new navigation on laptop and phone", caption: "After: the new navigation" },
      { heading: "The result", text: "This version won in A/B testing against the old design and is live on the US site today." },
    ],
  },
  {
    id: "thesak", title: "The Sak", slug: "the-sak", category: "Branding",
    img: "the-sak.png",
    source: "https://dribbble.com/shots/26370564", tags: ["Shopify", "Branding"],
    desc: "Reimagining beautiful handbags with a refreshed DTC experience.",
    // `body` present → renders the full case-study layout.
    // A section can have a heading, text (string or list of paragraphs), list, and image.
    body: [
      { heading: "Elevating a conscious brand through modern UX/UI", text: "Partnered with The Sak team to redesign TheSak.com, a brand rooted in sustainability, craftsmanship, and global impact." },
      { heading: "The goal", text: "Boost CRO, elevate brand perception, refresh the content, and create a seamless, mission-driven shopping experience." },
      { heading: "The work", list: [
        "Designed a real-time plastic bottles saved counter",
        "Built a custom Bundle Builder from the ground up",
        "Delivered an elegant, mobile-first UX/UI aligned to their B Corp values",
        "Collaborated closely with The Sak's eComm team and Roswell developers",
      ] },
      { heading: "The result", text: "A fully collaborative project that brought their vision to life while staying true to their motto: “Consciously crafted for a better world.”" },
    ],
  },
  {
    id: "hatheaven", title: "Hat Heaven", slug: "hat-heaven", category: "UX/UI", published: true,
    img: "hat-heaven.png",
    source: "https://dribbble.com/shots/17072325", tags: ["Shopify", "UX/UI"],
    desc: "Website refresh and UX/UI design, with Roswell NYC.",
    body: [
      { heading: "Overview", text: "A website refresh and UX/UI redesign for Hat Heaven, in collaboration with Roswell NYC, modernizing the storefront while keeping the brand's playful, fan-first energy." },
      { heading: "The work", text: "We reworked navigation, product discovery, and the product page for a cleaner path to purchase, and delivered a flexible component system the team could keep building on." },
    ],
  },
  { id: "tb12", title: "TB12", slug: "tb12", category: "Subscription", img: "tb12.png", source: "https://dribbble.com/shots/23614020", tags: ["Shopify", "Subscription"], desc: "Performance supplements & training by Tom Brady." },
  { id: "supergoop", title: "Supergoop", slug: "supergoop", category: "UX/UI", img: "supergoop.png", source: "https://dribbble.com/shots/26365369", tags: ["Ecommerce", "UX/UI"], desc: "Expandable product imagery and cart enhancements.",
    award: {
      year: 2026, name: "Webby Honoree", href: "https://winners.webbyawards.com/2026/websites-and-mobile-sites/general-desktop-mobile-sites/fashion-style-beauty/365052/spf-made-joyful-turning-sun-care-into-a-lifestyle-experience",
      text: "For the Supergoop! online store, in Fashion, Style & Beauty. I designed it at Roswell NYC, who entered it, and I'm credited on the team.",
    } },
  { id: "baublebar", title: "BaubleBar", slug: "baublebar", category: "Product", img: "baublebar.png", source: "https://dribbble.com/shots/26607540", tags: ["Ecommerce", "Product"], desc: "A live-preview product customizer experience." },
  { id: "juliska", title: "Juliska", slug: "juliska", category: "Design system", img: "juliska.png", source: "https://dribbble.com/shots/26732268", tags: ["Shopify", "Design system"], desc: "A multi-brand redesign with a scalable design system." },
  { id: "iqbar", title: "IQ Bar", slug: "iqbar", category: "Branding", img: "iqbar.png", source: "https://dribbble.com/shots/23470634", tags: ["Shopify", "Branding"], desc: "Brain & body nutrition, brought to ecommerce." },
  { id: "bachans", title: "Bachan's", slug: "bachans", category: "eComm", img: "bachans.png", source: "https://dribbble.com/shots/23073226", tags: ["Shopify", "Ecommerce"], desc: "Japanese barbecue sauce, a flavorful DTC build." },
  { id: "misook", title: "Misook", slug: "misook", category: "Web design", img: "misook.png", source: "https://dribbble.com/shots/20879516", tags: ["Ecommerce", "Web design"], desc: "Defining modern luxury in apparel." },
  { id: "revo", title: "Revo", slug: "revo", category: "UX/UI", img: "revo.png", source: "https://dribbble.com/shots/26492172", tags: ["Ecommerce", "UX/UI"], desc: "Collection filtering update, with clear paths to clarity." },
];

// Normalize: build the image sizes, default the tone, and treat published as
// true unless explicitly set to false.
// Runs once, the first time a page asks (not at load: the image tool isn't ready yet).
let studies;
const localStudies = () => (studies ??= Promise.all(WORK.map(async (w) => ({
  ...w,
  image: await picture(w.img),
  body: w.body && await Promise.all(w.body.map(async (b) => (b.image ? { ...b, image: await picture(b.image) } : b))),
  tone: w.tone || DEFAULT_TONE,
  published: w.published !== false,
}))));

const LOCAL = { services: SERVICES, retainerTiers: RETAINER_TIERS, creditTiers: CREDIT_TIERS, creditMenu: CREDIT_MENU };

/* ---------------- PUBLIC ACCESSORS ---------------- */
// Pages call these. They return local data now; Sanity later.

export async function getContent() {
  if (USE_SANITY) {
    const remote = await getSanityContent();
    // Pages expect { src } objects; Sanity returns plain image URLs.
    const toImage = (i) => (typeof i === "string" ? { src: i, small: i } : i);
    if (remote?.caseStudies) {
      remote.caseStudies = remote.caseStudies.map((c) => ({ ...c, image: toImage(c.image) }));
    }
    return { ...LOCAL, caseStudies: await localStudies(), ...remote }; // remote overrides local where present
  }
  return { ...LOCAL, caseStudies: await localStudies() };
}

export async function getCaseStudies() {
  return (await getContent()).caseStudies;
}

export async function getCaseStudy(slug) {
  return (await getCaseStudies()).find((c) => c.slug === slug) || null;
}
