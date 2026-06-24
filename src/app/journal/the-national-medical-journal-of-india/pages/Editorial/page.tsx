import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';

const associateEditors = [
  ['Dr. [Name]', 'Engineering & Technology | [University], India'],
  ['Dr. [Name]', 'Computer Science & AI | [University], India'],
  ['Dr. [Name]', 'Management & Commerce | [University], India'],
  ['Dr. [Name]', 'Medical Sciences | [University], India'],
  ['Dr. [Name]', 'Social Sciences & Humanities | [University], India'],
  ['Dr. [Name]', 'Agriculture & Environmental Science | [University], India'],
  ['Dr. [Name]', 'Education & Psychology | [University], India'],
  ['Dr. [Name]', 'Law & Political Science | [University], India'],
];

const advisoryBoard = [
  ['Prof. [Name]', 'University of [Name], United States of America'],
];

function InfoCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 border border-[#b8ccd9] bg-[#f2f6fb] p-5 leading-7 text-[#082b57]">
      {children}
    </div>
  );
}

function EditorialTable({ rows }: { rows: string[][] }) {
  return (
    <div className="mt-4 overflow-hidden border border-[#b8ccd9]">
      {rows.map(([name, detail]) => (
        <div key={`${name}-${detail}`} className="grid border-b border-[#cddbe5] last:border-b-0 sm:grid-cols-[220px_minmax(0,1fr)]">
          <div className="bg-[#223f6d] px-4 py-3 text-sm font-bold text-white">{name}</div>
          <div className="bg-[#f2f6fb] px-4 py-3 text-sm text-[#26323a]">{detail}</div>
        </div>
      ))}
    </div>
  );
}

export default function EditorialBoard() {
  return (
    <div className="journal-page min-h-screen">
      <Header />

      <main className="journal-container py-10">
        <section className="rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Editorial Board</h1>

          <div className="mt-5 border-t border-[#145b8f] pt-6">
            <h2 className="text-xl font-bold text-[#0d4169]">Editor-in-Chief</h2>
            <InfoCard>
              <p>Prof. [Name to be Assigned]</p>
              <p>Ph.D. | Professor & Head of Department</p>
              <p>Department of [Subject], [University Name], [City], India</p>
              <p>Research Areas: [Primary Discipline], Interdisciplinary Research</p>
              <p>ORCID: 0000-0000-0000-0000 | Email: editor-in-chief@ijmar.org</p>
            </InfoCard>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-[#0d4169]">Managing Editor</h2>
            <InfoCard>
              <p>Dr. [Name to be Assigned]</p>
              <p>Ph.D. | Associate Professor</p>
              <p>Department of [Subject], [University/Institution], India</p>
              <p>Research Areas: Academic Publishing, Research Methodology</p>
              <p>Email: managing.editor@ijmar.org</p>
            </InfoCard>
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-[#0d4169]">Associate Editors</h2>
            <p className="mt-3 leading-8 text-[#26323a]">
              The following scholars serve as Associate Editors for their respective subject
              domains. Each Associate Editor oversees the peer review process for manuscripts
              submitted within their area of expertise.
            </p>
            <EditorialTable rows={associateEditors} />
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-bold text-[#0d4169]">International Advisory Board</h2>
            <p className="mt-3 leading-8 text-[#26323a]">
              IJMAR is guided by a distinguished International Advisory Board comprising eminent
              scholars and researchers from leading global institutions.
            </p>
            <EditorialTable rows={advisoryBoard} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
