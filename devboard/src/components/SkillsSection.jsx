const gradients = {
  danger:  "linear-gradient(90deg, #ef4444, #f97316)",
  warning: "linear-gradient(90deg, #f59e0b, #eab308)",
  info:    "linear-gradient(90deg, #06b6d4, #3b82f6)",
  primary: "linear-gradient(90deg, #6366f1, #8b5cf6)",
  success: "linear-gradient(90deg, #10b981, #06b6d4)",
};

export default function SkillsSection({ skills }) {
  return (
    <div className="glass p-4 h-100">
      <div className="section-title">⚡ Skill Matrix</div>
      {skills.map((skill, i) => (
        <div key={i} className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span className="skill-name">{skill.name}</span>
            <span className="skill-pct">{skill.level}%</span>
          </div>
          <div className="skill-bar-bg">
            <div
              className="skill-bar-fill"
              style={{ width: `${skill.level}%`, background: gradients[skill.color] }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}