// components/journal/MainContent.tsx
import { Info } from 'lucide-react';

export default function JournalMainContent() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Two-column layout: About + Publishing Options */}
      <div className="grid md:grid-cols-2 gap-12">
        {/* Left: About the journal */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About the journal</h2>

          <div className="prose prose-lg prose-gray max-w-none">
            <p>
              The International Journal of Information Management (IJIM) is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.
            </p>

            <p className="mt-4">
              The journal focuses on:
            </p>

            <ul className="list-disc pl-6 mt-3 space-y-2.5 text-gray-800">
              <li>Design, development, implementation, and management of information technologies and systems in organizational and societal contexts;</li>
              <li>Strategic integration of IT in business, including IT strategy, governance, and organizational change management;</li>
              <li>Digital innovation and emerging technologies – for example, research on social media, mobile and cloud computing, digital platforms and ecosystems, big data analytics, artificial intelligence, the Internet of Things, blockchains, and other cutting-edge technologies and their convergence;</li>
              <li>Organizational initiatives that enhance decision-making and business intelligence;</li>
              <li>Use, impact, and value of information systems on individuals, organizations, and society, including studies of how IS influences organizational performance and processes, user behavior and experience, economics of IT, and public or institutional policy;</li>
              <li>Organizationally contextualized ethical, social, and policy issues that are arising in the digital era (for instance, research on data privacy, security and resilience of IT infrastructures, sustainability, digital inclusion, and the societal implications of information technology).</li>
            </ul>

            <p className="mt-6">
              By covering this broad spectrum of topics, IJIM provides a comprehensive forum for both theoretical advances and practical insights into contemporary information systems in business contexts.
            </p>

            {/* Link to full aims */}
            <a
              href="https://www.sciencedirect.com/journal/international-journal-of-information-management/about/aims-and-scope"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-blue-700 hover:underline font-medium"
            >
              View full aims & scope
            </a>
          </div>
        </section>

        {/* Right: Article publishing options */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Article publishing options</h2>

          <div className="space-y-8">
            {/* Open Access */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Open Access</h3>
              <p className="text-gray-800">
                Article Publishing Charge (APC): <strong>USD 3,990</strong> (excluding taxes).
              </p>
              <p className="mt-2 text-gray-700">
                The amount you pay may be reduced during submission if applicable.
              </p>
              <a
                href="https://www.sciencedirect.com/journal/international-journal-of-information-management/publish/open-access-options"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-blue-700 hover:underline text-sm"
              >
                Review this journal’s open access policy.
              </a>
            </div>

            {/* Subscription */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Subscription</h3>
              <p className="text-gray-800">
                No publication fee charged to authors, and published articles are immediately available to subscribers.
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Timeline Insights Bar (full width, below the two columns) */}
      <section className="mt-16 bg-gray-50 border border-gray-200 rounded-lg p-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-8 text-center">
          <div>
            <div className="flex justify-center items-center gap-2">
              <span className="text-2xl font-bold text-blue-700">2 days</span>
              <Info className="h-4 w-4 text-gray-500 cursor-help" />
            </div>
            <p className="mt-1 text-sm text-gray-600">Submission to first decision</p>
          </div>

          <div>
            <div className="flex justify-center items-center gap-2">
              <span className="text-2xl font-bold text-blue-700">66 days</span>
              <Info className="h-4 w-4 text-gray-500 cursor-help" />
            </div>
            <p className="mt-1 text-sm text-gray-600">Submission to decision after review</p>
          </div>

          <div>
            <div className="flex justify-center items-center gap-2">
              <span className="text-2xl font-bold text-blue-700">228 days</span>
              <Info className="h-4 w-4 text-gray-500 cursor-help" />
            </div>
            <p className="mt-1 text-sm text-gray-600">Submission to acceptance</p>
          </div>

          <div>
            <div className="flex justify-center items-center gap-2">
              <span className="text-2xl font-bold text-blue-700">9 days</span>
              <Info className="h-4 w-4 text-gray-500 cursor-help" />
            </div>
            <p className="mt-1 text-sm text-gray-600">Acceptance to online publication</p>
          </div>

          <div className="flex items-center justify-center col-span-2 md:col-span-1">
            <a
              href="https://www.sciencedirect.com/journal/international-journal-of-information-management/about/insights"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition-colors"
            >
              View all insights
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}