import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onDelete, onUpdate, categories }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm py-16 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center">
          <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500">No expenses found</p>
          <p className="text-xs text-gray-400 mt-0.5">Add an expense or change the filter</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      {/* Table header */}
      <div className="px-4 py-3 border-b border-gray-50 flex items-center gap-4">
        <div className="w-2 flex-shrink-0" />
        <p className="flex-1 text-xs font-semibold text-gray-400 uppercase tracking-wider">Description</p>
        <p className="hidden sm:block flex-shrink-0 w-24 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</p>
        <p className="hidden md:block flex-shrink-0 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</p>
        <p className="flex-shrink-0 w-28 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</p>
        <div className="w-14 flex-shrink-0" />
      </div>

      {/* Rows */}
      <div className="divide-y divide-gray-50 px-1">
        {expenses.map((exp) => (
          <ExpenseItem
            key={exp.id}
            expense={exp}
            onDelete={onDelete}
            onUpdate={onUpdate}
            categories={categories}
          />
        ))}
      </div>
    </div>
  );
}