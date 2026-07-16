import Link from 'next/link';

const columns = [
  {
    title: 'For authors',
    links: ['Author guidelines', 'Submit manuscript', 'Publication ethics', 'Open access policy'],
  },
  {
    title: 'For editors',
    links: ['Editorial board', 'Peer review policy', 'COPE compliance'],
  },
  {
    title: 'For reviewers',
    links: ['Reviewer guidelines', 'Reviewer recognition'],
  },
];

export default function JournalFooter() {
  return (
    <footer className="bg-[#0b3b60] py-12 text-white">
      <div className="journal-container">
        <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-[1.1fr_2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">Journal information</p>
            <h2 className="journal-serif mt-3 text-2xl font-bold">International Journal of Multidisciplinary Academic Review (IJMAR)</h2>
            <div className="mt-4 space-y-2 text-sm text-white/70">
              <p><strong className="text-white">ISSN (Online):</strong> XXXX-XXXX</p>
              <p><strong className="text-white">ISSN (Print):</strong> XXXX-XXXX</p>
              <p><strong className="text-white">Email:</strong> editor@ijmar.org | submissions@ijmar.org</p>
              <p><strong className="text-white">Website:</strong> www.ijmar.org</p>
              <p><strong className="text-white">Published Quarterly:</strong> January | April | July | October</p>
            </div>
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
          © 2025 IJMAR. All Rights Reserved. Creative Commons CC BY 4.0 License.
          Designed &amp; Maintained by IJMAR Editorial Office, India.
        </p>
      </div>
    </footer>
  );
}
