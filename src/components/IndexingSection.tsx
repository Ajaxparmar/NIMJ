import { Database, Target } from 'lucide-react';

export default function IndexingSection() {
const databases = [
  ['Google Scholar', 'Freely accessible academic search engine indexing all IJMAR articles'],
  ['Crossref', 'DOI registration and citation tracking for all published articles'],
  ['ROAD', "ISSN International Centre's Directory of Open Access Scholarly Resources"],
  ['OpenAlex', 'Open and comprehensive scholarly research graph platform'],
  ['ResearchBib', 'Academic journal indexing and research resource database'],
  ['DRJI', 'Directory of Research Journals Indexing — global journal registry'],
  ['CiteFactor', 'International scientific publishing indexing and citation service'],
  ['Dimensions', 'Linked research data platform covering grants, publications & patents'],
  ['Semantic Scholar', 'AI-powered academic search and discovery engine (Allen Institute)'],
  ['BASE', "Bielefeld Academic Search Engine — one of the world's largest OA search engines"],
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

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-4 border-blue-600 pb-3 inline-block">
        Indexing &amp; Abstracting
      </h2>
      <p className="mb-8 text-lg leading-8 text-gray-700">
        IJMAR is committed to maximizing the visibility, discoverability, and academic impact of
        all published research. The journal is currently indexed and abstracted in the following
        leading scholarly databases, repositories, and academic search engines.
      </p>

      <div className="mb-8">
        <div className="flex items-center mb-4">
          <Database className="w-6 h-6 text-blue-600 mr-2" />
          <h3 className="text-xl font-semibold text-gray-900">Current Indexing &amp; Abstracting</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {databases.map(([name, description]) => (
            <div 
              key={name}
              className="flex items-start space-x-3 bg-gray-50 rounded-lg p-4 hover:bg-blue-50 transition-colors duration-200"
            >
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">
                <strong className="text-gray-900">{name}</strong> — {description}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 p-6 border-l-4 border-blue-600">
        <div className="flex items-center gap-2 text-blue-900">
          <Target className="h-6 w-6" />
          <h3 className="text-xl font-semibold">Target Indexing (In Progress)</h3>
        </div>
        <p className="mt-3 text-gray-700">
          IJMAR is actively working towards achieving indexing in the following prestigious databases:
        </p>
        <ul className="mt-4 space-y-2 text-gray-700">
          {targetIndexing.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm font-semibold text-blue-950">
          Note: IJMAR does NOT make false claims of Scopus or WoS indexing. The above are stated goals.
        </p>
      </div>

      <div className="mt-8 bg-green-50 rounded-xl p-6 border-l-4 border-green-600">
        <h3 className="text-xl font-semibold text-green-900">DOI Registration</h3>
        <p className="text-gray-700">
          Every article published in IJMAR is assigned a unique Digital Object Identifier (DOI)
          through Crossref, the official DOI registration agency for academic publications. The
          DOI ensures permanent, stable, and reliable online access to published articles and
          facilitates accurate citation tracking.
        </p>
      </div>
    </section>
  );
}
