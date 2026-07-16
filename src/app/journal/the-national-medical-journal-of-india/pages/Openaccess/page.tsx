import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import Link from 'next/link';

const authorRights = [
  'Authors retain the copyright to their published work.',
  'Authors may share, post, and distribute their published articles freely.',
  'Authors may deposit their articles in institutional repositories, such as Shodhganga or DSpace, without embargo.',
  'Authors may reuse their published work in theses, books, or other publications with proper attribution.',
];

const reusePermissions = [
  'Third parties may freely reuse, reproduce, and build upon published IJMAR articles for any purpose, including commercial use, provided appropriate credit is given.',
  'Tables, figures, and data from IJMAR articles may be reused in other publications with proper citation.',
  'Republication of complete articles requires prior written permission from IJMAR Editorial Office.',
];

const apcRows = [
  ['Indian Authors (Research Article)', 'INR 2,500 - 3,500 per article'],
  ['Indian Authors (Review Article)', 'INR 3,000 - 4,500 per article'],
  ['SAARC Country Authors', 'USD 50 - 80 per article'],
  ['International Authors (All Other Countries)', 'USD 80 - 120 per article'],
  ['Short Communications / Case Studies', '50% of standard APC'],
  ['Book Reviews / Letters to Editor', 'No APC (Free of Charge)'],
];

const apcIncludes = [
  'Double-blind peer review coordination',
  'Professional copyediting and proofreading',
  'XML typesetting and PDF formatting',
  'DOI registration via Crossref',
  'Open access online publication',
  'Digital archiving and long-term preservation',
  'Certificate of Publication (PDF, digitally signed)',
  'Author offprint (published PDF copy)',
];

const paymentMethods = [
  'Bank Transfer / NEFT / RTGS (India)',
  'UPI Payment (India) — PhonePe, Google Pay, Paytm',
  'International Wire Transfer',
  'PayPal (International Authors)',
  'Demand Draft (India)',
];

const refundEligibility = [
  'Full refund: If IJMAR retracts an accepted article due to an editorial error before publication.',
  'Full refund: If a technical processing error results in double payment by the author.',
  'No refund: If an author voluntarily withdraws an accepted manuscript after APC payment.',
  'No refund: If an article is published and subsequently retracted due to author misconduct, plagiarism, or ethical violations.',
  'No refund: For rejected manuscripts, because APC is not charged for rejected papers.',
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3 text-gray-700">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function OpenAccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="container mx-auto px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              <h2 className="mb-6 text-2xl font-bold text-gray-900">Open Access</h2>
              <nav className="space-y-2 text-sm">
                <Link href="#open-access" className="block text-blue-600 hover:underline">
                  Open Access Policy
                </Link>
                <Link href="#license" className="block text-blue-600 hover:underline">
                  Creative Commons License
                </Link>
                <Link href="#apc" className="block text-blue-600 hover:underline">
                  Publication Fees (APC)
                </Link>
                <Link href="#refund" className="block text-blue-600 hover:underline">
                  Refund Policy
                </Link>
                <Link href="#author-rights" className="block text-blue-600 hover:underline">
                  Author Rights
                </Link>
                <Link href="#archiving" className="block text-blue-600 hover:underline">
                  Archiving Policy
                </Link>
                <Link href="#copyright" className="block text-blue-600 hover:underline">
                  Copyright Policy
                </Link>
                <Link href="#reuse" className="block text-blue-600 hover:underline">
                  Reuse Permissions
                </Link>
              </nav>
            </div>
          </aside>

          <div className="lg:col-span-3">
            <section id="open-access" className="border-b border-gray-200 pb-10">
              <h1 className="text-4xl font-bold text-gray-900">Open Access Policy</h1>
              <p className="mt-6 text-lg leading-8 text-gray-700">
                IJMAR is a fully Open Access (OA) journal committed to the principles of free and
                unrestricted access to scholarly knowledge. All articles published in IJMAR are
                immediately and permanently available online to all readers worldwide at no cost.
              </p>
            </section>

            <section id="license" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Creative Commons License</h2>
              <p className="mt-5 leading-8 text-gray-700">
                All articles published in IJMAR are licensed under the Creative Commons
                Attribution 4.0 International License (CC BY 4.0).
              </p>
              <p className="mt-5 leading-8 text-gray-700">
                This means you are free to share, copy, redistribute, remix, transform, and build
                upon the material for any purpose, even commercially, provided appropriate credit
                is given, a link to the license is provided, and any changes are indicated.
              </p>
              <p className="mt-5">
                <Link
                  href="https://creativecommons.org/licenses/by/4.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  License URL: https://creativecommons.org/licenses/by/4.0/
                </Link>
              </p>
            </section>

            <section id="apc" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Publication Fees (APC)</h2>
              <p className="mt-5 leading-8 text-gray-700">
                IJMAR operates on an Open Access publishing model supported by modest Article
                Processing Charges (APC). These charges cover the costs of peer review
                coordination, copyediting, typesetting, DOI registration, online hosting,
                archiving, and editorial management. APC is payable only upon acceptance of a
                manuscript.
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">APC Structure</h3>
              <div className="mt-4 overflow-x-auto">
                <table className="min-w-full border border-gray-200 text-left">
                  <tbody>
                    {apcRows.map(([label, value]) => (
                      <tr key={label} className="border-b border-gray-200 last:border-b-0">
                        <th className="bg-gray-50 px-4 py-3 font-semibold text-gray-900">
                          {label}
                        </th>
                        <td className="px-4 py-3 text-gray-700">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">What is Included in APC?</h3>
              <BulletList items={apcIncludes} />

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">Waiver Policy</h3>
              <p className="mt-4 leading-8 text-gray-700">
                IJMAR is committed to supporting researchers from low-income countries and
                early-career researchers facing genuine financial constraints. APC waivers, full
                or partial, are available on a case-by-case basis. Authors seeking a waiver must
                apply by emailing waivers@ijmar.org with supporting documentation before
                submission. Waiver decisions are made by the Editor-in-Chief and are independent
                of the editorial review process.
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">Payment Methods</h3>
              <BulletList items={paymentMethods} />
              <p className="mt-4 leading-8 text-gray-700">
                Payment instructions are provided in the acceptance letter. All payments must be
                made in the name of &apos;IJMAR Journal&apos; and a receipt will be provided.
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">Invoice Policy</h3>
              <p className="mt-4 leading-8 text-gray-700">
                An official invoice / receipt is issued to all authors upon receipt of APC
                payment. Invoices can be used for institutional reimbursement or research grant
                purposes.
              </p>
            </section>

            <section id="refund" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Refund Policy</h2>
              <p className="mt-5 leading-8 text-gray-700">
                IJMAR maintains a clear and transparent refund policy for Article Processing
                Charges (APC). Authors are requested to read this policy carefully before making
                any payment.
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">APC Payment Conditions</h3>
              <p className="mt-4 leading-8 text-gray-700">
                APC is payable only upon formal acceptance of a manuscript. Authors should not
                make any payment at the time of submission. Payments made without receiving a
                formal acceptance letter from the Editor-in-Chief will not be processed for
                publication.
              </p>

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">Refund Eligibility</h3>
              <BulletList items={refundEligibility} />

              <h3 className="mt-8 text-2xl font-semibold text-gray-900">Refund Process</h3>
              <p className="mt-4 leading-8 text-gray-700">
                Refund requests must be submitted in writing to accounts@ijmar.org within 14
                days of payment. Approved refunds will be processed within 30 working days
                through the original payment method.
              </p>
            </section>

            <section id="author-rights" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Author Rights</h2>
              <BulletList items={authorRights} />
            </section>

            <section id="archiving" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Archiving Policy</h2>
              <p className="mt-5 leading-8 text-gray-700">
                IJMAR supports long-term digital preservation of published content. The journal
                archives all published articles in multiple digital repositories to ensure
                permanent accessibility. Authors are encouraged to self-archive their accepted
                manuscripts in institutional repositories and preprint servers.
              </p>
            </section>

            <section id="copyright" className="border-b border-gray-200 py-10">
              <h2 className="text-3xl font-bold text-gray-900">Copyright Policy</h2>
              <p className="mt-5 leading-8 text-gray-700">
                IJMAR follows an author-friendly copyright policy consistent with open access
                publishing principles. Authors retain the copyright of their published articles.
                By submitting a manuscript to IJMAR, authors grant the journal a non-exclusive,
                irrevocable, worldwide license to publish, reproduce, distribute, and transmit
                the article in all formats, both in print and electronic form, under the CC BY
                4.0 license.
              </p>
              <p className="mt-5 leading-8 text-gray-700">
                Upon acceptance of a manuscript for publication, the corresponding author is
                required to sign and submit a Copyright Agreement Form on behalf of all
                co-authors. This form grants IJMAR the right to publish the article and confirms
                that the work is original, has not been published elsewhere, and all authors have
                consented to the submission.
              </p>
            </section>

            <section id="reuse" className="py-10">
              <h2 className="text-3xl font-bold text-gray-900">Reuse Permissions</h2>
              <BulletList items={reusePermissions} />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
