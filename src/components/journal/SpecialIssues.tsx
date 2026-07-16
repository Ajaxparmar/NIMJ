import { BookOpenCheck } from 'lucide-react';

const disciplines = [
  'Engineering & Technology',
  'Computer Science & Information Technology',
  'Artificial Intelligence & Data Science',
  'Management & Business Studies',
  'Agriculture & Allied Sciences',
  'Medical Science & Health Sciences',
  'Pharmacy & Pharmaceutical Sciences',
  'Biotechnology & Life Sciences',
  'Education & Pedagogy',
  'Social Sciences',
  'Commerce & Economics',
  'Law & Legal Studies',
  'Humanities & Social Sciences',
  'Environmental Science & Sustainability',
  'Mathematics & Statistics',
  'Physics & Chemistry',
  'Nursing & Allied Health',
  'Public Health & Epidemiology',
  'Psychology & Behavioral Sciences',
  'Architecture & Urban Planning',
  'Journalism & Media Studies',
  'Innovation, Entrepreneurship & Technology Management',
  'Other Interdisciplinary & Emerging Domains',
];

export default function SpecialIssuesSection() {
  return (
    <section className="journal-section bg-[#fffdf9]">
      <div className="journal-container">
        <p className="journal-kicker">Aims &amp; Scope — Overview</p>
        <h2 className="journal-heading">Multidisciplinary academic publishing</h2>
        <p className="mt-6 max-w-4xl leading-8 text-[#574e48]">
          IJMAR publishes high-quality, peer-reviewed scholarly work across a wide range of
          academic disciplines. The journal actively encourages interdisciplinary, innovative
          submissions relevant to the global academic and professional community.
        </p>

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline) => (
            <article key={discipline} className="flex items-center gap-3 border border-[#b8ccd9] bg-[#f5f9fc] p-4">
              <BookOpenCheck className="h-5 w-5 shrink-0 text-[#145b8f]" />
              <span className="font-bold text-[#2f2925]">{discipline}</span>
            </article>
          ))}
        </div>
        <p className="mt-7 max-w-4xl rounded-xl bg-[#edf5fa] p-5 leading-8 text-[#0d4169]">
          The list is indicative and not exhaustive. IJMAR welcomes manuscripts from any
          academic discipline that contributes to the advancement of knowledge and meets the
          quality standards of the journal.
        </p>
      </div>
    </section>
  );
}
