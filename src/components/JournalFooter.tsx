// components/journal/JournalFooter.tsx
import Link from 'next/link'; // or replace with <a> if not using Next.js

export default function JournalFooter() {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 pt-10 pb-8 px-6 md:px-12 text-gray-700 text-sm">
      <div className="max-w-7xl mx-auto">
        {/* ISSN + Copyright */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 border-b border-gray-300 pb-6">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div>
              <strong>Online ISSN: 2667-0968</strong>
            </div>
            {/* Print ISSN not prominently shown for this journal – omit or comment if needed */}
            {/* <div>Print ISSN: XXXXXXXX</div> */}
          </div>

          <div className="text-right md:text-left">
            <p>
              Copyright © 2026 Elsevier Ltd. All rights reserved, including those for
              text and data mining, AI training, and similar technologies.
            </p>
          </div>
        </div>

        {/* Three-column sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* For authors */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-300">
              For authors
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://www.elsevier.com/researcher/author"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resources for authors →
                </Link>
              </li>
              <li>
                <Link
                  href="https://authors.elsevier.com/tracking/landingpage/selection.do"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Track your accepted paper →
                </Link>
              </li>
              <li>
                <Link
                  href="https://journalfinder.elsevier.com/"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Journal Finder →
                </Link>
              </li>
              <li>
                <Link
                  href="https://researcheracademy.elsevier.com/"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Researcher Academy →
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.elsevier.com/about/policies-and-standards/copyright/permissions"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Rights and permissions →
                </Link>
              </li>
              <li>
                <Link
                  href="https://service.elsevier.com/app/home/supporthub/publishing/#authors"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Journal Article Publishing Support Center →
                </Link>
              </li>
            </ul>
          </div>

          {/* For editors */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-300">
              For editors
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://www.elsevier.com/editor"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resources for editors →
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.elsevier.com/editor/perk"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Publishing Ethics Resource Kit →
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.elsevier.com/editor/role/guest"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Guest editors →
                </Link>
              </li>
            </ul>
          </div>

          {/* For reviewers */}
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-300">
              For reviewers
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="https://www.elsevier.com/reviewer"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resources for reviewers →
                </Link>
              </li>
              <li>
                <Link
                  href="https://www.elsevier.com/reviewer/role#3-recognizing-reviewers"
                  className="hover:text-blue-600 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Reviewer recognition →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Optional: extra Elsevier footer links if you want full replication */}
        {/* <div className="mt-10 pt-6 border-t border-gray-300 text-xs text-gray-500 flex flex-wrap justify-center md:justify-between gap-4"> ... </div> */}
      </div>
    </footer>
  );
}