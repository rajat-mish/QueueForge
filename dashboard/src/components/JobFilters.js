const JobFilters = ({
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
  searchTerm,
  setSearchTerm,
  resultCount,
  totalCount,
  darkMode = false,
}) => {
  const clearFilters = () => {
    setStatusFilter("all");
    setTypeFilter("all");
    setSearchTerm("");
  };

  const cardClass = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const labelClass = darkMode
    ? "mb-2 block text-sm font-medium text-slate-300"
    : "mb-2 block text-sm font-medium text-slate-700";

  const inputClass = darkMode
    ? "w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 outline-none transition focus:border-blue-500"
    : "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-500";

  return (
    <div className={cardClass}>
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className={darkMode ? "text-xl font-semibold text-slate-100" : "text-xl font-semibold text-slate-900"}>
            Filters & Search
          </h2>
          <p className={darkMode ? "text-sm text-slate-400" : "text-sm text-slate-500"}>
            Narrow down jobs by status, type, or job ID.
          </p>
        </div>

        <div
          className={
            darkMode
              ? "rounded-2xl bg-slate-800 px-3 py-2 text-sm font-medium text-slate-300"
              : "rounded-2xl bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600"
          }
        >
          Showing {resultCount} of {totalCount}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label className={labelClass}>Search by Job ID</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type job id..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Filter by Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Statuses</option>
            <option value="queued">Queued</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>Filter by Type</label>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={inputClass}
          >
            <option value="all">All Types</option>
            <option value="email">Email</option>
            <option value="csv">CSV</option>
            <option value="image">Image</option>
          </select>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          onClick={clearFilters}
          className={
            darkMode
              ? "rounded-2xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
              : "rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          }
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default JobFilters;