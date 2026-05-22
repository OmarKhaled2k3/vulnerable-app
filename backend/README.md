# Backend Configuration

Backend server for the Vulnerable App security learning platform.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Server runs on `http://localhost:3000` by default.

## Configuration

Edit `server.js` to modify:

- **Port**: Change the `port` variable (default: 3000)
- **CORS Settings**: Modify `cors` options for frontend origin
- **Session Configuration**: Adjust `express-session` settings

## Environment Variables

Create `.env` file:

```
PORT=3000
CORS_ORIGIN=http://localhost:5173
SESSION_SECRET=vulnerable_secret
DATABASE_PATH=./database.db
NODE_ENV=development
```

## API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/check` - Check authentication status

### Blog Posts

- `GET /posts` - Get all posts
- `GET /posts/:id` - Get specific post
- `POST /posts` - Create post (auth required)
- `PUT /posts/:id` - Update post (auth required)
- `DELETE /posts/:id` - Delete post (auth required)

### Search

- `GET /search?q=query` - Search posts (vulnerable endpoint)

## Database

SQLite3 database is created automatically at `database.db`.

### Schema

**users table:**
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  username TEXT UNIQUE,
  password TEXT,
  email TEXT
);
```

**posts table:**
```sql
CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  title TEXT,
  content TEXT,
  user_id INTEGER,
  created_at DATETIME
);
```

## Vulnerabilities

This backend demonstrates:

- **SQL Injection**: In search endpoint
- **Weak Authentication**: Poor password validation
- **CSRF**: Insecure session configuration
- **Insecure Direct Object Reference**: Insufficient authorization checks
- **Sensitive Data Exposure**: Unencrypted passwords

## Dependencies

- **express**: Web framework
- **cors**: Enable CORS
- **express-session**: Session management
- **cookie-parser**: Cookie handling
- **sqlite3**: Database

## Development

### Adding Routes

Edit `server.js` to add new endpoints:

```javascript
app.get('/api/endpoint', (req, res) => {
  // Handler logic
  res.json({ message: 'response' });
});
```

### Database Queries

Use `database.js` for database operations:

```javascript
const db = require('./database');
db.run("INSERT INTO posts (title, content) VALUES (?, ?)", 
  ['Title', 'Content']);
```

## Production Notes

For production deployment:

1. Implement proper input validation
2. Use prepared statements for all queries
3. Add HTTPS/SSL support
4. Implement rate limiting
5. Use secure password hashing
6. Add proper error handling
7. Enable security headers
8. Restrict CORS origins

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment instructions.

---

This is an educational application with intentional vulnerabilities. Do not use in production without security hardening.
