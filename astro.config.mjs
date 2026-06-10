import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://hollanddesigngroup.com",
  output: "static", // static marketing site — deploys anywhere, Vercel auto-detects
  integrations: [react(), tailwind()],
});
