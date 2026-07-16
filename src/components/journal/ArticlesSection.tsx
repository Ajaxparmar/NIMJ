// components/journal/ArticlesSection.tsx
import { ArrowRight, CalendarDays, FileText, Send } from 'lucide-react';
import Link from 'next/link';

const basePath = '/journal/the-national-medical-journal-of-india/pages';

export default function ArticlesSection() {
  return (
    <section className="journal-section bg-[#fffdf9]">
      <div className="journal-container">
        <p className="journal-kicker">Current Issue Announcement</p>
        <h2 className="journal-heading mb-7">Volume 1 | Issue 1 | January 2025</h2>

        <div className="grid gap-5 lg:grid-cols-3">
          <article className="border border-[#b8ccd9] bg-[#f5f9fc] p-7 lg:col-span-2">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#dceaf4] text-[#145b8f]">
                <FileText className="h-6 w-6" />
              </span>
              <div>
                <h3 className="journal-serif text-2xl font-bold text-[#2f2925]">
                  Now Available Online
                </h3>
                <p className="mt-3 leading-8 text-[#574e48]">
                  Access full articles with DOI from IJMAR&apos;s first issue.
                </p>
                <Link href={`${basePath}/Current`} className="journal-link mt-5 inline-flex items-center gap-2 font-bold">
                  View current issue <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          <article className="border border-[#b8ccd9] bg-[#fffdf9] p-7">
            <div className="flex items-start gap-4">
              <CalendarDays className="mt-1 h-6 w-6 shrink-0 text-[#145b8f]" />
              <div>
                <h3 className="font-bold text-[#2f2925]">Submissions Open</h3>
                <p className="mt-2 leading-7 text-[#574e48]">
                  Volume 1 | Issue 2 (April 2025)
                </p>
                <p className="mt-3 text-sm font-bold text-[#104f7c]">
                  Submit before: 15 March 2025
                </p>
              </div>
            </div>
          </article>
        </div>

        <div className="mt-9">
          <Link href={`${basePath}/Submit`} className="journal-button journal-button-secondary">
            Submit your manuscript <Send className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
