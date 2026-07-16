import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import { Target, TrendingUp } from 'lucide-react';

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
      'International Business, Trade Policy, Global Management',
    ],
  },
  {
    title: '5. Agriculture & Allied Sciences',
    items: [
      'Crop Science, Agronomy, Soil Science, Plant Pathology',
      'Horticulture, Floriculture, Precision Agriculture',
      'Agricultural Economics, Farm Management, Rural Development',
      'Food Science, Food Technology, Food Safety & Quality',
      'Animal Husbandry, Veterinary Science, Fisheries',
      'Climate-Smart Agriculture, Sustainable Farming',
    ],
  },
  {
    title: '6. Medical Science & Health Sciences',
    items: [
      'Clinical Medicine, Pathology, Radiology, Surgery',
      'Cardiology, Oncology, Neurology, Endocrinology',
      'Community Medicine, Epidemiology, Preventive Medicine',
      'Medical Education, Clinical Research, Evidence-Based Medicine',
      'Ayurveda, Homeopathy, Traditional Medicine',
      'Telemedicine, Digital Health, Health Technology',
    ],
  },
  {
    title: '7. Pharmacy & Pharmaceutical Sciences',
    items: [
      'Pharmaceutical Chemistry, Drug Design & Discovery',
      'Pharmacology, Toxicology, Clinical Pharmacy',
      'Pharmaceutics, Drug Delivery Systems, Biopharmaceutics',
      'Pharmacovigilance, Regulatory Affairs, Pharmaceutical Management',
      'Herbal Medicine, Natural Product Research',
    ],
  },
  {
    title: '8. Biotechnology & Life Sciences',
    items: [
      'Molecular Biology, Genetics, Genomics, Proteomics',
      'Microbiology, Immunology, Virology, Bacteriology',
      'Biochemistry, Structural Biology, Cell Biology',
      'Industrial Biotechnology, Fermentation Technology',
      'Agricultural Biotechnology, Environmental Biotechnology',
      'CRISPR, Gene Editing, Synthetic Biology',
    ],
  },
  {
    title: '9. Education & Pedagogy',
    items: [
      'Educational Technology, E-Learning, Blended Learning',
      'Curriculum Development, Instructional Design',
      'Higher Education Policy, Institutional Research',
      'Special Education, Inclusive Education',
      'Teacher Education, Professional Development',
      'Assessment, Evaluation, and Learning Outcomes',
      'Comparative Education, Global Education Systems',
    ],
  },
  {
    title: '10. Social Sciences',
    items: [
      'Sociology, Social Anthropology, Cultural Studies',
      'Political Science, Governance, Policy Studies',
      'International Relations, Diplomacy, Foreign Policy',
      'Gender Studies, Women Empowerment, Feminist Theory',
      'Development Studies, Poverty Alleviation, Social Welfare',
      'Urban Studies, Rural Sociology, Community Development',
    ],
  },
  {
    title: '11. Commerce & Economics',
    items: [
      'Accounting, Auditing, Financial Reporting',
      'Taxation, GST, Corporate Governance',
      'Macroeconomics, Microeconomics, Econometrics',
      'Banking, Insurance, Capital Markets',
      'E-Commerce, Digital Economy, FinTech',
      'Development Economics, International Trade, WTO',
    ],
  },
  {
    title: '12. Law & Legal Studies',
    items: [
      'Constitutional Law, Administrative Law, Judicial Review',
      'Criminal Law, Criminology, Penology',
      'Corporate Law, Intellectual Property Rights',
      'International Law, Human Rights Law, Refugee Law',
      'Environmental Law, Cyber Law, Technology Law',
      'Family Law, Labour Law, Alternative Dispute Resolution',
    ],
  },
  {
    title: '13. Humanities & Social Sciences',
    items: [
      'Philosophy, Ethics, Aesthetics, Logic',
      'History, Historiography, Archival Studies',
      'Cultural Heritage, Heritage Management, Museum Studies',
      'Linguistics, Applied Linguistics, Sociolinguistics',
      'Literature (English, Regional, Comparative, World)',
      'Translation Studies, Discourse Analysis',
    ],
  },
  {
    title: '14. Environmental Science & Sustainability',
    items: [
      'Environmental Management, Pollution Control',
      'Climate Change, Global Warming, Carbon Footprint',
      'Biodiversity Conservation, Wildlife Management',
      'Renewable Energy, Green Technology, Clean Tech',
      'Water Resource Management, Hydrology',
      'Sustainable Development Goals (SDGs), ESG Research',
    ],
  },
  {
    title: '15. Mathematics & Statistics',
    items: [
      'Pure Mathematics: Algebra, Topology, Number Theory',
      'Applied Mathematics: Differential Equations, Optimization',
      'Statistics, Probability Theory, Stochastic Processes',
      'Computational Mathematics, Numerical Analysis',
      'Operations Research, Game Theory, Graph Theory',
    ],
  },
  {
    title: '16. Physics & Chemistry',
    items: [
      'Condensed Matter Physics, Quantum Mechanics, Astrophysics',
      'Organic Chemistry, Inorganic Chemistry, Physical Chemistry',
      'Analytical Chemistry, Green Chemistry, Polymer Chemistry',
      'Spectroscopy, Crystallography, Thermodynamics',
      'Materials Chemistry, Nanochemistry, Electrochemistry',
    ],
  },
  {
    title: '17. Nursing & Allied Health',
    items: [
      'Clinical Nursing Practice, Nursing Education, Nursing Research',
      'Midwifery, Obstetric Nursing, Pediatric Nursing',
      'Critical Care Nursing, Emergency Nursing',
      'Physiotherapy, Occupational Therapy, Rehabilitation',
      'Medical Laboratory Technology, Radiology Technology',
    ],
  },
  {
    title: '18. Public Health & Epidemiology',
    items: [
      'Epidemiology, Disease Surveillance, Outbreak Investigations',
      'Health Policy, Health Systems Research, Global Health',
      'Maternal and Child Health, Reproductive Health',
      'Mental Health Promotion, Substance Use, Addiction',
      'Nutrition Science, Dietetics, Nutraceuticals',
    ],
  },
  {
    title: '19. Psychology & Behavioral Sciences',
    items: [
      'Clinical Psychology, Counseling, Psychotherapy',
      'Cognitive Psychology, Neuropsychology, Behavioral Neuroscience',
      'Educational Psychology, Developmental Psychology',
      'Organizational Psychology, Industrial Psychology',
      'Positive Psychology, Well-being Research',
    ],
  },
  {
    title: '20. Architecture & Urban Planning',
    items: [
      'Architectural Design, Urban Design, Landscape Architecture',
      'Sustainable Architecture, Green Building, LEED',
      'Urban Planning, Regional Planning, Smart Cities',
      'Heritage Conservation, Adaptive Reuse',
      'Infrastructure Planning, Transportation Planning',
    ],
  },
  {
    title: '21. Journalism & Media Studies',
    items: [
      'Print, Broadcast, and Digital Journalism',
      'Media Ethics, Press Freedom, Investigative Journalism',
      'Mass Communication, Advertising, Public Relations',
      'Social Media Studies, Digital Media, Online Journalism',
      'Film Studies, Photography, Visual Communication',
    ],
  },
  {
    title: '22. Innovation, Entrepreneurship & Technology Management',
    items: [
      'Technology Transfer, Commercialization, Start-up Ecosystems',
      'Design Thinking, Frugal Innovation, Reverse Innovation',
      'Patent Studies, Intellectual Property Strategy',
      'Industry 4.0, Digital Transformation, Smart Manufacturing',
      'Knowledge Management, Organizational Learning',
    ],
  },
  {
    title: '23. Other Interdisciplinary & Emerging Domains',
    items: [
      'Disaster Management, Risk Assessment, Emergency Planning',
      'Sports Science, Exercise Physiology, Sports Management',
      'Library & Information Science, Bibliometrics, Scientometrics',
      'Fashion Design, Textile Technology, Apparel Management',
      'Tourism, Hospitality Management, Event Management',
      'Defense Studies, Strategic Studies, Security Studies',
      'Space Science, Astrobiology, Remote Sensing',
    ],
  },
];

const articleTypes = [
  'Original Research Articles',
  'Review Papers',
  'Short Communications',
  'Case Studies',
  'Book Reviews',
  'Scholarly Articles',
];

export default function ScopePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8 bg-white p-8 shadow-lg md:p-12">
          <div className="mb-6 flex items-center">
            <Target className="mr-4 h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900 md:text-5xl">Aims and Scope</h1>
          </div>
          <p className="text-xl leading-relaxed text-gray-600">
            The International Journal of Multidisciplinary Academic Review (IJMAR) publishes
            high-quality, peer-reviewed scholarly work across a wide range of academic
            disciplines. The journal actively encourages submissions that are interdisciplinary,
            innovative, and of relevance to the global academic and professional community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <section className="bg-white p-8 shadow-lg md:p-12">
              <h2 className="mb-6 inline-block border-b-4 border-blue-600 pb-3 text-3xl font-bold text-gray-900">
                Primary Scope
              </h2>
              <p className="mb-8 text-lg leading-8 text-gray-700">
                The following domains represent the primary, though not exhaustive, scope of the
                journal:
              </p>
              <div className="space-y-6">
                {scopeDomains.map((domain) => (
                  <article key={domain.title} className="border-l-4 border-blue-600 bg-gray-50 p-6">
                    <h3 className="mb-4 text-xl font-bold text-gray-900">{domain.title}</h3>
                    <ul className="space-y-2">
                      {domain.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-gray-700">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <p className="mt-8 rounded-xl bg-blue-50 p-5 leading-8 text-blue-950">
                <strong>Note:</strong> The above list is indicative and not exhaustive. IJMAR
                welcomes manuscripts from any academic discipline that contributes to the
                advancement of knowledge and meets the quality standards of the journal.
              </p>
            </section>

            <section className="bg-white p-8 shadow-lg md:p-12">
              <h2 className="mb-6 inline-block border-b-4 border-blue-600 pb-3 text-3xl font-bold text-gray-900">
                Article Types
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {articleTypes.map((type) => (
                  <div key={type} className="flex items-center gap-3 bg-gray-50 p-4">
                    <TrendingUp className="h-6 w-6 shrink-0 text-blue-600" />
                    <span className="font-medium text-gray-900">{type}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="bg-white p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">For Authors</h3>
              <p className="mb-4 text-sm text-gray-700">
                Interested in submitting multidisciplinary research to IJMAR?
              </p>
              <div className="space-y-2">
                <a
                  href="/journal/the-national-medical-journal-of-india/pages/Submit"
                  className="block bg-blue-600 px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Submit Paper
                </a>
                <a
                  href="/journal/the-national-medical-journal-of-india/pages/Scope/author-guidelines"
                  className="block bg-gray-200 px-4 py-3 text-center font-semibold text-gray-700 transition-colors hover:bg-gray-300"
                >
                  Author Guidelines
                </a>
              </div>
            </div>

            <div className="bg-white p-6 shadow-lg">
              <h3 className="mb-4 text-xl font-bold text-gray-900">Publication Details</h3>
              <div className="space-y-3 text-sm">
                <div className="border-l-4 border-blue-600 pl-4">
                  <p className="text-gray-500">Frequency</p>
                  <p className="font-semibold text-gray-900">Quarterly</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <p className="text-gray-500">Review Process</p>
                  <p className="font-semibold text-gray-900">Double-Blind Peer Review</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <p className="text-gray-500">Access</p>
                  <p className="font-semibold text-gray-900">Open Access</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <p className="text-gray-500">Language</p>
                  <p className="font-semibold text-gray-900">English</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
