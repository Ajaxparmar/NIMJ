// src/app/pages/open-access/page.tsx  (or app/open-access/page.tsx)
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export default function OpenAccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          {/* Left Sidebar - Table of Contents (like Elsevier left pane) */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Open Access
              </h2>

              <nav className="space-y-1 text-sm">
                <div className="font-medium text-gray-800 mb-2">Introduction</div>
                <ul className="space-y-1 pl-4">
                  <li>
                    <Link href="#introduction" className="text-blue-600 hover:underline block">
                      Introduction
                    </Link>
                  </li>
                </ul>

                <div className="font-medium text-gray-800 mt-6 mb-2">Open Access Licences</div>
                <ul className="space-y-1 pl-4">
                  <li>
                    <Link href="#user-rights" className="text-blue-600 hover:underline block">
                      User rights
                    </Link>
                  </li>
                  <li>
                    <Link href="#cc-by" className="text-blue-600 hover:underline block">
                      Creative Commons Attribution (CC BY)
                    </Link>
                  </li>
                  <li>
                    <Link href="#cc-by-nc" className="text-blue-600 hover:underline block">
                      Creative Commons Attribution-NonCommercial (CC BY-NC)
                    </Link>
                  </li>
                  <li>
                    <Link href="#cc-by-nc-nd" className="text-blue-600 hover:underline block">
                      Creative Commons Attribution-NonCommercial-NoDerivs (CC BY-NC-ND)
                    </Link>
                  </li>
                </ul>

                <div className="font-medium text-gray-800 mt-6 mb-2">Article Publishing Charge (APC)</div>
                <ul className="space-y-1 pl-4">
                  <li>
                    <Link href="#apc" className="text-blue-600 hover:underline block">
                      APC
                    </Link>
                  </li>
                  <li>
                    <Link href="#best-price" className="text-blue-600 hover:underline block">
                      Best price promise
                    </Link>
                  </li>
                </ul>

                <div className="font-medium text-gray-800 mt-6 mb-2">Policies</div>
                <ul className="space-y-1 pl-4">
                  <li>
                    <Link href="#policies" className="text-blue-600 hover:underline block">
                      Policies
                    </Link>
                  </li>
                </ul>

                <div className="font-medium text-gray-800 mt-6 mb-2">Author Resources and Support</div>
                <ul className="space-y-1 pl-4">
                  <li>
                    <Link href="#resources" className="text-blue-600 hover:underline block">
                      Learn more about
                    </Link>
                  </li>
                  <li>
                    <Link href="#contact" className="text-blue-600 hover:underline block">
                      Contact details
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-12">
              {/* Introduction */}
              <section id="introduction">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Introduction</h2>
                <p className="text-gray-700 leading-relaxed">
                  International Journal of Information Management offers authors two choices to publish their research:
                </p>

                <div className="mt-6 overflow-x-auto">
                  <table className="min-w-full border border-gray-200">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-6 py-4 text-left font-medium text-gray-900 border-b">
                          Open access
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-900 border-b">
                          Subscription
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-6 py-4 border-b align-top">
                          Also called gold open access. Articles are freely available to both subscribers and the wider public with permitted reuse.
                        </td>
                        <td className="px-6 py-4 border-b align-top">
                          Articles are made available to subscribers as well as developing countries and patient groups through our access programs.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 text-gray-700">
                  In accordance with funding body requirements, Elsevier offers alternative open access publishing options. Visit our{' '}
                  <Link
                    href="https://www.elsevier.com/open-access"
                    className="text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    open access page
                  </Link>{' '}
                  for full information. Your publication choice will have no effect on the peer review process or acceptance of your submission.
                </p>
              </section>

              {/* Open Access Licences */}
              <section id="user-rights">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Open Access Licences
                </h2>

                <h3 className="text-2xl font-semibold mb-4">User rights</h3>
                <p className="text-gray-700">
                  All articles published open access will be immediately and permanently free for everyone to read and download. We offer authors a choice of user licenses, which define the permitted reuse of articles. We currently offer the following license(s) for this journal:
                </p>

                <h3 id="cc-by" className="text-2xl font-semibold mt-8 mb-4">
                  Creative Commons Attribution (CC BY)
                </h3>
                <p className="text-gray-700">
                  Allows users to: distribute and copy the article; create extracts, abstracts, and other revised versions, adaptations or derivative works of or from an article (such as a translation); include in a collective work (such as an anthology); and text or data mine the article. These uses are permitted for commercial and non-commercial purposes, and provided the user gives appropriate credit to the author(s) (with a link to the formal publication through the relevant DOI); includes a link to the license; indicates if changes were made; and does not represent the author(s) as endorsing the adaptation of the article or modify the article in such a way as to damage the authors' honor or reputation.
                </p>

                <h3 id="cc-by-nc" className="text-2xl font-semibold mt-8 mb-4">
                  Creative Commons Attribution-NonCommercial (CC BY-NC)
                </h3>
                <p className="text-gray-700">
                  Allows users to: distribute and copy the article; create extracts, abstracts, and other revised versions, adaptations or derivative works of or from an article (such as a translation); include in a collective work (such as an anthology); and text or data mine the article. These uses are permitted only for non-commercial purposes, and provided the user gives appropriate credit to the author(s) (with a link to the formal publication through the relevant DOI); includes a link to the license; indicates if changes were made; and does not represent the author(s) as endorsing the adaptation of the article or modify the article in such a way as to damage the authors' honor or reputation.
                </p>

                <h3 id="cc-by-nc-nd" className="text-2xl font-semibold mt-8 mb-4">
                  Creative Commons Attribution-NonCommercial-NoDerivs (CC BY-NC-ND)
                </h3>
                <p className="text-gray-700">
                  Allows users to: distribute and copy the article; and include in a collective work (such as an anthology). These uses are permitted only for non-commercial purposes, and provided the user gives appropriate credit to the author(s) (with a link to the formal publication through the relevant DOI); provides a link to the license; and does not alter or modify the article.
                </p>

                <p className="mt-6 text-gray-700">
                  If you need to comply with your funding body policy you can apply for a CC BY license after your manuscript is accepted for publication.
                </p>
              </section>

              {/* Article Publishing Charge (APC) */}
              <section id="apc">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Article Publishing Charge (APC)
                </h2>
                <p className="text-gray-700 mb-6">
                  To provide open access, this journal has a publication fee (Article Publishing Charge, APC) which needs to be met by the authors, or their institution or funders, for each article published open access. This ensures your article will be immediately and permanently free to access by everyone.
                </p>

                <div className="overflow-x-auto mb-6">
                  <table className="min-w-full border border-gray-200">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="px-6 py-4 text-left font-medium text-gray-900 border-b">
                          Article type
                        </th>
                        <th className="px-6 py-4 text-left font-medium text-gray-900 border-b">
                          Article Publishing Charge (excl. taxes)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-6 py-4 border-b">All articles</td>
                        <td className="px-6 py-4 border-b font-medium">USD 3990</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h3 className="text-2xl font-semibold mb-4">Best price promise</h3>
                <p className="text-gray-700">
                  Our Online Author Communication System (OACS) ensures you are offered the lowest possible Article Publishing Charge to publish an article in your chosen journal. During submission you will be presented with a personalized OA Article Publishing Charge based on your individual context (your country, institutional affiliation, and any society membership for example) as well as considering the journal involved.
                </p>
                <p className="mt-4">
                  <Link
                    href="https://www.elsevier.com/open-access/pricing"
                    className="text-blue-600 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn more about Elsevier's pricing policy →
                  </Link>
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}