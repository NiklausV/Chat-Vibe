# ChatVibe 

A real-time chat application built with Next.js, Express, Socket.IO, and MongoDB.

## Prerequisites

Ensure you have the following installed:

- **Node.js** (v14.0.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v6.0.0 or higher) - Comes with Node.js
- **MongoDB** (v4.4 or higher) - [Download here](https://www.mongodb.com/try/download/community)
- **Git** - [Download here](https://git-scm.com/)

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/chatvibe.git
cd chatvibe
```

### 2. Install All Dependencies

From the root directory, run:

```bash
npm run install-all
```

This will install dependencies for:
- Root project
- Client (Next.js frontend)
- Server (Express backend)

**Or install manually:**

```bash
# Root dependencies
npm install

# Client dependencies
cd client
npm install
cd ..

# Server dependencies
cd server
npm install
cd ..
```

### 3. Environment Configuration

#### Server Environment Variables

Create `server/.env`:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/chatapp

# JWT Secret (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random

# Frontend URL
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:5000

# CORS Origins (comma-separated)
CORS_ORIGINS=http://localhost:3000

# Email Configuration (Gmail)
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-gmail-app-password
EMAIL_FROM=noreply@chatvibe.com
CONTACT_EMAIL=chatvibecontact@gmail.com
APP_NAME=ChatVibe

# OAuth Providers (Optional - Get from respective developer consoles)
# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Discord OAuth
DISCORD_CLIENT_ID=your-discord-client-id
DISCORD_CLIENT_SECRET=your-discord-client-secret
```

#### Client Environment Variables

Create `client/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### 4. Start MongoDB

#### Option A: Local MongoDB

```bash
# Start MongoDB service
mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `server/.env`

### 5. Seed the Database (Optional)

Populate the database with test users:

```bash
npm run seed
```

**Test Credentials:**
- Email: `alice@example.com` / Password: `password123`
- Email: `bob@example.com` / Password: `password123`
- Email: `charlie@example.com` / Password: `password123`
- (See console output for all test users)

### 6. Start the Application

#### Development Mode 

```bash
# From root directory - starts both client and server
npm run dev
```

This will start:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:3000

#### Production Mode

```bash
# Build the client
cd client
npm run build
cd ..

# Start both services
npm start
```

## Email Setup 

For password reset and contact form features:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password:**
   - Go to Google Account → Security
   - Select "2-Step Verification"
   - At the bottom, select "App passwords"
   - Select "Mail" and "Other (Custom name)"
   - Generate password
3. **Add to `server/.env`:**
   ```env
   EMAIL_USER=your-email@gmail.com
   EMAIL_APP_PASSWORD=generated-16-char-password
   ```

## OAuth Setup 

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create new project or select existing
3. Enable "Google+ API"
4. Go to "Credentials" → "Create Credentials" → "OAuth client ID"
5. Configure OAuth consent screen
6. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
7. Copy Client ID and Client Secret to `server/.env`

### GitHub OAuth

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Set Authorization callback URL: `http://localhost:5000/api/auth/github/callback`
4. Copy Client ID and Client Secret to `server/.env`

### Discord OAuth

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create "New Application"
3. Go to OAuth2 → Add redirect: `http://localhost:5000/api/auth/discord/callback`
4. Copy Client ID and Client Secret to `server/.env`


### Manual Testing Checklist

1. **User Registration:**
   - Sign up with email/password
   - Sign up with Google/GitHub/Discord

2. **User Login:**
   - Login with credentials
   - Test "Remember me"
   - Test "Forgot password"

3. **Messaging:**
   - Search for users
   - Start conversation
   - Send messages
   - Real-time message delivery
   - Typing indicators

4. **User Features:**
   - Update profile photo
   - Block/unblock users
   - Clear chat history
   - Delete messages

5. **Contact Form:**
   - Submit contact form
   - Verify email receipt

## Troubleshooting

### MongoDB Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:** Make sure MongoDB is running:
```bash
mongod
```

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:** Kill process using port or change PORT in `.env`:
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Socket.IO Connection Failed

**Solution:** Check CORS settings in `server/server.js` and ensure `NEXT_PUBLIC_SOCKET_URL` matches backend URL

### Email Not Sending

**Solution:** 
- Verify Gmail app password is correct
- Check 2FA is enabled on Gmail
- Review email logs in server console

### OAuth Redirect Error

**Solution:**
- Verify redirect URIs match in OAuth provider settings
- Check `BACKEND_URL` in `server/.env`
- Ensure OAuth credentials are correct

## Available Scripts

### Root Directory

```bash
npm run install-all   # Install all dependencies
npm run dev          # Start dev servers (client + server)
npm run build        # Build client for production
npm start            # Start production servers
npm run seed         # Seed database with test data
```

### Client Directory

```bash
npm run dev          # Start Next.js dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
```

### Server Directory

```bash
npm start            # Start production server
npm run dev          # Start with nodemon (auto-reload)
```

## Deployment

### Vercel (Frontend)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://your-backend-url.com
   NEXT_PUBLIC_SOCKET_URL=https://your-backend-url.com
   ```
4. Deploy

### Heroku (Backend)

1. Create Heroku app
2. Add MongoDB addon or use MongoDB Atlas
3. Set environment variables (Config Vars)
4. Deploy:
   ```bash
   git subtree push --prefix server heroku main
   ```


## Support

For issues or questions:
- **Email:** chatvibecontact@gmail.com
- **GitHub Issues:** [Create an issue](https://github.com/yourusername/chatvibe/issues)

## License

MIT License - See LICENSE file for details

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---
Made By: Mustafa Hadi