import {
  Chart as ChartJS, ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { useState } from "react";

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const CATEGORY_COLORS = {
  Food:          { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  Travel:        { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6" },
  Bills:         { bg: "#F5F3FF", text: "#6D28D9", dot: "#8B5CF6" },
  Shopping:      { bg: "#FDF2F8", text: "#9D174D", dot: "#EC4899" },
  Health:        { bg: "#F0FDF4", text: "#166534", dot: "#22C55E" },
  Entertainment: { bg: "#FEFCE8", text: "#854D0E", dot: "#EAB308" },
};

const FALLBACK_DOTS = [
  "#6366F1", "#14B8A6", "#F43F5E", "#8B5CF6", "#F97316", "#0EA5E9"
];

function getDot(cat, idx) {
  return CATEGORY_COLORS[cat]?.dot || FALLBACK_DOTS[idx % FALLBACK_DOTS.length];
}

const fmt = (n) =>
  "PKR " + Number(n || 0).toLocaleString("en-PK", { minimumFractionDigits: 0 });

export default function CategoryChart({ expenses }) {
  const [chartType, setChartType] = useState("pie");

  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + Number(e.amount);
  });

  const labels = Object.keys(totals);
  const dotColors = labels.map((cat, i) => getDot(cat, i));
  const grand = Object.values(totals).reduce((s, v) => s + v, 0);

  const pieData = {
    labels,
    datasets: [{
      data: Object.values(totals),
      backgroundColor: dotColors.map((c) => c + "CC"),
      borderColor: dotColors,
      borderWidth: 2,
    }],
  };

  const barData = {
    labels,
    datasets: [{
      label: "Amount (PKR)",
      data: Object.values(totals),
      backgroundColor: dotColors.map((c) => c + "33"),
      borderColor: dotColors,
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }],
  };

  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <p className="text-sm text-gray-400">Add expenses to see chart</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Breakdown</p>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
          {["pie", "bar"].map((type) => (
            <button
              key={type}
              onClick={() => setChartType(type)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition capitalize ${
                chartType === type
                  ? "bg-white text-gray-800 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <div className="h-48">
        {chartType === "pie" ? (
          <Pie
            data={pieData}
            options={{
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label: (ctx) => ` ${fmt(ctx.parsed)}`,
                  },
                },
              },
            }}
          />
        ) : (
          <Bar
            data={barData}
            options={{
              maintainAspectRatio: false,
              plugins: {
                legend: { display: false },
                tooltip: {
                  callbacks: {
                    label: (ctx) => ` ${fmt(ctx.parsed.y)}`,
                  },
                },
              },
              scales: {
                y: {
                  beginAtZero: true,
                  grid: { color: "rgba(0,0,0,0.04)" },
                  ticks: {
                    font: { size: 10 },
                    color: "#9CA3AF",
                    callback: (v) => "PKR " + Number(v).toLocaleString("en-PK"),
                  },
                  border: { display: false },
                },
                x: {
                  grid: { display: false },
                  ticks: { font: { size: 10 }, color: "#9CA3AF" },
                  border: { display: false },
                },
              },
            }}
          />
        )}
      </div>

      {/* Legend rows with progress bars */}
      <div className="mt-5 space-y-3">
        {Object.entries(totals).map(([cat, amt], i) => {
          const pct = (amt / grand) * 100;
          const dot = getDot(cat, i);
          return (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: dot }} />
                  <span className="text-xs font-medium text-gray-600">{cat}</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">{fmt(amt)}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${pct}%`, background: dot }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}