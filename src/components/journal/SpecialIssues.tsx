import { CalendarDays } from 'lucide-react';

const specialIssues = [
  ['Human-Centered Generative AI', 'Edited by Professor Ilias Pappas, Dr. Stan Karanasios, Dr. Bonnie Nardi, Dr. Lionel Robert', '29 September 2025'],
  ['Future of AI in Marketing', 'Edited by Michael Czinkota, Suraksha Gupta, Yichuan Wang, Parth Patel', '17 September 2025'],
  ['IM in the Digital Era', 'Edited by Prof. Domingo Ribeiro Soriano, Prof. Daniel Palacios-Marqués', '17 September 2025'],
  ['Culture and Morphing the Real World into the Virtual World', 'Edited by Dr. Michel Laroche', '11 July 2025'],
];

export default function SpecialIssuesSection() {
  return (
    <section className="journal-section bg-[#fffdf9]">
      <div className="journal-container">
        <p className="journal-kicker">Curated scholarship</p>
        <h2 className="journal-heading">Special issues and article collections</h2>
        <div className="mt-9 grid border-l border-t border-[#b8ccd9] sm:grid-cols-2 lg:grid-cols-4">
          {specialIssues.map(([title, editors, deadline], index) => (
            <article key={title} className="flex min-h-64 flex-col border-b border-r border-[#b8ccd9] p-6 transition-colors hover:bg-[#f2f8fc]">
              <span className="journal-serif text-3xl text-[#9dbbd0]">0{index + 1}</span>
              <h3 className="journal-serif mt-5 text-lg font-bold leading-snug">
                <a href="#" className="journal-link">{title}</a>
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#706861]">{editors}</p>
              <p className="mt-auto flex items-center gap-2 pt-5 text-xs font-bold text-[#4c443e]">
                <CalendarDays className="h-4 w-4 text-[#145b8f]" /> {deadline}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
