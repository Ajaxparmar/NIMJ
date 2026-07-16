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
  ['Prof. [Name]', 'University of [Name], United Kingdom'],
  ['Prof. [Name]', 'University of [Name], Australia'],
  ['Prof. [Name]', 'University of [Name], Canada'],
  ['Prof. [Name]', 'University of [Name], Germany'],
  ['Prof. [Name]', 'University of [Name], Singapore'],
  ['Prof. [Name]', 'University of [Name], Japan'],
  ['Prof. [Name]', 'University of [Name], South Africa'],
  ['Prof. [Name]', 'University of [Name], Saudi Arabia'],
  ['Prof. [Name]', 'University of [Name], Malaysia'],
];

const ethicsPolicies = [
  {
    title: '1. Duties of Authors',
    items: [
      'Originality: Authors must ensure that submitted manuscripts are original and have not been published elsewhere, in whole or in part, in any language.',
      'Accuracy: Authors must present accurate, verifiable data and results. Fabrication, falsification, and selective reporting of data are serious ethical violations.',
      'Proper Attribution: All data, ideas, text, and images borrowed from other sources must be properly cited. Plagiarism in any form is strictly prohibited.',
      'Authorship: Only individuals who have made substantial intellectual contributions to the manuscript should be listed as authors. Ghost authorship and gift authorship are unethical.',
      'Concurrent Submission: Submitting the same manuscript to more than one journal simultaneously is unethical and grounds for immediate rejection.',
      'Disclosure: Authors must disclose all funding sources, conflicts of interest, and any other relevant affiliations.',
      'Ethical Approval: Research involving human subjects, animals, or sensitive data must have appropriate ethical committee approval, and this must be declared in the manuscript.',
      'Errors: If an author discovers a significant error in a published paper, they must promptly notify the editor and cooperate in the correction or retraction process.',
    ],
  },
  {
    title: '2. Duties of Peer Reviewers',
    items: [
      'Confidentiality: Reviewers must treat all submitted manuscripts as confidential documents. Manuscripts must not be shared or discussed with unauthorized individuals.',
      'Objectivity: Reviews must be conducted objectively and fairly, based solely on the academic merits of the manuscript. Personal criticism of authors is unacceptable.',
      'Conflict of Interest: Reviewers must disclose any conflicts of interest and decline to review manuscripts where such conflicts exist.',
      'Timeliness: Reviewers must complete reviews within agreed timelines. If unable to do so, they must notify the editor promptly.',
      'Completeness: Reviewers should identify all relevant published work not cited in the manuscript and report any suspected plagiarism or ethical violations to the editor.',
    ],
  },
  {
    title: '3. Duties of Editors',
    items: [
      "Fair Review: Editors must ensure all submitted manuscripts receive a fair, unbiased, and objective review, regardless of the authors' nationality, institution, or affiliation.",
      'Confidentiality: Editors must protect the confidentiality of submitted manuscripts and reviewer identities.',
      'Conflict of Interest: Editors must recuse themselves from handling manuscripts in which they have a conflict of interest.',
      "Publication Decisions: Decisions to publish must be based solely on academic merit, originality, and relevance to the journal's scope.",
      'Misconduct: Editors must investigate and appropriately act on all suspected cases of research or publication misconduct.',
    ],
  },
];

const misconductPolicies = [
  {
    title: '4. Plagiarism Policy',
    body: "IJMAR maintains a strict zero-tolerance policy toward plagiarism. All manuscripts are screened using iThenticate or Turnitin prior to peer review. Manuscripts with a similarity index exceeding 15%, excluding references, bibliography, quotes, and boilerplate text, will be returned to authors or rejected outright. Plagiarism detected after publication will result in immediate retraction and notification to the author's institution.",
  },
  {
    title: '5. Data Fabrication & Falsification Policy',
    body: 'Any form of data fabrication or data falsification constitutes research misconduct. IJMAR reserves the right to reject, retract, or notify appropriate authorities when such misconduct is identified, either during review or post-publication.',
  },
  {
    title: '6. Duplicate Publication Policy',
    body: 'Duplicate publication occurs when an author publishes the same data, findings, or paper in more than one journal without appropriate acknowledgement and cross-referencing. IJMAR rejects all manuscripts identified as duplicate or redundant publications. Salami slicing is also considered unethical.',
  },
  {
    title: '7. Retraction Policy',
    body: "IJMAR will issue retractions for published articles that contain proven errors, falsified or fabricated data, plagiarized content, or unresolved ethical violations. Retraction notices are published with clear explanations. Retracted articles remain accessible online but are clearly marked as 'Retracted.' IJMAR follows the COPE Retraction Guidelines in all retraction decisions.",
  },
  {
    title: '8. Conflict of Interest Policy',
    body: 'All authors, reviewers, and editors must disclose actual or potential conflicts of interest, including financial interests, employment, grants, personal relationships, or academic competition. Disclosures are reviewed by the editorial board to determine whether they affect the editorial process or publication decisions.',
  },
  {
    title: '9. Corrections & Errata',
    body: 'IJMAR promptly publishes corrections (errata) to address significant errors in published articles that affect the accuracy or integrity of the research but do not constitute research misconduct. Authors are responsible for bringing such errors to the attention of the editor.',
  },
];

const peerReviewStages = [
  {
    title: 'Stage 1: Manuscript Submission & Acknowledgement',
    body: 'Authors submit manuscripts through the online submission portal or via email to submissions@ijmar.org. Upon receipt, the editorial office acknowledges the submission within 48-72 working hours and assigns a unique manuscript reference number for tracking purposes.',
  },
  {
    title: 'Stage 2: Editorial Desk Screening',
    body: 'The Editor-in-Chief or Managing Editor performs an initial screening to assess compliance with IJMAR Author Guidelines and formatting requirements, suitability of the topic within the journal scope, linguistic quality and clarity of English language, similarity index, and completeness of the submission.',
    items: [
      'Compliance with IJMAR Author Guidelines and formatting requirements',
      "Suitability of the topic within the journal's scope",
      'Linguistic quality and clarity of English language',
      'Similarity index (plagiarism) must be below 15% excluding references',
      'Completeness of the submission, including cover letter, conflict of interest, and ethics declaration',
    ],
    note: 'Manuscripts failing the desk screening are returned to authors with reasons within 5-7 working days.',
  },
  {
    title: 'Stage 3: Anti-Plagiarism Check',
    body: 'All manuscripts that pass desk screening are subjected to a mandatory similarity check using iThenticate or Turnitin software. A similarity index of more than 15%, excluding references, bibliography, and quoted text, will result in rejection or return to authors for substantial revision before peer review consideration.',
  },
  {
    title: 'Stage 4: Reviewer Assignment',
    body: 'The Editor-in-Chief assigns the manuscript to a Section Editor or Associate Editor with relevant subject-matter expertise. The assigned editor identifies and invites a minimum of two independent, qualified peer reviewers from the international reviewer panel.',
    items: [
      "Relevant expertise and publication record in the manuscript's subject area",
      'Absence of any conflict of interest with the manuscript authors',
      'Geographic and institutional diversity',
      'Availability and willingness to complete the review within the stipulated timeline',
    ],
  },
  {
    title: 'Stage 5: Double-Blind Review',
    body: 'IJMAR employs strict double-blind peer review. The identities of both authors and reviewers are concealed from each other throughout the review process. Reviewers are requested to complete their review within 3-4 weeks of invitation acceptance.',
    items: [
      'Originality and novelty of the research contribution',
      'Clarity and coherence of the research objective and hypothesis',
      'Appropriateness and rigor of the research methodology',
      'Accuracy, completeness, and reliability of results and analysis',
      'Quality and depth of discussion and interpretation',
      'Relevance, adequacy, and currency of cited literature',
      'Overall presentation, language quality, and logical flow',
      'Ethical compliance and data integrity',
    ],
  },
  {
    title: 'Stage 6: Editorial Decision',
    body: 'Based on reviewer reports, the handling editor makes one of the following decisions. Authors are notified of the editorial decision along with detailed reviewer comments within the stated timelines.',
    items: [
      'Accept as Submitted - Manuscript accepted without revisions',
      'Minor Revisions Required - Manuscript is conditionally accepted with minor corrections',
      'Major Revisions Required - Significant improvements are needed and the revised manuscript may undergo a second round of review',
      'Reject - Manuscript does not meet IJMAR standards and authors may not resubmit the same work',
    ],
  },
  {
    title: 'Stage 7: Revision & Resubmission',
    body: 'Authors are required to submit a revised manuscript along with a point-by-point response letter addressing each reviewer comment. Revisions should be completed and resubmitted within the timeframe specified in the decision letter, typically 2-4 weeks. Failure to resubmit within the deadline may result in withdrawal of the manuscript.',
  },
  {
    title: 'Stage 8: Final Acceptance & Production',
    body: 'Upon satisfactory revision, the manuscript receives final acceptance. Following APC payment and proof approval, the article is processed for publication in the next available issue.',
    items: [
      'Formal Acceptance Letter',
      'Author Proof for final review and correction',
      'Invoice for Article Processing Charges (APC)',
      'DOI assignment confirmation',
    ],
  },
  {
    title: 'Stage 9: Online Publication & DOI Activation',
    body: 'The accepted manuscript is published online in the current issue of IJMAR. A DOI (Digital Object Identifier) is registered via Crossref and activated. Authors receive the final published PDF and a Certificate of Publication.',
  },
];

const reviewTimelines = [
  ['Submission Acknowledgement', 'Within 48-72 Working Hours'],
  ['Desk Screening Decision', '5-7 Working Days'],
  ['Plagiarism Report', '3-5 Working Days'],
  ['Reviewer Assignment', '7-10 Working Days after Desk Acceptance'],
  ['Peer Review Period', '3-4 Weeks'],
  ['Editorial Decision', '4-6 Weeks from Submission'],
  ['Revision Period (Authors)', '2-4 Weeks'],
  ['Final Acceptance to Publication', '2-4 Weeks after APC Payment'],
  ['Total Timeline (Average)', '6-10 Weeks End-to-End'],
];

const reviewerResponsibilities = [
  "Accept review invitations only when you have genuine expertise in the manuscript's subject area.",
  'Declare any conflict of interest immediately upon receiving the review invitation.',
  'Complete the review within the agreed timeline, typically 3-4 weeks from invitation acceptance.',
  'Provide a comprehensive, balanced, and constructive review report with specific, actionable comments.',
  'Evaluate the manuscript solely on its academic merits, originality, and contribution to the field.',
  'Avoid personal criticism of authors; all comments must be constructive and professional.',
  'Report any suspected ethical violations, plagiarism, or data integrity issues to the editor.',
];

const reviewerCriteria = [
  "Title and Abstract: Are they clear, informative, and reflective of the manuscript's content?",
  'Introduction: Does it adequately establish context, research gap, and objectives?',
  'Methodology: Is the research design appropriate, clearly described, and reproducible?',
  'Results: Are findings presented accurately, clearly, and without duplication?',
  'Discussion: Does it adequately interpret results and relate them to existing literature?',
  'Conclusions: Are they justified, concise, and grounded in the results?',
  'References: Are they relevant, current, complete, and properly cited?',
  'Ethics: Has the research complied with ethical standards? Are approvals declared?',
  'Language Quality: Is the manuscript clearly written in acceptable academic English?',
  'Overall Recommendation: Accept / Minor Revisions / Major Revisions / Reject',
];

const reviewerConfidentialityRules = [
  'All manuscripts received for review are strictly confidential and must not be shared with any third party.',
  'Reviewer identity must not be disclosed to authors or any third party.',
  'Reviewers must not use data, findings, or ideas from manuscripts under review for personal research advantage.',
  'After review is complete, all manuscript materials must be deleted or securely destroyed.',
];

const reviewReportStandards = [
  "A brief summary of the manuscript's content, objectives, and methodology",
  "A clear statement of the manuscript's strengths and original contributions",
  'Specific, numbered comments identifying weaknesses, errors, or gaps requiring correction',
  'A recommendation: Accept / Minor Revisions / Major Revisions / Reject',
  'Confidential comments to the editor, if any',
];

const plagiarismDefinitions = [
  'Copying text, data, ideas, images, or figures from published works without proper attribution',
  "Presenting others' intellectual work as one's own original contribution",
  'Improper paraphrasing without citation',
  "Self-plagiarism: republishing one's own previously published work without disclosure",
  'Duplicate publication: submitting the same manuscript to multiple journals',
  'Salami slicing: inappropriately dividing one study into multiple publications',
];

const plagiarismThresholds = [
  'Overall Similarity Index: Below 15% excluding references, bibliography, and boilerplate text',
  'No single source should account for more than 5% similarity',
];

const plagiarismActions = [
  'Pre-publication detection: manuscript returned to authors or rejected outright',
  'Post-publication detection: article retracted with a formal retraction notice',
  "Notification to author's institution and funding body for serious cases",
  'Permanent blacklisting of authors from future IJMAR submissions',
];

const withdrawalPolicies = [
  {
    title: 'Withdrawal Before Peer Review',
    body: 'Authors may withdraw a manuscript at any time before peer review is initiated, before reviewer assignments are made, by sending a written request to editor@ijmar.org with the manuscript reference number. No fee is charged for withdrawal at this stage.',
  },
  {
    title: 'Withdrawal During Peer Review',
    body: 'Withdrawal of a manuscript during active peer review is strongly discouraged as it wastes valuable reviewer and editor time. A withdrawal fee may be charged to compensate for editorial resources expended. Authors must provide a clear justification for withdrawal at this stage.',
  },
  {
    title: 'Withdrawal After Acceptance',
    body: 'Withdrawal of an accepted manuscript is subject to a non-refundable withdrawal fee equivalent to the full APC. This compensates for editorial, production, and administrative resources already committed. Authors must submit a formal withdrawal request to editor@ijmar.org, which will be reviewed by the Editor-in-Chief.',
  },
  {
    title: 'Withdrawal After Publication',
    body: "Withdrawal or retraction of an already published article is only possible in cases of proven ethical violations, fabricated data, duplicate publication, or serious errors affecting scientific integrity. Published articles are not removed from the database but are marked as 'Retracted' with a formal retraction notice.",
  },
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

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2 text-sm leading-6 text-[#26323a]">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#145b8f]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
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

          <div className="mt-8 border-l-4 border-[#145b8f] bg-[#edf5fa] p-6">
            <h2 className="text-xl font-bold text-[#0d4169]">Reviewer Panel</h2>
            <p className="mt-3 leading-8 text-[#26323a]">
              IJMAR maintains a global panel of over 200 subject-matter expert reviewers from
              30+ countries. Reviewers are selected based on their publication record, domain
              expertise, and commitment to ethical peer review. Qualified researchers interested
              in joining the reviewer panel may apply through the IJMAR website or email
              reviewers@ijmar.org.
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Reviewer Guidelines</h1>
          <p className="mt-5 leading-8 text-[#26323a]">
            IJMAR values and deeply appreciates the commitment and expertise of its peer
            reviewers. The quality, integrity, and credibility of IJMAR&apos;s publications depend
            fundamentally on the dedication of our international reviewer community. These
            guidelines are intended to help reviewers conduct thorough, fair, constructive, and
            ethical reviews.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Reviewer Responsibilities</h2>
              <BulletList items={reviewerResponsibilities} />
            </article>

            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Reviewer Evaluation Criteria</h2>
              <BulletList items={reviewerCriteria} />
            </article>

            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Confidentiality Rules</h2>
              <BulletList items={reviewerConfidentialityRules} />
            </article>

            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Review Report Standards</h2>
              <p className="mt-3 leading-7 text-[#26323a]">
                A high-quality IJMAR review report should include:
              </p>
              <BulletList items={reviewReportStandards} />
            </article>
          </div>

          <p className="mt-7 border-l-4 border-[#145b8f] bg-[#edf5fa] p-5 leading-8 text-[#26323a]">
            Superficial or uninformative reviews, such as single-sentence assessments, are not
            acceptable. Reviews are expected to be thorough, specific, and academically rigorous.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Peer Review Process</h1>
          <p className="mt-5 leading-8 text-[#26323a]">
            IJMAR operates a rigorous, ethical, and transparent double-blind peer review system.
            The peer review process is designed to ensure that only manuscripts of the highest
            academic quality, originality, and scholarly merit are accepted for publication.
          </p>

          <div className="mt-8 space-y-6">
            {peerReviewStages.map((stage) => (
              <article key={stage.title} className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
                <h2 className="text-lg font-bold text-[#0d4169]">{stage.title}</h2>
                <p className="mt-3 leading-7 text-[#26323a]">{stage.body}</p>
                {stage.items ? <BulletList items={stage.items} /> : null}
                {stage.note ? <p className="mt-3 text-sm font-semibold text-[#0d4169]">{stage.note}</p> : null}
              </article>
            ))}
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-[#0d4169]">Review Timelines</h2>
            <EditorialTable rows={reviewTimelines} />
          </div>

          <div className="mt-10 border-l-4 border-[#145b8f] bg-[#edf5fa] p-6">
            <h2 className="text-xl font-bold text-[#0d4169]">Reviewer Confidentiality</h2>
            <p className="mt-3 leading-8 text-[#26323a]">
              All reviewer identities are kept strictly confidential. Reviewers are not permitted
              to use or share any information from the manuscript for personal advantage.
              Reviewer reports are provided only to the authors and the editorial board. IJMAR
              never discloses reviewer identities to authors, even after publication.
            </p>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Publication Ethics</h1>
          <p className="mt-5 leading-8 text-[#26323a]">
            IJMAR is committed to maintaining the highest standards of publication ethics and
            quality. All parties involved in the publishing process, including authors, peer
            reviewers, editors, and the publisher, are expected to adhere to these standards.
            IJMAR fully adopts and follows the guidelines established by the Committee on
            Publication Ethics (COPE).
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {ethicsPolicies.map((policy) => (
              <article key={policy.title} className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
                <h2 className="text-lg font-bold text-[#0d4169]">{policy.title}</h2>
                <BulletList items={policy.items} />
              </article>
            ))}
          </div>

          <div className="mt-8 space-y-5">
            {misconductPolicies.map((policy) => (
              <article key={policy.title} className="border-l-4 border-[#145b8f] bg-[#edf5fa] p-5">
                <h2 className="text-lg font-bold text-[#0d4169]">{policy.title}</h2>
                <p className="mt-3 leading-8 text-[#26323a]">{policy.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Anti-Plagiarism Policy</h1>
          <p className="mt-5 leading-8 text-[#26323a]">
            IJMAR maintains an absolute zero-tolerance policy toward all forms of plagiarism.
            Plagiarism is considered a serious breach of academic integrity and is unethical and
            unacceptable in scholarly publishing.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Definition of Plagiarism</h2>
              <BulletList items={plagiarismDefinitions} />
            </article>

            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Detection Process</h2>
              <p className="mt-3 leading-7 text-[#26323a]">
                All manuscripts submitted to IJMAR are screened for plagiarism using iThenticate
                or Turnitin software before peer review. The permissible similarity threshold is:
              </p>
              <BulletList items={plagiarismThresholds} />
            </article>

            <article className="border border-[#cddbe5] bg-[#f8fbfd] p-5">
              <h2 className="text-lg font-bold text-[#0d4169]">Actions on Detection</h2>
              <BulletList items={plagiarismActions} />
            </article>
          </div>
        </section>

        <section className="mt-10 rounded-2xl border border-[#b8ccd9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="journal-serif text-3xl font-bold text-[#145b8f]">Withdrawal Policy</h1>
          <p className="mt-5 leading-8 text-[#26323a]">
            IJMAR understands that authors may occasionally need to withdraw their submitted
            manuscripts. The following policy governs manuscript withdrawal:
          </p>

          <div className="mt-8 space-y-5">
            {withdrawalPolicies.map((policy) => (
              <article key={policy.title} className="border-l-4 border-[#145b8f] bg-[#edf5fa] p-5">
                <h2 className="text-lg font-bold text-[#0d4169]">{policy.title}</h2>
                <p className="mt-3 leading-8 text-[#26323a]">{policy.body}</p>
              </article>
            ))}
          </div>

          <p className="mt-7 border-l-4 border-[#b34f00] bg-[#fff7ed] p-5 leading-8 text-[#26323a]">
            Withdrawal of a manuscript from IJMAR while it is concurrently published in another
            journal, or withdrawal for the purpose of submitting to a different journal after
            benefiting from IJMAR&apos;s peer review process, is considered unethical and may
            result in notification to the author&apos;s institution.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
