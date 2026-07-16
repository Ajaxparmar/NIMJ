import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const publishReasons = [
  'Rigorous double-blind peer review ensuring quality and credibility',
  'Fast and transparent editorial process with timely author communication',
  'DOI assigned to every published article via Crossref',
  'Open access — freely accessible to readers worldwide at no cost',
  'Indexed in Google Scholar, Crossref, ROAD, ResearchBib, Dimensions, and more',
  'Dedicated to achieving Scopus and Web of Science indexing',
  'COPE-compliant publication ethics and editorial standards',
  'Plagiarism-free publication with mandatory similarity checks',
  'Certificate of publication provided to all authors',
  'Wide international readership across 50+ countries',
  'Affordable Article Processing Charges (APC) with waiver options',
  'Prompt author support and editorial assistance',
];

export default function MoreFromJournal() {
  return (
    <section className="journal-section bg-[#f5f9fc]">
      <div className="journal-container">
        <p className="journal-kicker">Author benefits</p>
        <h2 className="journal-heading max-w-3xl">Why Publish with IJMAR?</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {publishReasons.map((reason) => (
            <div key={reason} className="flex gap-3 border border-[#d7e4ec] bg-[#fffdf9] p-4 leading-7">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#145b8f]" />
              <span>{reason}</span>
            </div>
          ))}
        </div>

        <Link href="/journal/the-national-medical-journal-of-india/pages/Submit" className="journal-button mt-9 inline-flex">
          Start submission <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
