const getStatusClasses = (status) => {
  switch (status) {
    case "completed":
      return "bg-emerald-100 text-emerald-700";
    case "failed":
      return "bg-rose-100 text-rose-700";
    case "processing":
      return "bg-amber-100 text-amber-700";
    case "queued":
      return "bg-slate-200 text-slate-700";
    default:
      return "bg-slate-100 text-slate-600";
  }
};

const JobTable = ({ jobs = [], onRetryJob, darkMode = false }) => {
  const cardClass = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const headerText = darkMode ? "text-slate-400" : "text-slate-500";
  const titleText = darkMode ? "text-slate-100" : "text-slate-900";
  const rowBg = darkMode ? "bg-slate-800" : "bg-slate-50";
  const monoText = darkMode ? "text-slate-300" : "text-slate-700";
  const bodyText = darkMode ? "text-slate-200" : "text-slate-800";
  const mutedText = darkMode ? "text-slate-400" : "text-slate-600";
  const countBg = darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600";

  return (
    <div className={cardClass}>
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className={`text-xl font-semibold ${titleText}`}>Recent Jobs</h2>
          <p className={`text-sm ${headerText}`}>
            Latest submitted jobs and their current processing states.
          </p>
        </div>

        <div className={`rounded-2xl px-3 py-2 text-sm font-medium ${countBg}`}>
          Filtered Records: {jobs.length}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-3 text-sm">
          <thead>
            <tr>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>ID</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Type</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Status</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Attempts</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Created</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Error</th>
              <th className={`px-4 py-2 text-left font-semibold ${headerText}`}>Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.length === 0 ? (
              <tr>
                <td
                  colSpan="7"
                  className={darkMode ? "rounded-2xl bg-slate-800 px-4 py-8 text-center text-slate-400" : "rounded-2xl bg-slate-50 px-4 py-8 text-center text-slate-500"}
                >
                  No matching jobs found.
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job._id} className={`rounded-2xl ${rowBg}`}>
                  <td className={`rounded-l-2xl px-4 py-4 font-mono ${monoText}`}>
                    {job._id.slice(-8)}
                  </td>
                  <td className={`px-4 py-4 capitalize ${bodyText}`}>{job.type}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                        job.status
                      )}`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className={`px-4 py-4 ${monoText}`}>{job.attemptsMade}</td>
                  <td className={`px-4 py-4 ${mutedText}`}>
                    {new Date(job.createdAt).toLocaleString()}
                  </td>
                  <td className={`px-4 py-4 ${mutedText}`}>
                    {job.errorMessage ? (
                      <div className="max-w-[220px] rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
                        {job.errorMessage}
                      </div>
                    ) : (
                      <span className={darkMode ? "text-xs text-slate-500" : "text-xs text-slate-400"}>
                        No error
                      </span>
                    )}
                  </td>
                  <td className="rounded-r-2xl px-4 py-4">
                    {job.status === "failed" ? (
                      <button
                        onClick={() => onRetryJob(job._id)}
                        className={
                          darkMode
                            ? "rounded-xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-white"
                            : "rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                        }
                      >
                        Retry
                      </button>
                    ) : (
                      <span className={darkMode ? "text-xs text-slate-500" : "text-xs text-slate-400"}>—</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobTable;