// components/journal/MoreFromJournal.tsx
'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';

export default function MoreFromJournal() {
  const [activeTab, setActiveTab] = useState('news');

  return (
    <section className="py-12 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          More from International Journal of Information Management
        </h2>

        {/* Tabs: News / Conferences */}
        <div className="border-b border-gray-300 mb-8">
          <div className="flex gap-8 text-sm font-medium">
            <button
              onClick={() => setActiveTab('news')}
              className={`pb-3 px-1 transition-colors ${
                activeTab === 'news'
                  ? 'text-blue-700 border-b-2 border-blue-700 font-semibold'
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              News
            </button>
            <button
              onClick={() => setActiveTab('conferences')}
              className={`pb-3 px-1 transition-colors ${
                activeTab === 'conferences'
                  ? 'text-blue-700 border-b-2 border-blue-700 font-semibold'
                  : 'text-gray-600 hover:text-blue-700'
              }`}
            >
              Conferences
            </button>
          </div>
        </div>

        {/* News Content (active by default) */}
        {activeTab === 'news' && (
          <div className="space-y-8">
            {/* News Item */}
            <div>
              <p className="text-sm text-gray-600 mb-2">4 September 2025</p>
              <h3 className="text-xl font-semibold text-blue-700 hover:underline mb-3">
                <a href="#" className="cursor-pointer">
                  International Journal of Information Management 2024 Best Paper Award Recipients
                </a>
              </h3>
            </div>

            {/* View all news button */}
            {/* <div className="mt-6">
              <a
                href="https://www.sciencedirect.com/journal/international-journal-of-information-management/news"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition-colors"
              >
                View all news
              </a>
            </div> */}
          </div>
        )}

        {/* Conferences placeholder (you can expand later) */}
        {activeTab === 'conferences' && (
          <div className="text-gray-600">
            <p>No conferences listed at the moment.</p>
            <p className="mt-2">Check back later or visit the journal website for updates.</p>
          </div>
        )}

        {/* Promotional Blocks - Browse open Calls for Papers */}
        <div className="mt-16 grid md:grid-cols-2 gap-10">
          {/* Left: Telescope icon block */}
          <div className="flex flex-col items-center text-center bg-gray-50 p-8 rounded-lg border border-gray-200">
            {/* Telescope icon placeholder (you can replace with SVG or image) */}
            <div className="w-24 h-24 mb-6 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-5xl">🔭</span> {/* or use real SVG */}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              More opportunities to publish your research:
            </h3>
            <a
              href="https://www.sciencedirect.com/journal/international-journal-of-information-management/call-for-papers"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:underline font-medium text-lg"
            >
              Browse open Calls for Papers
            </a>
          </div>

          {/* Right: Network graph icon block */}
          <div className="flex flex-col items-center text-center bg-gray-50 p-8 rounded-lg border border-gray-200">
            {/* Network / brain / connectivity icon placeholder */}
            <div className="w-24 h-24 mb-6 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="text-5xl">🧠</span> {/* or real SVG */}
            </div>
            <p className="text-gray-700">
              Discover more publishing opportunities with related journals and special issues.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}