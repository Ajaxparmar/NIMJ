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
  ['Google Scholar', 'Freely accessible academic search engine indexing all IJMAR articles'],
  ['Crossref', 'DOI registration and citation tracking for all published articles'],
  ['ROAD', 'ISSN International Centre’s Directory of Open Access Scholarly Resources'],
  ['OpenAlex', 'Open and comprehensive scholarly research graph platform'],
  ['ResearchBib', 'Academic journal indexing and research resource database'],
  ['DRJI', 'Directory of Research Journals Indexing — global journal registry'],
  ['CiteFactor', 'International scientific publishing indexing and citation service'],
  ['Dimensions', 'Linked research data platform covering grants, publications & patents'],
  ['Semantic Scholar', 'AI-powered academic search and discovery engine (Allen Institute)'],
  ['BASE', 'Bielefeld Academic Search Engine — one of the world’s largest OA search engines'],
  ['WorldCat', 'Global library catalog covering academic resources worldwide'],
];

const targetIndexing = [
  'Scopus (Elsevier) — Application in preparation',
  'Web of Science / Emerging Sources Citation Index (ESCI) — Application in preparation',
  'UGC CARE List (India) — Application submitted / under consideration',
  'PubMed Central (PMC) — For health sciences articles',
  'DOAJ (Directory of Open Access Journals) — Application under process',
  'EBSCOhost — Academic database for library subscriptions',
];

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
  'Academic excellence and originality are the primary acceptance criteria',
  'Strict confidentiality of reviewer and author identities during peer review',
  'Constructive and actionable feedback to authors from reviewers',
  'Zero tolerance for plagiarism, data manipulation, and unethical authorship practices',
  'Timely communication and transparency at every stage of the editorial process',
  'Commitment to continuous improvement of journal quality and scope',
];

const scopeDomains = [
  {
    title: '1. Engineering & Technology',
    items: [
      'Civil, Mechanical, Electrical, Electronics & Communication Engineering',
      'Chemical Engineering, Industrial Engineering, Structural Engineering',
      'Robotics, Automation, Control Systems, Mechatronics',
      'Renewable Energy, Power Systems, Smart Grid Technology',
      'Nanotechnology, Materials Science, Manufacturing Engineering',
      'Transportation Engineering, Geotechnical Engineering',
    ],
  },
  {
    title: '2. Computer Science & Information Technology',
    items: [
      'Algorithms, Data Structures, Theoretical Computer Science',
      'Software Engineering, System Architecture, Cloud Computing',
      'Cybersecurity, Network Security, Cryptography',
      'Human-Computer Interaction, Usability Engineering',
      'Distributed Systems, Operating Systems, Embedded Computing',
      'Internet of Things (IoT), Edge Computing, Quantum Computing',
    ],
  },
  {
    title: '3. Artificial Intelligence & Data Science',
    items: [
      'Machine Learning, Deep Learning, Neural Networks',
      'Natural Language Processing (NLP), Computer Vision',
      'Generative AI, Large Language Models (LLMs)',
      'Big Data Analytics, Predictive Modelling, Data Mining',
      'AI Ethics, Explainable AI (XAI), Responsible AI',
      'Bioinformatics, Computational Biology, Health Informatics',
    ],
  },
  {
    title: '4. Management & Business Studies',
    items: [
      'Strategic Management, Organizational Behavior, Leadership',
      'Human Resource Management, Industrial Relations',
      'Marketing Management, Consumer Behavior, Brand Strategy',
      'Financial Management, Investment Analysis, Corporate Finance',
      'Supply Chain Management, Logistics, Operations Research',
      'Entrepreneurship, Innovation Management, Start-up Ecosystems',
    ],
  },
];

const manuscriptTypes = [
  'Original Research Articles (3,000–8,000 words)',
  'Review Articles / Systematic Literature Reviews (4,000–10,000 words)',
  'Case Studies (2,000–5,000 words)',
  'Short Communications / Technical Notes (1,000–3,500 words)',
  'Book Reviews (800–1,500 words)',
  'Letters to the Editor (500–800 words)',
  'Perspective / Commentary Articles (1,500–4,000 words)',
];

const abstractRequirements = [
  'Background/Objectives — State the purpose and context of the study',
  'Methods — Briefly describe the research design and methodology',
  'Results — Summarize the key findings',
  'Conclusions — State the main conclusions and implications',
  'Note: Do not include references, tables, or figures in the abstract.',
];

const peerReviewStages = [
  {
    title: 'Stage 1: Manuscript Submission & Acknowledgement',
    body: 'Authors submit manuscripts through the online submission portal or via email to submissions@ijmar.org. Upon receipt, the editorial office acknowledges the submission within 48–72 working hours and assigns a unique manuscript reference number for tracking purposes.',
  },
  {
    title: 'Stage 2: Editorial Desk Screening',
    body: 'The Editor-in-Chief or Managing Editor performs an initial screening to assess compliance with IJMAR Author Guidelines and formatting requirements, suitability of the topic within the journal scope, linguistic quality and clarity of English language, similarity index, and completeness of the submission. Manuscripts failing the desk screening are returned to authors with reasons within 5–7 working days.',
  },
  {
    title: 'Stage 3: Anti-Plagiarism Check',
    body: 'All manuscripts that pass desk screening are subjected to a mandatory similarity check using iThenticate or Turnitin software. A similarity index of more than 15%, excluding references, bibliography, and quoted text, will result in rejection or return to authors for substantial revision before peer review consideration.',
  },
  {
    title: 'Stage 4: Reviewer Assignment',
    body: 'The Editor-in-Chief assigns the manuscript to a Section Editor or Associate Editor with relevant subject-matter expertise. The assigned editor identifies and invites a minimum of two independent, qualified peer reviewers from the international reviewer panel. Reviewers are selected based on relevant expertise, absence of conflicts of interest, geographic and institutional diversity, availability, and willingness to complete the review within the stipulated timeline.',
  },
  {
    title: 'Stage 5: Double-Blind Review',
    body: 'IJMAR employs strict double-blind peer review: the identities of both authors and reviewers are concealed from each other throughout the review process. Reviewers assess manuscripts based on originality and novelty of the research contribution, methodological soundness, clarity, relevance, ethical compliance, and scholarly value.',
  },
];

const authorDuties = [
  'Originality: Authors must ensure that submitted manuscripts are original and have not been published elsewhere, in whole or in part, in any language.',
  'Accuracy: Authors must present accurate, verifiable data and results. Fabrication, falsification, and selective reporting of data are serious ethical violations.',
  'Proper Attribution: All data, ideas, text, and images borrowed from other sources must be properly cited. Plagiarism in any form is strictly prohibited.',
  'Authorship: Only individuals who have made substantial intellectual contributions to the manuscript should be listed as authors. Ghost authorship and gift authorship are unethical.',
  'Concurrent Submissions: Submitting the same manuscript to more than one journal simultaneously is unethical and grounds for immediate rejection.',
  'Disclosure: Authors must disclose all funding sources, conflicts of interest, and any other relevant affiliations.',
  'Ethical Approval: Research involving human subjects, animals, or sensitive data must have appropriate ethical committee approval, and this must be declared in the manuscript.',
  'Errors: If an author discovers a significant error in a published paper, they must promptly notify the editor and cooperate in the correction or retraction process.',
];

const reviewerDuties = [
  'Confidentiality: Reviewers must treat all submitted manuscripts as confidential documents. Manuscripts must not be shared or discussed with unauthorized individuals.',
  'Objectivity: Reviews must be conducted objectively and fairly, based solely on academic merit of the manuscript. Personal criticism of authors is unacceptable.',
  'Conflict of Interest: Reviewers must disclose any conflicts of interest and decline to review manuscripts where such conflicts exist.',
  'Timeliness: Reviewers must complete reviews within agreed timelines. If unable to do so, they must notify the editor promptly.',
  'Completeness: Reviewers should identify all relevant published work not cited in the manuscript and report any suspected plagiarism or ethical violations to the editor.',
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
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Editorial Board</h2>
          <div className="mt-4 border-t border-[#145b8f]" />
        </section>

        <section className="mt-12 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">About IJMAR</h2>

          <div className="mt-4 border-t border-[#145b8f] pt-6">
            <h3 className="text-xl font-bold text-[#0d4169]">Detailed Journal Overview</h3>
            <div className="mt-4 space-y-5 leading-8 text-[#26323a]">
              <p>
                The International Journal of Multidisciplinary Academic Review (IJMAR) is a
                distinguished, double-blind peer-reviewed, open-access scholarly journal
                published quarterly from India. Established with the noble objective of bridging
                academic disciplines and fostering interdisciplinary dialogue, IJMAR serves as a
                globally accessible platform for researchers, scientists, academicians, industry
                professionals, and postgraduate scholars across the world.
              </p>
              <p>
                IJMAR welcomes original research papers, comprehensive review articles,
                systematic literature reviews, case studies, short communications, book reviews,
                and methodological papers from a wide spectrum of academic and professional
                disciplines. By maintaining rigorous editorial standards and adhering to
                internationally recognized publication ethics, IJMAR aspires to become a globally
                recognized journal indexed in prominent databases such as Scopus and Web of
                Science.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-[#0d4169]">Vision</h3>
            <div className="mt-3 border-l-4 border-[#145b8f] bg-[#f2f6fb] p-5 leading-8 text-[#082b57]">
              To be a globally recognized, internationally trusted, and academically influential
              multidisciplinary journal that advances the frontiers of knowledge through
              high-quality peer-reviewed research, fosters cross-disciplinary collaboration, and
              contributes meaningfully to the academic, scientific, and socio-economic development
              of society.
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-[#0d4169]">Mission</h3>
            <ul className="mt-4 space-y-3 leading-7 text-[#26323a]">
              {missionItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold text-[#0d4169]">Objectives</h3>
            <ul className="mt-4 space-y-3 leading-7 text-[#26323a]">
              {objectiveItems.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Journal History</h2>
          <div className="mt-4 space-y-5 leading-8 text-[#26323a]">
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
              receives submissions from researchers across Asia, Africa, Europe, North America,
              and the Middle East.
            </p>
          </div>

          <h2 className="journal-serif mt-8 text-2xl font-bold text-[#145b8f]">
            Editorial Philosophy
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR operates on the principle that academic publishing must be fair, transparent,
            ethical, and accessible. The editorial team is committed to treating every submission
            with equal rigor and respect, irrespective of the author&apos;s institution, country, or
            career stage. Our editorial process is guided by the following core principles:
          </p>
          <ul className="mt-5 grid gap-3 text-[#26323a] sm:grid-cols-2">
            {philosophyItems.map((item) => (
              <li key={item} className="flex gap-3 leading-7">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="journal-serif mt-8 text-2xl font-bold text-[#145b8f]">
            Publishing Model
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR follows the Gold Open Access publishing model, wherein all published articles
            are made freely available online immediately upon publication under the Creative
            Commons Attribution 4.0 International (CC BY 4.0) license. This model ensures maximum
            visibility, readership, and academic impact for every published article. The journal is
            supported financially through modest Article Processing Charges (APC) collected from
            authors upon acceptance.
          </p>

          <h2 className="journal-serif mt-8 text-2xl font-bold text-[#145b8f]">
            Peer Review Policy Overview
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            All manuscripts submitted to IJMAR undergo a mandatory double-blind peer review
            process, wherein the identities of both the author(s) and the reviewer(s) remain
            anonymous to each other throughout the review process. This approach eliminates bias,
            ensures objectivity, and upholds academic integrity. Manuscripts are reviewed by at
            least two independent subject-matter experts, reviewers, and editorial decisions are
            made based solely on the academic merit, originality, and scholarly contribution of the
            submitted work.
          </p>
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
            Aims and Scope
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            The International Journal of Multidisciplinary Academic Review (IJMAR) publishes
            high-quality, peer-reviewed scholarly work across a wide range of academic
            disciplines. The journal actively encourages submissions that are interdisciplinary,
            innovative, and of relevance to the global academic and professional community. The
            following domains represent the primary, though not exhaustive, scope of the journal:
          </p>

          <div className="mt-7 grid gap-6 md:grid-cols-2">
            {scopeDomains.map((domain) => (
              <article key={domain.title} className="rounded-xl border border-[#b8ccd9] bg-[#f8fbfd] p-5">
                <h3 className="text-lg font-bold text-[#145b8f]">{domain.title}</h3>
                <ul className="mt-4 space-y-2 text-sm leading-6 text-[#26323a]">
                  {domain.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Author Guidelines</h2>

          <div className="mt-4 border-t border-[#145b8f] pt-6">
            <h3 className="text-xl font-bold text-[#0d4169]">1. General Instructions</h3>
            <p className="mt-3 leading-8 text-[#26323a]">
              Authors are requested to carefully read and adhere to the following guidelines
              before submitting manuscripts to IJMAR. Non-compliance with these guidelines may
              result in desk rejection without peer review. The journal accepts only original,
              unpublished manuscripts that are not under consideration by any other journal or
              publisher simultaneously.
            </p>
          </div>

          <div className="mt-7">
            <h3 className="text-xl font-bold text-[#0d4169]">2. Manuscript Types Accepted</h3>
            <ul className="mt-4 grid gap-3 text-[#26323a] sm:grid-cols-2">
              {manuscriptTypes.map((type) => (
                <li key={type} className="flex gap-3 leading-7">
                  <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                  <span>{type}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <h3 className="text-xl font-bold text-[#0d4169]">3. Manuscript Structure</h3>
            <div className="mt-4 space-y-5 leading-8 text-[#26323a]">
              <div>
                <h4 className="font-bold text-[#145b8f]">3.1 Title</h4>
                <p>
                  The title should be concise, informative, and reflect the core content of the
                  manuscript. It should not exceed 20 words. Avoid abbreviations and formulas in
                  the title.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#145b8f]">3.2 Author Information</h4>
                <p>
                  Provide full names of all authors, their institutional affiliations, city,
                  country, and email addresses. Clearly indicate the corresponding author with an
                  asterisk (*). Include ORCID iDs for all authors where available.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-[#145b8f]">3.3 Abstract</h4>
                <p>
                  The abstract must be structured and should not exceed 300 words. It must include
                  the following subsections:
                </p>
                <ul className="mt-3 space-y-2">
                  {abstractRequirements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#145b8f]">3.4 Keywords</h4>
                <p>
                  Provide 5–8 keywords relevant to the manuscript. Keywords should reflect the
                  main concepts, methodologies, and subject areas of the work. Separate each
                  keyword with a semicolon (;). Avoid using words already present in the title.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Peer Review Process</h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR operates a rigorous, ethical, and transparent double-blind peer review system.
            The peer review process is designed to ensure that only manuscripts of the highest
            academic quality, originality, and scholarly merit are accepted for publication. The
            complete review workflow is described below:
          </p>

          <div className="mt-7 space-y-6">
            {peerReviewStages.map((stage) => (
              <article key={stage.title} className="rounded-xl border border-[#b8ccd9] bg-[#f8fbfd] p-5">
                <h3 className="text-lg font-bold text-[#145b8f]">{stage.title}</h3>
                <p className="mt-3 leading-8 text-[#26323a]">{stage.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h2 className="journal-serif text-2xl font-bold text-[#145b8f]">Publication Ethics</h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR is committed to maintaining the highest standards of publication ethics and
            quality. All parties involved in the publishing process — authors, peer reviewers,
            editors, and the publisher — are expected to adhere to these standards. IJMAR fully
            adopts and follows the guidelines established by the Committee on Publication Ethics
            (COPE).
          </p>

          <div className="mt-7 grid gap-7 lg:grid-cols-2">
            <article className="rounded-xl border border-[#b8ccd9] bg-[#f8fbfd] p-5">
              <h3 className="text-lg font-bold text-[#145b8f]">1. Duties of Authors</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#26323a]">
                {authorDuties.map((duty) => (
                  <li key={duty} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                    <span>{duty}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-xl border border-[#b8ccd9] bg-[#f8fbfd] p-5">
              <h3 className="text-lg font-bold text-[#145b8f]">2. Duties of Peer Reviewers</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#26323a]">
                {reviewerDuties.map((duty) => (
                  <li key={duty} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                    <span>{duty}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="mt-7 rounded-xl border border-[#b8ccd9] bg-[#f8fbfd] p-5">
            <h3 className="text-lg font-bold text-[#145b8f]">3. Duties of Editors</h3>
            <p className="mt-3 leading-8 text-[#26323a]">
              Fair Review: Editors must ensure all submitted manuscripts receive a fair, unbiased,
              and objective review, regardless of the authors&apos; nationality, institution, or
              affiliation.
            </p>
          </article>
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
            Open Access Policy
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR is a fully Open Access (OA) journal committed to the principles of free and
            unrestricted access to scholarly knowledge. All articles published in IJMAR are
            immediately and permanently available online to all readers worldwide at no cost.
          </p>

          <h3 className="mt-8 text-xl font-bold text-[#0d4169]">Creative Commons License</h3>
          <div className="mt-4 border-l-4 border-[#145b8f] bg-[#f2f6fb] p-5 leading-7 text-[#082b57]">
            <p>
              All articles published in IJMAR are licensed under the Creative Commons Attribution
              4.0 International License (CC BY 4.0).
            </p>
            <p className="mt-3">
              This means: You are free to share (copy and redistribute) and adapt (remix,
              transform, build upon) the material for any purpose, even commercially, provided
              appropriate credit is given, a link to the license is provided, and any changes are
              indicated.
            </p>
            <p className="mt-3">
              License URL: https://creativecommons.org/licenses/by/4.0/
            </p>
          </div>

          <h3 className="mt-8 text-xl font-bold text-[#0d4169]">Author Rights</h3>
          <ul className="mt-4 space-y-3 leading-7 text-[#26323a]">
            {[
              'Authors retain the copyrights to their published work.',
              'Authors may share, post, and distribute their published articles freely.',
              'Authors may deposit their articles in institutional repositories such as Shodhganga and DSpace without embargo.',
              'Authors may reuse their published work in theses, books, or other publications with proper attribution.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xl font-bold text-[#0d4169]">Archiving Policy</h3>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR supports long-term digital preservation of published content. The journal
            archives all published articles in multiple digital repositories to ensure permanent
            accessibility. Authors are encouraged to self-archive their accepted manuscripts in
            institutional repositories and preprint servers.
          </p>

          <h2 className="journal-serif mt-8 text-2xl font-bold text-[#145b8f]">
            Copyright Policy
          </h2>
          <p className="mt-4 leading-8 text-[#26323a]">
            IJMAR follows an author-friendly copyright policy consistent with open access
            publishing principles.
          </p>

          <h3 className="mt-7 text-xl font-bold text-[#0d4169]">Copyright Ownership</h3>
          <p className="mt-4 leading-8 text-[#26323a]">
            Authors retain the copyright of their published articles. By submitting a manuscript
            to IJMAR, authors grant the journal a non-exclusive, irrevocable, worldwide license
            to publish, reproduce, distribute, and transmit the article in all formats, both in
            print and electronic form, under the CC BY 4.0 license.
          </p>

          <h3 className="mt-7 text-xl font-bold text-[#0d4169]">Copyright Agreement</h3>
          <p className="mt-4 leading-8 text-[#26323a]">
            Upon acceptance of a manuscript for publication, the corresponding author is required
            to sign and submit a Copyright Agreement Form on behalf of all co-authors. This form
            permits IJMAR the right to publish the article and confirms that the work is original,
            has not been published elsewhere, and all authors have consented to the submission.
          </p>

          <h3 className="mt-7 text-xl font-bold text-[#0d4169]">Reuse Permission</h3>
          <ul className="mt-4 space-y-3 leading-7 text-[#26323a]">
            {[
              'Third parties may freely reuse, reproduce, and build upon published IJMAR articles for any purpose, including commercial use, provided appropriate credit is given.',
              'Tables, figures, and data from IJMAR articles may be reused in other publications with proper citation.',
              'Republication of complete articles requires prior written permission from IJMAR Editorial Office.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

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
            IJMAR is committed to maximizing the visibility, discoverability, and academic
            impact of all published research. The journal is currently indexed and abstracted in
            the following leading scholarly databases, repositories, and academic search engines:
          </p>

          <h3 className="mt-7 text-xl font-bold text-[#0d4169]">Current Indexing &amp; Abstracting</h3>
          <div className="mt-4 overflow-hidden border border-[#b8ccd9]">
            {indexingServices.map(([name, description]) => (
              <div key={name} className="grid border-b border-[#cddbe5] last:border-b-0 sm:grid-cols-[220px_minmax(0,1fr)]">
                <div className="bg-[#223f6d] px-4 py-3 text-sm font-bold text-white">{name}</div>
                <div className="bg-[#f2f6fb] px-4 py-3 text-sm text-[#26323a]">{description}</div>
              </div>
            ))}
          </div>

          <h3 className="mt-8 text-xl font-bold text-[#0d4169]">Target Indexing (In Process)</h3>
          <div className="mt-4 border-l-4 border-[#145b8f] bg-[#f2f6fb] p-5 text-[#082b57]">
            <p className="font-medium">
              IJMAR is actively working towards achieving indexing in the following prestigious databases:
            </p>
            <ul className="mt-3 space-y-2">
              {targetIndexing.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              Note: IJMAR does NOT make false claims of Scopus or WoS indexing. The above are
              stated goals.
            </p>
          </div>

          <h3 className="mt-8 text-xl font-bold text-[#0d4169]">DOI Registration</h3>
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
