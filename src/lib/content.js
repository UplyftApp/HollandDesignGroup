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

// Each service has a card (title, desc, meta), a menu line (short, icon) and its
// own page at /services/<slug>. `work` lists project slugs to show on that page.
const SERVICES = [
  {
    id: "shopify", slug: "shopify-plus", icon: "bag",
    title: "Shopify Plus & CRO", short: "Stores designed to sell more",
    desc: "Strategy, CRO and design for product pages, carts and checkout, built to raise your conversion rate.", meta: "Themes · PDP · CRO",
    page: {
      title: "Shopify Plus Design & CRO | Holland Design Group",
      description: "Shopify and Shopify Plus store design with conversion up front: product pages, carts, checkout and navigation, designed for the phone first.",
      headline: "Shopify Plus design, built to convert.",
      intro: "Your store can look fine and still not convert. I start on the phone screen, look at where shoppers drop off, and fix that first.",
      includes: [
        { title: "Product pages", text: "Photos, options, price and the add to cart button, in the order shoppers need them." },
        { title: "Cart and checkout", text: "Fewer steps and fewer surprises between adding to cart and paying. On Shopify Plus, that includes the checkout pages too." },
        { title: "Collections and navigation", text: "Menus, filters and search that get people to the right product." },
        { title: "Conversion audit", text: "A page by page look at your store, with a list of what to fix, in order." },
      ],
      steps: [
        { title: "Look", text: "We go through your analytics and your store on a phone, and find where people leave." },
        { title: "Design", text: "I design the fixes in Figma, phone first. You see the work as it happens." },
        { title: "Test", text: "Where you have the traffic for it, we test the new design against the old one." },
      ],
      work: ["the-sak", "supergoop", "revo"],
    },
  },
  {
    id: "saas", slug: "saas-websites", icon: "site",
    title: "SaaS websites", short: "Complex software made clear",
    desc: "Marketing sites and product pages that make complex software clear and turn more visitors into signups.", meta: "Marketing · CRO",
    page: {
      title: "SaaS Website Design | Holland Design Group",
      description: "Marketing sites for software companies: homepages, navigation, product and pricing pages that explain what you do and turn visitors into signups.",
      headline: "SaaS websites that make sense fast.",
      intro: "Most people who land on your site don't know you yet. They need to see what your software does and who it's for before they'll sign up.",
      includes: [
        { title: "Homepage", text: "What you do, who it's for and why it's worth a look, without overwhelming anyone." },
        { title: "Navigation", text: "Menus built around what people click and what they're trying to find." },
        { title: "Product and feature pages", text: "One clear idea per section, with the real product on screen." },
        { title: "Pricing and signup", text: "Plans that are easy to compare and a short path to getting started." },
      ],
      steps: [
        { title: "Look", text: "We look at what gets clicked, what doesn't, and where you want to send people." },
        { title: "Structure", text: "I sort out the pages and the menu before I touch the visual design." },
        { title: "Design", text: "I design phone and desktop in Figma, then test against the current site where we can." },
      ],
      proof: { text: "For Xero.com, I led the design of a new global navigation. The old menu opened below the fold, so people couldn't see every product without scrolling. The new one won its A/B test and went live on the US site.", href: "/work/xero", label: "Read the Xero project" },
      workNote: "A new navigation for a site with a lot to explain.",
      work: ["xero"],
    },
  },
  {
    id: "systems", slug: "design-systems", icon: "system",
    title: "Design systems", short: "Reusable parts for your team",
    desc: "Tokenized, documented component systems your team can ship with, from Figma to production.", meta: "Tokens · Components",
    page: {
      title: "Design Systems | Holland Design Group",
      description: "Design systems for ecommerce and SaaS teams: colors, type and components in Figma, documented so your team can keep building after launch.",
      headline: "Design systems your team will use.",
      intro: "When every new page starts from scratch, your site drifts and your team slows down. A design system gives everyone the same set of parts.",
      includes: [
        { title: "Foundations", text: "Color, type, spacing and icons, named the same way in Figma and in code." },
        { title: "Components", text: "Buttons, cards, menus and page sections, with their phone and desktop versions." },
        { title: "Documentation", text: "Short notes on what each part is for and when to use it." },
        { title: "Upkeep", text: "On a retainer, I keep the system current as your site grows." },
      ],
      steps: [
        { title: "Collect", text: "I gather what's on your site today and find the duplicates." },
        { title: "Build", text: "I build the set in Figma, starting with the parts you use most." },
        { title: "Hand over", text: "I walk your team through it, so they can build pages without me." },
      ],
      work: ["juliska", "hat-heaven"],
    },
  },
  {
    id: "handoff", slug: "design-to-development", icon: "code",
    title: "Design to development", short: "From Figma to a working site",
    desc: "Annotated specs and HTML/CSS builds for your developers. If you don't have any, I can manage the build too.", meta: "Figma → Live site",
    page: {
      title: "Design to Development | Holland Design Group",
      description: "Annotated Figma files, HTML and CSS builds and design checks for your developers. No developers? I can manage the build for you.",
      headline: "From the design to a working site.",
      intro: "Good designs get lost when developers have to guess. I hand over files that answer their questions, and I stay on to check the build. If you don't have developers, I can manage that part too.",
      includes: [
        { title: "Annotated files", text: "Sizes, states and behavior written down in Figma, for phone and desktop." },
        { title: "HTML and CSS", text: "Key pages or sections built in code, ready for your developers to use." },
        { title: "Managed build", text: "No developers? I bring in the development help and stay your one contact." },
        { title: "Design check", text: "I compare the build with the design on real screens and list what to fix before launch." },
      ],
      steps: [
        { title: "Plan", text: "We agree on what gets built, who builds it and what it has to connect to." },
        { title: "Hand off", text: "The build starts from finished files, and I answer questions as they come up." },
        { title: "Check", text: "I go through every page on a phone and a desktop before it goes live." },
      ],
      work: ["the-sak", "hat-heaven"],
    },
  },
];

const RETAINER_TIERS = [
  { name: "Sprint", price: "$3,500", unit: "/mo", blurb: "One active request at a time. Built for focused Shopify or landing-page work.", features: ["1 active request", "48–72h turnaround", "Shopify + landing pages", "Pause or cancel anytime"], featured: false },
  { name: "Studio", price: "$6,000", unit: "/mo", blurb: "Two parallel tracks across ecommerce and SaaS. My pick for most teams.", features: ["2 active requests", "Full Shopify + SaaS scope", "Weekly strategy call", "Design system upkeep"], featured: true },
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
