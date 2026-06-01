import React, { useState, useEffect } from "react";

const EMPTY = { name: "", email: "", age: "", course: "", grade: "" };

export default function StudentForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(editData ? { ...editData } : EMPTY);
  }, [editData]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(EMPTY);
  };

  return (
    <div className="card">
      <h2>{editData ? "Edit Student" : "Add New Student"}</h2>
      <form onSubmit={submit}>
        <div className="form-grid">
          <input name="name" placeholder="Full Name *" value={form.name} onChange={handle} required />
          <input name="email" type="email" placeholder="Email *" value={form.email} onChange={handle} required />
          <input name="age" type="number" placeholder="Age" value={form.age} onChange={handle} min="1" max="100" />
          <input name="course" placeholder="Course / Subject" value={form.course} onChange={handle} />
          <select name="grade" value={form.grade} onChange={handle}>
            <option value="">Grade</option>
            {["A", "B", "C", "D", "F"].map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div className="btn-row">
          <button className="btn btn-primary" type="submit">
            {editData ? "Update" : "Add Student"}
          </button>
          {editData && <button className="btn btn-secondary" type="button" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </div>
  );
}
