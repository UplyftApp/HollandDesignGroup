/* Icon paths drawn like the logo: one ink outline on a 100 grid, softened
   corners, 4.9 stroke, and an orange corner at the bottom left. `at` lines each
   one up with the text edge below it. Used by BrandIcon.astro and MobileMenu.jsx. */
export const ICONS = {
  phone: {
    at: [20.55, 0],
    ink: "M 27 8 L 73 8 Q 77 8 77 12 L 77 88 Q 77 92 73 92 L 27 92 Q 23 92 23 88 L 23 12 Q 23 8 27 8 Z M 43 21 L 57 21",
    corner: "M 23 70 L 23 88 Q 23 92 27 92 L 45 92",
  },
  convert: {
    at: [5.55, 0],
    ink: "M 12 92 Q 8 92 8 88 L 8 70 Q 8 66 12 66 L 32 66 Q 36 66 36 62 L 36 52 Q 36 48 40 48 L 60 48 Q 64 48 64 44 L 64 34 Q 64 30 68 30 L 88 30 Q 92 30 92 34 L 92 88 Q 92 92 88 92 Z M 10 44 L 46 8 M 26 8 L 46 8 L 46 28",
    corner: "M 8 70 L 8 88 Q 8 92 12 92 L 30 92",
  },
  code: {
    at: [5.55, -6],
    ink: "M 12 14 L 88 14 Q 92 14 92 18 L 92 82 Q 92 86 88 86 L 12 86 Q 8 86 8 82 L 8 18 Q 8 14 12 14 Z M 8 31 L 92 31 M 37 46 L 24 58.5 L 37 71 M 63 46 L 76 58.5 L 63 71 M 54 44 L 46 73",
    corner: "M 8 64 L 8 82 Q 8 86 12 86 L 30 86",
  },
  bag: {
    at: [5.55, 0],
    ink: "M 12 32 L 80 32 Q 84 32 84 36 L 84 88 Q 84 92 80 92 L 12 92 Q 8 92 8 88 L 8 36 Q 8 32 12 32 Z M 30 47 L 30 24 Q 30 8 46 8 Q 62 8 62 24 L 62 47",
    corner: "M 8 70 L 8 88 Q 8 92 12 92 L 30 92",
  },
  site: {
    at: [5.55, -6],
    ink: "M 12 14 L 88 14 Q 92 14 92 18 L 92 82 Q 92 86 88 86 L 12 86 Q 8 86 8 82 L 8 18 Q 8 14 12 14 Z M 8 31 L 92 31 M 25 48 L 48 48 M 25 59 L 42 59 M 62 48 L 73 48 Q 77 48 77 52 L 77 66 Q 77 70 73 70 L 62 70 Q 58 70 58 66 L 58 52 Q 58 48 62 48 Z",
    corner: "M 8 64 L 8 82 Q 8 86 12 86 L 30 86",
  },
  system: {
    at: [5.55, 0],
    ink: "M 12 8 L 38 8 Q 42 8 42 12 L 42 38 Q 42 42 38 42 L 12 42 Q 8 42 8 38 L 8 12 Q 8 8 12 8 Z M 92 25 A 17 17 0 1 1 58 25 A 17 17 0 1 1 92 25 Z M 12 58 L 38 58 Q 42 58 42 62 L 42 88 Q 42 92 38 92 L 12 92 Q 8 92 8 88 L 8 62 Q 8 58 12 58 Z M 62 58 L 88 58 Q 92 58 92 62 L 92 88 Q 92 92 88 92 L 62 92 Q 58 92 58 88 L 58 62 Q 58 58 62 58 Z",
    corner: "M 8 72 L 8 88 Q 8 92 12 92 L 28 92",
  },
};
