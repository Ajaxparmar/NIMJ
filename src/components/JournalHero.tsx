export default function JournalHero() {
    return (
      <div className="py-10 border-b">
        <h1 className="text-4xl font-bold text-gray-900">
          International Journal of Multidisciplinary Academic Review
        </h1>
        <p className="mt-3 text-xl font-semibold text-blue-900">
          &quot;Where Research Meets Recognition&quot;
        </p>
        <p className="mt-4 max-w-3xl leading-8 text-gray-700">
          Welcome to the International Journal of Multidisciplinary Academic Review
          (IJMAR) — a premier, internationally recognized, double-blind peer-reviewed
          open-access journal dedicated to fostering cutting-edge research across a broad
          spectrum of academic disciplines.
        </p>
        
        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            Supports open access
          </span>
          <div className="font-medium">Quarterly publication</div>
          <div className="font-medium">Double-blind peer review</div>
        </div>
  
        <div className="mt-6 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">
            Submit your article
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-50 font-medium">
            Order journal
          </button>
        </div>
      </div>
    );
  }
