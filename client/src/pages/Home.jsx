import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../api";
import { btnPrimary, card, page } from "../Ui.js";

export default function Home() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    getTasks()
      .then((tasks) => {
        const completed = tasks.filter((t) => t.completed).length;
        setStats({ total: tasks.length, completed, pending: tasks.length - completed });
      })
      .catch(() => setStats(null)); // home still works if the API is down
  }, []);

  const items = stats
    ? [
        ["Pending", stats.pending],
        ["Completed", stats.completed],
        ["Total", stats.total],
      ]
    : [];

  return (
    <main className={page}>
      <section>
        <h1 className="mb-3 mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Keep track of what needs doing.
        </h1>
        <p className="mb-6 max-w-prose text-lg text-slate-500 dark:text-slate-400">
          Write down a task, add the details, and tick it off when it's done. Edit
          or delete anything as plans change, and filter to see only what's still
          pending.
        </p>
        <Link className={btnPrimary} to="/todos">
          Open my tasks
        </Link>
      </section>

      {stats && (
        <section className="mt-12 grid grid-cols-3 gap-2.5" aria-label="Task summary">
          {items.map(([label, value]) => (
            <div key={label} className={`${card} p-4`}>
              <div className="text-3xl font-bold tabular-nums">{value}</div>
              <div className="text-slate-500 dark:text-slate-400">{label}</div>
            </div>
          ))}
        </section>
      )}
    </main>
  );
}
