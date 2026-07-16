import { Megaphone, CheckCircle, DollarSign, FileText, Users } from 'lucide-react';

export default function AnnouncementsSection() {
  const scopes = [
    'Engineering',
    'Computer Science',
    'Artificial Intelligence',
    'Data Science',
    'Management',
    'Agriculture',
    'Medical Science',
    'Pharmacy',
    'Biotechnology',
    'Education',
    'Social Sciences',
    'Commerce',
    'Economics',
    'Law',
    'Humanities',
    'Environmental Science',
    'Mathematics',
    'Physics',
    'Chemistry',
    'Nursing',
    'Public Health',
    'Psychology',
    'Literature',
    'Architecture',
    'Journalism',
    'Sustainability',
    'Innovation & Technology',
  ];

  const requirements = [
    {
      icon: FileText,
      title: 'Original Manuscripts',
      description: 'Research must be unpublished and not under review elsewhere',
    },
    {
      icon: Users,
      title: 'Global Submissions',
      description: 'Open to researchers, scholars, students, professionals, and policymakers',
    },
    {
      icon: CheckCircle,
      title: 'Similarity Below 15%',
      description: 'All submissions are screened before peer review',
    },
    {
      icon: DollarSign,
      title: 'Affordable APC',
      description: 'Waiver options are available for deserving researchers',
    },
  ];

  return (
    <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
      <div className="flex items-center mb-6">
        <Megaphone className="w-8 h-8 text-blue-600 mr-3" />
        <h2 className="text-3xl font-bold text-gray-900 border-b-4 border-blue-600 pb-3 inline-block">
          Announcements
        </h2>
      </div>

      {/* Main Announcement */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white mb-8 shadow-lg">
        <h3 className="text-2xl font-bold mb-3">
          Call for Papers - Volume 1 | Issue 2 | April 2025
        </h3>
        <p className="text-blue-100 mb-4">
          IJMAR invites original, unpublished, high-quality research papers, review articles,
          case studies, short communications, and scholarly articles from all academic disciplines.
        </p>
        <div className="grid gap-3 text-sm text-blue-50 sm:grid-cols-3">
          <p><strong>Deadline:</strong> 15 March 2025</p>
          <p><strong>Decision:</strong> Within 4-6 weeks</p>
          <p><strong>Publication:</strong> April 2025</p>
        </div>
      </div>

      {/* Requirements Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {requirements.map((req) => (
          <div 
            key={req.title}
            className="flex items-start space-x-4 bg-gray-50 rounded-xl p-5 hover:bg-blue-50 transition-colors duration-200"
          >
            <div className="bg-blue-600 rounded-lg p-3 flex-shrink-0">
              <req.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">{req.title}</h4>
              <p className="text-sm text-gray-600">{req.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Important Notes */}
      <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-r-xl p-6 mb-8">
        <h4 className="font-bold text-gray-900 mb-3">Important Requirements:</h4>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-yellow-600 mr-2">•</span>
            <span>Manuscripts must be written in English and follow IJMAR Author Guidelines strictly</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-600 mr-2">•</span>
            <span>Include a cover letter, title page, and blinded manuscript file</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-600 mr-2">•</span>
            <span>Submit via email to submissions@ijmar.org or through www.ijmar.org/submit</span>
          </li>
          <li className="flex items-start">
            <span className="text-yellow-600 mr-2">•</span>
            <span>All published articles are open access, assigned DOI, and freely available online</span>
          </li>
        </ul>
      </div>

      {/* Accepted Scopes */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Disciplines Invited
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {scopes.map((scope) => (
            <div 
              key={scope}
              className="bg-blue-50 rounded-lg px-4 py-3 text-sm text-gray-700 hover:bg-blue-100 transition-colors duration-200 text-center"
            >
              {scope}
            </div>
          ))}
        </div>
      </div>

      {/* Template Download */}
      <div className="mt-8 bg-gray-50 rounded-xl p-6">
        <h4 className="font-bold text-gray-900 mb-3">Submit Manuscript:</h4>
        <div className="flex flex-wrap gap-4">
          <a 
            href="/journal/the-national-medical-journal-of-india/pages/Scope/author-guidelines"
            className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
          >
            <FileText className="w-5 h-5 mr-2" />
            Author Guidelines
          </a>
          <a 
            href="mailto:submissions@ijmar.org"
            className="inline-flex items-center bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
          >
            Submit via Email
          </a>
        </div>
      </div>
    </section>
  );
}
