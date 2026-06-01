import React from "react";

function initials(name) {
  return name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
}

function GradeBadge({ grade }) {
  const cls = grade ? `badge grade-${grade}` : "badge grade-none";
  return <span className={cls}>{grade || "—"}</span>;
}

export default function StudentTable({ students, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div style={{ padding: "1rem 0" }}>
        {[1,2,3].map(i => (
          <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
            <div className="skeleton" style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <div className="skeleton" style={{ width: "40%" }} />
              <div className="skeleton" style={{ width: "60%", height: 11 }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!students.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎓</div>
        <p>No students found. Add one using the form above!</p>
      </div>
    );
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Age</th>
            <th>Course</th>
            <th>Grade</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s.id}>
              <td style={{ color: "var(--text-3)", width: 40 }}>{i + 1}</td>
              <td>
                <div className="name-cell">
                  <div className="avatar">{initials(s.name)}</div>
                  <div>
                    <div className="name">{s.name}</div>
                    <div className="email-text">{s.email}</div>
                  </div>
                </div>
              </td>
              <td style={{ color: "var(--text-2)" }}>{s.age || "—"}</td>
              <td style={{ color: "var(--text-2)" }}>{s.course || "—"}</td>
              <td><GradeBadge grade={s.grade} /></td>
              <td>
                <div className="btn-row">
                  <button className="btn-icon edit" title="Edit" onClick={() => onEdit(s)}>✏️</button>
                  <button className="btn-icon del" title="Delete" onClick={() => onDelete(s.id)}>🗑</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}