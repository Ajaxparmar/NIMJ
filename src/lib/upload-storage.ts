import path from "path";
import fs from "fs/promises";

export const UPLOAD_ROOT = path.join(process.cwd(), "uploads");
const LEGACY_UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");

export function getUploadDirectory(folder: string) {
  return path.join(UPLOAD_ROOT, folder);
}

export function getUploadPathFromUrl(url: string) {
  const relativePath = url.replace(/^\/uploads\//, "");
  return path.join(UPLOAD_ROOT, relativePath);
}

export async function findUploadedFile(segments: string[]) {
  const relativePath = segments.join("/");
  const candidates = [
    path.join(UPLOAD_ROOT, relativePath),
    path.join(LEGACY_UPLOAD_ROOT, relativePath),
  ];

  for (const candidate of candidates) {
    try {
      const stats = await fs.stat(candidate);
      if (stats.isFile()) return { filePath: candidate, stats };
    } catch {
      // Try the next storage location.
    }
  }

  return null;
}
