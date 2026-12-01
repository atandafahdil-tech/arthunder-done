import { useState } from "react";
import { btnPrimary, card, field } from "../Ui.js";

export default function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      await onSubmit({ title, description });
      setTitle("");
      setDescription("");
    } catch {
      /* error shown by the page; keep the text so nothing is lost */
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className={`${card} grid gap-2.5 p-4`} onSubmit={submit}>
      <label className="sr-only" htmlFor="new-title">
        Task title
      </label>
      <input
        id="new-title"
        className={`${field} font-medium`}
        placeholder="What needs doing?"
        value={title}
        maxLength={120}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label className="sr-only" htmlFor="new-desc">
        Description
      </label>
      <textarea
        id="new-desc"
        className={field}
        placeholder="Add details (optional)"
        rows={2}
        value={description}
        maxLength={1000}
        onChange={(e) => setDescription(e.target.value)}
      />
      <div className="flex justify-end">
        <button className={btnPrimary} type="submit" disabled={saving || !title.trim()}>
          {saving ? "Adding…" : "Add task"}
        </button>
      </div>
    </form>
  );
}
