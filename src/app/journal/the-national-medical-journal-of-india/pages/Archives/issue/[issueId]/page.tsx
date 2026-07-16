// app/pages/Archives/issue/[issueId]/page.tsx
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import { BookOpen, Calendar, User } from 'lucide-react';
import ArticleCard from '@/components/ArticleActions'; // ← new client component
import Sidebar from '@/components/Sidebar';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface Author {
  id: string;
  fullName: string;
  organization: string;
  country: string;
  email: string;
}

interface Paper {
  id: string;
  title: string;
  keywords: string[];
  Abstract?: string;
  otherAuthors: string[];
  pdfUrl: string;
  createdAt: string;
  volumeId: string;
  issueId: string;
  imageUrl?: string;
  authors: Author[];
  volume?: {
    name: string;
    showDownloadLink: boolean;   // ← this field controls download
  };
  issue?: {
    issueNumber: number | string;
    imageUrl?: string;
    period?: string;
  };
}

async function getPapersByIssueId(issueId: string): Promise<Paper[]> {
  try {
    const papers = await prisma.paper.findMany({
      where: {
        issueId,
        isVisible: true,
        status: { not: 'REJECTED' },
      },
      include: {
        authors: {
          select: {
            id: true,
            fullName: true,
            organization: true,
            country: true,
            email: true,
          },
          orderBy: { createdAt: 'asc' },
        },
        volume: {
          select: {
            name: true,
            showDownloadLink: true,
          },
        },
        issue: {
          select: {
            issueNumber: true,
            imageUrl: true,
            period: true,
          },
        },
      },
      orderBy: [{ createdAt: 'desc' }],
    });

    return papers.map((paper) => ({
      ...paper,
      Abstract: paper.Abstract ?? undefined,
      imageUrl: paper.imageUrl ?? undefined,
      createdAt: paper.createdAt.toISOString(),
      issueId: paper.issueId ?? '',
      issue: paper.issue
        ? {
            ...paper.issue,
            imageUrl: paper.issue.imageUrl ?? undefined,
            period: paper.issue.period ?? undefined,
          }
        : undefined,
    }));
  } catch (err) {
    console.error('Exception while fetching papers:', err);
    return [];
  }
}

function deriveIssueDisplayInfo(papers: Paper[]) {
  if (papers.length === 0) return null;

  const latestDate = new Date(
    Math.max(...papers.map(p => new Date(p.createdAt).getTime()))
  );

  const firstPaper = papers[0];
  const volumeName = firstPaper.volume?.name || '115';
  const issueNumber = firstPaper.issue?.issueNumber || '2';
  const period = firstPaper.issue?.period || 'Jan-Jun';

  const cleanVolume = volumeName.replace(/^Volume\s+/i, '');

  return {
    journalShort: 'JEE',
    volume: cleanVolume,
    issue: issueNumber,
    year: latestDate.getFullYear(),
    imageUrl: firstPaper.issue?.imageUrl || null,
    period,
    publishedDate: latestDate.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
  };
}

export default async function IssuePage({
  params,
}: {
  params: Promise<{ issueId: string }>;
}) {
  const { issueId } = await params;

  if (!issueId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 flex items-center justify-center p-8">
        <div className="text-center bg-white rounded-2xl shadow-xl p-12 max-w-lg">
          <BookOpen className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Issue Not Accessible</h1>
          <p className="text-lg text-gray-600 mb-6">
            No valid issue ID was found in the URL.
          </p>
        </div>
      </div>
    );
  }

  const papers = await getPapersByIssueId(issueId);
  const info = deriveIssueDisplayInfo(papers);

  if (!info || papers.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
        <Header />
        <main className="container mx-auto px-4 py-20 text-center">
          <BookOpen className="w-20 h-20 text-blue-900 mx-auto mb-8 opacity-80" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Issue Not Found
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            No articles were found for this issue ID.
          </p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-10 md:py-16">
        {/* Header Bar */}
        <div className="bg-white l shadow-lg p-6 md:p-10 mb-10">
          <div className="flex items-center gap-5">
            <BookOpen className="w-14 h-14 text-blue-900 flex-shrink-0" />
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900">Issue</h1>
              <p className="text-lg md:text-xl text-gray-600 mt-2">
                Volume {info.volume}, Issue {info.issue} • {info.period} {info.year}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 xl:gap-10">
          {/* Main content */}
          <div className="lg:col-span-4 space-y-8">
            {/* Issue Info */}
            <section className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
              <div className="flex items-center gap-4 mb-6">
                <Calendar className="w-9 h-9 text-blue-900" />
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  Issue Information
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-blue-50 rounded-xl p-5">
                  <p className="text-sm text-gray-600 mb-1">Volume & Issue</p>
                  <p className="text-xl font-bold text-gray-900">
                    Volume {info.volume}, Issue-{info.issue}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-5">
                  <p className="text-sm text-gray-600 mb-1">Period</p>
                  <p className="text-xl font-bold text-gray-900">
                    {info.period} {info.year}
                  </p>
                </div>
                <div className="bg-blue-50 rounded-xl p-5">
                  <p className="text-sm text-gray-600 mb-1">Journal</p>
                  <p className="text-xl font-bold text-gray-900">{info.journalShort}</p>
                </div>
              </div>
            </section>

            {/* Articles */}
            <section>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Articles
              </h2>

              <div className="space-y-6 md:space-y-8">
                {papers.map(paper => (
                  <ArticleCard key={paper.id} paper={paper} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <Sidebar></Sidebar>
        </div>
      </main>

      <Footer />
    </div>
  );
}
