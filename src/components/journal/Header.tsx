// components/journal/ScienceDirectHeader.tsx
import { ChevronDown, ExternalLink, Search } from 'lucide-react';
import Link from 'next/link';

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


<nav className="bg-white border-b border-gray-200 shadow-sm">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-wrap items-center justify-between py-3 gap-4">
      {/* Left: Main menu with dropdowns */}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-medium text-gray-700">
        
        {/* Articles & Issues */}
        <div className="relative group">
          <input type="checkbox" id="articles-dd" className="peer hidden" />
          <label 
            htmlFor="articles-dd" 
            className="flex items-center gap-1 py-2 cursor-pointer select-none hover:text-blue-700 transition-colors"
          >
            Articles & Issues
            <ChevronDown className="h-4 w-4 transition-transform duration-200 peer-checked:rotate-180" />
          </label>
          <div className="
            absolute left-0 top-full z-50 mt-1
            hidden peer-checked:block group-hover:block
            w-64 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden
          ">
            <ul className="py-2 text-gray-800 text-sm">
              <li>
                <Link href="/pages/Current" className="block px-5 py-2.5 hover:bg-gray-50">
                  Latest issue
                </Link>
              </li>
              <li>
                <Link href="/pages/Archives" className="block px-5 py-2.5 hover:bg-gray-50">
                  All issues
                </Link>
              </li>
              <li>
                <Link href="/pages/special-issues" className="block px-5 py-2.5 hover:bg-gray-50">
                  Special issues and article collections
                </Link>
              </li>
              <li className="border-t border-gray-100 my-1"></li>
              <li>
                <Link href="/alerts" className="block px-5 py-2.5 hover:bg-gray-50">
                  Alerts setup
                </Link>
              </li>
              <li>
                <Link href="/rss" className="block px-5 py-2.5 hover:bg-gray-50">
                  RSS
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* About */}
        <div className="relative group">
          <input type="checkbox" id="about-dd" className="peer hidden" />
          <label 
            htmlFor="about-dd" 
            className="flex items-center gap-1 py-2 cursor-pointer select-none hover:text-blue-700 transition-colors"
          >
            About
            <ChevronDown className="h-4 w-4 transition-transform duration-200 peer-checked:rotate-180" />
          </label>
          <div className="
            absolute left-0 top-full z-50 mt-1
            hidden peer-checked:block group-hover:block
            w-56 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden
          ">
            <ul className="py-2 text-gray-800 text-sm">
              <li><Link href="/pages/About" className="block px-5 py-2.5 hover:bg-gray-50">Aims and scope</Link></li>
              <li><Link href="/pages/Editorial" className="block px-5 py-2.5 hover:bg-gray-50">Editorial board</Link></li>
              <li><Link href="/pages/Insights" className="block px-5 py-2.5 hover:bg-gray-50">Journal metrics</Link></li>
              <li><Link href="/partner-journals" className="block px-5 py-2.5 hover:bg-gray-50">Partner journals</Link></li>
              <li><Link href="/abstracting-indexing" className="block px-5 py-2.5 hover:bg-gray-50">Abstracting & indexing</Link></li>
            </ul>
          </div>
        </div>

        {/* Publish */}
        <div className="relative group">
          <input type="checkbox" id="publish-dd" className="peer hidden" />
          <label 
            htmlFor="publish-dd" 
            className="flex items-center gap-1 py-2 cursor-pointer select-none hover:text-blue-700 transition-colors"
          >
            Publish
            <ChevronDown className="h-4 w-4 transition-transform duration-200 peer-checked:rotate-180" />
          </label>
          <div className="
            absolute left-0 top-full z-50 mt-1
            hidden peer-checked:block group-hover:block
            w-64 bg-white border border-gray-200 rounded-md shadow-lg overflow-hidden
          ">
            <ul className="py-2 text-gray-800 text-sm">
              <li>
                <Link href="/pages/Submit" className="block px-5 py-2.5 hover:bg-gray-50">
                  Submit your article
                </Link>
              </li>
              <li>
                <Link href="/guide-for-authors" className="block px-5 py-2.5 hover:bg-gray-50">
                  Guide for authors
                </Link>
              </li>
              <li>
                <Link href="/track-paper" className="block px-5 py-2.5 hover:bg-gray-50">
                  Track your accepted paper
                </Link>
              </li>
              <li>
                <Link href="/researcher-academy" className="block px-5 py-2.5 hover:bg-gray-50">
                  Researcher Academy
                </Link>
              </li>
              <li>
                <Link href="/rights-permissions" className="block px-5 py-2.5 hover:bg-gray-50">
                  Rights and permissions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Order journal – external link example */}
        <Link
          href="https://shop.elsevier.com/journals/international-journal-of-information-management/0268-4012"
          className="flex items-center gap-1 text-blue-700 hover:underline py-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          Order journal <ExternalLink className="h-4 w-4" />
        </Link>
      </div>

      {/* Right side – using Link where appropriate */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 border border-gray-300 rounded px-3 py-1.5 text-sm text-gray-600 bg-white hover:border-gray-400 cursor-pointer transition">
          <Search className="h-4 w-4 text-gray-500" />
          Search in this journal
        </div>

        <Link
          href="/submit"
          className="flex items-center gap-1 text-blue-700 hover:underline font-medium"
        >
          Submit your article <ExternalLink className="h-4 w-4" />
        </Link>

        <Link href="/guide-for-authors" className="text-blue-700 hover:underline">
          Guide for authors
        </Link>
      </div>
    </div>
  </div>
</nav>

    </header>
  );
}