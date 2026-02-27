// components/journal/ScienceDirectFooter.tsx
import Link from 'next/link'; // Replace with <a> if not using Next.js

export default function ScienceDirectFooter() {
  return (
    <footer className="bg-white border-t border-gray-200 pt-6 pb-10 px-6 md:px-12 text-sm text-gray-700">
      {/* Orange top border line (as in screenshot) */}
      <div className="border-t-4 border-orange-500 w-full mb-6"></div>

      <div className="max-w-7xl mx-auto">
        {/* Top row: Logo + links */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          {/* Elsevier logo (tree) – use SVG or image */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-800 rounded-full flex items-center justify-center text-white font-bold text-xs">
              {/* Placeholder for tree logo – replace with real SVG/image */}
              E
            </div>
            <span className="text-gray-900 font-semibold">ELSEVIER</span>
          </div>

          {/* Navigation links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-end text-blue-600">
            <Link href="https://www.elsevier.com/solutions/sciencedirect" target="_blank" rel="noopener noreferrer" className="hover:underline">
              About ScienceDirect →
            </Link>
            <Link href="#" className="hover:underline"> {/* Replace with actual remote access URL */}
              Remote access
            </Link>
            <Link href="https://service.elsevier.com/app/contact/supporthub/sciencedirect/" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Contact and support →
            </Link>
            <Link href="https://www.elsevier.com/legal/elsevier-website-terms-and-conditions" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Terms and conditions →
            </Link>
            <Link href="https://www.elsevier.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:underline">
              Privacy policy →
            </Link>
            <Link href="#" className="hover:underline"> {/* Cookie settings – usually opens modal */}
              Cookie settings
            </Link>
          </nav>

          {/* RELX logo */}
          <div className="text-gray-500 font-semibold">
            © RELX™
          </div>
        </div>

        {/* Copyright notice */}
        <div className="text-center md:text-left mb-4">
          <p>
            All content on this site: Copyright © 2026 Elsevier B.V., its licensors, and contributors. All rights are reserved, including those for text and data mining, AI training, and similar technologies. For all open access content, the relevant licensing terms apply.
          </p>
        </div>

        {/* Optional small elements at very bottom (feedback, etc.) */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 border-t border-gray-200 pt-4">
          <div>
            {/* Hidden or optional perk link as in some pages */}
            <a
              href="https://www.elsevier.com/editor/perk"
              className="text-blue-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Publishing Ethics Resource Kit
            </a>
          </div>

          <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded border border-gray-300 text-xs font-medium">
            FEEDBACK
          </button>
        </div>
      </div>
    </footer>
  );
}