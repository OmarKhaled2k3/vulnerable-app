# Deployment Guidelines

This document provides instructions for deploying the Vulnerable App to various platforms.

## Before Deployment

**⚠️ CRITICAL SECURITY REMINDER ⚠️**

This application contains intentional vulnerabilities. Before deploying to ANY server:

1. Understand that this app is for educational purposes only
2. Review and implement all security hardening measures from the main README
3. Never expose to the public internet without proper security
4. Consider running in isolated environments only
5. Implement proper access controls and authentication

## Local Testing

```bash
# Terminal 1: Backend
cd backend
npm install
npm start

# Terminal 2: Frontend
cd frontend
npm install
npm run dev
```

Access at `http://localhost:5173`

## Production Build

### Frontend Build

```bash
cd frontend
npm run build
```

Creates optimized production build in `frontend/dist/`

### Backend Preparation

1. Ensure all dependencies are listed in `backend/package.json`
2. Update environment variables
3. Configure database path
4. Set proper CORS origins

## Deployment Options

### Option 1: Heroku

**Prerequisites:**
- Heroku CLI installed
- Git initialized
- Heroku account

**Steps:**

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-vulnerable-app

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

**Environment variables:**
```
heroku config:set NODE_ENV=production
heroku config:set PORT=5000
```

### Option 2: Render.com

**Steps:**

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set build command: `npm install && npm run build`
5. Set start command: `node backend/server.js`
6. Deploy

### Option 3: Railway.app

**Steps:**

1. Connect GitHub repository
2. Select root directory
3. Add environment variables
4. Deploy

### Option 4: Azure App Service

```bash
az login
az group create --name myResourceGroup --location eastus
az appservice plan create --name myAppServicePlan --resource-group myResourceGroup --sku B1 --is-linux
az webapp create --resource-group myResourceGroup --plan myAppServicePlan --name myVulnerableApp --runtime "NODE|18"
```

### Option 5: Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy backend
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production

# Copy frontend
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install && npm run build

# Copy app files
COPY backend/server.js ./backend/
COPY backend/database.js ./backend/

EXPOSE 3000

CMD ["node", "backend/server.js"]
```

Build and deploy:

```bash
docker build -t vulnerable-app .
docker run -p 3000:3000 vulnerable-app
```

## Environment Variables

Create `.env` files for each component:

**backend/.env:**
```
NODE_ENV=production
PORT=3000
DATABASE_PATH=./database.db
CORS_ORIGIN=https://yourdomain.com
SESSION_SECRET=your-secret-key
```

**frontend/.env:**
```
VITE_API_URL=https://api.yourdomain.com
```

## Database Migration

SQLite database will be created automatically on first run.

To seed with test data, create a migration script:

```javascript
// backend/migrate.js
const db = require('./database');

// Add seed data
db.run("INSERT INTO users (username, password, email) VALUES (?, ?, ?)", 
  ['testuser', 'password123', 'test@example.com']);
```

Run before deployment:
```bash
node backend/migrate.js
```

## GitHub Pages (Frontend Only)

To deploy only the frontend to GitHub Pages:

1. Update `vite.config.js`:
```javascript
export default {
  base: '/vulnerable-app/',  // if deploying to subdirectory
}
```

2. Build:
```bash
cd frontend
npm run build
```

3. Push `dist/` to `gh-pages` branch:
```bash
git subtree push --prefix frontend/dist origin gh-pages
```

## Monitoring & Logs

### Heroku
```bash
heroku logs --tail
```

### Render
Dashboard → Logs tab

### Docker
```bash
docker logs <container-id>
```

## Cleanup

### Remove deployment

**Heroku:**
```bash
heroku apps:destroy --app your-vulnerable-app
```

**Docker:**
```bash
docker rm <container-id>
docker rmi vulnerable-app
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in environment or kill process |
| Database locked | Ensure only one process accesses database |
| CORS errors | Update CORS_ORIGIN in backend |
| Build fails | Check Node.js version and dependencies |
| Frontend can't reach API | Verify API URL in frontend env |

## Security Checklist for Deployment

- [ ] All intentional vulnerabilities documented
- [ ] Access restricted to authorized users
- [ ] Running in isolated/sandbox environment
- [ ] HTTPS enabled
- [ ] Proper logging and monitoring
- [ ] Regular backups enabled
- [ ] Auto-scaling configured (if applicable)
- [ ] Rate limiting implemented
- [ ] Security headers configured

## Support

For deployment issues, check the platform-specific documentation or contact your platform's support team.

---

Remember: This application is for educational purposes only. Always exercise caution when deploying any application with known vulnerabilities.
