/* ============================================================
   SANITY CONNECTION (optional, off by default)
   To turn on:
   1. Create a free project at sanity.io, note the projectId + dataset.
   2. Add to a .env file (and to Vercel's env vars):
        PUBLIC_SANITY_PROJECT_ID=xxxx
        PUBLIC_SANITY_DATASET=production
   3. Set USE_SANITY = true in content.js.
   The schema these queries expect is in /sanity-schema/ — paste those
   into a Sanity Studio (sanity.io/studio).
   ============================================================ */

import { createClient } from "@sanity/client";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID;
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || "production";

const client = projectId
  ? createClient({ projectId, dataset, apiVersion: "2024-01-01", useCdn: true })
  : null;

export async function getSanityContent() {
  if (!client) {
    console.warn("[sanity] No projectId set — falling back to local content.");
    return {};
  }

  const [caseStudies, services, retainerTiers, creditTiers] = await Promise.all([
    client.fetch(`*[_type == "caseStudy"] | order(order asc){
      "id": _id, "slug": slug.current, title, desc, tags, wide,
      "image": image.asset->url, "video": video.asset->url
    }`),
    client.fetch(`*[_type == "service"] | order(order asc){ "id": _id, title, desc, meta }`),
    client.fetch(`*[_type == "tier" && kind == "retainer"] | order(order asc){ name, price, unit, blurb, features, featured }`),
    client.fetch(`*[_type == "tier" && kind == "credit"] | order(order asc){ name, price, unit, blurb, features, featured }`),
  ]);

  // Only return keys that actually have data, so partial CMS setup still works.
  const out = {};
  if (caseStudies?.length) out.caseStudies = caseStudies;
  if (services?.length) out.services = services;
  if (retainerTiers?.length) out.retainerTiers = retainerTiers;
  if (creditTiers?.length) out.creditTiers = creditTiers;
  return out;
}
