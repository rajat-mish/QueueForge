import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = ["#94a3b8", "#f59e0b", "#10b981", "#f43f5e"];

const StatusChart = ({ data = [], darkMode = false }) => {
  const cardClass = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const titleText = darkMode ? "text-slate-100" : "text-slate-900";
  const descText = darkMode ? "text-slate-400" : "text-slate-500";

  return (
    <div className={cardClass}>
      <div className="mb-5">
        <h2 className={`text-xl font-semibold ${titleText}`}>Jobs by Status</h2>
        <p className={`text-sm ${descText}`}>
          Distribution of queued, processing, completed, and failed jobs.
        </p>
      </div>

      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={115}
              innerRadius={65}
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`status-cell-${entry.name}-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: "16px",
                border: darkMode ? "1px solid #334155" : "1px solid #e2e8f0",
                backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                color: darkMode ? "#f8fafc" : "#0f172a",
                boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusChart;