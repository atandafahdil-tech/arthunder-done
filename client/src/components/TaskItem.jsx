import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog.jsx";
import { btn, btnPrimary, card, field } from "../ui.js";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [saving, setSaving] = useState(false);

  const startEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setEditing(true);
  };

  const save = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onUpdate(task._id, { title, description });
      setEditing(false);
    } catch {
      /* error shown by the page; stay in edit mode */
    } finally {
      setSaving(false);
    }
  };

  const toggle = () => onUpdate(task._id, { completed: !task.completed }).catch(() => {});

  if (editing) {
    return (
      <li className={`${card} p-4`}>
        <form className="grid gap-2.5" onSubmit={save}>
          <label className="sr-only" htmlFor={`t-${task._id}`}>
            Task title
          </label>
          <input
            id={`t-${task._id}`}
            className={`${field} font-medium`}
            value={title}
            maxLength={120}
            autoFocus
            onChange={(e) => setTitle(e.target.value)}
          />
          <label className="sr-only" htmlFor={`d-${task._id}`}>
            Description
          </label>
          <textarea
            id={`d-${task._id}`}
            className={field}
            rows={2}
            value={description}
            maxLength={1000}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex items-center gap-3">
            <button className={btnPrimary} type="submit" disabled={saving || !title.trim()}>
              {saving ? "Saving…" : "Save changes"}
            </button>
            <button className={btn} type="button" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      </li>
    );
  }

  const linkBtn = "cursor-pointer text-sm font-medium underline-offset-2 hover:underline";

  return (
    <li className={`${card} flex items-start gap-3.5 px-4 py-3.5`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={task.completed ? "Mark as pending" : "Mark as completed"}
        onClick={toggle}
        className={`mt-0.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 transition-colors ${
          task.completed
            ? "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-500 dark:bg-emerald-500"
            : "border-slate-400 hover:border-violet-600 dark:border-slate-500 dark:hover:border-violet-400"
        }`}
      >
        {task.completed && (
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path
              d="M3 8.5l3.2 3L13 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <div className="min-w-0 flex-1">
        <h2
          className={`wrap-anywhere text-lg font-medium ${
            task.completed ? "text-slate-400 line-through dark:text-slate-500" : ""
          }`}
        >
          {task.title}
        </h2>
        {task.description && (
          <p className="wrap-anywhere mt-1 whitespace-pre-wrap text-slate-500 dark:text-slate-400">
            {task.description}
          </p>
        )}
        <div className="mt-2.5 flex items-center gap-4">
          <span
            className={`mr-auto rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              task.completed
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </span>
          <button
            type="button"
            onClick={startEdit}
            className={`${linkBtn} text-violet-700 dark:text-violet-300`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className={`${linkBtn} text-red-700 dark:text-red-400`}
          >
            Delete
          </button>
        </div>
      </div>

      {confirming && (
        <ConfirmDialog
          title="Delete this task?"
          message={`"${task.title}" will be removed for good.`}
          onCancel={() => setConfirming(false)}
          onConfirm={() => {
            setConfirming(false);
            onDelete(task._id);
          }}
        />
      )}
    </li>
  );
}
