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
  const [filterGrade, setFilterGrade] = useState("");

  const notify = (msg, type = "success") => {
    setAlert({ msg, type });
    setTimeout(() => setAlert(null), 3000);
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getStudents();
      setStudents(data);
    } catch {
      notify("Failed to load. Is the backend running?", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(students.filter(s =>
      (!filterGrade || s.grade === filterGrade) &&
      (s.name.toLowerCase().includes(q) ||
       s.email.toLowerCase().includes(q) ||
       (s.course || "").toLowerCase().includes(q))
    ));
  }, [search, students, filterGrade]);

  const handleSubmit = async (form) => {
    try {
      if (editData) {
        await updateStudent(editData.id, form);
        notify("Student updated successfully!");
      } else {
        await createStudent(form);
        notify("Student added successfully!");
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

  const courses = [...new Set(students.map(s => s.course).filter(Boolean))].length;
  const aGradeCount = students.filter(s => s.grade === "A").length;
  const avgAge = students.length
    ? Math.round(students.reduce((sum, s) => sum + (s.age || 0), 0) / students.length)
    : 0;

  return (
    <>
      <header>
        <div className="header-left">
          <div className="header-logo">🎓</div>
          <h1>Student Management</h1>
          <span className="header-badge">v1.0</span>
        </div>
        <span style={{ fontSize: 12, color: "var(--text-3)" }}>
          {students.length} total students
        </span>
      </header>

      <div className="container">
        {alert && (
          <div className={`alert alert-${alert.type}`}>
            {alert.type === "success" ? "✅" : "❌"} {alert.msg}
          </div>
        )}

        <div className="stats">
          <div className="stat-card">
            <div className="icon">👥</div>
            <div className="num">{students.length}</div>
            <div className="label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="icon">📚</div>
            <div className="num">{courses}</div>
            <div className="label">Courses</div>
          </div>
          <div className="stat-card">
            <div className="icon">⭐</div>
            <div className="num">{aGradeCount}</div>
            <div className="label">A-Grade Students</div>
          </div>
          <div className="stat-card">
            <div className="icon">📅</div>
            <div className="num">{avgAge || "—"}</div>
            <div className="label">Average Age</div>
          </div>
        </div>

        <StudentForm
          onSubmit={handleSubmit}
          editData={editData}
          onCancel={() => setEditData(null)}
        />

        <div className="card">
          <div className="card-header">
            <div>
              <h2>All Students</h2>
              <div className="subtitle">Manage and view all student records</div>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                placeholder="Search name, email, course..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select
              value={filterGrade}
              onChange={e => setFilterGrade(e.target.value)}
              style={{ width: "auto", minWidth: 130 }}
            >
              <option value="">All Grades</option>
              {["A","B","C","D","F"].map(g => <option key={g}>{g}</option>)}
            </select>
            <span className="count-pill">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
          </div>

          <StudentTable
            students={filtered}
            onEdit={setEditData}
            onDelete={handleDelete}
            loading={loading}
          />
        </div>
      </div>
    </>
  );
}