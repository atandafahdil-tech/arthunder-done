const OPTIONS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function FilterBar({ filter, counts, onChange }) {
  return (
    <div
      className="mb-3.5 mt-7 flex flex-wrap gap-2"
      role="group"
      aria-label="Filter tasks by status"
    >
      {OPTIONS.map((o) => {
        const active = filter === o.value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(o.value)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-medium transition-colors ${
              active
                ? "border-violet-600 bg-violet-600 text-white"
                : "border-slate-300 text-slate-600 hover:border-violet-400 dark:border-white/15 dark:text-slate-300 dark:hover:border-violet-400"
            }`}
          >
            {o.label} <span className="ml-1 tabular-nums opacity-80">{counts[o.value]}</span>
          </button>
        );
      })}
    </div>
  );
}
