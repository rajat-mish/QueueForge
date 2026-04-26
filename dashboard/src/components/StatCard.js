const StatCard = ({ title, value, accent = "bg-slate-500", darkMode = false }) => {
  return (
    <div
      className={
        darkMode
          ? "group relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          : "group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
      }
    >
      <div className={`absolute left-0 top-0 h-1.5 w-full ${accent}`} />
      <div className="mt-2">
        <p className={darkMode ? "text-sm font-medium text-slate-400" : "text-sm font-medium text-slate-500"}>
          {title}
        </p>
        <h2 className={darkMode ? "mt-3 text-3xl font-bold tracking-tight text-slate-100" : "mt-3 text-3xl font-bold tracking-tight text-slate-900"}>
          {value ?? 0}
        </h2>
      </div>
    </div>
  );
};

export default StatCard;