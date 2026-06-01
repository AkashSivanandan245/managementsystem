const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
});

// Init table
pool.query(`
  CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    age INTEGER,
    course TEXT,
    grade TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`).catch(console.error);

app.get("/api/students", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM students ORDER BY id DESC");
  res.json(rows);
});

app.get("/api/students/:id", async (req, res) => {
  const { rows } = await pool.query("SELECT * FROM students WHERE id=$1", [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

app.post("/api/students", async (req, res) => {
  const { name, email, age, course, grade } = req.body;
  if (!name || !email) return res.status(400).json({ error: "Name and email required" });
  try {
    const { rows } = await pool.query(
      "INSERT INTO students (name,email,age,course,grade) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [name, email, age, course, grade]
    );
    res.status(201).json(rows[0]);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put("/api/students/:id", async (req, res) => {
  const { name, email, age, course, grade } = req.body;
  try {
    const { rows } = await pool.query(
      "UPDATE students SET name=$1,email=$2,age=$3,course=$4,grade=$5 WHERE id=$6 RETURNING *",
      [name, email, age, course, grade, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete("/api/students/:id", async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM students WHERE id=$1", [req.params.id]);
  if (!rowCount) return res.status(404).json({ error: "Not found" });
  res.json({ message: "Deleted successfully" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
