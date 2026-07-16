import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';

const manuscriptTypes = [
  'Original Research Articles (3,000-8,000 words)',
  'Review Articles / Systematic Literature Reviews (4,000-10,000 words)',
  'Case Studies (2,000-5,000 words)',
  'Short Communications / Technical Notes (1,000-2,500 words)',
  'Book Reviews (800-1,500 words)',
  'Letters to the Editor (500-800 words)',
  'Perspective / Commentary Articles (1,500-3,000 words)',
];

const abstractRequirements = [
  'Background/Objectives - State the purpose and context of the study',
  'Methods - Briefly describe the research design and methodology',
  'Results - Summarize the key findings',
  'Conclusions - State the main conclusions and implications',
  'Do not include references, tables, or figures in the abstract.',
];

const formattingGuidelines = [
  'File Format: Microsoft Word (.doc or .docx) only',
  'Font: Times New Roman, 12pt for body text; 14pt bold for main headings',
  'Line Spacing: 1.5 lines for body text; single spacing for abstract and references',
  'Margins: 1 inch (2.54 cm) on all sides',
  'Paper Size: A4',
  'Page Numbers: Bottom center, starting from page 1',
  'Word Count: As specified per manuscript type',
  'Headings: Use numbered hierarchical headings (1., 1.1., 1.1.1.)',
  'Language: American or British English, consistent throughout',
  'Spelling Checker: Mandatory before submission',
];

const tableFigureGuidelines = [
  'Each table and figure must be cited in the text and numbered consecutively.',
  'Table titles appear above the table; figure captions appear below the figure.',
  'Figures must be submitted at minimum 300 DPI resolution in JPEG, PNG, or TIFF format.',
  'Tables should be in editable Word format, not as images.',
  'Avoid using color figures unless essential for interpretation.',
  'All abbreviations in tables/figures must be defined in footnotes below the table/figure.',
];

const submissionSteps = [
  'Prepare the manuscript strictly as per IJMAR Author Guidelines.',
  'Remove all author identification from the manuscript file for blind review.',
  'Run a plagiarism check and ensure similarity index is below 15%, excluding references.',
  'Prepare a cover letter stating manuscript title, manuscript type, discipline/subject area, originality declaration, and corresponding author contact details.',
  'Submit via email to submissions@ijmar.org or through the online submission portal at www.ijmar.org/submit.',
  'Authors will receive an acknowledgement of receipt within 48-72 working hours.',
  'Track manuscript status through the author portal or by email inquiry.',
];

const ethicalGuidelines = [
  'All human/animal research must have appropriate ethical committee approval.',
  'Informed consent must be obtained from human research participants.',
  'The manuscript must be free from fabricated, falsified, or selectively reported data.',
  'All sources cited must be properly attributed; self-plagiarism is strictly prohibited.',
  'Ghost authorship and gift authorship are violations of IJMAR publication ethics.',
  'All authors must have made substantial contributions to the work.',
];

const structureSections = [
  {
    title: '3.1 Title',
    body: 'The title should be concise, informative, and reflect the core content of the manuscript. It should not exceed 20 words. Avoid abbreviations and formulas in the title.',
  },
  {
    title: '3.2 Author Information',
    body: 'Provide full names of all authors, their institutional affiliations, city, country, and email addresses. Clearly indicate the corresponding author with an asterisk (*). Include ORCID IDs for all authors where available.',
  },
  {
    title: '3.3 Abstract',
    body: 'The abstract must be structured and should not exceed 300 words. It must include the subsections below.',
    list: abstractRequirements,
  },
  {
    title: '3.4 Keywords',
    body: 'Provide 5-8 keywords relevant to the manuscript. Keywords should reflect the main concepts, methodologies, and subject areas of the work. Separate each keyword with a semicolon (;). Avoid using words already present in the title.',
  },
  {
    title: '3.5 Introduction',
    body: 'The introduction must provide adequate background information, a review of relevant literature, a clear statement of the research problem or gap, the significance of the study, and the specific objectives or hypotheses.',
  },
  {
    title: '3.6 Materials and Methods / Methodology',
    body: 'This section must be sufficiently detailed to allow replication of the study. Describe the research design, participants/sample, data collection instruments, procedures, statistical methods, and ethical approvals obtained. For review articles, describe the search strategy, inclusion/exclusion criteria, and analysis method.',
  },
  {
    title: '3.7 Results',
    body: 'Present findings clearly and objectively. Use tables, figures, and statistical analyses to support results. Avoid duplication of data in both text and tables/figures.',
  },
  {
    title: '3.8 Discussion',
    body: 'Interpret and explain the results in the context of existing literature. Discuss implications, limitations, and directions for future research. Do not repeat results verbatim from the Results section.',
  },
  {
    title: '3.9 Conclusions',
    body: 'Provide a concise summary of the main findings, their significance, and practical or theoretical implications.',
  },
  {
    title: '3.10 Acknowledgements',
    body: 'Acknowledge funding agencies, institutional support, technical assistance, and any other contributions not qualifying for authorship. This section is optional.',
  },
  {
    title: '3.11 Conflict of Interest Statement',
    body: "All authors must disclose any potential conflicts of interest, including financial interests, employment, grants, or personal relationships that could influence the research. If none exist, state: 'The authors declare no conflict of interest.'",
  },
  {
    title: '3.12 Data Availability Statement',
    body: 'Authors should indicate whether the data supporting the findings of the study are available and how they can be accessed.',
  },
  {
    title: '3.13 References',
    body: 'All citations must be formatted in APA 7th Edition style for social sciences, humanities, education, and management disciplines. IEEE citation format is recommended for engineering, computer science, and technology manuscripts. References must be complete, accurate, and verifiable. A minimum of 20 recent references is recommended for research articles.',
  },
];

const tocItems = [
  ['general', 'General Instructions'],
  ['types', 'Manuscript Types'],
  ['structure', 'Manuscript Structure'],
  ['formatting', 'Formatting Guidelines'],
  ['tables', 'Tables and Figures'],
  ['submission', 'Submission Process'],
  ['ethics', 'Ethical Guidelines'],
  ['authorship', 'Authorship Criteria'],
  ['ai', 'AI Usage Policy'],
  ['orcid', 'ORCID Recommendation'],
  ['copyright', 'Copyright'],
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-b border-gray-200 py-9 last:border-b-0">
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <div className="mt-5 space-y-4 text-[15px] leading-8 text-gray-700">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function GuideForAuthors() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="hidden border-r border-gray-200 pr-6 lg:block">
          <div className="sticky top-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-gray-500">
              Guide for authors
            </h2>
            <nav className="mt-5 space-y-2 text-sm">
              {tocItems.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="block text-gray-700 hover:text-blue-700">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <article>
          <div className="border-b border-gray-200 pb-8">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">
              IJMAR
            </p>
            <h1 className="mt-3 text-4xl font-bold text-gray-900 md:text-5xl">
              Author Guidelines
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-gray-600">
              Authors are requested to carefully read and adhere to the following guidelines
              before submitting manuscripts to IJMAR.
            </p>
          </div>

          <Section id="general" title="1. General Instructions">
            <p>
              Authors are requested to carefully read and adhere to the following guidelines
              before submitting manuscripts to IJMAR. Non-compliance with these guidelines may
              result in desk rejection without peer review. The journal accepts only original,
              unpublished manuscripts that are not under consideration by any other journal or
              publisher simultaneously.
            </p>
          </Section>

          <Section id="types" title="2. Manuscript Types Accepted">
            <BulletList items={manuscriptTypes} />
          </Section>

          <Section id="structure" title="3. Manuscript Structure">
            {structureSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-bold text-gray-900">{section.title}</h3>
                <p>{section.body}</p>
                {section.list ? <BulletList items={section.list} /> : null}
              </div>
            ))}
          </Section>

          <Section id="formatting" title="4. Formatting Guidelines">
            <BulletList items={formattingGuidelines} />
          </Section>

          <Section id="tables" title="5. Tables and Figures">
            <BulletList items={tableFigureGuidelines} />
          </Section>

          <Section id="submission" title="6. Submission Process">
            <ol className="list-decimal space-y-2 pl-6">
              {submissionSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Section>

          <Section id="ethics" title="7. Ethical Guidelines for Authors">
            <BulletList items={ethicalGuidelines} />
          </Section>

          <Section id="authorship" title="8. Authorship Criteria">
            <p>
              Authorship must be based on all four criteria of the International Committee of
              Medical Journal Editors (ICMJE): (1) substantial contributions to conception,
              design, data collection, analysis, or interpretation; (2) drafting the article or
              critically revising it; (3) final approval of the version to be published; and (4)
              agreement to be accountable for all aspects of the work. All listed authors must
              meet all four criteria.
            </p>
          </Section>

          <Section id="ai" title="9. AI Usage Policy">
            <p>
              IJMAR acknowledges the increasing use of AI tools in academic writing. Authors must
              disclose any use of AI writing tools, such as ChatGPT, Gemini, Claude, or similar,
              in the preparation of the manuscript. AI tools cannot be listed as authors. The
              ultimate intellectual and ethical responsibility for the content of the manuscript
              remains with the human author(s). AI-generated text must be clearly disclosed and
              does not replace the author&apos;s original intellectual contribution.
            </p>
          </Section>

          <Section id="orcid" title="10. ORCID Recommendation">
            <p>
              Authors are strongly encouraged to register and provide their ORCID iD (Open
              Researcher and Contributor ID) in the manuscript. ORCID provides a persistent
              digital identifier that distinguishes each researcher and their work. Registration
              is free at www.orcid.org.
            </p>
          </Section>

          <Section id="copyright" title="11. Copyright">
            <p>
              Upon acceptance of a manuscript, authors grant IJMAR the right to publish,
              reproduce, transmit, and distribute the article. Authors retain copyright and their
              work is published under the Creative Commons Attribution 4.0 International (CC BY
              4.0) license, allowing unrestricted use, distribution, and reproduction in any
              medium, provided the original work is properly cited.
            </p>
          </Section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
