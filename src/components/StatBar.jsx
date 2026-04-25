export default function StatBar({ label, value, max = 150 }) {
  const percentage = Math.min((value / max) * 100, 100);

  // Color gradient based on stat value
  const getColor = (val) => {
    if (val < 50) return "bg-red-500";
    if (val < 90) return "bg-yellow-400";
    return "bg-emerald-500";
  };

  return (
    <div className="flex items-center text-sm mb-2">
      <span className="w-32 font-semibold text-slate-600 uppercase tracking-wider text-xs">
        {label.replace("_", " ")}
      </span>
      <span className="w-8 font-bold text-right mr-3">{value}</span>
      <div className="flex-grow bg-slate-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full ${getColor(value)} transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
