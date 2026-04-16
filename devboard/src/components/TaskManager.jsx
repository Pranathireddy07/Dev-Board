import { useState, useEffect, useRef } from "react";

function TaskTimer({ taskId, done }) {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (running && !done) {
      ref.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(ref.current);
    }
    return () => clearInterval(ref.current);
  }, [running, done]);

  useEffect(() => {
    if (done) { setRunning(false); clearInterval(ref.current); }
  }, [done]);

  const fmt = (s) => {
    const m = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  };

  return (
    <div className="d-flex align-items-center gap-1">
      <span className={`timer-display ${running ? "running" : ""} ${done ? "done-timer" : ""}`}>
        {fmt(seconds)}
      </span>
      {!done && (
        <button className="btn-timer" onClick={() => setRunning((r) => !r)}>
          {running ? "⏸" : "▶"}
        </button>
      )}
    </div>
  );
}

const PRIORITIES = ["high", "medium", "low"];

export default function TaskManager() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Learn React Hooks", done: false, priority: "high" },
    { id: 2, text: "Build a portfolio project", done: false, priority: "medium" },
    { id: 3, text: "Practice JavaScript daily", done: true, priority: "low" },
  ]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false, priority }]);
    setInput("");
  };

  const toggleTask = (id) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id) => setTasks(tasks.filter((t) => t.id !== id));

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );

  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  return (
    <div className="glass p-4">
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div className="section-title mb-0">✅ Mission Control</div>
        <div className="d-flex align-items-center gap-2">
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            background: `conic-gradient(var(--accent) ${pct * 3.6}deg, rgba(255,255,255,0.06) 0deg)`,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: "50%",
              background: "var(--bg)", display: "flex",
              alignItems: "center", justifyContent: "center",
              fontFamily: "Orbitron,monospace", fontSize: "0.55rem", color: "var(--accent)"
            }}>{pct}%</div>
          </div>
          <span style={{ color: "var(--muted)", fontSize: "0.85rem" }}>{doneCount}/{tasks.length} done</span>
        </div>
      </div>

      {/* Add Task */}
      <div className="d-flex gap-2 mb-3 flex-wrap">
        <input
          className="task-input"
          placeholder="Add new mission..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            background: "rgba(255,255,255,0.05)", border: "1px solid var(--border)",
            color: "var(--text)", borderRadius: "10px", padding: "0.6rem 0.8rem",
            fontFamily: "Rajdhani,sans-serif", fontSize: "0.95rem", outline: "none"
          }}
        >
          {PRIORITIES.map((p) => <option key={p} value={p}>{p.toUpperCase()}</option>)}
        </select>
        <button className="btn-glow" onClick={addTask}>+ Add</button>
      </div>

      {/* Filters */}
      <div className="d-flex gap-2 mb-3">
        {["all", "active", "done"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              background: filter === f ? "rgba(0,245,255,0.1)" : "transparent",
              border: `1px solid ${filter === f ? "var(--accent)" : "var(--border)"}`,
              color: filter === f ? "var(--accent)" : "var(--muted)",
              borderRadius: "8px", padding: "0.3rem 0.9rem",
              fontSize: "0.85rem", cursor: "pointer",
              fontFamily: "Rajdhani,sans-serif",
              textTransform: "uppercase", letterSpacing: "1px",
              transition: "all 0.2s"
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Task List */}
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", color: "var(--muted)", padding: "2rem", fontStyle: "italic" }}>
          No tasks here 🚀
        </div>
      )}
      {filtered.map((task) => (
        <div key={task.id} className={`task-item ${task.done ? "done" : ""}`}>
          <input
            type="checkbox"
            className="task-checkbox"
            checked={task.done}
            onChange={() => toggleTask(task.id)}
          />
          <span className="task-text">{task.text}</span>
          <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
          <TaskTimer taskId={task.id} done={task.done} />
          <button className="btn-delete" onClick={() => deleteTask(task.id)}>✕</button>
        </div>
      ))}
    </div>
  );
}