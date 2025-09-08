# Vulnerable Sample App

**Purpose:** small intentionally vulnerable Node.js app for local scanner testing only.

## Files
- server.js : main insecure app
- init_db.js : creates SQLite DB (data.db) and seeds sample users
- package.json : dependencies (intentionally old versions)

## Quick start (local, sandboxed)
1. `npm install`
2. `npm run initdb`
3. `npm start`
4. Open `http://localhost:3000`

## Vulnerability checklist
- SQL injection
- Reflected XSS
- Plaintext passwords in DB
- Hardcoded JWT secret & admin password
- Insecure cookie usage
- Insecure CORS
- Use of `eval()` on user input
- Command injection risk
- Unsafe file upload handling
- Old/outdated dependencies

## Important
Use this only in an isolated environment. Do not expose to the public internet.
