import { useEffect, useMemo, useState } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import Navbar from "../components/Navbar.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoItem from "../components/TodoItem.jsx";
import ProgressRing from "../components/ProgressRing.jsx";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Done" },
];

export default function Dashboard() {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Load all todos once; we filter on the client for snappy switching.
  useEffect(() => {
    api
      .get("/todos")
      .then((res) => setTodos(res.data))
      .catch(() => setError("Couldn't load your tasks."))
      .finally(() => setLoading(false));
  }, []);

  const createTodo = async (payload) => {
    const res = await api.post("/todos", payload);
    setTodos((prev) => [res.data, ...prev]);
  };

  const toggleTodo = async (todo) => {
    // Optimistic update for instant feedback.
    setTodos((prev) =>
      prev.map((t) => (t._id === todo._id ? { ...t, completed: !t.completed } : t))
    );
    try {
      await api.put(`/todos/${todo._id}`, { completed: !todo.completed });
    } catch {
      // Roll back on failure.
      setTodos((prev) =>
        prev.map((t) => (t._id === todo._id ? { ...t, completed: todo.completed } : t))
      );
    }
  };

  const updateTodo = async (id, changes) => {
    const res = await api.put(`/todos/${id}`, changes);
    setTodos((prev) => prev.map((t) => (t._id === id ? res.data : t)));
  };

  const deleteTodo = async (id) => {
    const prev = todos;
    setTodos((curr) => curr.filter((t) => t._id !== id));
    try {
      await api.delete(`/todos/${id}`);
    } catch {
      setTodos(prev); // restore on failure
    }
  };

  const visible = useMemo(() => {
    return todos.filter((t) => {
      if (filter === "active" && t.completed) return false;
      if (filter === "completed" && !t.completed) return false;
      if (search && !t.title.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [todos, filter, search]);

  const doneCount = todos.filter((t) => t.completed).length;
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <>
      <Navbar />
      <main className="page">
        <header className="summary">
          <ProgressRing done={doneCount} total={todos.length} />
          <div className="copy">
            <h2>Hi {firstName}</h2>
            <p>
              {todos.length === 0
                ? "Nothing on the list yet — add your first task."
                : `${doneCount} of ${todos.length} done. Keep it moving.`}
            </p>
          </div>
        </header>

        <TodoForm onCreate={createTodo} />

        <div className="toolbar">
          <div className="search">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks…"
              aria-label="Search tasks"
            />
          </div>
          <div className="segmented" role="tablist" aria-label="Filter tasks">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                role="tab"
                aria-selected={filter === f.key}
                className={filter === f.key ? "active" : ""}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="spinner" aria-label="Loading tasks" />
        ) : visible.length === 0 ? (
          <div className="empty">
            <div className="big">
              {todos.length === 0 ? "Your list is clear" : "Nothing matches"}
            </div>
            <p>
              {todos.length === 0
                ? "Add a task above to get started."
                : "Try a different filter or search."}
            </p>
          </div>
        ) : (
          <ul className="todo-list">
            {visible.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
      </main>
    </>
  );
}
