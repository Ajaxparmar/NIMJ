// components/journal/EditorInChief.tsx
import { ExternalLink } from 'lucide-react';

export default function EditorInChief() {
  return (
    <section className="bg-gray-50 border-t border-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-gray-900">
            Editor-in-Chief
          </h2>
          <a
            href="https://www.sciencedirect.com/journal/international-journal-of-information-management/about/editorial-board"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline text-sm font-medium flex items-center gap-1"
          >
            View full editorial board
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Editor card */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-3xl">
          {/* Circular photo */}
          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-300 border-4 border-white shadow-md flex-shrink-0">
            {/* Replace with actual image URL when available */}
            {/* Example: <img src="https://example.com/michael-chau.jpg" alt="Michael Chau" className="w-full h-full object-cover" /> */}
            <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs text-center bg-gray-200">
              <img src="/servlet.jpeg" alt="Michael Chau" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Text content */}
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              Michael Chau, PhD
            </h3>
            <p className="text-gray-700 mt-1 text-base">
              The University of Hong Kong, Hong Kong, Hong Kong
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}