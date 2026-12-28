// Photos live in src/assets/photos. Drop in a file with one of the names below
// (.jpg, .jpeg, .png or .webp) and it appears on the site at the next build.
//   studio-1                 not used right now: Brad at the desk
//   portrait                 About: Brad
//   life-1, life-2, life-3   About: away from the desk
import { getImage } from "astro:assets";

const FILES = import.meta.glob("../assets/photos/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });

export async function photo(name) {
  const key = Object.keys(FILES).find((k) => k.split("/").pop().replace(/\.\w+$/, "") === name);
  if (!key) return null;
  const src = FILES[key];
  const widths = [480, 800, 1200, 1600].filter((w) => w <= src.width);
  if (!widths.length) widths.push(src.width); // never enlarge a small photo
  const sizes = await Promise.all(widths.map((width) => getImage({ src, width, format: "webp", quality: 80 })));
  return { src: sizes.at(-1).src, srcset: sizes.map((s, i) => `${s.src} ${widths[i]}w`).join(", ") };
}
