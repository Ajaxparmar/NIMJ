'use client';
import Header from '@/components/journal/Header';
import Footer from '@/components/JournalFooter';
import Link from 'next/link';



import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

// ── Data ────────────────────────────────────────────────────────────────────

const genderData = [
  { label: 'man',                    pct: 71, color: '#4a90d9' },
  { label: 'woman',                  pct: 29, color: '#e8662a' },
  { label: 'prefer not to disclose', pct: 1,  color: '#555555' },
  { label: 'non-binary or gender diverse', pct: 0, color: '#4caf50' },
];

const countryData = [
  { country: 'United States',  count: 45 },
  { country: 'United Kingdom', count: 36 },
  { country: 'China',          count: 24 },
  { country: 'India',          count: 22 },
  { country: 'Australia',      count: 15 },
  { country: 'France',         count: 10 },
  { country: 'Norway',         count: 9  },
  { country: 'Canada',         count: 7  },
  { country: 'Italy',          count: 7  },
  { country: 'Finland',        count: 6  },
  { country: 'Brazil',         count: 5  },
  { country: 'Spain',          count: 5  },
  { country: 'Switzerland',    count: 5  },
  { country: 'Taiwan',         count: 5  },
  { country: 'Germany',        count: 4  },
  { country: 'Malaysia',       count: 4  },
  { country: 'Singapore',      count: 4  },
];

const associateEditors = [
  { name: 'Spyros Angelopoulos',   affiliation: 'Durham University, Durham, United Kingdom',           photo: 'https://www.durham.ac.uk/business/media/durham-university-business-school/our-people/academic/spyros-angelopoulos/spyros-angelopoulos.jpg' },
  { name: 'Alessio Maria Braccini',affiliation: 'University of Tuscia, Viterbo, Italy',                photo: null },
  { name: 'Petros Chamakiotis',    affiliation: 'ESCP Business School - Madrid Campus, Madrid, Spain', photo: null },
  { name: 'Ben Choi',              affiliation: 'Nanyang Technological University, Singapore, Singapore', photo: null },
  { name: 'Jacqueline Corbett',    affiliation: 'Laval University, Québec City, Quebec, Canada',       photo: 'https://www.fsa.ulaval.ca/sites/default/files/styles/large/public/2023-09/jacqueline-corbett.jpg' },
  { name: 'Bingjie Deng',          affiliation: "Xi'an Jiaotong-Liverpool University, Dept. of Intelligent Operations and Marketing, Suzhou, China", photo: null },
  { name: 'Rameshwar Dubey',       affiliation: 'Liverpool John Moores University Liverpool Business School, Liverpool, United Kingdom', photo: null },
  { name: 'Kishen Iyengar',        affiliation: 'Northern Illinois University, DeKalb, Illinois, United States', photo: null },
  { name: 'Philip Lee',            affiliation: 'Hong Kong Shue Yan University, Hong Kong, Hong Kong', photo: null },
  { name: 'Evelyn Ng',             affiliation: 'The University of Sydney Business School, Sydney, New South Wales, Australia', photo: null },
  { name: 'Neeraj Pandey',         affiliation: 'Indian Institute of Management Mumbai, Mumbai, India', photo: null },
  { name: 'Eleonora Pantano',      affiliation: 'University of Bristol Business School, Bristol, United Kingdom', photo: null },
  { name: 'Ilias Pappas',          affiliation: 'Norwegian University of Science and Technology, Trondheim, Norway', photo: null },
  { name: 'Huang Qian',            affiliation: 'University of Science and Technology of China, Hefei, Anhui, China', photo: null },
  { name: 'Reza Vaezi',            affiliation: 'Kennesaw State University Coles College of Business, Kennesaw, Georgia, United States', photo: null },
];

// ── Pie Chart (pure SVG, no library) ────────────────────────────────────────

function PieChart() {
  const size = 140;
  const cx = size / 2;
  const cy = size / 2;
  const r  = 56;

  // build slices
  const total = genderData.reduce((s, d) => s + d.pct, 0);
  const slices = genderData
    .filter(d => d.pct > 0)
    .reduce((acc: { cumulative: number; slices: Array<{ x1: number; y1: number; x2: number; y2: number; large: number; startAngle: number; endAngle: number; label: string; pct: number; color: string; }> }, d) => {
      const startAngle = (acc.cumulative / total) * 2 * Math.PI - Math.PI / 2;
      const endAngle = ((acc.cumulative + d.pct) / total) * 2 * Math.PI - Math.PI / 2;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const large = d.pct / total > 0.5 ? 1 : 0;
      acc.slices.push({ ...d, x1, y1, x2, y2, large, startAngle, endAngle });
      acc.cumulative += d.pct;
      return acc;
    }, { cumulative: 0, slices: [] }).slices;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices.map((s, i) => (
        <path
          key={i}
          d={`M ${cx} ${cy} L ${s.x1} ${s.y1} A ${r} ${r} 0 ${s.large} 1 ${s.x2} ${s.y2} Z`}
          fill={s.color}
          stroke="white"
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
}

// ── Avatar placeholder ───────────────────────────────────────────────────────

function Avatar({ src, name, size = 'md' }: { src: string | null; name: string; size?: 'sm' | 'md' | 'lg' }) {
  const [err, setErr] = useState(false);
  const dim = size === 'lg' ? 'w-16 h-16' : size === 'md' ? 'w-14 h-14' : 'w-10 h-10';
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  if (!src || err) {
    return (
      <div className={`${dim} rounded-sm bg-[#e8eef5] border border-[#d0dce8] flex items-center justify-center flex-shrink-0`}>
        <span className="text-[#4a7ab5] font-semibold text-xs">{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setErr(true)}
      className={`${dim} rounded-sm object-cover border border-[#d0dce8] flex-shrink-0`}
    />
  );
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function EditorialBoard() {
  const [showAllCountries, setShowAllCountries] = useState(false);
  const visibleCountries = showAllCountries ? countryData : countryData.slice(0, 3);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <div className="flex max-w-7xl mx-auto border-t border-[#e5e9ed]">

        {/* ── LEFT SIDEBAR ── */}
        <aside className="w-[300px] flex-shrink-0 border-r border-[#e5e9ed] px-8 py-10 space-y-10">

          <h1 className="text-2xl font-semibold text-[#1a1a2e] leading-snug">
            Editorial board
          </h1>

          <div className="border-t border-[#e5e9ed] pt-8">
            <h2 className="text-[15px] font-semibold text-[#1a1a2e] leading-snug mb-4">
              Gender diversity of editors and editorial board members
            </h2>

            {/* Pie chart */}
            <div className="mb-4">
              <PieChart />
            </div>

            {/* Legend */}
            <div className="space-y-1.5">
              {genderData.map(d => (
                <div key={d.label} className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="text-[12px] text-[#333]">
                    <span className="font-semibold">{d.pct}%</span>{' '}
                    <span className="text-[#555]">{d.label}</span>
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[11.5px] text-[#666] mt-4 leading-relaxed">
              Data represents responses from 56% of 257 editors and editorial board members
            </p>
          </div>

          {/* Country section */}
          <div className="border-t border-[#e5e9ed] pt-8">
            <h2 className="text-[15px] font-semibold text-[#1a1a2e] leading-snug mb-2">
              Editorial board by country/region
            </h2>
            <p className="text-[12px] text-[#555] mb-4 leading-relaxed">
              258 editors and editorial board members in 45 countries/regions
            </p>

            <div className="space-y-1">
              {visibleCountries.map((c, i) => (
                <div key={c.country} className="flex items-center gap-2 text-[12px] text-[#333]">
                  <span className="text-[#888] w-4">{i + 1}</span>
                  <span>{c.country}</span>
                  <span className="text-[#888]">({c.count})</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowAllCountries(v => !v)}
              className="mt-3 flex items-center gap-1 text-[12px] text-[#0057a8] hover:underline"
            >
              <ChevronRight size={13} className={showAllCountries ? 'rotate-90 transition-transform' : 'transition-transform'} />
              {showAllCountries ? 'Show fewer' : 'See more editors by country/region'}
            </button>
          </div>
        </aside>

        {/* ── RIGHT MAIN ── */}
        <main className="flex-1 px-10 py-10 space-y-12">

          {/* Editor-in-Chief */}
          <section>
            <h2 className="text-lg font-semibold text-[#1a1a2e] mb-5 pb-2 border-b border-[#e5e9ed]">
              Editor-in-Chief
            </h2>
            <div className="flex items-start gap-4">
              <Avatar
                src="https://www.hkubs.hku.hk/sites/default/files/styles/medium/public/2024-09/Michael%20Chau.jpg"
                name="Michael Chau"
                size="lg"
              />
              <div>
                <p className="text-[14.5px] font-semibold text-[#1a1a2e]">Michael Chau, PhD</p>
                <p className="text-[13px] text-[#444] mt-0.5">
                  The University of Hong Kong, Hong Kong, Hong Kong
                </p>
                <p className="text-[12px] text-[#666] mt-1.5 leading-relaxed max-w-xl">
                  Business Analytics and Big Data, Artificial Intelligence, Web Mining and Social Media, Electronic Commerce
                </p>
                <button className="mt-2 flex items-center gap-1 text-[12.5px] text-[#0057a8] hover:underline">
                  <ChevronRight size={13} />
                  View full biography
                </button>
              </div>
            </div>
          </section>

          {/* Associate Editors */}
          <section>
            <h2 className="text-lg font-semibold text-[#1a1a2e] mb-5 pb-2 border-b border-[#e5e9ed]">
              Associate Editors
            </h2>
            <div className="space-y-6">
              {associateEditors.map((editor, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Avatar src={editor.photo} name={editor.name} size="md" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#1a1a2e]">{editor.name}</p>
                    <p className="text-[12.5px] text-[#555] mt-0.5 leading-relaxed max-w-xl">
                      {editor.affiliation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Footer note */}
          <div className="border-t border-[#e5e9ed] pt-6 text-[12.5px] text-[#666] leading-relaxed">
            <p>
              The full list of Distinguished Editorial Advisory Board and International Editorial
              Review Board members (100+ entries) is available on the official ScienceDirect page.
            </p>
            <a
              href="https://www.sciencedirect.com/journal/international-journal-of-information-management/about/editorial-board"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0057a8] hover:underline mt-1 inline-flex items-center gap-1"
            >
              View complete editorial board on ScienceDirect
              <ChevronRight size={12} />
            </a>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}