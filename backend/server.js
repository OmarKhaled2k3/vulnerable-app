const express = require('express');
const cors = require('cors');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const crypto = require('crypto');
const db = require('./database');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cookieParser());

// Allow frontend origin for CORS
// We'll set credentials to true to allow cookies
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

// Insecure session configuration to allow CSRF
app.use(session({
    secret: 'vulnerable_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, 
        sameSite: 'lax', 
        httpOnly: false
    }
}));

// Generate CSRF token for the session
app.use((req, res, next) => {
    if (req.session && !req.session.csrfToken) {
        req.session.csrfToken = crypto.randomBytes(32).toString('hex');
    }
    next();
});

// CSRF validation middleware for secure routes
const requireCsrfToken = (req, res, next) => {
    const token = req.headers['x-csrf-token'];
    if (!token || token !== req.session.csrfToken) {
        return res.status(403).json({ error: "CSRF token missing or invalid." });
    }
    next();
};

// Register Endpoint
app.post('/api/register', (req, res) => {
    const { username, password } = req.body;
    db.run("INSERT INTO users (username, password, role) VALUES (?, ?, 'user')", [username, password], function(err) {
        if (err) {
            return res.status(400).json({ error: "Username might already exist." });
        }
        res.json({ success: true, message: "Registered successfully" });
    });
});

// Login Endpoint
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    // Parameterized for login to avoid SQLi here and force use of the search box
    db.get("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, row) => {
        if (row) {
            req.session.user = row;
            res.json({ success: true, user: { username: row.username, role: row.role } });
        } else {
            res.status(401).json({ error: "Invalid credentials" });
        }
    });
});

// Logout Endpoint
app.post('/api/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.status(500).json({ error: 'Could not log out' });
        }
        res.clearCookie('connect.sid');
        res.json({ success: true, message: 'Logged out successfully' });
    });
});

// Vulnerable Search Endpoint (SQL Injection)
app.get('/api/search', (req, res) => {
    const query = req.query.q || '';
    
    // Intentionally vulnerable string concatenation
    const sql = `SELECT username, role FROM users WHERE username LIKE '%${query}%'`;
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            // Return error to make SQLi easier to exploit (error-based or just see the error)
            return res.status(500).json({ error: err.message });
        }
        res.json({ results: rows, query: query });
    });
});

// Vulnerable Promote to Admin Endpoint (CSRF)
// Requires an active admin session, but no CSRF token protection
app.post('/api/admin/promote', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: "Unauthorized. Admin only." });
    }

    const { username } = req.body;
    
    if (!username) {
        return res.status(400).json({ error: "Target username required." });
    }

    db.run("UPDATE users SET role = 'admin' WHERE username = ?", [username], function(err) {
        if (err) {
            return res.status(500).json({ error: "Database error." });
        }
        res.json({ success: true, message: `User ${username} promoted to admin.` });
    });
});

// Endpoint to get current user info
app.get('/api/me', (req, res) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: "Not logged in" });
    }
});

// Vulnerable Blog Endpoints

// GET all posts
app.get('/api/posts', (req, res) => {
    db.all("SELECT * FROM posts ORDER BY timestamp DESC", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ posts: rows });
    });
});

// GET a specific post
app.get('/api/posts/:id', (req, res) => {
    db.get("SELECT * FROM posts WHERE id = ?", [req.params.id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!row) return res.status(404).json({ error: "Post not found." });
        res.json({ post: row });
    });
});

// POST a new blog post
app.post('/api/posts', (req, res) => {
    if (!req.session.user) return res.status(401).json({ error: "Must be logged in to post." });
    const { title, content } = req.body;
    const author = req.session.user.username;

    if (!title || !content) return res.status(400).json({ error: "Title and content are required." });

    db.run("INSERT INTO posts (title, content, author) VALUES (?, ?, ?)", [title, content, author], function(err) {
        if (err) return res.status(500).json({ error: "Database error." });
        res.json({ success: true, message: "Post created.", id: this.lastID });
    });
});

// GET comments for a specific post
app.get('/api/posts/:id/comments', (req, res) => {
    db.all("SELECT * FROM comments WHERE post_id = ? ORDER BY timestamp ASC", [req.params.id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ comments: rows });
    });
});

// POST a new comment to a specific post (Vulnerable: No input sanitization)
app.post('/api/posts/:id/comments', (req, res) => {
    if (!req.session.user) return res.status(401).json({ error: "Must be logged in to comment." });
    
    const { content } = req.body;
    const post_id = req.params.id;
    const username = req.session.user.username;

    if (!content) return res.status(400).json({ error: "Content is required." });

    db.run("INSERT INTO comments (post_id, username, content) VALUES (?, ?, ?)", [post_id, username, content], function(err) {
        if (err) return res.status(500).json({ error: "Database error." });
        res.json({ success: true, message: "Comment posted." });
    });
});

// --- SECURE ENDPOINTS (DEFENSE-IN-DEPTH) ---

// Endpoint to fetch CSRF token
app.get('/api/secure/csrf-token', (req, res) => {
    if (!req.session.csrfToken) {
        return res.status(500).json({ error: "Session not initialized" });
    }
    res.json({ csrfToken: req.session.csrfToken });
});

// Secure Search (Mitigates SQLi with Parameterized Queries)
app.get('/api/secure/search', (req, res) => {
    const query = req.query.q || '';
    // Use ? and an array of values to safely bind parameters
    const sql = `SELECT username, role FROM users WHERE username LIKE ?`;
    
    db.all(sql, [`%${query}%`], (err, rows) => {
        if (err) return res.status(500).json({ error: "Database error." });
        res.json({ results: rows, query: query });
    });
});

// Secure Promote (Mitigates CSRF with Synchronizer Token Pattern)
app.post('/api/secure/admin/promote', requireCsrfToken, (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: "Unauthorized. Admin only." });
    }

    const { username } = req.body;
    if (!username) return res.status(400).json({ error: "Target username required." });

    db.run("UPDATE users SET role = 'admin' WHERE username = ?", [username], function(err) {
        if (err) return res.status(500).json({ error: "Database error." });
        res.json({ success: true, message: `User ${username} securely promoted to admin.` });
    });
});

app.listen(port, () => {
    console.log(`Backend listening at http://localhost:${port}`);
});
