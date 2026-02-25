// // app/journal/page.tsx
// import { ChevronDown, ChevronRight, ExternalLink, Info } from 'lucide-react';

// export default function JournalHome() {
//   return (
//     <div className="min-h-screen bg-white flex flex-col">
//       {/* Global ScienceDirect Header */}
//       <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center text-sm">
//           <div className="flex items-center gap-6">
//             <span className="font-bold text-green-700">ScienceDirect</span>
//             <a href="#" className="text-gray-700 hover:text-blue-700">Journals & Books</a>
//           </div>
//           <div className="flex items-center gap-6">
//             <a href="#" className="text-gray-700 hover:text-blue-700">Help</a>
//             <a href="#" className="text-gray-700 hover:text-blue-700">Search</a>
//             <a href="#" className="text-gray-700 hover:text-blue-700">My account</a>
//             <a href="#" className="text-gray-700 hover:text-blue-700">Sign in</a>
//           </div>
//         </div>

//         {/* Journal-specific nav */}
//         <div className="border-t border-gray-200 bg-gray-50">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap justify-between items-center gap-4">
//             <div className="flex flex-wrap gap-6 text-sm font-medium text-gray-700">
//               <div className="flex items-center gap-1 cursor-pointer">
//                 Articles & Issues <ChevronDown className="h-4 w-4" />
//               </div>
//               <div className="flex items-center gap-1 cursor-pointer text-blue-700">
//                 About <ChevronDown className="h-4 w-4" />
//               </div>
//               <div className="flex items-center gap-1 cursor-pointer">
//                 Publish <ChevronDown className="h-4 w-4" />
//               </div>
//               <a href="#" className="flex items-center gap-1">
//                 Order journal <ExternalLink className="h-4 w-4" />
//               </a>
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-2 border rounded px-3 py-1.5 text-sm">
//                 <span>Q</span> Search in this journal
//               </div>
//               <a href="#" className="text-blue-700 hover:underline">Guide for authors</a>
//             </div>
//           </div>
//         </div>
//       </header>

//       <main className="flex-1">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
//           {/* Journal Banner / Title */}
//           <div className="bg-gray-100 rounded-lg p-8 mb-10 text-center">
//             <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//               International Journal of Information Management
//             </h1>
//             <div className="flex justify-center items-center gap-8 text-lg">
//               <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-base font-medium">
//                 Supports open access
//               </span>
//               <div className="font-semibold">54.9 CiteScore</div>
//               <div className="font-semibold">27.0 Impact Factor</div>
//             </div>
//             <div className="mt-8 flex justify-center gap-6">
//               <a
//                 href="https://submit.elsevier.com/JJIM"
//                 className="px-8 py-4 bg-blue-700 text-white font-medium rounded hover:bg-blue-800"
//               >
//                 Submit your article
//               </a>
//               <a
//                 href="https://shop.elsevier.com/journals/international-journal-of-information-management/0268-4012"
//                 className="px-8 py-4 border border-gray-400 text-gray-800 font-medium rounded hover:bg-gray-100"
//               >
//                 Order journal
//               </a>
//             </div>
//           </div>

//           {/* Insights Timeline */}
//           <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-12">
//             <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
//               <div>
//                 <div className="text-2xl font-bold">2 days</div>
//                 <div className="text-sm text-gray-600 flex justify-center items-center gap-1">
//                   Submission to first decision <Info className="h-4 w-4" />
//                 </div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold">66 days</div>
//                 <div className="text-sm text-gray-600 flex justify-center items-center gap-1">
//                   Submission to decision after review <Info className="h-4 w-4" />
//                 </div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold">228 days</div>
//                 <div className="text-sm text-gray-600 flex justify-center items-center gap-1">
//                   Submission to acceptance <Info className="h-4 w-4" />
//                 </div>
//               </div>
//               <div>
//                 <div className="text-2xl font-bold">9 days</div>
//                 <div className="text-sm text-gray-600 flex justify-center items-center gap-1">
//                   Acceptance to online publication <Info className="h-4 w-4" />
//                 </div>
//               </div>
//               <div className="flex items-center justify-center">
//                 <a href="#" className="px-6 py-3 bg-blue-700 text-white rounded hover:bg-blue-800">
//                   View all insights
//                 </a>
//               </div>
//             </div>
//           </div>

//           {/* Editor-in-Chief */}
//           <section className="mb-16">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-2xl font-bold">Editor-in-Chief</h2>
//               <a href="#" className="text-blue-700 hover:underline flex items-center gap-1">
//                 View full editorial board <ExternalLink className="h-4 w-4" />
//               </a>
//             </div>
//             <div className="flex items-start gap-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
//               {/* Photo placeholder */}
//               <div className="w-32 h-32 bg-gray-300 rounded-full flex-shrink-0" />
//               <div>
//                 <h3 className="text-xl font-bold">Michael Chau, PhD</h3>
//                 <p className="text-gray-700 mt-1">
//                   The University of Hong Kong, Hong Kong, Hong Kong
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* About the Journal + Full Aims & Scope */}
//           <section className="mb-16">
//             <h2 className="text-3xl font-bold mb-8">About the journal</h2>
//             <div className="prose prose-lg max-w-none">
//               <p>
//                 The International Journal of Information Management (IJIM) is a leading outlet for high-impact research in the information systems (IS) field. It embraces an inclusive range of topics, levels of analysis, and perspectives, reflecting all facets of information systems globally.
//               </p>

//               <p className="mt-4 font-semibold">The journal focuses on:</p>
//               <ul className="list-disc pl-6 space-y-2 mt-2">
//                 <li>Design, development, implementation, and management of information technologies and systems in organizational and societal contexts;</li>
//                 <li>Strategic integration of IT in business, including IT strategy, governance, and organizational change management;</li>
//                 <li>Digital innovation and emerging technologies – for example, research on social media, mobile and cloud computing, digital platforms and ecosystems, big data analytics, artificial intelligence, the Internet of Things, blockchains, and other cutting-edge technologies and their convergence;</li>
//                 <li>Organizational initiatives that enhance decision-making and business intelligence;</li>
//                 <li>Use, impact, and value of information systems on individuals, organizations, and society, including studies of how IS influences organizational performance and processes, user behavior and experience, economics of IT, and public or institutional policy;</li>
//                 <li>Organizationally contextualized ethical, social, and policy issues that are arising in the digital era (for instance, research on data privacy, security and resilience of IT infrastructures, sustainability, digital inclusion, and the societal implications of information technology).</li>
//               </ul>

//               <p className="mt-6">
//                 By covering this broad spectrum of topics, IJIM provides a comprehensive forum for both theoretical advances and practical insights into contemporary information systems in business contexts.
//               </p>

//               {/* Theoretical and Methodological Rigor */}
//               <h3 className="text-2xl font-bold mt-12 mb-4">Theoretical and Methodological Rigor</h3>
//               <p>
//                 IJIM is committed to the highest standards of academic rigor and scholarly contribution, publishing only work that is innovative, insightful, and rigorously developed...
//               </p>
//               {/* Truncated for brevity – add full text from tool result if needed */}

//               {/* Article Types */}
//               <h3 className="text-2xl font-bold mt-8 mb-4">We welcome submissions of the article types below –</h3>
//               <ul className="list-disc pl-6 space-y-4">
//                 <li><strong>Research Articles</strong>: Full-length, theoretically grounded manuscripts...</li>
//                 <li><strong>Research Methods Articles</strong>: Focus on advancing the practice of doing research...</li>
//                 <li><strong>Theory and Review Articles</strong>: Integrative reviews...</li>
//                 <li><strong>Research Notes</strong>: Short-form articles...</li>
//               </ul>

//               {/* Open Data Policy */}
//               <h3 className="text-2xl font-bold mt-8 mb-4">Open Data Policy</h3>
//               <p>
//                 International Journal of Information Management is committed to research transparency and reproducibility through its Open Data policy...
//               </p>
//             </div>
//             <a href="#" className="mt-6 inline-flex items-center text-blue-700 hover:underline">
//               View full aims & scope <ChevronRight className="ml-1 h-5 w-5" />
//             </a>
//           </section>

//           {/* Article Publishing Options */}
//           <section className="mb-16">
//             <h2 className="text-3xl font-bold mb-8">Article publishing options</h2>
//             <div className="grid md:grid-cols-2 gap-8">
//               <div className="p-6 border rounded-lg">
//                 <h3 className="text-xl font-bold mb-4">Open Access</h3>
//                 <p>Article Publishing Charge (APC): USD 3,990 (excluding taxes). The amount you pay may be reduced during submission if applicable.</p>
//                 <a href="#" className="text-blue-700 hover:underline mt-2 inline-block">Review this journals open access policy.</a>
//               </div>
//               <div className="p-6 border rounded-lg">
//                 <h3 className="text-xl font-bold mb-4">Subscription</h3>
//                 <p>No publication fee charged to authors, and published articles are immediately available to subscribers.</p>
//               </div>
//             </div>
//           </section>

//           {/* Latest Articles (sample) */}
//           <section className="mb-16">
//             <div className="flex justify-between items-center mb-6">
//               <h2 className="text-3xl font-bold">Articles</h2>
//               <div className="flex gap-6 text-sm font-medium">
//                 <span className="text-blue-700 border-b-2 border-blue-700 pb-1">Latest published</span>
//                 <span className="text-gray-600 hover:text-blue-700 cursor-pointer">Top cited</span>
//                 <span className="text-gray-600 hover:text-blue-700 cursor-pointer">Most downloaded</span>
//               </div>
//             </div>
//             <div className="space-y-8">
//               <div className="border-b pb-6">
//                 <div className="flex gap-3 items-center mb-2">
//                   <span className="font-medium">Research article</span>
//                   <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">Open access</span>
//                 </div>
//                 <h3 className="text-xl font-semibold text-blue-700 hover:underline">
//                   <a href="#">
//                     The impact of enterprise and public social media use on guanxi formation and task performance
//                   </a>
//                 </h3>
//                 <p className="text-gray-700 mt-1">Evelyn Ng, ... Jingzhu Hong • June 2026</p>
//                 <a href="#" className="text-blue-700 hover:underline text-sm">https://doi.org/10.1016/j.ijinfomgt.2026.103030</a>
//               </div>
//               {/* Add more articles similarly */}
//             </div>
//           </section>

//           {/* Special Issues / News – add as needed */}
//         </div>
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-100 border-t py-10 text-sm text-gray-600">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <p>Copyright © 2026 Elsevier B.V. All rights reserved.</p>
//           {/* Add more footer links */}
//         </div>
//       </footer>
//     </div>
//   );
// }



import JournalHeader from '@/components/journal/Header';
import JournalHero from '@/components/journal/Hero';
import EditorInChief from '@/components/journal/EditorInChief';
import ArticlesSection from '@/components/journal/ArticlesSection';
import MoreFromJournal from '@/components/journal/MoreFromJournal';
import SpecialIssuesSection from '@/components/journal/SpecialIssues';

export default function JournalPage() {
  return (
    <>
      <JournalHeader />
      <JournalHero />
      <EditorInChief />
      <ArticlesSection></ArticlesSection>
      <MoreFromJournal></MoreFromJournal>
      <SpecialIssuesSection></SpecialIssuesSection>
      {/* Rest of your page content */}
    </>
  );
}