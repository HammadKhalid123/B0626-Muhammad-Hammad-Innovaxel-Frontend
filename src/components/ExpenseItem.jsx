import { useState } from "react";

const CATEGORY_COLORS = {
  Food:          { bg: "#FFF7ED", text: "#C2410C", dot: "#F97316" },
  Travel:        { bg: "#EFF6FF", text: "#1D4ED8", dot: "#3B82F6" },
  Bills:         { bg: "#F5F3FF", text: "#6D28D9", dot: "#8B5CF6" },
  Shopping:      { bg: "#FDF2F8", text: "#9D174D", dot: "#EC4899" },
  Health:        { bg: "#F0FDF4", text: "#166534", dot: "#22C55E" },
  Entertainment: { bg: "#FEFCE8", text: "#854D0E", dot: "#EAB308" },
};

function colorFor(cat) {
  return CATEGORY_COLORS[cat] || { bg: "#F1F5F9", text: "#475569", dot: "#94A3B8" };
}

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

const fmt = (n) =>
  "PKR " + Number(n || 0).toLocaleString("en-PK", { minimumFractionDigits: 0 });

const inputCls = "w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm text-gray-700 bg-white outline-none focus:border-indigo-500 transition";

export default function ExpenseItem({ expense, onDelete, onUpdate, categories = [] }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(expense);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const c = colorFor(expense.category);

  // ── Edit mode ──────────────────────────────────────────────────────────────
  if (isEditing) {
    return (
      <div className="bg-white border-2 border-indigo-200 rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-gray-700">Edit Expense</p>
          <button
            onClick={() => setIsEditing(false)}
            className="w-7 h-7 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-3">
          <input
            className={inputCls}
            placeholder="Description"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              className={inputCls}
              placeholder="Amount"
              value={editData.amount}
              onChange={(e) => setEditData({ ...editData, amount: e.target.value })}
            />
            <input
              type="date"
              className={inputCls}
              value={editData.date}
              onChange={(e) => setEditData({ ...editData, date: e.target.value })}
            />
          </div>
          <select
            className={inputCls}
            value={editData.category}
            onChange={(e) => setEditData({ ...editData, category: e.target.value })}
          >
            {(categories.length > 0 ? categories : ["Food", "Travel", "Bills", "Shopping"]).map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
          <textarea
            className={`${inputCls} resize-none`}
            rows={2}
            placeholder="Notes (optional)"
            value={editData.notes || ""}
            onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
          />
          <div className="flex gap-2 pt-1">
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onUpdate({ ...editData, amount: Number(editData.amount) });
                setIsEditing(false);
              }}
              className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Normal row ─────────────────────────────────────────────────────────────
  return (
    <>
      <div className="group flex items-center gap-4 py-3.5 px-4 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
        {/* Color dot */}
        <div
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ background: c.dot }}
        />

        {/* Title + notes */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{expense.title}</p>
          {expense.notes && (
            <p className="text-xs text-gray-400 truncate mt-0.5">{expense.notes}</p>
          )}
        </div>

        {/* Category badge */}
        <div className="hidden sm:block flex-shrink-0">
          <CategoryBadge category={expense.category} />
        </div>

        {/* Date */}
        <p className="text-xs text-gray-400 flex-shrink-0 hidden md:block">
          {new Date(expense.date).toLocaleDateString("en-PK", { day: "numeric", month: "short" })}
        </p>

        {/* Amount */}
        <p className="text-sm font-semibold text-gray-800 flex-shrink-0 w-28 text-right">
          {fmt(expense.amount)}
        </p>

        {/* Action buttons — reveal on hover */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition"
            title="Edit"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 112.828 2.828L11.828 15.828a2 2 0 01-1.414.586H9v-2a2 2 0 01.586-1.414z" />
            </svg>
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition"
            title="Delete"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl border border-gray-100">
            <div className="w-11 h-11 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M4 7h16" />
              </svg>
            </div>
            <h3 className="text-sm font-semibold text-gray-800 text-center mb-1">
              Delete Expense?
            </h3>
            <p className="text-xs text-gray-500 text-center mb-5 leading-relaxed">
              <span className="font-medium text-gray-700">"{expense.title}"</span> will be
              permanently removed. This cannot be undone.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => { onDelete(expense.id); setShowDeleteConfirm(false); }}
                className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl text-sm font-medium hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}