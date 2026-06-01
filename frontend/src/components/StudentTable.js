import React from "react";

function gradeBadge(grade) {
  const cls = grade ? `badge badge-${grade}` : "badge badge-default";
  return <span className={cls}>{grade || "—"}</span>;
}

export default function StudentTable({ students, onEdit, onDelete }) {
  if (!students.length) return <p className="empty">No students found. Add one above!</p>;

  return (
    <div style={{ overflowX: "auto" }}>
      <table>
        <thead>
          <tr>
            <th>#</th><th>Name</th><th>Email</th><th>Age</th><th>Course</th><th>Grade</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={s.id}>
              <td style={{ color: "#9ca3af" }}>{i + 1}</td>
              <td style={{ fontWeight: 500 }}>{s.name}</td>
              <td style={{ color: "#6b7280" }}>{s.email}</td>
              <td>{s.age || "—"}</td>
              <td>{s.course || "—"}</td>
              <td>{gradeBadge(s.grade)}</td>
              <td>
                <div className="btn-row">
                  <button className="btn btn-warning" onClick={() => onEdit(s)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => onDelete(s.id)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
