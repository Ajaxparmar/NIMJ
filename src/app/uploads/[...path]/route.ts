import fs from "fs/promises";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { findUploadedFile } from "@/lib/upload-storage";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const CONTENT_TYPES: Record<string, string> = {
  ".gif": "image/gif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;

  if (
    !segments?.length ||
    segments.some((segment) => !segment || segment === "." || segment === "..")
  ) {
    return new NextResponse("Invalid upload path", { status: 400 });
  }

  const uploadedFile = await findUploadedFile(segments);
  if (!uploadedFile) {
    return new NextResponse("File not found", { status: 404 });
  }

  const { filePath, stats } = uploadedFile;
  const contentType =
    CONTENT_TYPES[path.extname(filePath).toLowerCase()] ??
    "application/octet-stream";
  const range = request.headers.get("range");

  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${stats.size}` },
      });
    }

    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2]
      ? Math.min(Number(match[2]), stats.size - 1)
      : stats.size - 1;

    if (start > end || start >= stats.size) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${stats.size}` },
      });
    }

    const handle = await fs.open(filePath, "r");
    try {
      const buffer = Buffer.alloc(end - start + 1);
      await handle.read(buffer, 0, buffer.length, start);
      return new NextResponse(buffer, {
        status: 206,
        headers: {
          "Accept-Ranges": "bytes",
          "Cache-Control": "public, max-age=31536000, immutable",
          "Content-Length": String(buffer.length),
          "Content-Range": `bytes ${start}-${end}/${stats.size}`,
          "Content-Type": contentType,
        },
      });
    } finally {
      await handle.close();
    }
  }

  const buffer = await fs.readFile(filePath);
  return new NextResponse(buffer, {
    headers: {
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(stats.size),
      "Content-Type": contentType,
    },
  });
}
