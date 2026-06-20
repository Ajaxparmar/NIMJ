// pages/about.tsx  or  app/about/page.tsx
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-5xl">
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          About the Journal
        </h1>
        <p className="text-xl text-gray-600 mb-12">
          International Journal of Information Management (IJIM)
        </p>

        {/* Aims and Scope */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Aims and Scope
          </h2>
          <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
            <p>
              The <strong>International Journal of Information Management (IJIM)</strong> is a leading outlet for high-impact research in the field of information management. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information management globally.
            </p>

            <p>The journal focuses on:</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                Design, development, implementation, and management of information technologies and systems in organizational and societal contexts;
              </li>
              <li>
                Strategic integration of IT in business, including IT strategy, governance, and organizational change management;
              </li>
              <li>
                Digital innovation and emerging technologies—for example, research on social media, mobile and cloud computing, digital platforms and ecosystems, big data analytics, artificial intelligence, the Internet of Things, blockchains, and other cutting-edge technologies and their convergence;
              </li>
              <li>
                Organizational initiatives that enhance decision-making and business intelligence;
              </li>
              <li>
                Use, impact, and value of information systems on individuals, organizations, and society, including studies of how IS influences organizational performance and processes, user behavior and experience, economics of IT, and public or institutional policy;
              </li>
              <li>
                Organizationally contextualized ethical, social, and policy issues that are arising in the digital era (for instance, research on data privacy, security and resilience of IT infrastructures, sustainability, digital inclusion, and the societal implications of information technology).
              </li>
            </ul>

            <p>
              By covering this broad spectrum of topics, IJIM provides a comprehensive forum for both theoretical advances and practical insights into contemporary information systems in business contexts.
            </p>
          </div>
        </section>

        {/* Theoretical and Methodological Rigor */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Theoretical and Methodological Rigor
          </h2>
          <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
            <p>
              IJIM is committed to the highest standards of academic rigor and scholarly contribution, publishing only work that is innovative, insightful, and rigorously developed. Specifically:
            </p>

            <ul className="list-disc pl-6 space-y-4">
              <li>
                We seek papers that make strong academic contributions, whether by building new theory or significantly extending existing frameworks. The journal values research that develops a scholarly understanding based on empirical evidence while also offering novel theoretical insights. Papers that do not advance theory or design in a significant way will be desk rejected.
              </li>
              <li>
                Each paper is expected to have a clear theoretical or design science grounding and to articulate its contribution to the broader IS literature, whether it be by challenging existing assumptions, integrating streams of research, unveiling new relationships and constructs, or designing new artifacts.
              </li>
              <li>
                We welcome diverse research methodologies and encourage authors to employ the approach best suited to their research question. Submissions may be quantitative (e.g. large-scale surveys, experiments, analytics), qualitative (e.g. case studies, ethnographies, interviews), design science (artifacts and solutions demonstrating IT innovation), or analytical/modeling studies.
              </li>
              <li>
                While we welcome research that draws on perspectives from computer science, management, economics, psychology, sociology, organization science, and other related disciplines, our focus is on information systems and information management. Any papers narrowly focused (e.g., marketing or agriculture) will be desk rejected.
              </li>
              <li>
                Novel combinations of theories or methods that address complex IS phenomena are welcomed. Regardless of approach, all submissions must demonstrate methodological rigor, sound analysis, and validity of results. The journal ensures a rich methodological plurality that advances the IS field’s knowledge base.
              </li>
            </ul>
          </div>
        </section>

        {/* Article Types */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Article Types
          </h2>
          <div className="text-gray-700 leading-relaxed space-y-8 text-lg">
            <div>
              <h3 className="text-2xl font-semibold mb-3">Research Articles</h3>
              <p>
                Full-length, theoretically grounded manuscripts that advance knowledge in information and management through rigorous conceptual development and empirical validation. Submissions should clearly align with the journal’s scope and mission.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">Research Methods Articles</h3>
              <p>
                These articles focus on advancing the practice of doing research. This includes papers that introduce or refine methodologies (quantitative, qualitative, or computational, including AI-enabled methods), discuss innovations in data collection or analysis, or reflect on research design, theory building, and scholarly inquiry.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">Theory and Review Articles</h3>
              <p>
                These submissions offer integrative reviews of existing literature and develop frameworks that organize knowledge and guide future research. Authors are encouraged to identify gaps, evaluate theoretical contributions, and propose novel directions or conceptual models that shape the evolution of the field.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-3">Research Notes</h3>
              <p>
                Short-form articles that provide timely and focused contributions, such as replication studies, critical re-evaluations of past findings, or exploratory research that challenges prevailing assumptions. This category welcomes contrarian perspectives and constructive critique that fosters healthy academic debate.
              </p>
            </div>

            <p className="font-medium italic text-gray-800 mt-8">
              A Leading Outlet for Cutting-Edge Scholarship
            </p>
            <p>
              As a premier journal in information systems and information management, IJIM aspires to publish only the highest quality scholarship in the discipline. We are dedicated to maintaining a rigorous peer-review process and upholding ethical publication standards to ensure excellence and integrity in the research we disseminate. The journal seeks out groundbreaking and forward-looking studies that push the boundaries of current knowledge and explore emerging frontiers in information systems research. Our goal is to remain at the forefront of the field, by attracting influential research that will set scholarly agendas and guide future inquiry. In line with this goal, IJIM promotes innovative and theory-driven research that is also relevant and insightful for global audiences of scholars. Through its broad scope and unwavering commitment to rigor, IJIM positions itself as a premier venue for cutting-edge IS research. We invite authors to submit their best work to IJIM, confident that our journal provides an authoritative platform to advance the state of knowledge and practice in information systems and to shape the future direction of the field.
            </p>
          </div>
        </section>

        {/* Open Data Policy */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Open Data Policy
          </h2>
          <div className="text-gray-700 leading-relaxed space-y-6 text-lg">
            <p>
              <strong>International Journal of Information Management</strong> is committed to research transparency and reproducibility through its Open Data policy. Authors are required to:
            </p>

            <ul className="list-disc pl-6 space-y-3">
              <li>Deposit their research data in a relevant data repository</li>
              <li>Include appropriate citations and links to these datasets in their article</li>
              <li>Provide a Research Data Availability Statement</li>
            </ul>

            <p>
              If data sharing is not possible due to ethical, legal, or proprietary constraints, authors must include a detailed statement explaining why the research data cannot be shared.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}