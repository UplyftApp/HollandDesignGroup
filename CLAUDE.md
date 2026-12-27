# Holland Design Group website: Claude Code project notes

Astro + React islands + Tailwind, deployed to Vercel from `main`. See README.md for the project map.
Brand tokens live in `src/lib/brand.js` and `tailwind.config.mjs`.

## Before you launch: 17 design polish checks

Brad's rule (Dec 27, 2026): run every check below before any page, site or release goes live, on this project and on any new site we build. Fix what fails, or list it in the launch notes with the reason. Check at 320px, 768px and 1440px wide, in light and dark if the site has both.

1. **Fewer alignment lines.** Line elements up on as few left edges as possible. Each new edge (an indent, an off-grid image, a centered block between left-aligned ones) is visual noise.
2. **Meta tags and a share image.** Every page has a unique title, meta description, canonical URL, favicon, Open Graph and Twitter card tags, and a 1200x630 share image. Test the link in a share preview before launch.
3. **24 fps or more.** Animations, video and WebGL never drop below 24 frames a second, and aim for 60. Test on a mid-range phone, pause work that is off screen, and respect `prefers-reduced-motion`.
4. **Shades of one hue.** Build each color as a scale of one hue (tints and shades), and tint the neutrals toward the brand hue instead of mixing unrelated grays.
5. **Buttons on one line.** Button labels never wrap. Shorten the label or give the button room, and use `white-space: nowrap`.
6. **Eased gradients.** Gradients use extra stops or `oklch` interpolation so they fade smoothly, with no banding or muddy gray middle.
7. **Slashed zeros in code.** Code and monospace text use a slashed or dotted zero (`font-variant-numeric: slashed-zero`) so 0 and O never look alike.
8. **Fade overlaps as a group.** When overlapping layers fade, set the opacity on their shared parent, not on each layer, so the overlap never shows through.
9. **Highlights reach past the text.** Highlighted or marked text gets a little padding past the letters, and `box-decoration-break: clone` keeps it even across line breaks.
10. **Use the design system.** Colors, type, spacing, radii and shadows come from the project's tokens. No one-off hex codes or pixel values.
11. **Keep the focus ring.** Never remove `outline` without a visible `:focus-visible` style in its place. Tab through every page to check.
12. **No sideways scrolling.** Nothing overflows the viewport horizontally at 320px wide, except carousels that are meant to scroll.
13. **No thin, small text.** No weight under 400 below 16px, body text at 16px or more, and contrast at WCAG AA or better.
14. **Urgency in words.** Never show urgency, errors or status with color alone. Say it in words too, like "Due today" or "Card declined".
15. **Full screens in svh.** Full-height sections use `100svh` (or `dvh`) instead of `100vh`, so mobile browser bars never cut them off.
16. **Tint shadows on colour.** A shadow on a colored background uses a darker shade of that color, not black or gray.
17. **Hang the quote marks.** Opening quote marks hang outside the text edge (`hanging-punctuation: first`, or a small negative indent) so every line of a quote starts on one edge.

### HDG notes for these checks
- Check 3: the WebGL mercury hero must hold its frame rate on phones and stop or simplify under `prefers-reduced-motion`.
- Check 10: use the tokens in `src/lib/brand.js` and the Tailwind config (orange, cyan, ink, bone). Don't add new hex values in components.
- Check 15: the home hero uses `min-height:100vh` in `src/pages/index.astro`.
