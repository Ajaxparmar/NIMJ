import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="border-t-4 border-[#145b8f] bg-[#fffdf9] py-8 text-sm text-[#706861]">
      <div className="journal-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-[#2f2925]">
            <span className="grid h-10 w-10 place-items-center bg-[#145b8f] text-white"><BookOpen className="h-5 w-5" /></span>
            <span className="journal-serif font-bold">IJMAR</span>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/journal/the-national-medical-journal-of-india/pages/About" className="journal-link">About IJMAR</Link>
            <Link href="/journal/the-national-medical-journal-of-india/pages/Support" className="journal-link">Contact and support</Link>
            <Link href="/journal/the-national-medical-journal-of-india/pages/Openaccess" className="journal-link">Open access</Link>
            <Link href="/journal/the-national-medical-journal-of-india/pages/Scope/author-guidelines" className="journal-link">Author guidelines</Link>
          </nav>
        </div>
        <p className="mt-7 border-t border-[#b8ccd9] pt-6 text-xs leading-6">
          International Journal of Multidisciplinary Academic Review (IJMAR). ISSN (Online):
          XXXX-XXXX | ISSN (Print): XXXX-XXXX. Email: editor@ijmar.org |
          submissions@ijmar.org. Website: www.ijmar.org. Published Quarterly: January | April |
          July | October. © 2025 IJMAR. All Rights Reserved. Creative Commons CC BY 4.0 License.
        </p>
      </div>
    </footer>
  );
}
