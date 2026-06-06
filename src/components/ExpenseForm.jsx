import { useState, useRef, useEffect } from "react";

export default function ExpenseForm({ onAdd, categories, onAddCategory }) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: categories[0] || "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
  });
  const [errors, setErrors] = useState({});
  const [catOpen, setCatOpen] = useState(false);
  const [showAddInput, setShowAddInput] = useState(false);
  const [newCat, setNewCat] = useState("");
  const [catError, setCatError] = useState("");
  const dropdownRef = useRef(null);
  const newCatInputRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCatOpen(false);
        setShowAddInput(false);
        setNewCat("");
        setCatError("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (showAddInput && newCatInputRef.current) {
      newCatInputRef.current.focus();
    }
  }, [showAddInput]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    if (!form.amount || Number(form.amount) <= 0) newErrors.amount = "Enter a valid amount";
    if (!form.date) newErrors.date = "Date is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ ...form, amount: Number(form.amount) });
    setForm({
      title: "",
      amount: "",
      category: categories[0] || "",
      date: new Date().toISOString().split("T")[0],
      notes: "",
    });
    setErrors({});
  };

  const handleAddCategory = () => {
    const trimmed = newCat.trim();
    if (!trimmed) return;
    if (categories.includes(trimmed)) {
      setCatError("Already exists");
      return;
    }
    onAddCategory(trimmed);
    setForm({ ...form, category: trimmed });
    setNewCat("");
    setCatError("");
    setShowAddInput(false);
  };

  const inputClass = (hasError) =>
    `w-full px-4 py-3 border-2 rounded-xl text-sm text-gray-700 bg-white outline-none transition ${
      hasError
        ? "border-red-400 focus:border-red-500"
        : "border-gray-200 focus:border-indigo-500"
    }`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="bg-indigo-600 px-6 py-5 rounded-t-2xl">
        <h2 className="text-white font-semibold text-base flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Add New Expense
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Title */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Description *
          </label>
          <input
            className={inputClass(errors.title)}
            placeholder="e.g. Lunch at Café, Electricity Bill…"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              {errors.title}
            </p>
          )}
        </div>

        {/* Amount + Date */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Amount (PKR) *
            </label>
            <input
              type="number"
              className={inputClass(errors.amount)}
              placeholder="0"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
            {errors.amount && (
              <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.amount}
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Date *
            </label>
            <input
              type="date"
              className={inputClass(errors.date)}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            {errors.date && (
              <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.date}
              </p>
            )}
          </div>
        </div>

        {/* Category dropdown */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Category
          </label>
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => { setCatOpen(!catOpen); setShowAddInput(false); setNewCat(""); setCatError(""); }}
              className={`w-full px-4 py-3 border-2 rounded-xl bg-white text-left text-sm text-gray-700 flex items-center justify-between outline-none transition ${
                catOpen ? "border-indigo-500" : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <span>{form.category || "Select category"}</span>
              <svg
                className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${catOpen ? "rotate-180" : ""}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {catOpen && (
              <div className="absolute z-20 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
                {/* Existing categories */}
                <div className="max-h-48 overflow-y-auto">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => { setForm({ ...form, category: cat }); setCatOpen(false); setShowAddInput(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition hover:bg-indigo-50 hover:text-indigo-700 ${
                        form.category === cat ? "bg-indigo-50 text-indigo-700 font-medium" : "text-gray-700"
                      }`}
                    >
                      {cat}
                      {form.category === cat && (
                        <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-100" />

                {/* Add category — inline inside dropdown */}
                {!showAddInput ? (
                  <button
                    type="button"
                    onClick={() => setShowAddInput(true)}
                    className="w-full text-left px-4 py-2.5 text-sm text-indigo-600 hover:bg-indigo-50 transition flex items-center gap-2 font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add new category
                  </button>
                ) : (
                  <div className="p-3 space-y-2">
                    <input
                      ref={newCatInputRef}
                      type="text"
                      value={newCat}
                      onChange={(e) => { setNewCat(e.target.value); setCatError(""); }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") { e.preventDefault(); handleAddCategory(); }
                        if (e.key === "Escape") { setShowAddInput(false); setNewCat(""); setCatError(""); }
                      }}
                      placeholder="Category name…"
                      className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-500 transition"
                    />
                    {catError && (
                      <p className="text-red-500 text-xs px-1">{catError}</p>
                    )}
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => { setShowAddInput(false); setNewCat(""); setCatError(""); }}
                        className="flex-1 py-1.5 text-xs font-medium text-gray-500 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleAddCategory}
                        className="flex-1 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
            Notes <span className="normal-case font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            className={`${inputClass(false)} resize-none`}
            rows={3}
            placeholder="Any additional detail…"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white text-sm font-semibold py-3 rounded-xl transition-all shadow-sm shadow-indigo-200"
        >
          Add Expense
        </button>
      </form>
    </div>
  );
}