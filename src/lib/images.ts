// Server-only (uses node:fs). Import only from server components such as app/page.tsx.
import fs from "node:fs";
import path from "node:path";

/**
 * Build-time helpers: scan folders in /public for photos the owner has added.
 * Because the site is statically exported, simply drop files into the folder and rebuild.
 * Nothing is rendered when a folder is empty → no broken images.
 */
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;
const PUBLIC_DIR = path.join(process.cwd(), "public");

export function listImages(publicDir: string): string[] {
  const abs = path.join(PUBLIC_DIR, publicDir);
  try {
    return fs
      .readdirSync(abs)
      .filter((f) => IMAGE_EXT.test(f) && !f.startsWith("."))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `${publicDir.replace(/\/$/, "")}/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

export function firstImage(publicDir: string): string | null {
  return listImages(publicDir)[0] ?? null;
}

export function publicFileExists(publicPath: string): boolean {
  try {
    return fs.statSync(path.join(PUBLIC_DIR, decodeURIComponent(publicPath))).isFile();
  } catch {
    return false;
  }
}
