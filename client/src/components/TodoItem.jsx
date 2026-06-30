import { useState } from "react";

// Format an ISO date as a short, friendly label.
const formatDue = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || "");

  const saveEdit = async () => {
    if (!title.trim()) return;
    await onUpdate(todo._id, { title: title.trim(), description: description.trim() });
    setEditing(false);
  };

  const cancelEdit = () => {
    setTitle(todo.title);
    setDescription(todo.description || "");
    setEditing(false);
  };

  return (
    <li className={`todo ${todo.completed ? "done" : ""}`}>
      <button
        className={`check ${todo.completed ? "on" : ""}`}
        onClick={() => onToggle(todo)}
        aria-label={todo.completed ? "Mark as not done" : "Mark as done"}
        aria-pressed={todo.completed}
      >
        <svg viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </button>

      {editing ? (
        <div className="edit-stack">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={200}
            autoFocus
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Notes"
            maxLength={1000}
          />
          <div className="edit-actions">
            <button className="btn btn-primary" onClick={saveEdit}>
              Save
            </button>
            <button className="btn btn-ghost" onClick={cancelEdit}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="todo-body">
          <div className="todo-title">{todo.title}</div>
          {todo.description && <div className="todo-desc">{todo.description}</div>}
          <div className="todo-meta">
            <span className={`tag ${todo.priority}`}>{todo.priority}</span>
            {todo.dueDate && (
              <span className="tag due">Due {formatDue(todo.dueDate)}</span>
            )}
          </div>
        </div>
      )}

      {!editing && (
        <div className="todo-actions">
          <button
            className="icon-btn"
            onClick={() => setEditing(true)}
            aria-label="Edit task"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <button
            className="icon-btn danger"
            onClick={() => onDelete(todo._id)}
            aria-label="Delete task"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      )}
    </li>
  );
}
