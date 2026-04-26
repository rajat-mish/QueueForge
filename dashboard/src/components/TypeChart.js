import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ef4444"];

const TypeChart = ({ data = [], darkMode = false }) => {
  const cardClass = darkMode
    ? "rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-sm"
    : "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm";

  const titleText = darkMode ? "text-slate-100" : "text-slate-900";
  const descText = darkMode ? "text-slate-400" : "text-slate-500";
  const axisColor = darkMode ? "#94a3b8" : "#475569";
  const gridColor = darkMode ? "#334155" : "#e2e8f0";
  const lineColor = darkMode ? "#475569" : "#cbd5e1";

  return (
    <div className={cardClass}>
      <div className="mb-5">
        <h2 className={`text-xl font-semibold ${titleText}`}>Jobs by Type</h2>
        <p className={`text-sm ${descText}`}>
          Distribution of workload across different job categories.
        </p>
      </div>

      <div className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="28%">
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis
              dataKey="_id"
              tick={{ fill: axisColor, fontSize: 12 }}
              axisLine={{ stroke: lineColor }}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: axisColor, fontSize: 12 }}
              axisLine={{ stroke: lineColor }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: "16px",
                border: darkMode ? "1px solid #334155" : "1px solid #e2e8f0",
                backgroundColor: darkMode ? "#0f172a" : "#ffffff",
                color: darkMode ? "#f8fafc" : "#0f172a",
                boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
              }}
            />
            <Bar dataKey="total" radius={[12, 12, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${entry._id}-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TypeChart;