// src/app/pages/Current/page.tsx
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter'; // or your footer
import { Bell, Download, FileText, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  authors: string;
  articleNumber: string;
  access: 'Open access' | 'Abstract only';
  type?: string;
  previewAvailable?: boolean;
}

interface CurrentIssue {
  volume: string;
  issue?: string;
  period: string;
  status: string;
  description: string;
  downloadFullIssue?: boolean;
  specialSection?: {
    title: string;
    guestEditors: string;
  };
  articles: Article[];
}

async function getCurrentIssue(): Promise<CurrentIssue | null> {
  try {
    const res = await fetch('http://localhost:3000/api/latest-volume', {  // ← your real endpoint
      cache: 'no-store',
    });

    if (!res.ok) throw new Error('Failed to fetch');

    const json = await res.json();
    console.log('API response for current issue:', json); // Debug log
    
    // Assuming your API returns { success: true, data: { ... } }
    if (json.success && json.data) {
      // If API returns Volume with issues[], take the first/current issue
      const volumeData = json.data;
      const currentIssueData = volumeData.issues?.[0] || volumeData; // adapt as needed

      return {
        volume: volumeData.name || volumeData.years,
        period: currentIssueData.period || 'In progress',
        status: 'In progress',
        description: 'This issue is in progress but contains articles that are final and fully citable.',
        downloadFullIssue: true, // or from API
        specialSection: currentIssueData.specialSection, // if present
        articles: currentIssueData.papers || [], // map your papers array to Article[]
      } as CurrentIssue;
    }
    return null;
  } catch (error) {
    console.error('Error fetching current issue:', error);
    return null;
  }
}

export default async function CurrentPage() {
  const issue = await getCurrentIssue();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="container mx-auto px-4 py-10 max-w-7xl">
        {issue ? (
          <>
            {/* Header with volume & nav */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900">
                    Volume {issue.volume}
                    {issue.issue && `, Issue ${issue.issue}`}
                  </h1>
                  <p className="text-xl text-gray-700 mt-1">
                    {issue.period} ({issue.status})
                  </p>
                  <p className="text-gray-600 mt-2 max-w-3xl">
                    {issue.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 whitespace-nowrap">
                  <Link
                    href="#" // ← link to previous
                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Previous vol/issue
                  </Link>
                  <Link
                    href="#" // ← link to next
                    className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
                  >
                    Next vol/issue
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {issue.downloadFullIssue && (
                <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm">
                  <Download className="w-5 h-5" />
                  Download full issue
                </button>
              )}
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
              {/* Main: Actions + Articles */}
              <div className="lg:col-span-2 space-y-8">
                {/* Actions */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-6 flex-wrap">
                      <div className="text-sm">
                        <button className="text-blue-600 hover:underline">Select all</button> /
                        <button className="text-blue-600 hover:underline ml-1">Deselect all</button>
                      </div>
                      <div className="flex gap-6">
                        <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                          <Download className="w-5 h-5" />
                          Download PDFs
                        </button>
                        <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
                          <FileText className="w-5 h-5" />
                          Export citations
                        </button>
                      </div>
                    </div>

                    <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition whitespace-nowrap">
                      <Bell className="w-5 h-5" />
                      Sign in to set up alerts
                    </button>
                  </div>

                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                    Show all article previews
                  </label>
                </div>

                {/* Articles */}
                <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
                  {issue.specialSection && (
                    <div className="p-6 bg-blue-50 border-b border-blue-100">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {issue.specialSection.title}
                      </h3>
                      <p className="text-gray-700">{issue.specialSection.guestEditors}</p>
                    </div>
                  )}

                  {issue.articles.map((article) => (
                    <div key={article.id} className="p-6 hover:bg-gray-50 transition">
                      <div className="flex items-start gap-4">
                        <input
                          type="checkbox"
                          className="mt-1.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />

                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1.5">
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                article.access === 'Open access'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {article.access}
                            </span>
                            {article.type && (
                              <span className="text-sm text-gray-500">• {article.type}</span>
                            )}
                          </div>

                          <h4 className="text-lg font-medium text-gray-900 mb-1">
                            {article.title}
                          </h4>

                          <p className="text-gray-700 mb-1">{article.authors}</p>
                          <p className="text-sm text-gray-600">{article.articleNumber}</p>

                          <div className="mt-3 flex gap-6 text-sm">
                            <button className="flex items-center gap-1.5 text-blue-600 hover:underline">
                              <FileText className="w-4 h-4" />
                              View PDF
                            </button>
                            {article.previewAvailable && (
                              <button className="flex items-center gap-1.5 text-blue-600 hover:underline">
                                Article preview
                                <ChevronDown className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {issue.articles.length === 0 && (
                    <div className="p-12 text-center text-gray-500">
                      No articles available yet in this issue.
                    </div>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
                  <p className="text-gray-600 mb-4">
                    Receive an update when the latest issues in this journal are published.
                  </p>
                  <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    <Bell className="w-5 h-5" />
                    Sign in to set up alerts
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              No Current Issue Available
            </h2>
            <p className="text-gray-600 mb-6">
              The latest issue is still being prepared or no data available from API.
            </p>
            <Link
              href="/pages/Archives"
              className="inline-flex bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
            >
              Browse Archives
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}