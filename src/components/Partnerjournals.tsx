import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PartnerJournalsSection() {
  return (
    <section className="journal-section bg-[#edf5fa]">
      <div className="journal-container">
        <p className="journal-kicker">Our network</p>
        <h2 className="journal-heading">Partner journals</h2>
        <div className="mt-8 grid overflow-hidden border border-[#b8ccd9] bg-[#fffdf9] md:grid-cols-[230px_minmax(0,1fr)]">
          <div className="flex items-center justify-center bg-[#dceaf4] p-8">
            <span className="journal-serif text-4xl font-bold text-[#145b8f]">IJMAR</span>
          </div>
          <div className="p-7 sm:p-10">
            <p className="journal-kicker">Open access · 26.5 CiteScore</p>
            <h3 className="journal-serif mt-2 text-2xl font-bold">The National Medical Journal of India</h3>
            <p className="mt-5 max-w-3xl leading-8 text-[#574e48]">
              A companion title to the{' '}
              <Link href="https://nmji.in/" target="_blank" rel="noopener noreferrer" className="journal-link font-bold">
                The National Medical Journal of India
              </Link>
              , dedicated to advancing empirical evidence-based research through rigorous data-driven approaches.
            </p>
            <Link href="#" className="journal-link mt-6 inline-flex items-center gap-2 font-bold">
              View full aims &amp; scope <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
