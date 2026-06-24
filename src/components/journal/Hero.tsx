import { ArrowRight, Check, Info } from 'lucide-react';
import Link from 'next/link';

const basePath = '/journal/the-national-medical-journal-of-india/pages';

export default function JournalHero() {
  return (
    <main>
      <section className="relative overflow-hidden bg-[#edf5fa]">
        <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(120deg,transparent_40%,rgba(20,91,143,.12)),radial-gradient(circle_at_80%_20%,rgba(20,91,143,.22),transparent_27rem)]" />
        <div className="journal-container relative grid gap-10 py-12 md:grid-cols-[minmax(0,1fr)_250px] md:items-center md:py-16">
          <div className="max-w-3xl">
            <p className="journal-kicker">Established research journal</p>
            <h1 className="journal-serif mt-3 text-4xl font-bold leading-[1.05] text-[#2f2925] sm:text-5xl lg:text-6xl">
              The National Medical Journal of India
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#574e48]">
              Exploring new possibilities in knowledge, culture and management within the broader context of organizations and their impact on society.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-y border-[#b8ccd9] py-4 text-sm font-bold">
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-[#145b8f]" /> Supports open access</span>
              <span><strong className="text-[#145b8f]">54.9</strong> CiteScore</span>
              <span><strong className="text-[#145b8f]">27.0</strong> Impact Factor</span>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={`${basePath}/Submit`} className="journal-button">
                Submit your article <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={`${basePath}/Scope/author-guidelines`} className="journal-button journal-button-secondary">
                Guide for authors
              </Link>
            </div>
          </div>

          <div className="mx-auto hidden md:block">
            <div className="grid h-64 w-56 place-items-center rounded-2xl border border-[#b8ccd9] bg-white p-6 text-center shadow-[0_18px_45px_rgba(8,45,72,.18)]">
              <div>
                <p className="journal-serif text-5xl font-bold text-[#145b8f]">IJMAR</p>
                <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-[#0d4169]">
                  Academic Review
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="journal-section bg-[#fffdf9]">
        <div className="journal-container grid gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(270px,.75fr)]">
          <div>
            <p className="journal-kicker">Journal overview</p>
            <h2 className="journal-heading">About the journal</h2>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-8 text-[#574e48]">
              <p>
                The Journal of Engineering (JOE) is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.
              </p>
              <p>The journal focuses on:</p>
              <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
                {[
                  'Design and management of information technologies and systems',
                  'Strategic integration of IT in business and organizations',
                  'Digital innovation, artificial intelligence and emerging technologies',
                  'Initiatives that enhance decision-making and business intelligence',
                  'The impact and value of information systems on society',
                  'Ethical, social and policy issues arising in the digital era',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 border-t border-[#d7e4ec] pt-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#145b8f]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                By covering this broad spectrum of topics, NMJI provides a comprehensive forum for theoretical advances and practical insights.
              </p>
              <Link href={`${basePath}/About`} className="journal-link inline-flex items-center gap-2 font-bold">
                View full aims &amp; scope <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <aside className="border-l-4 border-[#145b8f] bg-[#edf5fa] p-7">
            <p className="journal-kicker">Publishing</p>
            <h2 className="journal-serif mt-2 text-2xl font-bold">Article publishing options</h2>
            <h3 className="mt-7 font-bold">Open Access</h3>
            <p className="mt-2 leading-7 text-[#574e48]">
              Article Publishing Charge (APC): <strong className="text-[#2f2925]">USD 3,990</strong> (excluding taxes).
            </p>
            <p className="mt-3 text-sm leading-6 text-[#706861]">The amount you pay may be reduced during submission if applicable.</p>
            <Link href={`${basePath}/Openaccess`} className="journal-link mt-5 inline-flex font-bold">Review open access policy</Link>
          </aside>
        </div>
      </section>

      <section className="border-y border-[#b8ccd9] bg-[#104f7c] text-white">
        <div className="journal-container grid grid-cols-2 md:grid-cols-5">
          {[
            ['2 days', 'Submission to first decision'],
            ['66 days', 'Decision after review'],
            ['228 days', 'Submission to acceptance'],
            ['9 days', 'Acceptance to publication'],
          ].map(([value, label]) => (
            <div key={label} className="border-white/15 px-4 py-7 text-center md:border-r">
              <div className="journal-serif flex items-center justify-center gap-2 text-2xl font-bold">
                {value}<Info className="h-3.5 w-3.5 text-white/60" />
              </div>
              <p className="mt-1 text-xs leading-5 text-white/70">{label}</p>
            </div>
          ))}
          <div className="col-span-2 flex items-center justify-center border-t border-white/15 p-5 md:col-span-1 md:border-t-0">
            <Link href={`${basePath}/Insights`} className="border border-white/45 px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#104f7c]">
              All insights
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
