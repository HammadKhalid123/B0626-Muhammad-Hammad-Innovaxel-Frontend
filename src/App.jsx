import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import { getExpenses, saveExpenses } from "./utils/storage";

const DEFAULT_CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Health", "Entertainment"];

const CATEGORY_COLORS = {
  Food:          { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  Travel:        { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6" },
  Bills:         { bg: "#F5F3FF", text: "#6D28D9", dot: "#8B5CF6" },
  Shopping:      { bg: "#FDF2F8", text: "#9D174D", dot: "#EC4899" },
  Health:        { bg: "#F0FDF4", text: "#166534", dot: "#22C55E" },
  Entertainment: { bg: "#FEFCE8", text: "#854D0E", dot: "#EAB308" },
};
const colorFor = (cat) =>
  CATEGORY_COLORS[cat] || { bg: "#F1F5F9", text: "#475569", dot: "#94A3B8" };

const fmt = (n) =>
  "PKR " + Number(n || 0).toLocaleString("en-PK", { minimumFractionDigits: 0 });

function CategoryBadge({ category }) {
  const c = colorFor(category);
  return (
    <span
      style={{ background: c.bg, color: c.text }}
      className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full"
    >
      <span style={{ background: c.dot }} className="w-1.5 h-1.5 rounded-full flex-shrink-0" />
      {category}
    </span>
  );
}

function StatCard({ label, value, sub, accent }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-1 shadow-sm">
      <p className="text-xs font-medium text-gray-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-bold tracking-tight" style={{ color: accent || "#111827" }}>
        {value}
      </p>
      {sub && <p className="text-xs text-gray-400">{sub}</p>}
    </div>
  );
}

function ExpenseRow({ expense, onDelete, onUpdate, categories }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(expense);

  const save = () => { onUpdate({ ...form, amount: parseFloat(form.amount) }); setEditing(false); };

  if (editing) {
    return (
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <input
            className="col-span-2 border border-indigo-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={form.title}
            onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
            placeholder="Title"
          />
          <input
            type="number"
            className="border border-indigo-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={form.amount}
            onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
          />
          <input
            type="date"
            className="border border-indigo-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
          <select
            className="col-span-2 border border-indigo-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-white"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex gap-2 justify-end">
          <button onClick={() => setEditing(false)} className="text-sm text-gray-500 hover:text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 hover:border-gray-300 transition">Cancel</button>
          <button onClick={save} className="text-sm bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 transition">Save</button>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex items-center gap-4 py-3.5 px-4 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: colorFor(expense.category).dot }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-800 truncate">{expense.title}</p>
        {expense.notes && <p className="text-xs text-gray-400 truncate">{expense.notes}</p>}
      </div>
      <div className="hidden sm:block flex-shrink-0">
        <CategoryBadge category={expense.category} />
      </div>
      <p className="text-xs text-gray-400 flex-shrink-0 hidden md:block">
        {new Date(expense.date).toLocaleDateString("en-PK", { day: "numeric", month: "short" })}
      </p>
      <p className="text-sm font-semibold text-gray-800 flex-shrink-0 w-28 text-right">
        {fmt(expense.amount)}
      </p>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition flex-shrink-0">
        <button onClick={() => setEditing(true)} className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition" title="Edit">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
          </svg>
        </button>
        <button onClick={() => onDelete(expense.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition" title="Delete">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function ExpenseList({ expenses, onDelete, onUpdate, categories }) {
  if (!expenses.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm py-16 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
          </svg>
        </div>
        <p className="text-sm text-gray-400">No expenses yet. Add one above.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-4">
        <div className="w-2 flex-shrink-0" />
        <p className="flex-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Description</p>
        <p className="hidden sm:block flex-shrink-0 w-24 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</p>
        <p className="hidden md:block flex-shrink-0 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</p>
        <p className="flex-shrink-0 w-28 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</p>
        <div className="w-14 flex-shrink-0" />
      </div>
      <div className="divide-y divide-gray-50 px-1">
        {expenses.map((e) => (
          <ExpenseRow key={e.id} expense={e} onDelete={onDelete} onUpdate={onUpdate} categories={categories} />
        ))}
      </div>
    </div>
  );
}

function Summary({ expenses }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const thisMonth = expenses.filter((e) => {
    const d = new Date(e.date);
    const n = new Date();
    return d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
  });
  const monthTotal = thisMonth.reduce((s, e) => s + e.amount, 0);
  const avg = expenses.length ? total / expenses.length : 0;

  return (
    <div className="grid grid-cols-1 gap-3">
      <StatCard label="Total Spent" value={fmt(total)} sub={`${expenses.length} transaction${expenses.length !== 1 ? "s" : ""}`} />
      <StatCard label="This Month" value={fmt(monthTotal)} sub={`${thisMonth.length} expense${thisMonth.length !== 1 ? "s" : ""}`} accent="#4F46E5" />
      <StatCard label="Avg per Entry" value={fmt(avg)} />
    </div>
  );
}

function CategoryChart({ expenses }) {
  const totals = {};
  expenses.forEach((e) => { totals[e.category] = (totals[e.category] || 0) + e.amount; });
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const grand = entries.reduce((s, [, v]) => s + v, 0);

  if (!entries.length) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">By Category</p>
        <p className="text-sm text-gray-300 text-center py-6">No data yet</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-5">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">By Category</p>
      <div className="space-y-3">
        {entries.map(([cat, amt]) => {
          const pct = (amt / grand) * 100;
          const c = colorFor(cat);
          return (
            <div key={cat}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: c.dot }} />
                  <span className="text-xs font-medium text-gray-600">{cat}</span>
                </div>
                <span className="text-xs font-semibold text-gray-700">{fmt(amt)}</span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: c.dot }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function App() {
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    setExpenses(getExpenses());
    const saved = localStorage.getItem("categories");
    if (saved) setCategories(JSON.parse(saved));
  }, []);

  useEffect(() => { saveExpenses(expenses); }, [expenses]);
  useEffect(() => { localStorage.setItem("categories", JSON.stringify(categories)); }, [categories]);

  const addExpense = (expense) => setExpenses([{ id: Date.now(), ...expense }, ...expenses]);
  const deleteExpense = (id) => setExpenses(expenses.filter((e) => e.id !== id));
  const updateExpense = (updated) => setExpenses(expenses.map((e) => (e.id === updated.id ? updated : e)));
  const addCategory = (name) => { if (!categories.includes(name)) setCategories([...categories, name]); };

  const filteredExpenses = expenses.filter((e) => !selectedCategory || e.category === selectedCategory);

  return (
    <div className="min-h-screen" style={{ background: "#F8F9FB", fontFamily: "'DM Sans', 'Inter', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap');`}</style>

      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-sm font-bold text-gray-900 tracking-tight">ExpenseTracker</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-400 hidden sm:inline">
              {new Date().toLocaleDateString("en-PK", { weekday: "short", day: "numeric", month: "long", year: "numeric" })}
            </span>
            <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center">U</div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-7 pb-2">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Expenses</h1>
            <p className="text-sm text-gray-400 mt-0.5">Track and manage your spending</p>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border border-gray-200 bg-white rounded-lg px-3 py-1.5 text-xs text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1.5 rounded-lg">
              {filteredExpenses.length} result{filteredExpenses.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-5 lg:gap-6">
          <div className="lg:col-span-2 space-y-5">
            <ExpenseForm onAdd={addExpense} categories={categories} onAddCategory={addCategory} />
            <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} onUpdate={updateExpense} categories={categories} />
          </div>
          <div className="lg:col-span-1 space-y-5">
            <Summary expenses={expenses} />
            <CategoryChart expenses={expenses} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;