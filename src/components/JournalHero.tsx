export default function JournalHero() {
    return (
      <div className="py-10 border-b">
        <h1 className="text-4xl font-bold text-gray-900">
          International Journal of Information Management
        </h1>
        
        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            Supports open access
          </span>
          <div className="font-medium">54.9 CiteScore</div>
          <div className="font-medium">27.0 Impact Factor</div>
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