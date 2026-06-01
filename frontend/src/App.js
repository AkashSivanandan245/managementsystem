import React, { useState, useEffect, useCallback } from "react";
import { getStudents, createStudent, updateStudent, deleteStudent } from "./api";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

export default function App() {
  const [students, setStudents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [editData, setEditData] = useState(null);
  const [search, setSearch] = useState("");
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(false);

  const notify = (msg, type = "success") => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getStudents();
      setStudents(data);
      setFiltered(data);
    } catch {
      notify("Failed to load students. Is the backend running?", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(students.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      (s.course || "").toLowerCase().includes(q)
    ));
  }, [search, students]);

  const handleSubmit = async (form) => {
    try {
      if (editData) {
        await updateStudent(editData.id, form);
        notify("Student updated!");
      } else {
        await createStudent(form);
        notify("Student added!");
      }
      setEditData(null);
      load();
    } catch (e) {
      notify(e.response?.data?.error || "Error saving student", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      notify("Student deleted.");
      load();
    } catch {
      notify("Delete failed", "error");
    }
  };

  const courses = [...new Set(students.map(s => s.course).filter(Boolean))];
  const grades = students.reduce((acc, s) => {
    if (s.grade) acc[s.grade] = (acc[s.grade] || 0) + 1;
    return acc;
  }, {});
  const topGrade = Object.entries(grades).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  return (
    <>
      <header>
        <span style={{ fontSize: "1.5rem" }}>🎓</span>
        <h1>Student Management System</h1>
      </header>

      <div className="container">
        {alert && <div className={`alert alert-${alert.type}`}>{alert.msg}</div>}

        <div className="stats">
          <div className="stat-card"><div className="num">{students.length}</div><div className="label">Total Students</div></div>
          <div className="stat-card"><div className="num">{courses.length}</div><div className="label">Courses</div></div>
          <div className="stat-card"><div className="num">{topGrade}</div><div className="label">Top Grade</div></div>
          <div className="stat-card"><div className="num">{students.filter(s => s.grade === "A").length}</div><div className="label">A-Grade Students</div></div>
        </div>

        <StudentForm onSubmit={handleSubmit} editData={editData} onCancel={() => setEditData(null)} />

        <div className="card">
          <h2>All Students</h2>
          <div className="search-bar">
            <input
              placeholder="Search by name, email or course..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <span style={{ fontSize: "0.82rem", color: "#9ca3af" }}>
              {filtered.length} result{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
          {loading ? <p className="empty">Loading...</p> : (
            <StudentTable students={filtered} onEdit={setEditData} onDelete={handleDelete} />
          )}
        </div>
      </div>
    </>
  );
}
