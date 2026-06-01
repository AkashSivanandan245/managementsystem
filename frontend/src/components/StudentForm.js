import React, { useState, useEffect } from "react";

const EMPTY = { name: "", email: "", age: "", course: "", grade: "" };

export default function StudentForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => { setForm(editData ? { ...editData } : EMPTY); }, [editData]);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
    if (!editData) setForm(EMPTY);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2>{editData ? "✏️ Edit Student" : "➕ Add New Student"}</h2>
          <div className="subtitle">{editData ? `Editing: ${editData.name}` : "Fill in the details below"}</div>
        </div>
        {editData && (
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        )}
      </div>
      <form onSubmit={submit}>
        <div className="form-grid">
          <div className="field">
            <label>Full Name *</label>
            <input name="name" placeholder="e.g. Rahul Sharma" value={form.name} onChange={handle} required />
          </div>
          <div className="field">
            <label>Email Address *</label>
            <input name="email" type="email" placeholder="student@email.com" value={form.email} onChange={handle} required />
          </div>
          <div className="field">
            <label>Age</label>
            <input name="age" type="number" placeholder="e.g. 20" value={form.age} onChange={handle} min="1" max="100" />
          </div>
          <div className="field">
            <label>Course / Subject</label>
            <input name="course" placeholder="e.g. Computer Science" value={form.course} onChange={handle} />
          </div>
          <div className="field">
            <label>Grade</label>
            <select name="grade" value={form.grade} onChange={handle}>
              <option value="">Select grade</option>
              {["A", "B", "C", "D", "F"].map(g => <option key={g}>{g}</option>)}
            </select>
          </div>
        </div>
        <div className="btn-row">
          <button className="btn btn-primary" type="submit">
            {editData ? "💾 Save Changes" : "➕ Add Student"}
          </button>
        </div>
      </form>
    </div>
  );
}