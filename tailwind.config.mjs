/** @type {import('tailwindcss').Config} */
import { fontFamily } from "tailwindcss/defaultTheme";

export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { orange: "#F26522", cyan: "#57D7FF", ink: "#16161A", bone: "#F1F1EF" },
      },
      fontFamily: {
        sans: ['"Inter Variable"', ...fontFamily.sans],
        mono: ['"Roboto Mono Variable"', ...fontFamily.mono],
      },
      maxWidth: { content: "1440px" },
    },
  },
  plugins: [],
};
