export default function TypeBadge({ type }) {
  const typeColors = {
    normal: "bg-stone-400",
    fire: "bg-orange-500",
    water: "bg-blue-500",
    grass: "bg-emerald-500",
    electric: "bg-yellow-400 text-slate-800",
    ice: "bg-cyan-300 text-slate-800",
    fighting: "bg-red-700",
    poison: "bg-purple-500",
    ground: "bg-amber-600",
    flying: "bg-indigo-300 text-slate-800",
    psychic: "bg-pink-500",
    bug: "bg-lime-500",
    rock: "bg-yellow-700",
    ghost: "bg-violet-700",
    dragon: "bg-indigo-600",
    dark: "bg-slate-700",
    steel: "bg-slate-400",
    fairy: "bg-pink-300 text-slate-800",
  };

  const colorClass = typeColors[type.toLowerCase()] || "bg-slate-500";

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm ${colorClass}`}
    >
      {type}
    </span>
  );
}
