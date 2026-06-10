// sanity-schema/service.js
export const service = {
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string", validation: (r) => r.required() },
    { name: "desc", title: "Description", type: "text", rows: 2 },
    { name: "meta", title: "Meta line (e.g. 'Themes · PDP · CRO')", type: "string" },
    { name: "order", title: "Sort order", type: "number", initialValue: 0 },
  ],
};

// sanity-schema/tier.js
export const tier = {
  name: "tier",
  title: "Pricing Tier",
  type: "document",
  fields: [
    { name: "name", title: "Name", type: "string", validation: (r) => r.required() },
    {
      name: "kind", title: "Kind", type: "string",
      options: { list: [{ title: "Retainer", value: "retainer" }, { title: "Credit pack", value: "credit" }], layout: "radio" },
      validation: (r) => r.required(),
    },
    { name: "price", title: "Price (e.g. '$6,000')", type: "string" },
    { name: "unit", title: "Unit (e.g. '/mo' or 'pack')", type: "string" },
    { name: "blurb", title: "Blurb", type: "text", rows: 2 },
    { name: "features", title: "Features", type: "array", of: [{ type: "string" }] },
    { name: "featured", title: "Featured (highlighted card)", type: "boolean", initialValue: false },
    { name: "order", title: "Sort order", type: "number", initialValue: 0 },
  ],
  preview: { select: { title: "name", subtitle: "kind" } },
};
