import { ChevronRight, ExternalLink } from 'lucide-react';

export default function JournalHomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Simple top bar – you can replace with real header */}
      <header className="bg-gray-100 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-sm text-gray-700">
          <span>ScienceDirect</span>
          <span className="mx-4">Journals</span>
          {/* Add more global nav items if needed */}
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero / Journal Title + Metrics */}
          <div className="pb-8 border-b border-gray-200">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
              International Journal of Information Management
            </h1>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <span className="px-3 py-1 bg-green-50 text-green-800 rounded-full text-xs uppercase tracking-wide">
                Supports open access
              </span>
              <div>54.9 CiteScore</div>
              <div>27.0 Impact Factor</div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="#"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition"
              >
                Submit your article
              </a>
              <a
                href="#"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded hover:bg-gray-50 transition"
              >
                Order journal
              </a>
            </div>
          </div>

          {/* Tabs / Quick links */}
          <nav className="mt-6 border-b border-gray-200">
            <ul className="flex flex-wrap gap-x-8 text-sm font-medium text-gray-700">
              <li className="pb-4 border-b-2 border-blue-600 text-blue-600">About</li>
              <li className="pb-4 hover:text-blue-600 cursor-pointer">Articles & Issues</li>
              <li className="pb-4 hover:text-blue-600 cursor-pointer">Publish</li>
            </ul>
          </nav>

          {/* Main content sections */}
          <div className="mt-10 space-y-16">
            {/* About the journal / Aims & Scope */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">About the journal</h2>

              <h3 className="text-xl font-semibold mb-4">Aims & scope</h3>
              <div className="prose prose-gray max-w-none text-gray-800">
                <p>
                  The International Journal of Information Management (IJIM) is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.
                </p>

                <p>The journal focuses on:</p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Design, development, implementation, and management of information technologies and systems in organizational and societal contexts;</li>
                  <li>Strategic integration of IT in business, including IT strategy, governance, and organizational change management;</li>
                  <li>Digital innovation and emerging technologies – for example, research on social media, mobile and cloud computing, digital platforms and ecosystems, big data analytics, artificial intelligence, the Internet of Things, blockchains, and other cutting-edge technologies and their convergence;</li>
                  <li>Organizational initiatives that enhance decision-making and business intelligence;</li>
                  <li>Use, impact, and value of information systems on individuals, organizations, and society, including studies of how IS influences organizational performance and processes, user behavior and experience, economics of IT, and public or institutional policy;</li>
                  <li>Organizationally contextualized ethical, social, and policy issues that are arising in the digital era (for instance, research on data privacy, security and resilience of IT infrastructures, sustainability, digital inclusion, and the societal implications of information technology).</li>
                </ul>

                <p className="mt-4">
                  By covering this broad spectrum of topics, IJIM provides a comprehensive forum for both theoretical advances and practical insights into contemporary information systems in business contexts.
                </p>

                {/* You can add more from the full aims if desired – truncated here for brevity */}
              </div>

              <a href="#" className="mt-4 inline-flex items-center text-blue-600 hover:underline">
                View full aims & scope <ChevronRight className="ml-1 h-4 w-4" />
              </a>
            </section>

            {/* Article publishing options – placeholder */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Article publishing options</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="p-6 border rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Open Access</h3>
                  <p className="text-gray-700">
                    Article Publishing Charge (APC): USD 3,990 (excluding taxes).
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    •  •  •  Freely available to all readers
                  </p>
                </div>
                <div className="p-6 border rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Subscription</h3>
                  <p className="text-gray-700">
                    No publication fee for authors.
                  </p>
                  <p className="mt-2 text-sm text-gray-600">
                    •  •  •  Access via institutional/library subscription
                  </p>
                </div>
              </div>
            </section>

            {/* Editor-in-Chief */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Editor-in-Chief</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-lg">Michael Chau, PhD</p>
                <p className="text-gray-700">The University of Hong Kong, Hong Kong, Hong Kong</p>
                <p className="mt-2 text-sm text-gray-600">
                  Research interests: Business Analytics and Big Data, Artificial Intelligence, Web Mining and Social Media, Electronic Commerce.
                </p>
                <a href="#" className="mt-3 inline-flex items-center text-blue-600 hover:underline text-sm">
                  View full editorial board <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </div>
            </section>

            {/* Latest Articles – sample */}
            <section>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Articles</h2>
                <div className="mt-3 sm:mt-0 flex gap-5 text-sm font-medium">
                  <button className="text-blue-600 border-b-2 border-blue-600 pb-1">Latest published</button>
                  <button className="text-gray-600 hover:text-blue-600">Top cited</button>
                  <button className="text-gray-600 hover:text-blue-600">Most downloaded</button>
                </div>
              </div>

              <div className="space-y-8">
                {/* Example article – repeat as needed */}
                <article className="border-b pb-6 last:border-b-0 hover:bg-gray-50 -mx-4 px-4 py-3 transition">
                  <div className="flex flex-wrap gap-3 items-center text-sm mb-2">
                    <span className="font-medium">Research article</span>
                    <span className="px-2.5 py-0.5 bg-green-100 text-green-800 text-xs rounded-full">Open access</span>
                  </div>

                  <h3 className="text-lg font-semibold text-blue-700 hover:underline">
                    <a href="#">
                      The impact of enterprise and public social media use on guanxi formation and task performance
                    </a>
                  </h3>

                  <p className="mt-1 text-gray-700">
                    Evelyn Ng, ... Jingzhu Hong
                  </p>

                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-600">
                    <span>June 2026</span>
                    <a href="#" className="text-blue-600 hover:underline">
                      https://doi.org/10.1016/j.ijinfomgt.2026.103030
                    </a>
                    <a href="#" className="text-blue-600 hover:underline flex items-center">
                      View PDF <ExternalLink className="ml-1 h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>

                {/* Add 5–10 more similar blocks with real data if desired */}
              </div>

              <div className="mt-8">
                <a href="#" className="text-blue-600 hover:underline font-medium">
                  Read latest issue →
                </a>
              </div>
            </section>

            {/* More from IJIM – news/awards */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                More from International Journal of Information Management
              </h2>
              <ul className="space-y-4">
                <li>
                  <a href="#" className="text-blue-600 hover:underline">
                    International Journal of Information Management 2024 Best Paper Award Recipients
                  </a>
                </li>
                {/* Add more news items */}
              </ul>
            </section>

            {/* Special issues – teaser */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Special issues and article collections</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-blue-700 hover:underline">
                    <a href="#">Human-Centered Generative AI</a>
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Submission deadline: 29 September 2025 • Edited by Prof. Ilias Pappas et al.
                  </p>
                </div>
                {/* Add more special issues */}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer – simplified */}
      <footer className="bg-gray-100 border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Elsevier B.V. All rights reserved.</p>
          <div className="mt-4 flex flex-wrap gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms & Conditions</a>
            <a href="#" className="hover:underline">Cookie Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}