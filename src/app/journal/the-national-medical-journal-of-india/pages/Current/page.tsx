// // src/app/pages/Current/page.tsx
// import Header from '@/components/journal/Header';
// import Footer from '@/components/JournalFooter'; // or your footer
// import { Bell, Download, FileText, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
// import Link from 'next/link';

// interface Article {
//   id: string;
//   title: string;
//   authors: string;
//   articleNumber: string;
//   access: 'Open access' | 'Abstract only';
//   type?: string;
//   previewAvailable?: boolean;
// }

// interface CurrentIssue {
//   volume: string;
//   issue?: string;
//   period: string;
//   status: string;
//   description: string;
//   downloadFullIssue?: boolean;
//   specialSection?: {
//     title: string;
//     guestEditors: string;
//   };
//   articles: Article[];
// }

// async function getCurrentIssue(): Promise<CurrentIssue | null> {

  
//   try {
//       console.log("start current");
//     if (!res.ok) {
//       console.error('Latest volume fetch failed:', res.status);
//       return null;
//     }

//     const json = await res.json();
//     console.log('API response for current issue:', json);

//     if (json?.success && json?.data) {
//       const volumeData = json.data;
//       const currentIssueData = volumeData.issues?.[0] || volumeData;

//       return {
//         volume: volumeData.name || volumeData.years,
//         period: currentIssueData.period || 'In progress',
//         status: 'In progress',
//         description:
//           'This issue is in progress but contains articles that are final and fully citable.',
//         downloadFullIssue: true,
//         specialSection: currentIssueData.specialSection,
//         articles: currentIssueData.papers || [],
//       };
//     }

//     return null;
//   } catch (error) {
//     console.error('Error fetching current issue:', error);
//     return null;
//   }
// }
// export default async function CurrentPage() {
//   const issue = await getCurrentIssue();

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Header />

//       <main className="container mx-auto px-4 py-10 max-w-7xl">
//         {issue ? (
//           <>
//             {/* Header with volume & nav */}
//             <div className="mb-8">
//               <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
//                 <div>
//                   <h1 className="text-4xl font-bold text-gray-900">
//                     Volume {issue.volume}
//                     {issue.issue && `, Issue ${issue.issue}`}
//                   </h1>
//                   <p className="text-xl text-gray-700 mt-1">
//                     {issue.period} ({issue.status})
//                   </p>
//                   <p className="text-gray-600 mt-2 max-w-3xl">
//                     {issue.description}
//                   </p>
//                 </div>

//                 <div className="flex items-center gap-4 whitespace-nowrap">
//                   <Link
//                     href="#" // ← link to previous
//                     className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
//                   >
//                     <ChevronLeft className="w-5 h-5" />
//                     Previous vol/issue
//                   </Link>
//                   <Link
//                     href="#" // ← link to next
//                     className="flex items-center gap-2 px-5 py-2.5 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition"
//                   >
//                     Next vol/issue
//                     <ChevronRight className="w-5 h-5" />
//                   </Link>
//                 </div>
//               </div>

//               {issue.downloadFullIssue && (
//                 <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-sm">
//                   <Download className="w-5 h-5" />
//                   Download full issue
//                 </button>
//               )}
//             </div>

//             <div className="grid lg:grid-cols-3 gap-10">
//               {/* Main: Actions + Articles */}
//               <div className="lg:col-span-2 space-y-8">
//                 {/* Actions */}
//                 <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
//                   <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
//                     <div className="flex items-center gap-6 flex-wrap">
//                       <div className="text-sm">
//                         <button className="text-blue-600 hover:underline">Select all</button> /
//                         <button className="text-blue-600 hover:underline ml-1">Deselect all</button>
//                       </div>
//                       <div className="flex gap-6">
//                         <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
//                           <Download className="w-5 h-5" />
//                           Download PDFs
//                         </button>
//                         <button className="flex items-center gap-2 text-gray-700 hover:text-blue-600">
//                           <FileText className="w-5 h-5" />
//                           Export citations
//                         </button>
//                       </div>
//                     </div>

//                     <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition whitespace-nowrap">
//                       <Bell className="w-5 h-5" />
//                       Sign in to set up alerts
//                     </button>
//                   </div>

//                   <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
//                     <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
//                     Show all article previews
//                   </label>
//                 </div>

//                 {/* Articles */}
//                 <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-200">
//                   {issue.specialSection && (
//                     <div className="p-6 bg-blue-50 border-b border-blue-100">
//                       <h3 className="text-xl font-semibold text-gray-900 mb-2">
//                         {issue.specialSection.title}
//                       </h3>
//                       <p className="text-gray-700">{issue.specialSection.guestEditors}</p>
//                     </div>
//                   )}

//                   {issue.articles.map((article) => (
//                     <div key={article.id} className="p-6 hover:bg-gray-50 transition">
//                       <div className="flex items-start gap-4">
//                         <input
//                           type="checkbox"
//                           className="mt-1.5 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//                         />

//                         <div className="flex-1">
//                           <div className="flex items-center gap-3 mb-1.5">
//                             <span
//                               className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                                 article.access === 'Open access'
//                                   ? 'bg-green-100 text-green-800'
//                                   : 'bg-gray-100 text-gray-800'
//                               }`}
//                             >
//                               {article.access}
//                             </span>
//                             {article.type && (
//                               <span className="text-sm text-gray-500">• {article.type}</span>
//                             )}
//                           </div>

//                           <h4 className="text-lg font-medium text-gray-900 mb-1">
//                             {article.title}
//                           </h4>

//                           <p className="text-gray-700 mb-1">{article.authors}</p>
//                           <p className="text-sm text-gray-600">{article.articleNumber}</p>

//                           <div className="mt-3 flex gap-6 text-sm">
//                             <button className="flex items-center gap-1.5 text-blue-600 hover:underline">
//                               <FileText className="w-4 h-4" />
//                               View PDF
//                             </button>
//                             {article.previewAvailable && (
//                               <button className="flex items-center gap-1.5 text-blue-600 hover:underline">
//                                 Article preview
//                                 <ChevronDown className="w-4 h-4" />
//                               </button>
//                             )}
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}

//                   {issue.articles.length === 0 && (
//                     <div className="p-12 text-center text-gray-500">
//                       No articles available yet in this issue.
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Sidebar */}
//               <div className="space-y-6">
//                 <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
//                   <h3 className="text-xl font-semibold mb-4">Stay Updated</h3>
//                   <p className="text-gray-600 mb-4">
//                     Receive an update when the latest issues in this journal are published.
//                   </p>
//                   <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
//                     <Bell className="w-5 h-5" />
//                     Sign in to set up alerts
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </>
//         ) : (
//           <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               No Current Issue Available
//             </h2>
//             <p className="text-gray-600 mb-6">
//               The latest issue is still being prepared or no data available from API.
//             </p>
//             <Link
//               href="/journal/the-national-medical-journal-of-india/pages/Archives"
//               className="inline-flex bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
//             >
//               Browse Archives
//             </Link>
//           </div>
//         )}
//       </main>

//       <Footer />
//     </div>
//   );
// }

// src/app/pages/Current/page.tsx   (or app/pages/Current/page.tsx)
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import { BookOpen, Calendar, Search, Download } from 'lucide-react';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface Issue {
  id: string;
  issueNumber: string;
  year: number;
  period: string;
  description: string;
  _count: { papers: number };
  imageUrl?: string;
}

interface Volume {
  id: string;
  name: string;
  description: string;
  showDownloadLink: boolean;
  years: string;
  issues: Issue[];
  _count: { papers: number };
  Archive: boolean;
}

async function getCurrentVolume(): Promise<Volume | null> {
  try {
    const latestVolume = await prisma.volume.findFirst({
      where: {
        Archive: false,
        isVisible: true,
      },
      include: {
        issues: {
          include: {
            _count: {
              select: { papers: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { papers: true },
        },
      },
      orderBy: [
        { years: 'desc' },
        { createdAt: 'desc' },
      ],
    });

    if (!latestVolume) return null;

    return {
      ...latestVolume,
      description: latestVolume.description ?? '',
      issues: latestVolume.issues.map((issue) => ({
        ...issue,
        year: issue.year ?? 0,
        period: issue.period ?? '',
        description: issue.description ?? '',
        imageUrl: issue.imageUrl ?? undefined,
      })),
    };
  } catch (error) {
    console.error('Error fetching current volume:', error);
    return null;
  }
}

export default async function CurrentPage() {
  const currentVolume = await getCurrentVolume();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-12">
        {/* Hero / Page Title */}
        <div className="bg-white rounded-2xl shadow-lg p-4 md:p-4 mb-8">
          <div className="flex items-center mb-2">
            <BookOpen className="w-12 h-12 text-blue-600 mr-4" />
            <h1 className="text-2xl md:text-2xl font-bold text-gray-900">Current Issue</h1>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            Latest published volume of the  Journal of Engineering Education. 
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Search (optional – same as archives) */}
            <section className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <Search className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Search Current Issue</h2>
              </div>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="Search by title, author, keyword..."
                  className="flex-1 px-4 py-3 border border-gray-300  focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
                <button className="bg-blue-900 text-white px-6 py-3 font-semibold hover:bg-blue-900 transition-colors">
                  Search
                </button>
              </div>
            </section>

            {/* Current Volume Display */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Latest Volume</h2>

              {currentVolume ? (
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center">
                        <Calendar className="w-8 h-8 text-blue-600 mr-3" />
                        <h3 className="text-2xl font-bold text-gray-900">
                          {currentVolume.years} – {currentVolume.name}
                        </h3>
                      </div>
                      <span className="bg-blue-100 text-blue-900 px-4 py-2  text-sm font-semibold">
                        {currentVolume.issues.length} Issue{currentVolume.issues.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentVolume.issues.map((issue) => (
                        <div
                          key={issue.id}
                          className="border-2 border-gray-200 bg-gray-50 p-6 hover:shadow-md transition-all"
                        >
                          <h4 className="text-lg font-bold text-gray-900 mb-2">
                             {issue.issueNumber}
                          </h4>
                          <p className="text-sm text-gray-600 mb-1">{issue.period}</p>
                          {/* <p className="text-xs text-gray-500 mb-3">
                            {issue.description || 'No description available'}
                          </p> */}
                          <p className="text-sm text-gray-700 mb-4">
                            <strong>{issue._count?.papers ?? 0}</strong> articles
                          </p>

                          <div className="flex gap-2">
                            <Link href={`/journal/the-national-medical-journal-of-india/pages/Archives/issue/${issue.id}`} className="flex-1">
                              <button className="w-full bg-blue-900 text-white px-4 py-2  text-sm font-medium hover:bg-blue-700 transition-colors">
                                View Issue
                              </button>
                            </Link>
                            {/* <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors">
                              <Download className="w-4 h-4" />
                            </button> */}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-12 text-center text-gray-600">
                  <BookOpen className="w-16 h-16 mx-auto mb-6 text-blue-500 opacity-70" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    No Current Volume Available
                  </h3>
                  <p className="text-lg mb-6">
                    The latest volume has not been published yet or is still under preparation.
                  </p>
                  <Link
                    href="/pages/Archives"
                    className="inline-flex items-center bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Browse Archives Instead
                  </Link>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar – same style as Archives */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick info about current status */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Current Status</h3>
              <div className="space-y-3 text-gray-700">
                <p>Latest published volume is shown here.</p>
                <p>Once a new volume is released, it will appear automatically.</p>
                <p className="text-sm text-gray-500 italic">
                  Older volumes are moved to the Archives section.
                </p>
              </div>
            </div>

            {/* Call to action */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-3">Submit Your Work</h3>
              <p className="text-blue-100 mb-4 text-sm">
                We welcome high-quality submissions for upcoming volumes.
              </p>
              <Link
                href="/pages/Submit"
                className="inline-block bg-white text-blue-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Submit Manuscript
              </Link>
            </div>

            {/* Link to archives */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Browse Past Issues</h3>
              <Link
                href="/pages/Archives"
                className="text-blue-600 hover:text-blue-800 hover:underline block"
              >
                → View All Archived Volumes
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
