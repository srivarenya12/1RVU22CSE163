
import React, { useEffect, useState } from "react";
import "./index.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API}/tasks`);
      if (!res.ok) throw new Error("Failed to load tasks");
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      setError(err.message || "Error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError("");
    try {
      const res = await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not add task");
      }
      const newTask = await res.json();
      setTasks((p) => [newTask, ...p]); 
      setTitle("");
    } catch (err) {
      setError(err.message || "Error adding task");
    }
  };

  const toggleTask = async (id) => {
    setError("");
    try {
      const res = await fetch(`${API}/tasks/${id}/toggle`, { method: "PATCH" });
      if (!res.ok) throw new Error("Could not toggle task");
      const updated = await res.json();
      setTasks((p) => p.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message || "Error toggling task");
    }
  };

  const deleteTask = async (id) => {
    setError("");
    try {
      const res = await fetch(`${API}/tasks/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Could not delete task");
      setTasks((p) => p.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message || "Error deleting task");
    }
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>

      <form className="task-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button type="submit">Add</button>
      </form>

      {error && <div style={{ color: "crimson", marginBottom: 12 }}>{error}</div>}
      {loading ? (
        <div>Loading tasks…</div>
      ) : tasks.length === 0 ? (
        <div style={{ color: "#666" }}>No tasks yet — add one above!</div>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={`task-title ${task.done ? "done" : ""}`}>
                  {task.title}
                </span>
              </div>
              <button className="task-delete" onClick={() => deleteTask(task.id)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
