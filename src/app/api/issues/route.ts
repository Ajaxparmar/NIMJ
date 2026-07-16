// app/api/upload/excel/route.ts

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import * as XLSX from "xlsx";
import { PaperStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("excelFile") as File | null;

    if (!file || file.size === 0) {
      return NextResponse.json(
        { success: false, error: "No valid Excel file uploaded" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      return NextResponse.json(
        { success: false, error: "No sheet found in Excel file" },
        { status: 400 }
      );
    }

    const worksheet = workbook.Sheets[sheetName];
    const rawRows = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: "",
      blankrows: false,
      raw: false,
    }) as unknown[][];

    const dataRows = rawRows.slice(1);

    if (dataRows.length === 0) {
      return NextResponse.json(
        { success: false, error: "Excel file contains no data rows" },
        { status: 400 }
      );
    }

    const stats = {
      processed: dataRows.length,
      created: 0,
      skipped: 0,
      duplicates: 0,
      errors: [] as string[],
    };

    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];

      // Adjust these indices to match YOUR Excel columns
      // Based on your sample: Volume | Issue | Article No. | Title | Author(s) | Abstract | ...
      const volumeRaw   = row[0];
      const issueRaw    = row[1];
      const title       = (row[3] || "").toString().trim();
      const authorsCell = (row[4] || "").toString().trim();
      const abstract    = (row[5] || "").toString().trim() || null;

      const volumeStr = volumeRaw ? String(volumeRaw).trim() : "";
      // Aggressive cleaning of issue number
      const issueStr = issueRaw ? String(issueRaw).trim().replace(/\s+/g, " ") : "";

      // Debug log – very important right now
      console.log(`Row ${i + 2} | Volume raw: "${volumeRaw}" → "${volumeStr}" | Issue raw: "${issueRaw}" → "${issueStr}" | Title: "${title.substring(0, 60)}..."`);

      if (!title || !volumeStr || !issueStr) {
        stats.skipped++;
        stats.errors.push(`Row ${i + 2}: missing title/volume/issue → skipped`);
        continue;
      }

      // Find Volume
      const volume = await prisma.volume.findFirst({
        where: {
          OR: [
            { name: { contains: `Volume ${volumeStr}`, mode: "insensitive" } },
            { name: { contains: volumeStr, mode: "insensitive" } },
          ],
        },
        select: { id: true, name: true, years: true },
      });

      if (!volume) {
        stats.errors.push(`Row ${i + 2}: Volume "${volumeStr}" not found → "${title}"`);
        stats.skipped++;
        continue;
      }

      // Try multiple ways to match the issue
      const possibleIssueNumbers = [
        issueStr,
        `Issue ${issueStr}`,
        issueStr.replace(/^Issue\s*/i, ""), // remove prefix if present
        `Issue ${issueStr.replace(/^Issue\s*/i, "")}`,
      ].filter(Boolean);

      let issue = null;

      for (const num of possibleIssueNumbers) {
        issue = await prisma.issue.findFirst({
          where: {
            volumeId: volume.id,
            issueNumber: num,
          },
          select: { id: true, issueNumber: true, period: true, year: true },
        });
        if (issue) break;
      }

      // If still not found → log what we tried
      if (!issue) {
        stats.errors.push(
          `Row ${i + 2}: Issue not found in Volume ${volume.name}. Tried: ${possibleIssueNumbers.join(", ")}`
        );
        stats.skipped++;
        continue;
      }

      console.log(`Row ${i + 2}: Found issue → ${issue.issueNumber} (period: ${issue.period || "none"}, year: ${issue.year || "none"})`);

      // Duplicate check
      const duplicate = await prisma.paper.count({
        where: {
          title,
          volumeId: volume.id,
          issueId: issue.id,
        },
      });

      if (duplicate > 0) {
        stats.duplicates++;
        stats.skipped++;
        continue;
      }

      // Parse authors
      const authorNames = authorsCell
        .split(/\s*,\s*(?=[A-Z][^\s,])/)
        .map((n: string) => n.trim())
        .filter(Boolean);

      // Create paper + authors
      await prisma.$transaction(async (tx) => {
        const paper = await tx.paper.create({
          data: {
            title,
            Abstract: abstract,
            keywords: [],
            otherAuthors: authorNames.slice(1),
            pdfUrl: "",
            imageUrl: null,
            status: PaperStatus.PUBLISHED,
            volumeId: volume.id,
            issueId: issue!.id,
            isVisible: true,
          },
        });

        if (authorNames.length > 0) {
          await tx.author.createMany({
            data: authorNames.map((fullName: string) => ({
              fullName,
              organization: "",
              country: "",
              email: "",
              paperId: paper.id,
            })),
          });
        }
      });

      stats.created++;
    }

    return NextResponse.json({
      success: true,
      message: `Processed ${stats.processed} rows`,
      stats,
    });
  } catch (err) {
    console.error("[POST /api/upload/excel] Error:", err);
    const details = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process Excel file",
        details,
      },
      { status: 500 }
    );
  }
}

