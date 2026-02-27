// components/journal/PartnerJournalsSection.tsx
import Link from 'next/link'; // or use your router's Link
// If you don't use Next.js → import { Link } from 'react-router-dom'; or just <a>

export default function PartnerJournalsSection() {
  return (
    <section className="py-10 px-6 md:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section heading with decorative left bar (mimicking Elsevier style) */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1.5 h-8 bg-gray-800 rounded-r"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Partner journals
          </h2>
        </div>

        {/* Main content grid / flex layout */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 md:p-8 lg:flex lg:items-start lg:gap-8">
            {/* Left: Journal cover image + title block */}
            <div className="flex-shrink-0 mb-6 lg:mb-0 lg:w-64">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200 aspect-[3/4] flex flex-col items-center justify-center text-center">
                {/* Placeholder for journal cover – replace src with real image */}
                <div className="w-32 h-40 bg-white rounded shadow-md flex items-center justify-center mb-3">
                  <span className="text-blue-700 font-bold text-sm px-2 text-center">
                    IJIM
                    <br />
                    Data Insights
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  International Journal of Information Management Data Insights
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Open access</span>
                  <span className="text-blue-600 font-medium">26.5</span>
                  <span className="text-xs text-gray-500">CiteScore</span>
                </div>
              </div>
            </div>

            {/* Right: Description + links */}
            <div className="flex-1">
              <p className="text-gray-700 leading-relaxed mb-4">
                A companion title to the{' '}
                <Link
                  href="https://www.sciencedirect.com/journal/international-journal-of-information-management"
                  className="text-blue-600 hover:underline font-medium"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  International Journal of Information Management
                </Link>
                ,{' '}
                <strong>IJIM Data Insights</strong> is a peer-reviewed gold open
                access journal dedicated to advancing empirical evidence-based
                research in information management and related fields through
                rigorous data-driven approaches.
              </p>

              <div className="mt-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2 inline-block border-b-2 border-blue-600 pb-1">
                  Journal Focus
                </h4>
                <p className="text-gray-700 mt-2">
                  IJIM Data Insights focuses on ...
                  {/* You can truncate long text here or show full */}
                </p>

                <Link
                  href="#" // replace with actual aims & scope URL
                  className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  View full aims & scope →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}