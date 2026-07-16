// app/api/upload/articles/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { PaperStatus } from "@prisma/client";
import * as XLSX from "xlsx";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ArticleRow {
  row: number;
  volume: string;   // "75"
  issue: string;    // "1"
  title: string;
  authors: string;  // "LastName, FirstName, LastName2, FirstName2"
  abstract: string | null;
  doi: string | null;
}

// ─── Parse authors ────────────────────────────────────────────────────────────
//
// Excel format: "LastName, FirstName, LastName2, FirstName2, ..."
// Every two comma-separated tokens = one author ("Doe, John")
//
// Edge cases handled:
//   • Odd number of parts  → treat whole remaining string as one name
//   • Single name          → returned as-is
//
function parseAuthors(raw: string): string[] {
  if (!raw?.trim()) return [];

  const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);

  // Even count → pair them up: ["Doe", "John", "Smith", "Jane"] → ["Doe, John", "Smith, Jane"]
  if (parts.length % 2 === 0) {
    const authors: string[] = [];
    for (let i = 0; i < parts.length; i += 2) {
      authors.push(`${parts[i]}, ${parts[i + 1]}`);
    }
    return authors;
  }

  // Odd count (unusual) → return parts as individual names
  return parts;
}

// ─── Parse Excel buffer → ArticleRow[] ───────────────────────────────────────

function parseExcel(buffer: ArrayBuffer): ArticleRow[] {
  const wb = XLSX.read(buffer, { type: "array" });
  const ws = wb.Sheets[wb.SheetNames[0]];

  // header:1 → each row is an array; defval:"" fills empty cells
  const rows = XLSX.utils.sheet_to_json<unknown[]>(ws, {
    header: 1,
    blankrows: false,
    defval: "",
  });

  // Expected columns (matches your Excel):
  //  0=Volume  1=Issue  2=Article No.  3=Title  4=Author(s)  5=Abstract  6=DOI
  return (rows.slice(1) as unknown[][])
    .map((row, idx): ArticleRow => ({
      row: idx + 2,
      volume:   String(row[0] ?? "").trim(),
      issue:    String(row[1] ?? "").trim(),
      title:    String(row[3] ?? "").trim(),
      authors:  String(row[4] ?? "").trim(),
      abstract: String(row[5] ?? "").trim() || null,
      doi:      String(row[6] ?? "").trim() || null,
    }))
    .filter((r) => r.title && r.volume && r.issue);
}

// ─── POST /api/upload/articles ────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") ?? "";
    let articles: ArticleRow[] = [];

    // ── Accept multipart (file upload) OR JSON (pre-parsed) ──────────────────
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;

      if (!file) {
        return NextResponse.json(
          { success: false, error: "No file provided. Send the Excel as form field named 'file'." },
          { status: 400 }
        );
      }

      articles = parseExcel(await file.arrayBuffer());

    } else if (contentType.includes("application/json")) {
      const body = await req.json() as { articles: ArticleRow[] };

      if (!Array.isArray(body?.articles) || body.articles.length === 0) {
        return NextResponse.json(
          { success: false, error: "Body must contain a non-empty 'articles' array." },
          { status: 400 }
        );
      }

      articles = body.articles.filter((r) => r.title && r.volume && r.issue);

    } else {
      return NextResponse.json(
        { success: false, error: `Unsupported Content-Type: ${contentType}` },
        { status: 415 }
      );
    }

    if (articles.length === 0) {
      return NextResponse.json(
        { success: false, error: "No valid rows found after parsing (title / volume / issue are required)." },
        { status: 400 }
      );
    }

    // ── Pre-fetch ALL volumes and issues once (avoid N+1 queries) ────────────

    const allVolumes = await prisma.volume.findMany({
      select: { id: true, name: true },
    });

    const allIssues = await prisma.issue.findMany({
      select: { id: true, volumeId: true, issueNumber: true },
    });

    // Volume lookup map:  "75" → volumeId
    // DB stores names like "Volume 75" → extract the trailing number
    const volumeMap = new Map<string, string>();
    for (const v of allVolumes) {
      const match = v.name.match(/\d+/);
      if (match) volumeMap.set(match[0], v.id);
    }

    // Issue lookup map:  `${volumeId}::1` → issueId
    // DB stores issueNumber like "Issue 1" → extract the trailing number
    const issueMap = new Map<string, string>();
    for (const iss of allIssues) {
      const match = iss.issueNumber.match(/\d+/);
      if (match) issueMap.set(`${iss.volumeId}::${match[0]}`, iss.id);
    }

    // ── Pre-fetch existing paper titles to detect duplicates efficiently ──────

    const existingPapers = await prisma.paper.findMany({
      select: { title: true, volumeId: true, issueId: true },
    });

    // Set of "title::volumeId::issueId"
    const existingSet = new Set(
      existingPapers.map((p) => `${p.title}::${p.volumeId}::${p.issueId}`)
    );

    // ── Process rows ──────────────────────────────────────────────────────────

    const stats = {
      total: articles.length,
      created: 0,
      skipped_duplicate: 0,
      skipped_no_volume: 0,
      skipped_no_issue: 0,
      errors: [] as string[],
    };

    for (const art of articles) {
      const { row, volume, issue, title, authors, abstract } = art;

      // 1. Resolve volume
      const volumeId = volumeMap.get(volume);
      if (!volumeId) {
        stats.skipped_no_volume++;
        stats.errors.push(`Row ${row}: Volume "${volume}" not found in DB (available: ${[...volumeMap.keys()].join(", ")})`);
        continue;
      }

      // 2. Resolve issue
      const issueId = issueMap.get(`${volumeId}::${issue}`);
      if (!issueId) {
        stats.skipped_no_issue++;
        stats.errors.push(`Row ${row}: Issue "${issue}" not found in Volume ${volume}`);
        continue;
      }

      // 3. Duplicate check (in-memory, no extra DB round-trips)
      const dedupKey = `${title}::${volumeId}::${issueId}`;
      if (existingSet.has(dedupKey)) {
        stats.skipped_duplicate++;
        continue;
      }
      existingSet.add(dedupKey); // prevent duplicates within the same batch

      // 4. Parse authors
      const authorNames = parseAuthors(authors);

      // 5. Create paper + authors in a single transaction
      try {
        await prisma.$transaction(async (tx) => {
          const paper = await tx.paper.create({
            data: {
              title,
              Abstract: abstract,
              keywords: [],
              otherAuthors: [],
              pdfUrl: "",
              status: PaperStatus.PUBLISHED,
              volumeId,
              issueId,
              isVisible: true,
            },
          });

          if (authorNames.length > 0) {
            await tx.author.createMany({
              data: authorNames.map((name) => ({
                fullName: name,
                organization: "",
                country: "",
                email: "",
                paperId: paper.id,
              })),
            });
          }
        });

        stats.created++;
      } catch (txErr) {
        const message = txErr instanceof Error ? txErr.message : "Unknown error";
        stats.errors.push(`Row ${row}: DB error — ${message}`);
      }
    }

    const skipped =
      stats.skipped_duplicate + stats.skipped_no_volume + stats.skipped_no_issue;

    return NextResponse.json({
      success: true,
      message: `Processed ${stats.total} rows → Created: ${stats.created} | Skipped: ${skipped}`,
      stats,
    });

  } catch (err) {
    console.error("[upload/articles]", err);
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
