import fs from "fs";
import path from "path";

/**
 * Checks on the server whether a public asset path exists on disk.
 * Prevents broken <img> tags and 404 console errors while allowing
 * users to drop images into public/images/ without editing components.
 */
export function checkPublicImages(paths) {
  const result = {};
  for (const imagePath of paths) {
    if (!imagePath) continue;
    const normalized = imagePath.startsWith("/")
      ? imagePath.slice(1)
      : imagePath;
    const fullPath = path.join(process.cwd(), "public", normalized);
    result[imagePath] = fs.existsSync(fullPath);
  }
  return result;
}
