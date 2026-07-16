// src/app/pages/Insights/page.tsx   (or wherever you want to place it)
// You can rename the file/component to JournalInsightsPage or similar

import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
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
                <strong>International Journal of Multidisciplinary Academic Review (IJMAR)</strong> is a distinguished, double-blind peer-reviewed, open-access scholarly journal published quarterly from India.
              </p>
              <p>
                IJMAR welcomes original research papers, comprehensive review articles,
                systematic literature reviews, case studies, short communications, book reviews,
                and methodological papers from a wide spectrum of academic and professional
                disciplines.
              </p>
            </div>
          </section>

          {/* ISSN */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">ISSN</h2>
            <div className="space-y-2 text-gray-700">
              <p><strong>ISSN (Online):</strong> XXXX-XXXX</p>
              <p><strong>ISSN (Print):</strong> XXXX-XXXX</p>
            </div>
          </section>

          {/* Subject Areas */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Subject areas</h2>
            <p className="text-gray-700">
              Engineering, Computer Science, Artificial Intelligence, Management, Agriculture,
              Medical Science, Pharmacy, Social Sciences, Law, Humanities, Environmental Science,
              Mathematics, Data Science, Education, Nursing, Public Health, Psychology,
              Architecture, Journalism, and Sustainability Science.
            </p>
          </section>

          {/* Impact */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Impact</h2>
            <div className="flex flex-col sm:flex-row sm:items-center gap-8 text-gray-700">
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-blue-700">25+</div>
                <div>
                  <div className="font-medium">Disciplines Covered</div>
                  <div className="text-sm text-gray-500">Multidisciplinary scope</div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-blue-700">50+</div>
                <div>
                  <div className="font-medium">Countries</div>
                  <div className="text-sm text-gray-500">International readership</div>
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
                IJMAR follows the Gold Open Access publishing model. Published articles are
                freely available online immediately upon publication under the Creative Commons
                Attribution 4.0 International (CC BY 4.0) license.
              </p>
            </div>

            {/* Subscription */}
            {/* <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Subscription</h3>
              <p className="text-gray-700">
                No publication fee charged to authors, and published articles are immediately available to subscribers.
              </p>
            </div> */}
          </section>

          {/* Publishing Timeline */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Publishing timeline</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">72 hrs</div>
                <p className="text-gray-600 text-sm">Average initial response</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">4-6 Weeks</div>
                <p className="text-gray-600 text-sm">Review timeline</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl font-bold text-blue-700 mb-2">4 Issues</div>
                <p className="text-gray-600 text-sm">Per year</p>
              </div>
            </div>

            <div className="mt-8 text-center sm:text-left">
              <div className="inline-block bg-gray-50 px-6 py-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-700">100%</div>
                <p className="text-gray-600 text-sm">Open access</p>
              </div>
            </div>
          </section>

          {/* Abstracting and Indexing */}
          <section className="pt-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Abstracting and indexing</h2>
            <p className="mb-5 leading-7 text-gray-700">
              IJMAR is currently indexed and abstracted in leading academic databases and
              repositories, while actively working towards Scopus, Web of Science (WoS/ESCI),
              and UGC CARE List indexing.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Google Scholar</li>
              <li>Crossref (DOI Provider)</li>
              <li>ROAD — Directory of Open Access Scholarly Resources</li>
              <li>OpenAlex</li>
              <li>ResearchBib</li>
              <li>DRJI — Directory of Research Journals Indexing</li>
              <li>CiteFactor</li>
              <li>Dimensions</li>
              <li>Semantic Scholar</li>
              <li>BASE — Bielefeld Academic Search Engine</li>
              <li>Target: Scopus | Web of Science | UGC CARE (In Progress)</li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
