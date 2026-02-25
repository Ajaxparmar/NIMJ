// components/journal/ScienceDirectHeader.tsx
import { ChevronDown, ExternalLink, Search } from 'lucide-react';

export default function ScienceDirectHeader() {
  return (
    <header className="bg-white">
      {/* 1. Global ScienceDirect Top Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center text-sm">
          {/* Left: Logo + Links */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              {/* ScienceDirect logo approximation - orange/green tree icon + text */}
              <span className="text-2xl font-bold text-green-700">🌳</span>
              <span className="font-bold text-orange-600">ScienceDirect</span>
            </div>
            <a href="#" className="text-gray-700 hover:text-blue-700">
              Journals & Books
            </a>
          </div>

          {/* Right: Utility links */}
          <div className="flex items-center gap-6 text-gray-700">
            <a href="#" className="hover:text-blue-700 flex items-center gap-1">
              <span>?</span> Help
            </a>
            <a href="#" className="hover:text-blue-700 flex items-center gap-1">
              <Search className="h-4 w-4" /> Search
            </a>
            <a href="#" className="hover:text-blue-700">My account</a>
            <a href="#" className="hover:text-blue-700 font-medium">Sign in</a>
          </div>
        </div>
      </div>

      {/* 2. Journal Banner / Cover + Title + Metrics */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
            {/* Journal Cover Image Placeholder */}
            <div className="w-48 h-64 bg-gray-300 rounded shadow-md flex-shrink-0 overflow-hidden border border-gray-400 relative">
              {/* Real image would go here; for now placeholder with text overlay */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-500 text-xs text-center p-2">
                Volume 87 April 2025<br />ISSN 0268-4012
              </div>
            </div>

            {/* Title + Metrics */}
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                International Journal of Information Management
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg">
                <span className="px-4 py-1.5 bg-green-100 text-green-800 rounded-full font-medium text-base">
                  Supports open access
                </span>

                <div className="flex items-center gap-2">
                  <span className="font-semibold">54.9</span>
                  <span className="text-gray-600">CiteScore</span>
                </div>

                <div className="h-6 border-l border-gray-400" /> {/* Vertical separator */}

                <div className="flex items-center gap-2">
                  <span className="font-semibold">27.0</span>
                  <span className="text-gray-600">Impact Factor</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Journal Main Navigation Bar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-3 gap-4">
            {/* Left: Main menu */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-gray-700">
              <button className="flex items-center gap-1 hover:text-blue-700 transition">
                Articles & Issues <ChevronDown className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-1 hover:text-blue-700 transition">
                About <ChevronDown className="h-4 w-4" />
              </button>
              <button className="flex items-center gap-1 hover:text-blue-700 transition">
                Publish <ChevronDown className="h-4 w-4" />
              </button>
              <a
                href="#"
                className="flex items-center gap-1 text-blue-700 hover:underline"
              >
                Order journal <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            {/* Right: Search + Submit + Guide */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-600 bg-white hover:border-gray-400 cursor-pointer">
                <Search className="h-4 w-4 text-gray-500" />
                Search in this journal
              </div>

              <a
                href="#"
                className="flex items-center gap-1 text-blue-700 hover:underline font-medium"
              >
                Submit your article <ExternalLink className="h-4 w-4" />
              </a>

              <a href="#" className="text-blue-700 hover:underline">
                Guide for authors
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}