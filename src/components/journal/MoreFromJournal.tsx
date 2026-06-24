'use client';

import { useState } from 'react';
import { ArrowRight, BrainCircuit, Telescope } from 'lucide-react';

export default function MoreFromJournal() {
  const [activeTab, setActiveTab] = useState('news');

  return (
    <section className="journal-section bg-[#f5f9fc]">
      <div className="journal-container">
        <p className="journal-kicker">Updates &amp; opportunities</p>
        <h2 className="journal-heading max-w-3xl">More from The National Medical Journal of India</h2>

        <div className="mt-8 flex gap-7 border-b border-[#b8ccd9] text-sm font-bold">
          {['news', 'conferences'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 capitalize ${activeTab === tab ? 'border-b-2 border-[#145b8f] text-[#145b8f]' : 'text-[#706861]'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="min-h-32 py-7">
          {activeTab === 'news' ? (
            <article className="grid gap-3 sm:grid-cols-[150px_minmax(0,1fr)]">
              <p className="text-sm text-[#706861]">4 September 2025</p>
              <h3 className="journal-serif max-w-3xl text-xl font-bold leading-snug">
                <a href="#" className="journal-link">
                  The National Medical Journal of India 2024 Best Paper Award Recipients
                </a>
              </h3>
            </article>
          ) : (
            <p className="text-[#706861]">No conferences listed at the moment. Check back later for updates.</p>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <article className="group flex items-center gap-6 border border-[#b8ccd9] bg-[#fffdf9] p-7">
            <span className="grid h-16 w-16 shrink-0 place-items-center bg-[#dceaf4] text-[#145b8f]">
              <Telescope className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-sm text-[#706861]">More opportunities to publish your research</p>
              <a href="https://nmji.in/" target="_blank" rel="noopener noreferrer" className="journal-link mt-2 inline-flex items-center gap-2 font-bold">
                Browse open Calls for Papers <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
          <article className="flex items-center gap-6 border border-[#b8ccd9] bg-[#fffdf9] p-7">
            <span className="grid h-16 w-16 shrink-0 place-items-center bg-[#dceaf4] text-[#145b8f]">
              <BrainCircuit className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <p className="leading-7 text-[#574e48]">Discover more publishing opportunities with related journals and special issues.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
