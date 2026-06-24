import Link from 'next/link';

const columns = [
  {
    title: 'For authors',
    links: ['Resources for authors', 'Track your accepted paper', 'Journal Finder', 'Researcher Academy', 'Rights and permissions'],
  },
  {
    title: 'For editors',
    links: ['Resources for editors', 'Publishing Ethics Resource Kit', 'Guest editors'],
  },
  {
    title: 'For reviewers',
    links: ['Resources for reviewers', 'Reviewer recognition'],
  },
];

export default function JournalFooter() {
  return (
    <footer className="bg-[#0b3b60] py-12 text-white">
      <div className="journal-container">
        <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-[1.1fr_2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">Journal information</p>
            <h2 className="journal-serif mt-3 text-2xl font-bold">The National Medical Journal of India</h2>
            <p className="mt-4 text-sm text-white/70"><strong className="text-white">ISSN:</strong> 0268-4012</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="journal-serif text-lg font-bold">{column.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/70">
                  {column.links.map((link) => (
                    <li key={link}><Link href="/" className="hover:text-white">{link} →</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="pt-7 text-xs leading-6 text-white/55">
          Copyright © 2026 Elsevier Ltd. All rights reserved, including those for text and data mining, AI training, and similar technologies.
        </p>
      </div>
    </footer>
  );
}
