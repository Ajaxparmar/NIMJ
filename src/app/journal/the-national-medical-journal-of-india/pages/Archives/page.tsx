
// // app/archives/page.tsx
// import Header from '@/components/journal/Header';
// import Footer from '@/components/JournalFooter';
// import { Archive, Calendar, Search as SearchIcon, Download } from 'lucide-react';
// import Link from 'next/link';
// import SearchSection from '@/components/SearchSection'; // ← new client component (create below)
// import Sidebar from '@/components/Sidebar';

// interface Issue {
//   id: string;
//   issueNumber: string;
//   year: number;
//   period: string;
//   description: string;
//   _count: { papers: number };
// }

// interface Volume {
//   id: string;
//   name: string;
//   description: string;
//   years: string;
//   issues: Issue[];
//   _count: { papers: number };
// }

// async function getVolumes(): Promise<Volume[]> {
//   try {
//      const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/volumes`, {
//       cache: 'no-store',
//     })
//     if (!res.ok) throw new Error('Failed to fetch volumes');

//     const json = await res.json();
//     let volumesData: Volume[] = [];

//     if (json.success && typeof json.message === 'string') {
//       volumesData = JSON.parse(json.message);
//     } else if (Array.isArray(json)) {
//       volumesData = json;
//     } else if (json.data && Array.isArray(json.data)) {
//       volumesData = json.data;
//     }

//     return volumesData;
//   } catch (error) {
//     console.error('Error fetching volumes:', error);
//     return [];
//   }
// }

// export default async function ArchivesPage() {
//   const volumes = await getVolumes();

//   // Pre-filter volumes with at least one issue that has papers + sort newest first
//   const sortedVolumes = [...volumes]
//     .map((volume) => ({
//       ...volume,
//       issues: volume.issues.filter((issue) => (issue._count?.papers ?? 0) > 0),
//     }))
//     .filter((volume) => volume.issues.length > 0)
//     .sort((a, b) => parseInt(b.years || '0') - parseInt(a.years || '0'));

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
//       <Header />

//       <main className="container mx-auto px-4 py-12">
//         <div className="bg-white rounded-2xl shadow-lg p-2 md:p-12 mb-8">
//           <div className="flex items-center mb-2">
//             <Archive className="w-12 h-12 text-blue-600 mr-2" />
//             <h1 className="text-xl md:text-xl font-bold text-gray-900">Archives</h1>
//           </div>
//           <p className="text-xl text-gray-600 leading-relaxed">
//             Browse all published issues of the International Journal of Engineering Education
//           </p>
//         </div>
//       </main>
//       <Footer />
//     </div>
//   );
// }
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import { Archive, Calendar, Search as SearchIcon, Download } from 'lucide-react';
import Link from 'next/link';
import SearchSection from '@/components/SearchSection'; // ← new client component (create below)
import Sidebar from '@/components/Sidebar';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

interface Issue {
  id: string;
  issueNumber: string;
  year: number;
  period: string;
  description: string;
  _count: { papers: number };
}

interface Volume {
  id: string;
  name: string;
  description: string;
  years: string;
  issues: Issue[];
  _count: { papers: number };
}

async function getVolumes(): Promise<Volume[]> {
  try {
    const volumes = await prisma.volume.findMany({
      where: {
        isVisible: true,
        Archive: true,
      },
      include: {
        issues: {
          where: {
            isVisible: true,
          },
          orderBy: [
            { year: 'desc' },
            { issueNumber: 'asc' },
          ],
          select: {
            id: true,
            issueNumber: true,
            year: true,
            period: true,
            description: true,
            _count: {
              select: { papers: true },
            },
          },
        },
        _count: {
          select: { papers: true },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return volumes.map((volume) => ({
      ...volume,
      description: volume.description ?? '',
      issues: volume.issues.map((issue) => ({
        ...issue,
        year: issue.year ?? 0,
        period: issue.period ?? '',
        description: issue.description ?? '',
      })),
    }));
  } catch (error) {
    console.error('Error fetching volumes:', error);
    return [];
  }
}

export default async function ArchivesPage() {
  const volumes = await getVolumes();

  // Pre-filter volumes with at least one issue that has papers + sort newest first
  const sortedVolumes = [...volumes]
    .map((volume) => ({
      ...volume,
      issues: volume.issues.filter((issue) => (issue._count?.papers ?? 0) > 0),
    }))
    .filter((volume) => volume.issues.length > 0)
    .sort((a, b) => parseInt(b.years || '0') - parseInt(a.years || '0'));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-2 md:p-12 mb-8">
          <div className="flex items-center mb-2">
            <Archive className="w-12 h-12 text-blue-900 mr-2" />
            <h1 className="text-xl md:text-xl font-bold text-gray-900">Archives</h1>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            Browse all published issues of the International Journal of Multidisciplinary Academic Review
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Pass data to client component for interactive search */}
            <SearchSection initialVolumes={sortedVolumes} />

            {/* Optional: show total count or something */}
            <section>
          

              {sortedVolumes.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500">
                  No volumes with published articles available at the moment.
                </div>
              ) : null}
            </section>
          </div>

          {/* Sidebar – add your content or keep the previous one */}
          <div className="lg:col-span-1 space-y-6">
            <Sidebar></Sidebar>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
