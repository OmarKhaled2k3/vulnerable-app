# Vulnerable App - Frontend

React + Vite frontend for the Vulnerable App security learning platform.

## ⚠️ Educational Purpose Only

This is an intentionally vulnerable application designed for security education and testing. Do not deploy to production without implementing security hardening measures.

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will run at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` directory.

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── Blog.jsx              # Blog posts listing
│   ├── Dashboard.jsx         # User dashboard
│   ├── Login.jsx             # Login form
│   ├── Navbar.jsx            # Navigation bar
│   ├── PostDetail.jsx        # Single post view
│   ├── Register.jsx          # Registration form
│   ├── Search.jsx            # Blog search (vulnerable)
│   ├── SecureBlog.jsx        # Secure blog implementation
│   ├── SecurePostDetail.jsx  # Secure post view
│   └── SecureSearch.jsx      # Secure search implementation
├── App.jsx                   # Main component
├── main.jsx                  # Entry point
├── App.css                   # Styles
└── index.css                 # Global styles
```

## Components Overview

- **Blog.jsx** - Display all blog posts with potential XSS vulnerabilities
- **SecureBlog.jsx** - Properly sanitized blog display
- **Search.jsx** - Search functionality vulnerable to injection
- **SecureSearch.jsx** - Secure search implementation
- **Login.jsx** / **Register.jsx** - Authentication with weak validation
- **Dashboard.jsx** - User profile and post management

## Technologies

- React 19.2.6
- Vite 8.0.12
- React Router 7.15.1
- ESLint 10.3.0

## Development Notes

- HMR (Hot Module Replacement) is enabled for faster development
- ESLint rules are configured for code quality
- API calls should target `http://localhost:3000`

## Backend Integration

This frontend expects a backend API running on `http://localhost:3000`. Ensure the backend server is running before starting the development server.

For more information, see the main [README.md](../README.md) in the project root.

## Security Considerations

This application demonstrates:
- SQL Injection vulnerabilities
- XSS (Cross-Site Scripting) vulnerabilities
- CSRF (Cross-Site Request Forgery) issues
- Improper input validation
- Missing output encoding

Each vulnerable component has a "Secure" counterpart showing the correct implementation.

---

For production deployment, implement all security measures mentioned in the main README.
