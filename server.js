// server.js
// Intentionally insecure Express app for testing scanners.
const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const { exec } = require('child_process');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

// Insecure hard-coded secret and credentials
const JWT_SECRET = "super-secret-key-please-change"; // hardcoded secret
const ADMIN_PASS = "admin123"; // hardcoded credential

// Insecure CORS: allow everything
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*"); // overly permissive
  res.setHeader("Access-Control-Allow-Headers", "*");
  next();
});

const db = new sqlite3.Database('./data.db');

// 1) SQL Injection
app.get('/user', (req, res) => {
  const username = req.query.username || '';
  const sql = "SELECT id, username, bio FROM users WHERE username = '" + username + "';";
  db.get(sql, (err, row) => {
    if (err) return res.status(500).send("DB error");
    if (!row) return res.status(404).send("Not found");
    res.send(\`<h1>User: \${row.username}</h1><p>Bio: \${row.bio}</p>\`);
  });
});

// 2) Login
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  const sql = "SELECT * FROM users WHERE username = '" + username + "';";
  db.get(sql, (err, user) => {
    if (err) return res.status(500).send("DB error");
    if (!user || user.password !== password) return res.status(401).send("Invalid");
    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token); // insecure cookie
    res.send("Logged in");
  });
});

// 3) Insecure file upload
app.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).send("No file");
  res.send("File uploaded: " + req.file.originalname);
});

// 4) Unsafe eval
app.post('/eval', (req, res) => {
  const code = req.body && req.body.code;
  if (!code) return res.status(400).send("No code");
  try {
    const result = eval(code); // dangerous
    res.json({ result: String(result) });
  } catch (e) {
    res.status(500).send("Error");
  }
});

// 5) Command execution
app.get('/ping', (req, res) => {
  const host = req.query.host || '127.0.0.1';
  exec('ping -c 1 ' + host, (error, stdout) => {
    if (error) return res.status(500).send("Ping error");
    res.send(\`<pre>\${stdout}</pre>\`);
  });
});

// 6) Admin route with hardcoded password
app.get('/admin/:pass', (req, res) => {
  if (req.params.pass === ADMIN_PASS) {
    res.send("Welcome admin (but this is insecure!)");
  } else {
    res.status(403).send("Forbidden");
  }
});

app.listen(3000, () => {
  console.log("Vulnerable sample app running on http://localhost:3000");
});
