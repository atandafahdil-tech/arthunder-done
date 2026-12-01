export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 font-bold tracking-tight ${className}`}>
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-600 text-amber-300">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      </span>
      <span>
        Arthunder <span className="text-violet-600 dark:text-violet-400">Done</span>
      </span>
    </span>
  );
}
