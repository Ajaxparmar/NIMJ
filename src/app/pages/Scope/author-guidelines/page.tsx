'use client';
import React from 'react';
import Link from 'next/link';
import Header from "@/components/journal/Header";
import Footer from "@/components/JournalFooter";

import { useState, useEffect, useRef } from 'react';
import { ChevronRight, Printer, ArrowUpRight } from 'lucide-react';

// ── TOC Data ─────────────────────────────────────────────────────────────────

const tocSections = [
  {
    id: 'about',
    label: 'About the journal',
    children: [
      { id: 'aims', label: 'Aims and scope' },
      { id: 'article-types', label: 'Article types' },
      { id: 'peer-review', label: 'Peer review' },
      { id: 'open-access', label: 'Open access' },
    ],
  },
  {
    id: 'ethics',
    label: 'Ethics and policies',
    children: [
      { id: 'ethics-publishing', label: 'Ethics in publishing' },
      { id: 'submission-declaration', label: 'Submission declaration' },
      { id: 'authorship', label: 'Authorship' },
      { id: 'authorship-changes', label: 'Changes to authorship' },
      { id: 'competing-interests', label: 'Declaration of competing interests' },
      { id: 'funding', label: 'Funding sources' },
      { id: 'gen-ai', label: 'Declaration of generative AI use' },
      { id: 'preprints', label: 'Preprints' },
      { id: 'inclusive-language', label: 'Use of inclusive language' },
      { id: 'sex-gender', label: 'Reporting sex- and gender-based analyses' },
      { id: 'jurisdictional', label: 'Jurisdictional claims' },
      { id: 'delayed', label: 'Delayed publication' },
    ],
  },
  {
    id: 'writing',
    label: 'Writing and formatting',
    children: [
      { id: 'file-format', label: 'File format' },
      { id: 'title-page', label: 'Title page' },
      { id: 'double-anon', label: 'Double anonymized peer review' },
      { id: 'abstract', label: 'Abstract' },
      { id: 'keywords', label: 'Keywords' },
      { id: 'highlights', label: 'Highlights' },
      { id: 'graphical-abstract', label: 'Graphical abstract' },
      { id: 'math', label: 'Math formulae' },
      { id: 'tables', label: 'Tables' },
      { id: 'figures', label: 'Figures, images and artwork' },
      { id: 'gen-ai-figures', label: 'Generative AI and Figures, images and artwork' },
      { id: 'supplementary', label: 'Supplementary material' },
      { id: 'video', label: 'Video' },
      { id: 'research-data', label: 'Research data' },
      { id: 'data-statement', label: 'Data statement' },
      { id: 'data-linking', label: 'Data linking' },
      { id: 'research-elements', label: 'Research Elements' },
      { id: 'co-submission', label: 'Co-submission of related data, methods or protocols' },
      { id: 'article-structure', label: 'Article structure' },
      { id: 'references', label: 'References' },
    ],
  },
  {
    id: 'submitting',
    label: 'Submitting your manuscript',
    children: [
      { id: 'checklist', label: 'Submission checklist' },
      { id: 'submit-online', label: 'Submit online' },
    ],
  },
  {
    id: 'after-decision',
    label: 'After receiving a final decision',
    children: [
      { id: 'transfer', label: 'Article Transfer Service' },
      { id: 'publishing-agreement', label: 'Publishing agreement' },
      { id: 'license', label: 'License options' },
      { id: 'oa-after', label: 'Open access' },
      { id: 'copyright-permission', label: 'Permission for copyrighted works' },
      { id: 'proof', label: 'Proof correction' },
      { id: 'share-link', label: 'Share Link' },
      { id: 'sharing', label: 'Responsible sharing' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources for authors',
    children: [
      { id: 'researcher-academy', label: 'Elsevier Researcher Academy' },
      { id: 'language', label: 'Language and editing services' },
    ],
  },
  {
    id: 'help',
    label: 'Getting help and support',
    children: [
      { id: 'author-support', label: 'Author support' },
    ],
  },
];

// ── Reusable section/subsection heading ──────────────────────────────────────

function H3({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3 id={id} className="text-[17px] font-semibold text-[#1a1a2e] mt-10 mb-3 scroll-mt-6">
      {children}
    </h3>
  );
}
function H4({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h4 id={id} className="text-[14.5px] font-semibold text-[#1a1a2e] mt-6 mb-2 scroll-mt-6">
      {children}
    </h4>
  );
}
function H5({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h5 id={id} className="text-[13.5px] font-semibold text-[#1a1a2e] mt-4 mb-1.5 scroll-mt-6">
      {children}
    </h5>
  );
}
function P({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-[13px] text-[#333] leading-relaxed mb-3 ${className}`}>{children}</p>;
}
function UL({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <ul className={`list-disc pl-5 space-y-1.5 text-[13px] text-[#333] mb-3 ${className || ''}`}>{children}</ul>;
}
function OL({ children }: { children: React.ReactNode }) {
  return <ol className="list-decimal pl-5 space-y-1.5 text-[13px] text-[#333] mb-3">{children}</ol>;
}
function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="text-[#0057a8] hover:underline">
      {children}
    </a>
  );
}
function Divider() {
  return <hr className="border-t border-[#e5e9ed] my-8" />;
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function GuideForAuthors() {
  const [activeId, setActiveId] = useState('about');
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    about: true, ethics: true, writing: true, submitting: true,
    'after-decision': true, resources: true, help: true,
  });
  const mainRef = useRef<HTMLDivElement>(null);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => { if (e.isIntersecting) setActiveId(e.target.id); });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    document.querySelectorAll('[id]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleSection = (id: string) =>
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <div className="flex max-w-7xl mx-auto mt-6 mb-12 ">

        {/* ── LEFT SIDEBAR (sticky TOC) ── */}
        <aside className="w-[280px] flex-shrink-0 border-r border-[#e5e9ed] sticky top-0 h-screen overflow-y-auto py-8 px-5">
          <h2 className="text-[15px] font-semibold text-[#1a1a2e] mb-4">Guide for authors</h2>

          {/* Actions */}
          <div className="flex flex-col gap-2 mb-5">
            <button className="flex items-center gap-1.5 text-[12px] text-[#0057a8] hover:underline">
              <Printer size={13} /> Print Guide as PDF
            </button>
            <a href="#" className="flex items-center gap-1 text-[12px] text-[#0057a8] hover:underline">
              Compare journals <ArrowUpRight size={12} />
            </a>
          </div>

          {/* TOC */}
          <nav className="text-[12px] space-y-1">
            {tocSections.map(section => (
              <div key={section.id}>
                <button
                  onClick={() => { toggleSection(section.id); scrollTo(section.id); }}
                  className="w-full text-left font-semibold text-[#1a1a2e] hover:text-[#0057a8] py-0.5 flex items-center justify-between"
                >
                  <span>{section.label}</span>
                  <ChevronRight
                    size={12}
                    className={`flex-shrink-0 transition-transform ${openSections[section.id] ? 'rotate-90' : ''}`}
                  />
                </button>
                {openSections[section.id] && (
                  <ul className="pl-3 mt-0.5 space-y-0.5">
                    {section.children.map(child => (
                      <li key={child.id}>
                        <button
                          onClick={() => scrollTo(child.id)}
                          className={`text-left w-full py-0.5 hover:text-[#0057a8] transition-colors ${
                            activeId === child.id ? 'text-[#0057a8] font-medium' : 'text-[#444]'
                          }`}
                        >
                          {child.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main ref={mainRef} className="flex-1 px-10 py-8 max-w-4xl">

          {/* Top actions */}
          <div className="flex items-center gap-4 mb-8">
            <button className="flex items-center gap-1.5 text-[12.5px] text-[#0057a8] hover:underline">
              <Printer size={13} /> Print Guide as PDF
            </button>
            <a href="#" className="flex items-center gap-1 text-[12.5px] text-[#0057a8] hover:underline border border-[#0057a8] px-3 py-1 rounded-sm">
              Compare journals <ArrowUpRight size={12} />
            </a>
          </div>

          {/* ── ABOUT THE JOURNAL ── */}
          <H3 id="about">About the journal</H3>

          <H4 id="aims">Aims and scope</H4>
          <P>The International Journal of Information Management (IJIM) is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.</P>
          <P>The journal focuses on:</P>
          <UL>
            <li>Design, development, implementation, and management of information technologies and systems in organizational and societal contexts;</li>
            <li>Strategic integration of IT in business, including IT strategy, governance, and organizational change management;</li>
            <li>Digital innovation and emerging technologies — research on social media, mobile and cloud computing, digital platforms, big data analytics, artificial intelligence, IoT, blockchains, and other cutting-edge technologies;</li>
            <li>Organizational initiatives that enhance decision-making and business intelligence;</li>
            <li>Use, impact, and value of information systems on individuals, organizations, and society;</li>
            <li>Organizationally contextualized ethical, social, and policy issues arising in the digital era (data privacy, security, sustainability, digital inclusion).</li>
          </UL>
          <P><strong>Theoretical and Methodological Rigor</strong></P>
          <P>IJIM is committed to the highest standards of academic rigor, publishing only work that is innovative, insightful, and rigorously developed. We seek papers that make strong academic contributions, whether by building new theory or significantly extending existing frameworks.</P>
          <P><strong>We welcome submissions of the article types below —</strong></P>
          <P><strong>Research Articles</strong> — Full-length, theoretically grounded manuscripts that advance knowledge through rigorous conceptual development and empirical validation.</P>
          <P><strong>Research Methods Articles</strong> — Papers that introduce or refine methodologies, discuss innovations in data collection or analysis, or reflect on research design.</P>
          <P><strong>Theory and Review Articles</strong> — Integrative reviews of existing literature that develop frameworks organizing knowledge and guiding future research.</P>
          <P><strong>Research Notes</strong> — Short-form articles providing timely and focused contributions such as replication studies or exploratory research.</P>

          <H4 id="article-types">Article types</H4>
          <P>Research Articles, Research Methods Articles, Theory and Review Articles, and Research Notes. See Aims and scope for full descriptions.</P>

          <H4 id="peer-review">Peer review</H4>
          <P>This journal follows a <strong>double anonymized</strong> review process. Submissions are initially assessed by editors and, if suitable, sent to a minimum of <strong>two reviewers</strong> for independent expert assessment.</P>
          <P>Our editors are not involved in decisions about papers they have written themselves, written by family members or colleagues, or relating to products/services in which they have an interest.</P>

          <H4 id="open-access">Open access</H4>
          <P>We refer you to our <A href="https://www.sciencedirect.com/science/journal/02684012/publish/open-access-options">open access information page</A> to learn about open access options for this journal.</P>

          <Divider />

          {/* ── ETHICS AND POLICIES ── */}
          <H3 id="ethics">Ethics and policies</H3>

          <H4 id="ethics-publishing">Ethics in publishing</H4>
          <P>Authors must follow ethical guidelines stated in <A href="https://www.elsevier.com/about/policies-and-standards/publishing-ethics#4-duties-of-authors">Elsevier&apos;s Publishing Ethics Policy</A>.</P>

          <H4 id="submission-declaration">Submission declaration</H4>
          <P>When authors submit an article to an Elsevier journal it is implied that:</P>
          <UL>
            <li>The work described has not been published previously except in the form of a preprint, abstract, published lecture, academic thesis or registered report.</li>
            <li>The article is not under consideration for publication elsewhere.</li>
            <li>Its publication is approved by all authors and the responsible authorities where the work was carried out.</li>
            <li>If accepted, the article will not be published elsewhere in the same form without written consent of the copyright-holder.</li>
          </UL>

          <H4 id="authorship">Authorship</H4>
          <P>All authors should have made substantial contributions to all of the following:</P>
          <OL>
            <li>The conception and design of the study, or acquisition of data, or analysis and interpretation of data.</li>
            <li>Drafting the article or revising it critically for important intellectual content.</li>
            <li>Final approval of the version to be submitted.</li>
          </OL>

          <H4 id="authorship-changes">Changes to authorship</H4>
          <P>The editors generally will not consider changes to authorship once a manuscript has been submitted. Any addition, deletion or rearrangement of authors should only be made prior to acceptance, and only if approved by the journal editor.</P>

          <H4 id="competing-interests">Declaration of competing interests</H4>
          <P>All authors must disclose any financial and personal relationships with other people or organizations that could inappropriately influence their work. Examples include employment, consultancies, stock ownership, honoraria, paid expert testimony, patent applications, grants, or affiliation with the journal.</P>

          <H4 id="funding">Funding sources</H4>
          <P>Authors must disclose any funding sources that provided financial support for the conduct of the research and/or preparation of the article.</P>
          <P><em>Example: Funding: This work was supported by the National Institutes of Health [grant numbers xxxx, yyyy]; the Bill &amp; Melinda Gates Foundation, Seattle, WA [grant number zzzz].</em></P>

          <H4 id="gen-ai">Declaration of generative AI use</H4>
          <P>Authors must declare the use of generative AI in the manuscript preparation process. AI tools must never be used as a substitute for human critical thinking, expertise and evaluation. Authors are responsible and accountable for the contents of their work.</P>
          <P>The declaration should be placed in a new section before the references list with a statement such as: <em>&quot;During the preparation of this work the author(s) used [NAME OF TOOL / SERVICE] in order to [REASON]. After using this tool/service, the author(s) reviewed and edited the content as needed.&quot;</em></P>

          <H4 id="preprints">Preprints</H4>
          <P>Authors may share preprints in line with Elsevier&apos;s <A href="https://www.elsevier.com/about/policies/sharing">article sharing policy</A>. Sharing preprints, such as on a preprint server, will not count as prior publication.</P>

          <H4 id="inclusive-language">Use of inclusive language</H4>
          <P>Inclusive language acknowledges diversity, conveys respect to all people, is sensitive to differences, and promotes equal opportunities. Authors should ensure their work contains nothing which might imply one individual is superior to another on grounds of age, gender, race, ethnicity, culture, sexual orientation, disability or health condition.</P>

          <H4 id="sex-gender">Reporting sex- and gender-based analyses</H4>
          <P>Sex and gender-based analyses (SGBA) should be integrated into research design when research involves or pertains to humans, animals or eukaryotic cells. Definitions of sex and/or gender applied should be explicitly stated.</P>

          <H4 id="jurisdictional">Jurisdictional claims</H4>
          <P>Elsevier respects the decisions taken by its authors as to how they choose to designate territories and identify their affiliations. Elsevier&apos;s policy is to take a neutral position with respect to territorial disputes or jurisdictional claims.</P>

          <H4 id="delayed">Delayed publication</H4>
          <P>If you need to delay the publication of your article for any reason, please contact the editorial office at the earliest possible opportunity.</P>

          <Divider />

          {/* ── WRITING AND FORMATTING ── */}
          <H3 id="writing">Writing and formatting</H3>

          <H4 id="file-format">File format</H4>
          <P>We ask you to provide editable source files for your entire submission including figures, tables and text graphics.</P>
          <UL>
            <li>Save files in an editable format, using .doc/.docx for Word files and .tex for LaTeX files. A PDF is not an acceptable source file.</li>
            <li>Format Word files in a single-column layout. Double-column is only permitted for LaTeX submissions.</li>
            <li>Remove any strikethrough and underlined text unless it has scientific significance.</li>
            <li>Use spell-check and grammar-check functions to avoid errors.</li>
          </UL>

          <H4 id="title-page">Title page</H4>
          <P>You are required to include: article title, author names, affiliations, corresponding author details, and present/permanent address if applicable.</P>

          <H4 id="double-anon">Double anonymized peer review</H4>
          <P>As this journal follows a double anonymized review process, author identities are concealed from reviewers and vice versa. Submit your title page (including author details) and anonymized manuscript (excluding author details) as separate files.</P>

          <H4 id="abstract">Abstract</H4>
          <P>You are required to provide a concise and factual abstract which does not exceed <strong>250 words</strong>. The abstract should briefly state the purpose of your research, principal results and major conclusions. Abstracts must be able to stand alone.</P>

          <H4 id="keywords">Keywords</H4>
          <P>You are required to provide <strong>1 to 7 keywords</strong> for indexing purposes. Keywords should be written in English. Please try to avoid keywords consisting of multiple words.</P>

          <H4 id="highlights">Highlights</H4>
          <P>You are <strong>required</strong> to provide article highlights at submission. Highlights consist of 3 to 5 bullet points, each a maximum of 85 characters, including spaces. Submit as a separate editable file with the word &quot;highlights&quot; in the file name.</P>

          <H4 id="graphical-abstract">Graphical abstract</H4>
          <P>You are <strong>encouraged</strong> to provide a graphical abstract at submission. The image should be 531 × 1328 pixels (h × w) or proportionally more, and readable at a size of 5 × 13 cm. Preferred file types: TIFF, EPS, PDF or MS Office files.</P>

          <H4 id="math">Math formulae</H4>
          <UL>
            <li>Submit math equations as editable text, not as images.</li>
            <li>Present simple formulae in line with normal text where possible.</li>
            <li>Use the solidus (/) instead of a horizontal line for small fractional terms.</li>
            <li>Present variables in italics. Denote powers of e by exp.</li>
          </UL>

          <H4 id="tables">Tables</H4>
          <P>Tables must be submitted as editable text, not as images. Place tables next to the relevant text or on separate pages at the end. Number tables consecutively, provide captions, and place any table notes below the table body.</P>

          <H4 id="figures">Figures, images and artwork</H4>
          <P>Figures, images, artwork and diagrams must be supplied as separate files along with the manuscript. Artwork format requirements:</P>
          <UL>
            <li>Vector drawings: Save as EPS or PDF files.</li>
            <li>Color or grayscale photographs (halftones): TIFF, JPG or PNG at minimum 300 dpi.</li>
            <li>Bitmapped line drawings: TIFF, JPG or PNG at minimum 1000 dpi.</li>
            <li>Combinations bitmapped line/halftones: TIFF, JPG or PNG at minimum 500 dpi.</li>
          </UL>

          <H4 id="gen-ai-figures">Generative AI and Figures, images and artwork</H4>
          <P>Elsevier does not permit the use of Generative AI or AI-assisted tools to create or alter images in submitted manuscripts. The only exception is if the use of AI tools is part of the research design or methods.</P>

          <H4 id="supplementary">Supplementary material</H4>
          <P>We encourage supplementary materials such as applications, images and sound clips. Submit all supplementary materials at the same time as your manuscript with a concise, descriptive caption for each file.</P>

          <H4 id="video">Video</H4>
          <P>This journal accepts video material and animation sequences. Files should be within the preferred maximum of 150 MB per file, 1 GB in total. Provide &quot;stills&quot; for each of your files as standard icons.</P>

          <H4 id="research-data">Research data</H4>
          <P>For this journal, <strong>Option C</strong> from our research data guidelines applies. You are <strong>required</strong> to deposit your research data in a relevant data repository and cite and link to this dataset in your article.</P>

          <H4 id="data-statement">Data statement</H4>
          <P>To foster transparency, you are encouraged to state the availability of any data at submission. If your data is unavailable to access or unsuitable to post, you can state the reason why during the submission process.</P>

          <H4 id="data-linking">Data linking</H4>
          <P>Linking to the data underlying your work increases your exposure and may lead to new collaborations. You can link relevant data or entities within the text using identifiers in the format: Database: 12345 (e.g. TAIR: AT1G01020; CCDC: 734053).</P>

          <H4 id="research-elements">Research Elements</H4>
          <P>This journal enables the publication of research objects (e.g. data, methods, protocols, software and hardware) related to original research in <A href="https://www.elsevier.com/researcher/author/tools-and-resources/research-elements-journals">Elsevier&apos;s Research Elements journals</A>.</P>

          <H4 id="co-submission">Co-submission of related data, methods or protocols</H4>
          <P>You are encouraged to publish a description of your research data, methods, or protocols as a co-submission article in <A href="https://www.sciencedirect.com/journal/data-in-brief">Data in Brief</A> or <A href="https://www.sciencedirect.com/journal/methodsx">MethodsX</A>. This co-submission can be submitted at the same time as your regular manuscript.</P>

          <H4 id="article-structure">Article structure</H4>
          <H5 id="article-sections">Article sections</H5>
          <UL>
            <li>Divide your article into clearly defined and numbered sections.</li>
            <li>Number subsections 1.1 (then 1.1.1, 1.1.2, ...), then 1.2, etc.</li>
            <li>Do not include the article abstract within section numbering.</li>
          </UL>
          <H5 id="author-contributions">Author contributions: CRediT</H5>
          <P>Corresponding authors are <strong>required</strong> to acknowledge co-author contributions using CRediT (Contributor Roles Taxonomy) roles including: Conceptualization, Data curation, Formal analysis, Funding acquisition, Investigation, Methodology, Project administration, Resources, Software, Supervision, Validation, Visualization, Writing – original draft, Writing – review and editing.</P>

          <H4 id="references">References</H4>
          <H5 id="reference-style">Reference style</H5>
          <P>Citations in the text should follow the referencing style used by the American Psychological Association (APA 7th edition). The reference list should be arranged alphabetically and then chronologically.</P>
          <P><strong>Reference to a journal publication:</strong></P>
          <P className="pl-4 border-l-2 border-[#e5e9ed] text-[12px] text-[#555]">Van der Geer, J., Handgraaf T., &amp; Lupton, R. A. (2020). The art of writing a scientific article. <em>Journal of Scientific Communications, 163</em>, 51–59. https://doi.org/10.1016/j.sc.2020.00372.</P>
          <P><strong>Reference to a book:</strong></P>
          <P className="pl-4 border-l-2 border-[#e5e9ed] text-[12px] text-[#555]">Strunk, W., Jr., &amp; White, E. B. (2000). <em>The elements of style (4th ed.)</em>. Longman (Chapter 4).</P>

          <Divider />

          {/* ── SUBMITTING ── */}
          <H3 id="submitting">Submitting your manuscript</H3>

          <H4 id="checklist">Submission checklist</H4>
          <P>Before completing the submission of your manuscript:</P>
          <UL>
            <li>One author has been designated as the corresponding author with full contact details provided.</li>
            <li>All files have been uploaded, including keywords, figure captions and tables.</li>
            <li>Spelling and grammar checks have been carried out.</li>
            <li>All references in the article text are cited in the reference list and vice versa.</li>
            <li>Permission has been obtained for the use of any copyrighted material from other sources.</li>
          </UL>

          <H4 id="submit-online">Submit online</H4>
          <P>Our online submission system guides you through the process steps of entering your manuscript details and uploading your files. Please follow this link to <A href="https://submit.elsevier.com/JJIM">submit your paper</A>.</P>

          <Divider />

          {/* ── AFTER DECISION ── */}
          <H3 id="after-decision">After receiving a final decision</H3>

          <H4 id="transfer">Article Transfer Service</H4>
          <P>If your manuscript is more suitable for an alternative Elsevier journal, you may receive an email asking you to consider transferring your manuscript via the <A href="https://www.elsevier.com/researcher/author/submit-your-paper/submit-and-revise/article-transfer-service">Elsevier Article Transfer Service</A>.</P>

          <H4 id="publishing-agreement">Publishing agreement</H4>
          <P>Authors will be asked to complete a publishing agreement after acceptance. The corresponding author will receive a link to the online agreement by email.</P>

          <H4 id="license">License options</H4>
          <P>Authors will be offered <A href="https://www.elsevier.com/about/policies-and-standards/open-access-licenses">open access user license options</A> which will determine how you, and third parties, can reuse your open access article.</P>

          <H4 id="oa-after">Open access</H4>
          <P>We refer you to our <A href="https://www.sciencedirect.com/science/journal/02684012/publish/open-access-options">open access information page</A> to learn about open access options for this journal.</P>

          <H4 id="copyright-permission">Permission for copyrighted works</H4>
          <P>If excerpts from other copyrighted works are included in your article, you must obtain written permission from the copyright owners and credit the source(s) within your article.</P>

          <H4 id="proof">Proof correction</H4>
          <P>To ensure a fast publication process we will ask you to provide proof corrections within two days. Corresponding authors will be sent an email with a link to our online proofing system.</P>

          <H4 id="share-link">Share Link</H4>
          <P>A customized Share Link, providing 50 days free access to the final published version of your article on ScienceDirect, will be sent by email to the corresponding author. A Share Link will not be provided if your article is published open access.</P>

          <H4 id="sharing">Responsible sharing</H4>
          <P>We encourage you to share and promote your article. Read more about how to <A href="https://www.elsevier.com/researcher/author/submit-your-paper/sharing-and-promoting-your-article">responsibly share and promote your article</A>.</P>

          <Divider />

          {/* ── RESOURCES ── */}
          <H3 id="resources">Resources for authors</H3>

          <H4 id="researcher-academy">Elsevier Researcher Academy</H4>
          <P>If you would like help to improve your submission or navigate the publication process, support is available via <A href="https://researcheracademy.elsevier.com/">Elsevier Researcher Academy</A>. It offers free e-learning modules, webinars, downloadable guides and research writing resources.</P>

          <H4 id="language">Language and editing services</H4>
          <P>We recommend that you write in American or British English but not a combination of both. If the English language in your manuscript requires editing, you may wish to use the <A href="https://webshop.elsevier.com/language-editing-services/language-editing">English Language Editing service</A> provided by Elsevier&apos;s Author Services.</P>

          <Divider />

          {/* ── HELP ── */}
          <H3 id="help">Getting help and support</H3>

          <H4 id="author-support">Author support</H4>
          <P>We recommend that you visit our <A href="https://service.elsevier.com/app/home/supporthub/publishing">Journal Article Publishing Support Center</A> if you have questions about the editorial process or require technical support for your submission.</P>
          <UL>
            <li><A href="https://service.elsevier.com/app/answers/detail/a_id/29155/supporthub/publishing/kw/status+submitted+article/">How can I track the status of my submitted article?</A></li>
            <li><A href="https://www.elsevier.support/publishing/answer/when-will-my-article-be-published">When will my article be published?</A></li>
          </UL>

          <div className="h-16" />
        </main>
   
      </div>
      <Footer />
    </div>
  );
}