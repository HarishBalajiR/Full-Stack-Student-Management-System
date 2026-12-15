const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'harish2008',
  database: process.env.DB_NAME || 'student_management'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// Get all students
app.get('/students', (req, res) => {
  db.query('SELECT * FROM students', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Search students
app.get('/students/search', (req, res) => {
  const { query } = req.query;
  db.query(
    'SELECT * FROM students WHERE name LIKE ? OR email LIKE ?',
    [`%${query}%`, `%${query}%`],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// Get student by ID
app.get('/students/:id', (req, res) => {
  db.query('SELECT * FROM students WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results[0]);
  });
});

// Create student
app.post('/students', (req, res) => {
  const { name, email, age, course } = req.body;
  db.query(
    'INSERT INTO students (name, email, age, course) VALUES (?, ?, ?, ?)',
    [name, email, age, course],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, name, email, age, course });
    }
  );
});

// Update student
app.put('/students/:id', (req, res) => {
  const { name, email, age, course } = req.body;
  db.query(
    'UPDATE students SET name = ?, email = ?, age = ?, course = ? WHERE id = ?',
    [name, email, age, course, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: req.params.id, name, email, age, course });
    }
  );
});

// Delete student
app.delete('/students/:id', (req, res) => {
  db.query('DELETE FROM students WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Student deleted' });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
