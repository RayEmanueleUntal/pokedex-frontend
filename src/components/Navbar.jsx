import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md border-b-4 border-red-500 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="text-2xl font-bold tracking-tighter flex items-center gap-2"
        >
          <div className="w-6 h-6 bg-red-500 rounded-full border-4 border-slate-800 relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-slate-800 -translate-y-1/2"></div>
            <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white border-[2px] border-slate-800 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          <span className="text-slate-800">
            Poké<span className="text-red-500">dex</span>
          </span>
        </Link>
        <Link
          to="/create"
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-full font-semibold transition-colors shadow-sm"
        >
          + Create Pokémon
        </Link>
      </div>
    </nav>
  );
}
