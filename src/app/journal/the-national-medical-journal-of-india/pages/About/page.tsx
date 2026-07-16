import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';

const missionItems = [
  'To publish peer-reviewed, original, and impactful research across multiple academic disciplines.',
  'To provide a fair, transparent, rigorous, and ethical peer-review process to all submitted manuscripts.',
  'To ensure open and unrestricted access to published research for the global academic community.',
  'To uphold the highest standards of publication ethics in accordance with COPE guidelines.',
  'To support emerging and established researchers in disseminating their scholarly contributions.',
  'To build an international network of expert reviewers, editorial board members, and research contributors.',
  'To achieve recognition in leading indexing databases including Scopus, Web of Science, and UGC CARE.',
];

const objectiveItems = [
  'To provide a credible, peer-reviewed publishing venue for multidisciplinary academic research.',
  'To promote interdisciplinary research that addresses real-world academic, scientific, and social challenges.',
  'To maintain COPE-compliant ethical standards in all editorial and publication activities.',
  'To ensure zero-plagiarism publishing through mandatory similarity index screening.',
  'To achieve broad international readership through open access publishing model.',
  'To foster academic excellence by providing constructive peer review feedback.',
  'To support researchers in developing nations by offering fee waiver programs.',
  'To contribute to the advancement of global knowledge in all academic disciplines.',
];

const philosophyItems = [
  'Academic excellence and originality as the primary acceptance criteria',
  'Strict confidentiality of reviewer and author identities during peer review',
  'Constructive and actionable feedback to authors from reviewers',
  'Zero tolerance for plagiarism, data manipulation, and unethical authorship practices',
  'Timely communication and transparency at every stage of the editorial process',
  'Commitment to continuous improvement of journal quality and scope',
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">
          About IJMAR
        </h1>
        <p className="mt-3 text-xl text-gray-600">
          International Journal of Multidisciplinary Academic Review
        </p>

        <section className="mt-12 space-y-6 text-lg leading-8 text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900">Detailed Journal Overview</h2>
          <p>
            The International Journal of Multidisciplinary Academic Review (IJMAR) is a
            distinguished, double-blind peer-reviewed, open-access scholarly journal published
            quarterly from India. Established with the noble objective of bridging academic
            disciplines and fostering interdisciplinary dialogue, IJMAR serves as a globally
            accessible platform for researchers, scientists, academicians, industry professionals,
            and postgraduate scholars across the world.
          </p>
          <p>
            IJMAR welcomes original research papers, comprehensive review articles, systematic
            literature reviews, case studies, short communications, book reviews, and
            methodological papers from a wide spectrum of academic and professional disciplines.
            By maintaining rigorous editorial standards and adhering to internationally recognized
            publication ethics, IJMAR aspires to become a globally recognized journal indexed in
            prominent databases such as Scopus and Web of Science.
          </p>
        </section>

        <section className="mt-12 rounded-xl border-l-4 border-blue-700 bg-blue-50 p-6">
          <h2 className="text-3xl font-bold text-gray-900">Vision</h2>
          <p className="mt-4 text-lg leading-8 text-gray-700">
            To be a globally recognized, internationally trusted, and academically influential
            multidisciplinary journal that advances the frontiers of knowledge through
            high-quality peer-reviewed research, fosters cross-disciplinary collaboration, and
            contributes meaningfully to the academic, scientific, and socio-economic development
            of society.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">Mission</h2>
          <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-8 text-gray-700">
            {missionItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">Objectives</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-6 text-lg leading-8 text-gray-700">
            {objectiveItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>

        <section className="mt-12 space-y-6 text-lg leading-8 text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900">Journal History</h2>
          <p>
            IJMAR was established with a clear vision: to create a credible, peer-reviewed,
            open-access academic journal that serves as a unified platform for multidisciplinary
            research from India and the world. Recognizing the growing need for quality
            interdisciplinary scholarly publication, the founding editorial team assembled a
            diverse group of subject-matter experts, academics, and researchers committed to
            upholding the highest standards of scholarly publishing.
          </p>
          <p>
            Since its inception, IJMAR has grown steadily in terms of manuscript submissions,
            international authorship, geographic coverage, and indexing recognition. The journal
            is now published four times a year, covering more than 25 academic disciplines, and
            receives submissions from researchers across Asia, Africa, Europe, North America, and
            the Middle East.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold text-gray-900">Editorial Philosophy</h2>
          <p className="mt-5 text-lg leading-8 text-gray-700">
            IJMAR operates on the principle that academic publishing must be fair, transparent,
            ethical, and accessible. The editorial team is committed to treating every submission
            with equal rigor and respect, irrespective of the author&apos;s institution, country, or
            career stage. Our editorial process is guided by the following core principles:
          </p>
          <ul className="mt-5 grid gap-3 text-lg leading-8 text-gray-700 sm:grid-cols-2">
            {philosophyItems.map((item) => (
              <li key={item} className="rounded-lg bg-gray-50 p-4">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 space-y-6 text-lg leading-8 text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900">Publishing Model</h2>
          <p>
            IJMAR follows the Gold Open Access publishing model, wherein all published articles
            are made freely available online immediately upon publication under the Creative
            Commons Attribution 4.0 International (CC BY 4.0) license. This model ensures maximum
            visibility, readership, and academic impact for every published article. The journal
            is supported financially through modest Article Processing Charges (APC) collected
            from authors upon acceptance.
          </p>
        </section>

        <section className="mt-12 space-y-6 text-lg leading-8 text-gray-700">
          <h2 className="text-3xl font-bold text-gray-900">Peer Review Policy Overview</h2>
          <p>
            All manuscripts submitted to IJMAR undergo a mandatory double-blind peer review
            process, wherein the identities of both the author(s) and the reviewer(s) remain
            anonymous to each other throughout the review process. This approach eliminates bias,
            ensures objectivity, and upholds academic integrity. Manuscripts are reviewed by at
            least two independent subject-matter expert reviewers, and editorial decisions are made
            based solely on the academic merit, originality, and scholarly contribution of the
            submitted work.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
