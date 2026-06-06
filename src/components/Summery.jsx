const fmt = (n) =>
  "PKR " + Number(n || 0).toLocaleString("en-PK", { minimumFractionDigits: 0 });

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-1 shadow-sm hover:shadow-md transition">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</p>
      <p
        className="text-2xl font-bold tracking-tight"
        style={{ color: accent || "#111827" }}
      >
        {value}
      </p>
      {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
  );
}

export default function Summary({ expenses }) {
  const total   = expenses.reduce((s, e) => s + Number(e.amount), 0);
  const average = expenses.length ? total / expenses.length : 0;
  const highest = expenses.length ? Math.max(...expenses.map((e) => Number(e.amount))) : 0;

  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date);
    const n = new Date();
    return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
  });
  const monthTotal = thisMonth.reduce((s, e) => s + Number(e.amount), 0);

  return (
    <div className="grid grid-cols-1 gap-3">
      <StatCard
        label="Total Spent"
        value={fmt(total)}
        sub={`${expenses.length} transaction${expenses.length !== 1 ? "s" : ""}`}
      />
      <StatCard
        label="This Month"
        value={fmt(monthTotal)}
        sub={`${thisMonth.length} expense${thisMonth.length !== 1 ? "s" : ""}`}
        accent="#4F46E5"
      />
      <StatCard
        label="Avg per Entry"
        value={fmt(average)}
      />
      <StatCard
        label="Highest Expense"
        value={highest > 0 ? fmt(highest) : "PKR 0"}
        accent="#DC2626"
      />
    </div>
  );
}