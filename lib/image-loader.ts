/**
 * next/image loader for the pre-sized photos in public/photos.
 *
 * Cloudflare Workers can't resize images without the paid Images binding, so
 * every photo is exported ahead of time at these widths as `<name>-<width>.webp`
 * and `src` is the extension-less base path, e.g. "/photos/sparks". The loader
 * picks the smallest export that covers the requested width.
 */
export const PHOTO_WIDTHS = [640, 960, 1280, 1920, 2560] as const;

export default function photoLoader({ src, width }: { src: string; width: number }): string {
  const w = PHOTO_WIDTHS.find((x) => x >= width) ?? PHOTO_WIDTHS[PHOTO_WIDTHS.length - 1];
  return `${src}-${w}.webp`;
}
