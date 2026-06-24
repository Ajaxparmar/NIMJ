const journalHighlights = [
  ['Journal Name', 'International Journal of Multidisciplinary Academic Review (IJMAR)'],
  ['Journal Type', 'International Peer-Reviewed Multidisciplinary Open Access Journal'],
  ['ISSN (Online)', 'XXXX-XXXX'],
  ['ISSN (Print)', 'XXXX-XXXX'],
  ['Publication Frequency', 'Quarterly — January | April | July | October'],
  ['Country of Publication', 'India'],
  ['Review Process', 'Double-Blind Peer Review'],
  ['Access Type', 'Open Access (No Subscription Required)'],
  ['Language', 'English'],
  ['DOI', 'Assigned to Every Published Article via Crossref'],
  ['Publication Ethics', 'COPE Compliant'],
  ['Plagiarism Check', 'Mandatory — iThenticate / Turnitin'],
  ['Target Indexing', 'Scopus | Web of Science | UGC CARE | PubMed'],
];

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

const statistics = [
  ['500+', 'Articles Published'],
  ['30+', 'Countries Represented'],
  ['200+', 'Expert Reviewers'],
  ['25+', 'Disciplines Covered'],
  ['4 Issues', 'Per Year'],
  ['72 hrs', 'Avg. Initial Response'],
  ['4–6 Weeks', 'Review Timeline'],
  ['100%', 'Open Access'],
];

const indexingServices = [
  'Google Scholar',
  'Crossref (DOI Provider)',
  'ROAD — Directory of Open Access Scholarly Resources (ISSN International Centre)',
  'OpenAIRE',
  'ResearchBib',
  'DRJI — Directory of Research Journals Indexing',
  'CiteFactor',
  'Dimensions',
  'Semantic Scholar',
  'BASE — Bielefeld Academic Search Engine',
  'Target: Scopus | Web of Science | UGC CARE (In Progress)',
];

export default function JournalHomePage() {
  return (
    <main className="min-h-screen bg-[#f5f9fc] py-10 text-[#26323a]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <section className="overflow-hidden rounded-2xl border border-[#b8ccd9] bg-white shadow-sm">
          <div className="border-b border-[#b8ccd9] bg-[#0d4169] px-6 py-4">
            <h1 className="journal-serif text-2xl font-bold text-white">Journal Highlights</h1>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <tbody>
                {journalHighlights.map(([label, value]) => (
                  <tr key={label} className="border-b border-[#cddbe5] last:border-b-0">
                    <th className="w-64 bg-[#223f6d] px-4 py-3 font-bold text-white">
                      {label}
                    </th>
                    <td className="bg-[#f2f6fb] px-4 py-3 text-[#26323a]">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <p className="journal-kicker">Welcome to IJMAR</p>
          <div className="mt-4 border-t border-[#145b8f] pt-6">
            <h2 className="text-center text-xl font-bold text-[#b8871d]">
              &quot;Where Research Meets Recognition&quot;
            </h2>

            <div className="mt-6 space-y-5 leading-8 text-[#26323a]">
              <p>
                Welcome to the International Journal of Multidisciplinary Academic Review
                (IJMAR) — a premier, internationally recognized, double-blind peer-reviewed,
                open-access journal dedicated to fostering cutting-edge research across a broad
                spectrum of academic disciplines.
              </p>
              <p>
                Published quarterly from India, IJMAR serves as a trusted platform for
                researchers, academicians, scientists, industry professionals, and scholars from
                around the world to share their original contributions, insights, and innovations
                with the global academic community.
              </p>
              <p>
                At IJMAR, we are committed to maintaining the highest standards of academic
                integrity, scientific rigor, and editorial excellence. Our journal upholds the
                principles set forth by the Committee on Publication Ethics (COPE) and follows
                internationally accepted publishing standards, making it a credible, respected,
                and authoritative resource in the landscape of scholarly publishing.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">
            Aims &amp; Scope — Overview
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR publishes original research articles, review papers, short communications,
            case studies, book reviews, and scholarly articles spanning more than 25+ academic
            disciplines including Engineering, Computer Science, Artificial Intelligence,
            Management, Agriculture, Medical Science, Pharmacy, Social Sciences, Law,
            Humanities, Environmental Science, Mathematics, Data Science, Education, Nursing,
            Public Health, Psychology, Architecture, Journalism, and Sustainability Studies.
          </p>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">
            Why Publish with IJMAR?
          </h2>
          <ul className="mt-5 grid gap-3 text-[#26323a] sm:grid-cols-2">
            {publishReasons.map((reason) => (
              <li key={reason} className="flex gap-3 leading-7">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-[#b8ccd9] bg-white shadow-sm">
          <div className="border-b border-[#b8ccd9] bg-[#edf5fa] px-6 py-4">
            <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">
              Current Issue Announcement
            </h2>
          </div>
          <div className="space-y-2 bg-[#f2f6fb] p-6 text-[#082b57]">
            <p>Volume 1 | Issue 1 | January 2025</p>
            <p>Now Available Online — Access Full Articles with DOI</p>
            <p>Submissions for Volume 1 | Issue 2 (April 2025) are Open</p>
            <p>Submit your manuscript before: 15 March 2025</p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">
            Open Access Statement
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR is a fully Open Access Journal. All published articles are freely available
            online immediately upon publication without any subscription, registration, or
            payment barriers. We believe that free and unrestricted access to peer-reviewed
            research accelerates scientific progress, enhances collaboration, and democratizes
            knowledge across the globe. Our open access model is supported by modest Article
            Processing Charges (APC) paid by authors or their institutions.
          </p>

          <h2 className="journal-serif mt-8 text-2xl font-bold text-[#145b8f]">
            Publication Ethics Summary
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR strictly adheres to the ethical standards established by the Committee on
            Publication Ethics (COPE). The journal maintains a zero-tolerance policy toward
            plagiarism, data fabrication, duplicate publication, and authorship misconduct. All
            manuscripts are subjected to rigorous ethical screening and similarity index checks
            prior to peer review. Our editorial board ensures impartiality, transparency, and
            accountability at every stage of the publication process.
          </p>
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-[#145b8f] bg-white shadow-sm">
          <div className="bg-[#0d4169] px-6 py-4">
            <h2 className="journal-serif text-2xl font-bold text-white">Journal Statistics</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {statistics.map(([value, label]) => (
              <div key={label} className="border-b border-r border-[#3d6f9b] bg-[#223f6d] p-6 text-center text-white last:border-r-0">
                <p className="text-4xl font-black text-[#e2aa32]">{value}</p>
                <p className="mt-2 text-xs font-bold">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">
            Indexing &amp; Abstracting
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR is currently indexed and abstracted in leading academic databases and
            repositories. The journal is actively working towards achieving indexing in Scopus,
            Web of Science (WoS/ESCI), and UGC CARE List, which remain primary goals of the
            editorial team.
          </p>
          <ul className="mt-5 grid gap-2 text-[#26323a] sm:grid-cols-2">
            {indexingServices.map((service) => (
              <li key={service} className="flex gap-3">
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-8 rounded-2xl border border-[#b8ccd9] bg-[#f2f6fb] p-6 text-sm leading-7 text-[#082b57] shadow-sm">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Footer Content</h2>
          <div className="mt-4">
            <p>International Journal of Multidisciplinary Academic Review (IJMAR)</p>
            <p>ISSN (Online): XXXX-XXXX | ISSN (Print): XXXX-XXXX</p>
            <p>Email: editor@ijmar.org | submissions@ijmar.org</p>
            <p>Website: www.ijmar.org</p>
            <p>Published Quarterly: January | April | July | October</p>
            <p>© 2025 IJMAR. All Rights Reserved. Creative Commons CC BY 4.0 License.</p>
            <p>Designed &amp; Maintained by IJMAR Editorial Office, India</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
