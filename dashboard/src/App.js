import { useEffect, useMemo, useState } from "react";
import API from "./api";
import StatCard from "./components/StatCard";
import JobTable from "./components/JobTable";
import TypeChart from "./components/TypeChart";
import StatusChart from "./components/StatusChart";
import JobForm from "./components/JobForm";
import JobFilters from "./components/JobFilters";

function App() {
  const [overview, setOverview] = useState({
    total: 0,
    completed: 0,
    failed: 0,
    processing: 0,
    queued: 0,
    successRate: "0%",
  });
  const [jobs, setJobs] = useState([]);
  const [typeStats, setTypeStats] = useState([]);
  const [loading, setLoading] = useState(false);

  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("queueforge-theme");
    return savedTheme === "dark";
  });



  useEffect(() => {
    localStorage.setItem("queueforge-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const fetchData = async () => {
    try {
      const [overviewRes, jobsRes, typesRes] = await Promise.all([
        API.get("/metrics/overview"),
        API.get("/jobs"),
        API.get("/metrics/types"),
      ]);

      setOverview(overviewRes.data.data || {});
      setJobs(jobsRes.data.data || []);
      setTypeStats(typesRes.data.data || []);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const handleJobCreated = async () => {
    setLoading(true);
    await fetchData();
    setLoading(false);
  };

  const handleRetryJob = async (jobId) => {
    try {
      await API.post(`/jobs/${jobId}/retry`);
      await fetchData();
    } catch (error) {
      console.error("Retry job error:", error);
      alert(error.response?.data?.message || "Failed to retry job");
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesStatus =
        statusFilter === "all" ? true : job.status === statusFilter;

      const matchesType = typeFilter === "all" ? true : job.type === typeFilter;

      const matchesSearch = searchTerm.trim()
        ? job._id.toLowerCase().includes(searchTerm.toLowerCase().trim())
        : true;

      return matchesStatus && matchesType && matchesSearch;
    });
  }, [jobs, statusFilter, typeFilter, searchTerm]);

  const statusChartData = useMemo(() => {
    return [
      { name: "Queued", value: overview.queued || 0 },
      { name: "Processing", value: overview.processing || 0 },
      { name: "Completed", value: overview.completed || 0 },
      { name: "Failed", value: overview.failed || 0 },
    ];
  }, [overview]);

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const pageClasses = darkMode
    ? "min-h-screen bg-slate-950"
    : "min-h-screen bg-slate-100";

  const cardClasses = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const textPrimary = darkMode ? "text-slate-100" : "text-slate-900";
  const textSecondary = darkMode ? "text-slate-400" : "text-slate-500";
  const smallCardBg = darkMode ? "bg-slate-800" : "bg-slate-50";
  const smallCardText = darkMode ? "text-slate-200" : "text-slate-900";
  const smallCardLabel = darkMode ? "text-slate-400" : "text-slate-600";

  return (
    <div className={pageClasses}>
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className={`text-3xl font-bold ${textPrimary}`}>
              QueueForge Dashboard
            </h1>
            <p className={`mt-1 text-sm ${textSecondary}`}>
              Monitor job processing, failures, retries, and workload distribution.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={
                darkMode
                  ? "rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 shadow-sm"
                  : "rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
              }
            >
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Auto Refresh
              </p>
              <p className={`text-sm font-semibold ${darkMode ? "text-slate-200" : "text-slate-700"}`}>
                Every 5 seconds
              </p>
            </div>

            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className={
                darkMode
                  ? "rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:bg-slate-700"
                  : "rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              }
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>
        </div>

        <div className="mb-8">
          <JobForm onJobCreated={handleJobCreated} darkMode={darkMode} />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total Jobs" value={overview.total} accent="bg-blue-500" darkMode={darkMode} />
          <StatCard title="Completed" value={overview.completed} accent="bg-emerald-500" darkMode={darkMode} />
          <StatCard title="Failed" value={overview.failed} accent="bg-rose-500" darkMode={darkMode} />
          <StatCard title="Success Rate" value={overview.successRate} accent="bg-violet-500" darkMode={darkMode} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <TypeChart data={typeStats} darkMode={darkMode} />
          </div>

          <div className={cardClasses}>
            <h2 className={`text-lg font-semibold ${textPrimary}`}>Queue Snapshot</h2>
            <p className={`mt-1 text-sm ${textSecondary}`}>
              Current breakdown of job states in the system.
            </p>

            <div className="mt-6 space-y-4">
              <div className={`flex items-center justify-between rounded-2xl ${smallCardBg} px-4 py-3`}>
                <span className={`text-sm font-medium ${smallCardLabel}`}>Queued</span>
                <span className={`text-lg font-bold ${smallCardText}`}>{overview.queued ?? 0}</span>
              </div>

              <div className={`flex items-center justify-between rounded-2xl ${smallCardBg} px-4 py-3`}>
                <span className={`text-sm font-medium ${smallCardLabel}`}>Processing</span>
                <span className={`text-lg font-bold ${smallCardText}`}>{overview.processing ?? 0}</span>
              </div>

              <div className={`flex items-center justify-between rounded-2xl ${smallCardBg} px-4 py-3`}>
                <span className={`text-sm font-medium ${smallCardLabel}`}>Completed</span>
                <span className="text-lg font-bold text-emerald-500">{overview.completed ?? 0}</span>
              </div>

              <div className={`flex items-center justify-between rounded-2xl ${smallCardBg} px-4 py-3`}>
                <span className={`text-sm font-medium ${smallCardLabel}`}>Failed</span>
                <span className="text-lg font-bold text-rose-500">{overview.failed ?? 0}</span>
              </div>
            </div>

            {loading && (
              <p className="mt-4 text-sm font-medium text-blue-500">
                Refreshing dashboard...
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <StatusChart data={statusChartData} darkMode={darkMode} />
          <JobFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            typeFilter={typeFilter}
            setTypeFilter={setTypeFilter}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            resultCount={filteredJobs.length}
            totalCount={jobs.length}
            darkMode={darkMode}
          />
        </div>

        <div className="mt-6">
          <JobTable jobs={filteredJobs} onRetryJob={handleRetryJob} darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
}

export default App;