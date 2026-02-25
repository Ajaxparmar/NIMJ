// components/journal/ArticlesSection.tsx
'use client';

import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { latestPublished, topCited, mostDownloaded, mostPopular, Article } from '@/components/journal/data';

const tabs = [
  { id: 'latest', label: 'Latest published', data: latestPublished },
  { id: 'topCited', label: 'Top cited', data: topCited },
  { id: 'mostDownloaded', label: 'Most downloaded', data: mostDownloaded },
  { id: 'mostPopular', label: 'Most popular', data: mostPopular },
];

export default function ArticlesSection() {
  const [activeTab, setActiveTab] = useState('latest');

  const currentArticles = tabs.find(t => t.id === activeTab)?.data || latestPublished;

  return (
    <section className="py-12 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Articles</h2>

        {/* Tabs */}
        <div className="border-b border-gray-300 mb-8">
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 px-1 transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-700 border-b-2 border-blue-700 font-semibold'
                    : 'text-gray-600 hover:text-blue-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Article List */}
        <div className="space-y-8">
          {currentArticles.map((article, index) => (
            <article
              key={index}
              className="border-b border-gray-200 pb-8 last:border-b-0 hover:bg-gray-50 transition-colors -mx-4 px-4 py-3 rounded-md"
            >
              {/* Type + Badge */}
              <div className="flex flex-wrap items-center gap-3 mb-2 text-sm">
                <span className="font-medium text-gray-800">{article.type}</span>
                {article.openAccess && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                    <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                    Open access
                  </span>
                )}
                {article.abstractOnly && (
                  <span className="text-gray-600 text-xs">Abstract only</span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-blue-700 hover:underline mb-2">
                <a href="#" className="cursor-pointer">
                  {article.title}
                </a>
              </h3>

              {/* Authors */}
              <p className="text-gray-700 mb-1">{article.authors}</p>

              {/* Date + PDF link */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span>{article.date}</span>
                {article.pdfAvailable && (
                  <a
                    href="#"
                    className="flex items-center gap-1 text-blue-700 hover:underline"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    View PDF
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Optional: More articles link */}
        <div className="mt-10 text-center">
          <a href="#" className="text-blue-700 hover:underline font-medium">
            View all articles →
          </a>
        </div>
      </div>
    </section>
  );
}