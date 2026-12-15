// Bira unapred napravljenu WebP varijantu, bez Vercel Image Optimization.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/-1600\.webp$/, `-${width}.webp`);
}
