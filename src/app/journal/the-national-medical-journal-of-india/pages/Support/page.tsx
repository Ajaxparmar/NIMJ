'use client';

import { useState } from 'react';
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import { HelpCircle, Mail, Phone, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function SupportPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', category: '', message: '' });
    }, 3000);
  };

  const faqCategories = [
    {
      category: 'Frequently Asked Questions',
      questions: [
        {
          q: 'Q1. What types of manuscripts does IJMAR accept?',
          a: 'IJMAR accepts original research articles, review articles, case studies, short communications, book reviews, and perspective/commentary articles from all multidisciplinary academic domains.',
        },
        {
          q: 'Q2. Is IJMAR a peer-reviewed journal?',
          a: 'Yes. IJMAR is a double-blind peer-reviewed journal. All submitted manuscripts are independently reviewed by at least two subject-matter expert reviewers whose identities remain anonymous to the authors.',
        },
        {
          q: 'Q3. Is IJMAR an Open Access journal?',
          a: 'Yes. IJMAR is fully Open Access. All published articles are freely accessible online without subscription, registration, or any access fee, under the Creative Commons CC BY 4.0 license.',
        },
        {
          q: 'Q4. What is the publication frequency of IJMAR?',
          a: 'IJMAR publishes four issues per year — in January, April, July, and October.',
        },
        {
          q: 'Q5. What is the typical timeline from submission to publication?',
          a: 'The average end-to-end timeline is 6-10 weeks, comprising desk screening (5-7 days), plagiarism check (3-5 days), peer review (3-4 weeks), revision (2-4 weeks), and production (2-4 weeks after APC payment).',
        },
        {
          q: 'Q6. What is the acceptable similarity index (plagiarism) threshold?',
          a: 'IJMAR requires a similarity index of less than 15%, excluding references, bibliography, direct quotations, and boilerplate text. Manuscripts exceeding this threshold will be returned or rejected.',
        },
        {
          q: 'Q7. What referencing style does IJMAR follow?',
          a: 'IJMAR recommends APA 7th Edition for social sciences, humanities, education, and management; and IEEE citation format for engineering, computer science, and technology manuscripts.',
        },
        {
          q: 'Q8. Is APC charged for all types of manuscripts?',
          a: 'APC applies to research articles, review articles, and case studies. Book reviews and letters to the editor are published free of charge. APC is payable only upon acceptance — not at submission.',
        },
        {
          q: 'Q9. Is a fee waiver available?',
          a: 'Yes. IJMAR offers full or partial APC waivers to researchers from low-income countries and early-career researchers facing financial constraints. Waiver requests should be submitted before or at the time of manuscript submission.',
        },
        {
          q: 'Q10. What is the word limit for research articles?',
          a: 'Research articles should be between 3,000 and 8,000 words, excluding references, tables, and figure captions.',
        },
        {
          q: 'Q11. Can I submit a manuscript that is under review elsewhere?',
          a: 'No. Concurrent submission of the same manuscript to more than one journal simultaneously is a serious ethical violation and will result in immediate rejection and blacklisting from IJMAR.',
        },
        {
          q: 'Q12. Do all authors need to have an ORCID iD?',
          a: 'ORCID iD is strongly recommended but not mandatory. Authors are encouraged to register at www.orcid.org and include their ORCID in the manuscript.',
        },
        {
          q: 'Q13. Can I use AI writing tools to prepare my manuscript?',
          a: 'AI tools may be used for grammar checking and language polishing. However, AI-generated content must be declared, and AI tools cannot be listed as authors. The intellectual responsibility for the manuscript remains solely with the human author(s).',
        },
        {
          q: 'Q14. How do I check the status of my submitted manuscript?',
          a: 'Authors can track manuscript status through the author portal on the IJMAR website or by emailing editor@ijmar.org with their manuscript reference number.',
        },
        {
          q: 'Q15. Does IJMAR assign DOIs to all published articles?',
          a: 'Yes. Every article published in IJMAR is assigned a unique Digital Object Identifier (DOI) via Crossref, ensuring permanent and stable online access and citation tracking.',
        },
        {
          q: 'Q16. What databases index IJMAR?',
          a: 'IJMAR is currently indexed in Google Scholar, Crossref, ROAD, OpenAlex, ResearchBib, DRJI, CiteFactor, Dimensions, Semantic Scholar, and BASE. The journal is actively working towards Scopus and Web of Science indexing.',
        },
        {
          q: 'Q17. Can international authors submit manuscripts?',
          a: 'Absolutely. IJMAR is an international journal welcoming submissions from researchers across all countries. The journal publishes manuscripts in English only.',
        },
        {
          q: 'Q18. Do authors receive a publication certificate?',
          a: 'Yes. All corresponding authors receive a digitally signed Certificate of Publication upon online publication of their accepted article.',
        },
        {
          q: 'Q19. What happens if my paper is rejected?',
          a: 'Authors receive detailed reviewer feedback with the rejection decision. Authors may submit a revised and significantly improved manuscript as a new submission after addressing the concerns raised. Resubmission of the same rejected manuscript without substantial revision will not be considered.',
        },
        {
          q: 'Q20. How do I apply to become a reviewer for IJMAR?',
          a: "Qualified researchers with a Ph.D. degree and a relevant publication record are invited to apply by emailing their CV and area of expertise to reviewers@ijmar.org. Accepted reviewers are listed in the journal's reviewer panel and recognized annually.",
        },
      ],
    },
  ];

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      detail: 'editor@ijmar.org',
      description: 'Best for general inquiries and submissions',
      action: 'mailto:editor@ijmar.org',
    },
    {
      icon: Phone,
      title: 'Phone',
      detail: '+1 781 388 8508',
      description: 'Monday - Friday, 9 AM - 5 PM UTC',
      
    },
    {
      icon: MapPin,
      title: 'Mail',
      detail: '101 Station Landing,Suite 300. Medford, MA 02155, USA',
      description: 'For postal correspondence',
      action: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        {/* Page Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-8">
          <div className="flex items-center mb-6">
            <HelpCircle className="w-12 h-12 text-blue-600 mr-4" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Support & Help</h1>
          </div>
          <p className="text-xl text-gray-600 leading-relaxed">
            Get help with submissions, access, technical issues, and general inquiries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Contact Methods */}
            <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b-4 border-blue-600 pb-3 inline-block">
                Contact Us
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {contactMethods.map((method) => (
                  <div 
                    key={method.title}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <method.icon className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2">{method.title}</h3>
                    {method.action ? (
                      <a 
                        href={method.action}
                        className="text-blue-600 hover:text-blue-800 font-medium break-all"
                      >
                        {method.detail}
                      </a>
                    ) : (
                      <p className="text-gray-900 font-medium">{method.detail}</p>
                    )}
                    <p className="text-sm text-gray-600 mt-2">{method.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 rounded-xl p-6">
                <p className="text-gray-700">
               <strong>Editor-in-Chief</strong><br/>   <strong>David Knight</strong> 
                </p>
                <p className="text-gray-600 text-sm mt-2">
                  For editorial matters, submission inquiries, and journal-related questions
                </p>
              </div>
            </section>

            {/* Contact Form */}
            <section className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="flex items-center mb-6">
                <MessageSquare className="w-8 h-8 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Send Us a Message</h2>
              </div>

              {submitted ? (
                <div className="bg-green-50 border-l-4 border-green-600 rounded-r-xl p-6 text-center">
                  <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-700">
                    Thank you for contacting us. Well respond within 1-2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                      Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Select a category</option>
                      <option value="submission">Submission Inquiry</option>
                      <option value="technical">Technical Issue</option>
                      <option value="editorial">Editorial Question</option>
                      <option value="access">Access Problem</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </button>
                </form>
              )}
            </section>

            {/* FAQ Section */}
            <section className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
              {faqCategories.map((category) => (
                <div key={category.category} className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b-2 border-blue-600 pb-3">
                    {category.category}
                  </h3>
                  <div className="space-y-6">
                    {category.questions.map((item, index) => (
                      <div key={index} className="border-l-4 border-blue-600 pl-6">
                        <h4 className="font-bold text-gray-900 mb-2">{item.q}</h4>
                        <p className="text-gray-700 leading-relaxed">{item.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Links */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Links</h3>
              <div className="space-y-2">
                <a href="/pages/Scope/author-guidelines" className="block text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors">
                  → Author Guidelines
                </a>
                <a href="/journal/the-national-medical-journal-of-india/pages/Submit" className="block text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors">
                  → Submit Paper
                </a>
                <a href="/journal/the-national-medical-journal-of-india/pages/Editorial" className="block text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors">
                  → Editorial Policies
                </a>
                <a href="/journal/the-national-medical-journal-of-india/pages/Editorial" className="block text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors">
                  → Publication Ethics
                </a>
              </div>
            </div>

       

          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
