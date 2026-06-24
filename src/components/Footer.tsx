import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="border-t-4 border-[#145b8f] bg-[#fffdf9] py-8 text-sm text-[#706861]">
      <div className="journal-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-[#2f2925]">
            <span className="grid h-10 w-10 place-items-center bg-[#145b8f] text-white"><BookOpen className="h-5 w-5" /></span>
            <span className="journal-serif font-bold">NMJI</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="https://www.elsevier.com/solutions/sciencedirect" target="_blank" className="journal-link">About ScienceDirect</Link>
            <Link href="/journal/the-national-medical-journal-of-india/pages/Support" className="journal-link">Contact and support</Link>
            <Link href="https://www.elsevier.com/legal/elsevier-website-terms-and-conditions" target="_blank" className="journal-link">Terms and conditions</Link>
            <Link href="https://www.elsevier.com/legal/privacy-policy" target="_blank" className="journal-link">Privacy policy</Link>
          </nav>
        </div>
        <p className="mt-7 border-t border-[#b8ccd9] pt-6 text-xs leading-6">
          All content on this site: Copyright © 2026 Elsevier B.V., its licensors, and contributors. For open access content, the relevant licensing terms apply.
        </p>
      </div>
    </footer>
  );
}
