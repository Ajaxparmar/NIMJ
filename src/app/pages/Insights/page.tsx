// src/app/pages/Insights/page.tsx   (or wherever you want to place it)
// You can rename the file/component to JournalInsightsPage or similar

import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import Link from 'next/link';

export default function JournalInsightsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-6xl">
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-10">
          Journal Insights
        </h1>

        <div className="space-y-12 divide-y divide-gray-200">
          {/* Aims & Scope */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Aims & scope</h2>
            <div className="text-gray-700 leading-relaxed space-y-4">
              <p>
                The <strong>International Journal of Information Management (IJIM)</strong> is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.
              </p>
              <p>
                The journal focuses on:
              </p>
              {/* You can add bullet list here if you want the full scope text from previous messages */}
              <Link
                href="https://www.sciencedirect.com/journal/international-journal-of-information-management/about/aims-and-scope"
                className="text-blue-600 hover:underline font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                View full aims & scope →
              </Link>
            </div>
          </section>

          {/* ISSN */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">ISSN</h2>
            <div className="text-gray-700">
              <p>
                Online ISSN: 1873-4707 | Print ISSN: 0268-4012
              </p>
            </div>
          </section>

          {/* Subject Areas */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Subject areas</h2>
            <p className="text-gray-700">
              Management Information Systems, Organizational Behavior and Human Resource Management, Library and Information Sciences
            </p>
          </section>

          {/* Impact */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Impact</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-8 text-gray-700">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-blue-700">54.9</div>
                <div>
                  <div className="font-medium">CiteScore</div>
                  <div className="text-sm text-gray-500">Highest in field</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-blue-700">27.0</div>
                <div>
                  <div className="font-medium">Impact Factor</div>
                  <div className="text-sm text-gray-500">5-year Impact Factor: 24.6</div>
                </div>
              </div>
            </div>
          </section>

          {/* Article Publishing Options */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Article publishing options</h2>

            {/* Open Access */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Open Access</h3>
              <p className="text-gray-700 mb-2">
                Article Publishing Charge (APC): <strong>USD 3,990</strong> (excluding taxes). The amount you pay may be reduced during submission if applicable.
              </p>
              <Link
                href="https://www.elsevier.com/open-access"
                className="text-blue-600 hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Review this journal’s open access policy →
              </Link>
            </div>

            {/* Subscription */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Subscription</h3>
              <p className="text-gray-700">
                No publication fee charged to authors, and published articles are immediately available to subscribers.
              </p>
            </div>
          </section>

          {/* Publishing Timeline */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Publishing timeline</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">2 days</div>
                <p className="text-gray-600 text-sm">Submission to first decision</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">66 days</div>
                <p className="text-gray-600 text-sm">Submission to acceptance after review</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">228 days</div>
                <p className="text-gray-600 text-sm">Submission to acceptance</p>
              </div>
            </div>

            <div className="mt-8 text-center sm:text-left">
              <div className="inline-block bg-gray-50 px-6 py-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-700">9 days</div>
                <p className="text-gray-600 text-sm">Acceptance to online publication</p>
              </div>
            </div>
          </section>

          {/* Abstracting and Indexing */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Abstracting and indexing</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Scopus</li>
              <li>Social Sciences Citation Index (SSCI)</li>
              <li>SCImago Journal Rank (SJR)</li>
              <li>SNIP</li>
              <li>Australian Business Deans Council (ABDC)</li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}