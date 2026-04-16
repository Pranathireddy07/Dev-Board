export default function GreetingCard({ name }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";
  const emoji = hour < 12 ? "🌅" : hour < 18 ? "⚡" : "🌙";

  return (
    <div className="greeting-card mb-4">
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-3">
        <div>
          <div className="greeting-title">{emoji} {greeting}, {name}!</div>
          <div className="greeting-sub">
            <span className="status-dot"></span>
            System online — ready to build something great
          </div>
        </div>
        <div className="glass px-3 py-2 text-center">
          <div style={{ fontFamily: "Orbitron, monospace", fontSize: "0.7rem", color: "var(--muted)", letterSpacing: "1px" }}>TODAY</div>
          <div style={{ fontFamily: "Orbitron, monospace", fontSize: "1rem", color: "var(--accent)" }}>
            {new Date().toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}
          </div>
        </div>
      </div>
    </div>
  );
}