// Pravi WebP varijante iz originals/ u public/img/.
// Pokreni posle dodavanja nove slike: npm run images
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Iste širine kao images.deviceSizes u next.config.ts
const WIDTHS = [640, 1080, 1600];

await mkdir("public/img", { recursive: true });

for (const file of await readdir("originals")) {
  const { name } = path.parse(file);
  for (const width of WIDTHS) {
    await sharp(path.join("originals", file))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 72 })
      .toFile(`public/img/${name}-${width}.webp`);
  }
}
