// init_db.js
// Simple DB initializer (creates users table and inserts sample users).
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./data.db');

db.serialize(() => {
  db.run("DROP TABLE IF EXISTS users;");
  db.run("CREATE TABLE users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT, password TEXT, bio TEXT);");

  // Insert a few users (passwords stored in plain text intentionally)
  db.run("INSERT INTO users (username, password, bio) VALUES ('alice', 'alice123', 'Hello <b>Alice</b>');");
  db.run("INSERT INTO users (username, password, bio) VALUES ('bob', 'bob123', 'I like coding');");
});

db.close();
console.log("Database initialized (data.db)");
