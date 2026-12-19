import fs from "node:fs";
import path from "node:path";

// Server-only: which files exist for an image slot. Video beats photo beats the warm gradient.
// Pages are prerendered, so rebuild after adding files to public/images or public/videos.
export function media(name) {
  const pub = path.join(process.cwd(), "public");
  const has = (rel) => fs.existsSync(path.join(pub, rel));
  return {
    name,
    video: has(`videos/${name}.mp4`) ? `/videos/${name}.mp4` : null,
    image: has(`images/${name}.webp`) ? `/images/${name}.webp` : null,
  };
}
