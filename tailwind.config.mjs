/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { orange: "#F26522", cyan: "#57D7FF", ink: "#16161A", bone: "#F1F1EF" },
      },
      maxWidth: { content: "1440px" },
    },
  },
  plugins: [],
};
