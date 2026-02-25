import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Get all volumes that have special issues
    const volumes = await prisma.volume.findMany({
      where: {
        isVisible: true,
        issues: {
          some: {
            SpecialIssue: true,
            isVisible: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
      include: {
        issues: {
          where: {
            SpecialIssue: true,
            isVisible: true,
          },
          orderBy: { createdAt: "desc" },
          include: {
            papers: {
              where: {
                status: "PUBLISHED",
                isVisible: true,
              },
              orderBy: { createdAt: "desc" },
              include: { 
                authors: {
                  orderBy: { createdAt: "asc" }
                }
              },
            },
            _count: {
              select: {
                papers: {
                  where: {
                    status: "PUBLISHED",
                    isVisible: true,
                  }
                }
              }
            }
          },
        },
      },
    });

    if (!volumes || volumes.length === 0) {
      return NextResponse.json({
        success: false,
        message: "No volumes with special issues found",
      });
    }

    // Return the most recent volume, or all volumes with special issues
    return NextResponse.json({
      success: true,
      data: volumes[0], // or return all: data: volumes
    });
  } catch (err) {
    console.error("Error fetching special issues:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}