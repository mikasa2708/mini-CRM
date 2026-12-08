import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'mini_crm'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL Database.');
});

const SECRET_KEY = process.env.JWT_SECRET || 'your_secret_key';

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'Access Denied: No Token Provided!' });

  const token = authHeader.split(' ')[1];
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid or Expired Token' });
    req.user = user;
    next();
  });
};

app.post('/api/signup', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(query, [name, email, hashedPassword], (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(400).json({ message: 'Email already exists!' });
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ message: 'User registered successfully!' });
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error during signup' });
  }
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(400).json({ message: 'User not found!' });

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid password!' });

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  });
});

app.get('/api/leads', verifyToken, (req, res) => {
  const query = 'SELECT * FROM leads WHERE user_id = ? ORDER BY created_at DESC';
  db.query(query, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/leads', verifyToken, (req, res) => {
  const { name, phone, requirement, source, status, followup_date, notes } = req.body;
  const query = 'INSERT INTO leads (user_id, name, phone, requirement, source, status, followup_date, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
  db.query(query, [req.user.id, name, phone, requirement, source, status || 'New', followup_date || null, notes || ''], (err, result) => {
    if (err) {
      console.error('SQL Error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Lead added successfully!', leadId: result.insertId });
  });
});

app.put('/api/leads/:id', verifyToken, (req, res) => {
  const { status, notes } = req.body;
  const query = 'UPDATE leads SET status = ?, notes = ? WHERE id = ? AND user_id = ?';
  db.query(query, [status, notes || '', req.params.id, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Lead updated successfully!' });
  });
});

app.delete('/api/leads/:id', verifyToken, (req, res) => {
  const query = 'DELETE FROM leads WHERE id = ? AND user_id = ?';
  db.query(query, [req.params.id, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Lead not found or unauthorized' });
    res.json({ message: 'Lead deleted successfully!' });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});