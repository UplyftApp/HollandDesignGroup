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

// Dribbble CDN base — image paths below are appended to this.
const CDN = "https://cdn.dribbble.com/";
// Fallback gradient shown in the clay frame behind/while the image loads.
const DEFAULT_TONE = ["#16161a", "#2c2c36"];

// Real projects, seeded from Dribbble. Every project is an internal case study
// at /work/<slug>. `category` drives the card badge and the /work filter; `tags`
// are shown on the case study page. `source` is the original Dribbble shot,
// kept for reference only (cards never link out).
const WORK = [
  {
    id: "thesak", title: "The Sak", slug: "the-sak", category: "Branding",
    img: "userupload/44403579/file/still-0d8e4a41b88aa10ca8a7b4adf69cbd2c.png?resize=800x0",
    source: "https://dribbble.com/shots/26370564", tags: ["Shopify", "Branding"],
    desc: "Reimagining beautiful handbags — a refreshed DTC experience.",
    // `body` present → renders the full case-study layout. (Placeholder copy for now.)
    body: [
      { heading: "The challenge", text: "Placeholder — the brief, constraints, and goals for the project go here. Replace with the real write-up." },
      { heading: "The approach", text: "Placeholder — how we approached the brand refresh, the design system, and the storefront experience." },
      { heading: "The outcome", text: "Placeholder — what shipped and the results it drove." },
    ],
  },
  {
    id: "hatheaven", title: "Hat Heaven", slug: "hat-heaven", category: "UX/UI", published: true,
    img: "userupload/34612503/file/original-11e24b46e6f779adba479efec86fa28f.png?resize=800x0",
    source: "https://dribbble.com/shots/17072325", tags: ["Shopify", "UX/UI"],
    desc: "Website refresh and UX/UI design, with Roswell NYC.",
    body: [
      { heading: "Overview", text: "A website refresh and UX/UI redesign for Hat Heaven, in collaboration with Roswell NYC — modernizing the storefront while keeping the brand's playful, fan-first energy." },
      { heading: "The work", text: "We reworked navigation, product discovery, and the product page for a cleaner path to purchase, and delivered a flexible component system the team could keep building on." },
    ],
  },
  { id: "tb12", title: "TB12", slug: "tb12", category: "Subscription", img: "userupload/12967439/file/original-3ed135384938cb206cecd8accfed7193.png?resize=800x0", source: "https://dribbble.com/shots/23614020", tags: ["Shopify", "Subscription"], desc: "Performance supplements & training by Tom Brady." },
  { id: "supergoop", title: "Supergoop", slug: "supergoop", category: "UX/UI", img: "userupload/44386675/file/still-28008e9fe1d6db26dd4ca277fbc1dc7f.png?resize=800x0", source: "https://dribbble.com/shots/26365369", tags: ["Ecommerce", "UX/UI"], desc: "Expandable product imagery and cart enhancements." },
  { id: "baublebar", title: "BaubleBar", slug: "baublebar", category: "Product", img: "userupload/45170615/file/still-e1031216fec43d248b7c7de612864ccf.png?resize=800x0", source: "https://dribbble.com/shots/26607540", tags: ["Ecommerce", "Product"], desc: "A live-preview product customizer experience." },
  { id: "juliska", title: "Juliska", slug: "juliska", category: "Design system", img: "userupload/45575215/file/c50bbd26b823ef2fa275e2735b51364e.png?resize=800x0", source: "https://dribbble.com/shots/26732268", tags: ["Shopify", "Design system"], desc: "A multi-brand redesign with a scalable design system." },
  { id: "iqbar", title: "IQ Bar", slug: "iqbar", category: "Branding", img: "userupload/12555330/file/original-1a521a283a96087b0611055b4f827b5c.png?resize=800x0", source: "https://dribbble.com/shots/23470634", tags: ["Shopify", "Branding"], desc: "Brain & body nutrition, brought to ecommerce." },
  { id: "bachans", title: "Bachan's", slug: "bachans", category: "eComm", img: "userupload/11453280/file/original-998274d6a7e9e35a73b58017d10156e9.png?resize=800x0", source: "https://dribbble.com/shots/23073226", tags: ["Shopify", "Ecommerce"], desc: "Japanese barbecue sauce — a flavorful DTC build." },
  { id: "misook", title: "Misook", slug: "misook", category: "Web design", img: "userupload/5257902/file/original-03b9af9c44e50061dcce58c5fffc1857.png?resize=800x0", source: "https://dribbble.com/shots/20879516", tags: ["Ecommerce", "Web design"], desc: "Defining modern luxury in apparel." },
  { id: "revo", title: "Revo", slug: "revo", category: "UX/UI", img: "userupload/44801727/file/11c5f784ab5fa69cd790c15dc0b0e44d.png?resize=800x0", source: "https://dribbble.com/shots/26492172", tags: ["Ecommerce", "UX/UI"], desc: "Collection filtering update — clear paths to clarity." },
];

// Normalize: build full image URL, default the tone, and treat published as
// true unless explicitly set to false.
const CASE_STUDIES = WORK.map((w) => ({
  ...w,
  image: CDN + w.img,
  tone: w.tone || DEFAULT_TONE,
  published: w.published !== false,
}));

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
