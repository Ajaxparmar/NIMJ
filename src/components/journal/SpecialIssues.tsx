// components/journal/SpecialIssuesSection.tsx
import { ExternalLink } from 'lucide-react';

interface SpecialIssue {
  title: string;
  editors: string;
  deadline: string;
}

const specialIssues: SpecialIssue[] = [
  {
    title: "Human-Centered Generative AI",
    editors:
      "Edited by Professor Ilias Pappas, Dr. Stan Karanasios, Dr. Bonnie Nardi, Dr. Lionel Robert",
    deadline: "29 September 2025",
  },
  {
    title: "Future of AI in Marketing",
    editors:
      "Edited by Michael Czinkota, Suraksha Gupta, Yichuan Wang, Parth Patel",
    deadline: "17 September 2025",
  },
  {
    title: "IM in the Digital Era",
    editors:
      "Edited by Prof. Domingo Ribeiro Soriano, Prof. Daniel Palacios-Marqués",
    deadline: "17 September 2025",
  },
  {
    title: "Culture and Morphing the Real World into the Virtual World",
    editors: "Edited by Dr. Michel Laroche",
    deadline: "11 July 2025",
  },
];

export default function SpecialIssuesSection() {
  return (
    <section className="py-12 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Special issues and article collections
        </h2>

        {/* Grid of Special Issues */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {specialIssues.map((issue, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-blue-700 hover:underline mb-3">
                <a href="#" className="cursor-pointer">
                  {issue.title}
                </a>
              </h3>

              <p className="text-gray-700 text-sm mb-2">{issue.editors}</p>

              <p className="text-sm text-gray-600 font-medium">
                {issue.deadline}
              </p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://www.sciencedirect.com/journal/international-journal-of-information-management/special-issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition-colors"
          >
            View all special issues and article collections
          </a>

          <a
            href="https://www.sciencedirect.com/journal/international-journal-of-information-management/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-blue-700 text-white font-medium rounded hover:bg-blue-800 transition-colors"
          >
            View all issues
          </a>
        </div> */}
      </div>
    </section>
  );
}