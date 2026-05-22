# Vulnerable App - Security Learning Platform

A full-stack web application demonstrating common web vulnerabilities for educational and security research purposes. This project consists of a React-based frontend and an Express.js backend with SQLite database.

## ⚠️ Security Notice

**This application is intentionally vulnerable and should ONLY be used for:**
- Educational purposes
- Security training and awareness
- Authorized security testing
- Local development environments

**DO NOT deploy this application to production or expose it to the internet without proper security measures.**

## Project Structure

```
vulnerable-app/
├── frontend/              # React + Vite frontend application
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── App.jsx       # Main application component
│   │   └── main.jsx      # Entry point
│   ├── package.json
│   └── vite.config.js
├── backend/              # Express.js backend API
│   ├── server.js         # Main server file
│   ├── database.js       # Database configuration
│   └── package.json
└── README.md
```

## Features

- **User Authentication**: Login and registration (with intentional vulnerabilities)
- **Blog System**: Create, read, and manage blog posts
- **Search Functionality**: Search blog posts (vulnerable to injection attacks)
- **Secure Components**: Includes secure implementations for comparison
- **Dashboard**: User dashboard with post management

## Vulnerabilities Demonstrated

This application includes intentional vulnerabilities for learning:

- **SQL Injection**: In search and query functionalities
- **Cross-Site Scripting (XSS)**: In user input handling
- **Cross-Site Request Forgery (CSRF)**: Insecure session configuration
- **Improper Authentication**: Weak password validation
- **Insecure Data Storage**: Plain-text password storage
- **Missing Authorization Checks**: Insufficient access controls

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- SQLite3

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/vulnerable-app.git
cd vulnerable-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:3000`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

### Build Frontend for Production

```bash
cd frontend
npm run build
```

Output files will be in the `frontend/dist/` directory.

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Blog Posts

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get specific post
- `POST /api/posts` - Create new post (requires authentication)
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Search

- `GET /api/search?q=query` - Search posts (vulnerable endpoint)

## Frontend Components

- **Login.jsx** - User login form
- **Register.jsx** - User registration form
- **Dashboard.jsx** - User dashboard
- **Blog.jsx** - Blog posts listing
- **PostDetail.jsx** - Individual post view
- **Search.jsx** - Blog search functionality
- **SecureBlog.jsx** - Secure blog implementation
- **SecurePostDetail.jsx** - Secure post detail view
- **SecureSearch.jsx** - Secure search implementation

## Configuration

### Backend Configuration

Edit `backend/server.js` to modify:

- Backend port (default: 3000)
- CORS settings
- Session configuration
- Database path

### Frontend Configuration

Edit `frontend/vite.config.js` to modify:

- Frontend port and proxy settings
- Build output directory

## Database

The application uses SQLite3. Database file is created automatically on first run at `backend/database.db`.

### Database Schema

Tables include:
- `users` - User accounts and authentication
- `posts` - Blog posts
- Additional tables for sessions

## Testing

### Frontend Testing

```bash
cd frontend
npm run lint
```

### Running the Application

For security testing:

1. Start the backend
2. Start the frontend
3. Access `http://localhost:5173` in your browser
4. Explore both vulnerable and secure endpoints

## Deployment Guidelines

### For GitHub Pages (Frontend Only)

1. Update `vite.config.js` base path if needed
2. Build the frontend: `npm run build`
3. Push the `dist/` folder to GitHub Pages

### For Heroku, Render, or Railway (Full Stack)

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

**Note**: Ensure you apply all security patches before deploying to any server.

## Security Improvements

To make this application more secure for production:

- [ ] Implement proper input validation and sanitization
- [ ] Use prepared statements for database queries
- [ ] Enable CSRF protection tokens
- [ ] Implement proper authentication (JWT, OAuth)
- [ ] Add HTTPS/SSL encryption
- [ ] Use secure password hashing (bcrypt, argon2)
- [ ] Implement rate limiting
- [ ] Add security headers
- [ ] Enable CORS restrictions
- [ ] Implement proper error handling

## Development Notes

### Frontend Development

- React 19.2.6
- Vite 8.0.12
- React Router 7.15.1
- ESLint configured

### Backend Development

- Express 5.2.1
- SQLite3 6.0.1
- CORS and Cookie Parser support
- Express Session management

## Contributing

This is a learning project. Contributions for additional vulnerable examples or educational materials are welcome.

## License

ISC

## Educational Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [OWASP Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [MDN Web Security](https://developer.mozilla.org/en-US/docs/Web/Security)

## Disclaimer

This application is provided for educational purposes only. The developers and maintainers are not responsible for any misuse or damage caused by this software. Use responsibly and ethically.

---

**Last Updated**: May 2026
