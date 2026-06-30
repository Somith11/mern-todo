import { useState } from "react";

const empty = { title: "", description: "", priority: "medium", dueDate: "" };

// Form for adding a new task. Calls onCreate(payload) and clears on success.
export default function TodoForm({ onCreate }) {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.title.trim()) {
      setError("Give the task a title first.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await onCreate({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        dueDate: form.dueDate || null,
      });
      setForm(empty);
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't add the task.");
    } finally {
      setSubmitting(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) submit();
  };

  return (
    <div className="create" onKeyDown={onKeyDown}>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="field">
        <label htmlFor="title">What needs doing?</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={change}
          placeholder="e.g. Draft the project proposal"
          maxLength={200}
        />
      </div>
      <div className="field">
        <label htmlFor="description">Notes (optional)</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={change}
          placeholder="Any details to remember"
          maxLength={1000}
        />
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={change}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={change}
          />
        </div>
      </div>
      <button
        className="btn btn-primary btn-block"
        onClick={submit}
        disabled={submitting}
      >
        {submitting ? "Adding…" : "Add task"}
      </button>
    </div>
  );
}
