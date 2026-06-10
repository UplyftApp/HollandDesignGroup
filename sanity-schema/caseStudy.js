// sanity-schema/caseStudy.js
// Paste into your Sanity Studio's schema (schemaTypes/) and import in index.
export default {
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (r) => r.required() },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() },
    { name: "desc", title: "Short description", type: "text", rows: 2 },
    { name: "tags", title: "Tags", type: "array", of: [{ type: "string" }] },
    { name: "wide", title: "Wide card (4:3 vs 1:1)", type: "boolean", initialValue: false },
    { name: "image", title: "Cover image", type: "image", options: { hotspot: true } },
    { name: "video", title: "Cover video (mp4, optional)", type: "file" },
    { name: "body", title: "Body", type: "array", of: [{ type: "block" }] },
    { name: "order", title: "Sort order", type: "number", initialValue: 0 },
  ],
  preview: { select: { title: "title", subtitle: "tags.0", media: "image" } },
};
