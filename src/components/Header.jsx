export default function Header() {
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-PK", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between">
        {/* Left — brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 tracking-tight leading-none">
              ExpenseTracker
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">Personal finance manager</p>
          </div>
        </div>

        {/* Right — date + avatar */}
        <div className="flex items-center gap-3">
          <p className="text-xs text-gray-400 hidden sm:block">{dateStr}</p>
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center select-none">
            U
          </div>
        </div>
      </div>
    </div>
  );
}