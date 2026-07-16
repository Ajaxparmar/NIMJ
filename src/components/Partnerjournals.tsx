import { BadgeCheck, LockOpen } from 'lucide-react';

export default function PartnerJournalsSection() {
  return (
    <section className="journal-section bg-[#edf5fa]">
      <div className="journal-container">
        <p className="journal-kicker">Publishing standards</p>
        <h2 className="journal-heading">Open Access &amp; Publication Ethics</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="border border-[#b8ccd9] bg-[#fffdf9] p-7">
            <LockOpen className="h-8 w-8 text-[#145b8f]" />
            <h3 className="journal-serif mt-4 text-2xl font-bold">Open Access Statement</h3>
            <p className="mt-4 leading-8 text-[#574e48]">
              IJMAR is a fully Open Access journal. All published articles are freely available
              online immediately upon publication without any subscription, registration, or
              paywall barriers. We believe that free and unrestricted access to peer-reviewed
              research accelerates scientific progress, enhances collaboration, and democratizes
              knowledge across the globe. Our open access model is supported by modest Article
              Processing Charges (APC) paid by authors or their institutions.
            </p>
          </article>

          <article className="border border-[#b8ccd9] bg-[#fffdf9] p-7">
            <BadgeCheck className="h-8 w-8 text-[#145b8f]" />
            <h3 className="journal-serif mt-4 text-2xl font-bold">Publication Ethics Summary</h3>
            <p className="mt-4 leading-8 text-[#574e48]">
              IJMAR strictly adheres to the ethical standards established by the Committee on
              Publication Ethics (COPE). The journal maintains a zero-tolerance policy toward
              plagiarism, data fabrication, duplicate publication, and authorship misconduct. All
              manuscripts are subjected to rigorous ethical screening and similarity index checks
              prior to peer review. Our editorial board ensures impartiality, transparency, and
              accountability at every stage of the publication process.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
