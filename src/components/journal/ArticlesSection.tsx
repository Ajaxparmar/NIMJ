// components/journal/ArticlesSection.tsx
'use client';

import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { latestPublished, topCited, mostDownloaded, mostPopular } from '@/components/journal/data';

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
    <section className="journal-section bg-[#fffdf9]">
      <div className="journal-container">
        <p className="journal-kicker">Browse research</p>
        <h2 className="journal-heading mb-7">Articles</h2>

        {/* Tabs */}
        <div className="mb-4 border-b border-[#b8ccd9]">
          <div className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-bold">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
              className={`px-1 pb-3 transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-[#145b8f] text-[#145b8f]'
                    : 'text-[#706861] hover:text-[#145b8f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Article List */}
        <div>
          {currentArticles.map((article, index) => (
            <article
              key={index}
              className="grid gap-3 border-b border-[#d7e4ec] py-7 transition-colors hover:bg-[#f2f8fc] sm:grid-cols-[150px_minmax(0,1fr)] sm:px-4"
            >
              <div className="text-sm">
                <span className="font-bold text-[#4c443e]">{article.type}</span>
                {article.openAccess && (
                  <span className="mt-2 flex w-fit items-center gap-1.5 bg-[#e7eee4] px-2.5 py-1 text-xs font-bold text-[#3e6544]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4c7a50]" />
                    Open access
                  </span>
                )}
                {article.abstractOnly && (
                  <span className="mt-2 block text-xs text-[#706861]">Abstract only</span>
                )}
              </div>

              <div>
                <h3 className="journal-serif text-xl font-bold leading-snug text-[#3a302a]">
                  <a href="#" className="journal-link">{article.title}</a>
                </h3>
                <p className="mt-2 text-[#574e48]">{article.authors}</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#706861]">
                  <span>{article.date}</span>
                  {article.pdfAvailable && (
                    <a href="#" className="journal-link flex items-center gap-1 font-bold">
                      <ExternalLink className="h-3.5 w-3.5" /> View PDF
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Optional: More articles link */}
        <div className="mt-9">
          <a href="#" className="journal-button journal-button-secondary">
            View all articles <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
