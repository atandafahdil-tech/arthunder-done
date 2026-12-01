import { useEffect, useMemo, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api";
import TaskForm from "../components/TaskForm.jsx";
import TaskItem from "../components/TaskItem.jsx";
import FilterBar from "../components/FilterBar.jsx";
import { page } from "../ui.js";

export default function Todos() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const counts = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return { all: tasks.length, completed, pending: tasks.length - completed };
  }, [tasks]);

  const percent = counts.all ? Math.round((counts.completed / counts.all) * 100) : 0;

  const visible = useMemo(() => {
    if (filter === "completed") return tasks.filter((t) => t.completed);
    if (filter === "pending") return tasks.filter((t) => !t.completed);
    return tasks;
  }, [tasks, filter]);

  // Reports failures to the banner and rethrows so forms can stay open
  const run = async (fn) => {
    setError("");
    try {
      return await fn();
    } catch (e) {
      setError(e.message);
      throw e;
    }
  };

  const handleCreate = (task) =>
    run(async () => {
      const created = await createTask(task);
      setTasks((prev) => [created, ...prev]);
    });

  const handleUpdate = (id, changes) =>
    run(async () => {
      const updated = await updateTask(id, changes);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
    });

  const handleDelete = (id) =>
    run(async () => {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    }).catch(() => {});

  const emptyMessage = {
    all: "No tasks yet. Add your first one above.",
    pending: "Nothing pending. Everything is done.",
    completed: "No completed tasks yet.",
  }[filter];

  return (
    <main className={page}>
      <header className="mb-6 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h1 className="text-4xl font-bold tracking-tight">My tasks</h1>
        <p className="text-slate-500 dark:text-slate-400">
          {counts.pending} pending, {counts.completed} completed
        </p>
      </header>

      <div
        className="mb-5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
        role="progressbar"
        aria-label="Completed tasks"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className="h-full rounded-full bg-violet-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <TaskForm onSubmit={handleCreate} />

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-lg border border-red-600 px-3.5 py-2.5 text-red-700 dark:border-red-400 dark:text-red-300"
        >
          {error}
        </div>
      )}

      <FilterBar filter={filter} counts={counts} onChange={setFilter} />

      {loading ? (
        <p className="py-6 text-slate-500 dark:text-slate-400">Loading tasks…</p>
      ) : visible.length === 0 ? (
        <p className="py-6 text-slate-500 dark:text-slate-400">{emptyMessage}</p>
      ) : (
        <ul className="grid gap-2.5">
          {visible.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
