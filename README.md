# Chat Vibe

A real-time chat application built with Next.js and Socket.IO that includes user authentication, direct messaging, and group conversations.

## Features

- **User Authentication** - Secure login, signup, and password reset
- **Real-time Messaging** - Instant message delivery using Socket.IO
- **User Management** - Block/unblock users, manage contacts
- **Notifications** - Toast notifications and sound alerts
- **Responsive Design** - Mobile-friendly interface with Tailwind CSS
- **Conversations** - Support for direct and group chats
- **Protected Routes** - Secure pages requiring authentication
- **Email Service** - Password reset and notifications

## Tech Stack

### Frontend
- **Next.js** - React framework for production
- **React** - UI component library
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time bidirectional communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Socket.IO** - Real-time engine
- **MongoDB** - NoSQL database (via Mongoose)

## Project Structure

```
chat-app/
├── README.md
├── client/                 # Frontend application
│   ├── components/        # React components
│   │   ├── blockedusers.js
│   │   ├── ChatSidebar.js
│   │   ├── ChatWindow.js
│   │   ├── MessageInput.js
│   │   ├── NotificationToast.js
│   │   └── ProtectedRoute.js
│   ├── pages/            # Next.js pages
│   │   ├── _app.js
│   │   ├── index.js
│   │   ├── about.js
│   │   ├── auth-callback.js
│   │   ├── chat.js
│   │   ├── contact.js
│   │   ├── features.js
│   │   ├── forgot-password.js
│   │   ├── login.js
│   │   ├── privacy.js
│   │   ├── reset-password.js
│   │   ├── signup.js
│   │   ├── support.js
│   │   └── terms.js
│   ├── utils/            
│   │   ├── api.js
│   │   ├── socket.js
│   ├── notification.wav
│   ├── package.json
│   ├── .env
│   ├── eslint.config.mjs
│   ├── jsconfig.json
│   ├── next.config.js
│   ├── postcss.config.js
│   └── tailwind.config.js
│
└── server/               # Backend application
    ├── middleware/       # Express middleware
    │   └── auth.js
    ├── models/          # Mongoose models
    │   ├── Conversation.js
    │   ├── Message.js
    │   └── User.js
    ├── routes/          # API routes
    │   ├── auth.js
    │   ├── contact.js
    │   ├── conversations.js
    │   ├── messages.js
    │   └── users.js
    ├── scripts/         # Database scripts
    │   └── seedDatabase.js
    ├── sockets/         # Socket.IO handlers
    │   └── socketHandler.js
    ├── uploads/         # User uploaded files
    │   └── avatars/
    ├── utils/           # Backend utilities
    │   └── emailService.js
    ├── server.js        # Express server
    ├── .env
    └── package.json

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users/block/:userId` - Block user
- `POST /api/users/unblock/:userId` - Unblock user

### Conversations
- `GET /api/conversations` - Get user conversations
- `POST /api/conversations` - Create new conversation
- `GET /api/conversations/:id` - Get conversation details

### Messages
- `GET /api/messages/:conversationId` - Get conversation messages
- `POST /api/messages` - Send new message

### Contact
- `POST /api/contact` - Send contact form message

## Socket.IO Events

### Client → Server
- `join` - Join user's personal room
- `sendMessage` - Send a message
- `typing` - Notify typing status
- `markAsRead` - Mark messages as read

### Server → Client
- `receiveMessage` - Receive new message
- `userTyping` - User is typing notification
- `messageRead` - Message read confirmation
- `userStatusChange` - User online/offline status

## Features in Detail

### Authentication System
- Secure JWT-based authentication
- Password hashing with bcrypt
- Email-based password recovery
- Session management

### Real-time Chat
- Instant message delivery
- Typing indicators
- Read receipts
- Online/offline status
- Sound notifications

### User Management
- User profiles with avatars
- Block/unblock functionality
- Contact list management
- User search

### Environment Setup

1. Copy the example environment files:
```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
```

2. Edit the `.env` files and add your actual credentials:
   - MongoDB connection string
   - JWT secret (generate with: `openssl rand -base64 32`)
   - Email credentials
   - Any API keys

## Configuration

### Tailwind CSS
The project uses Tailwind CSS for styling. Configuration can be found in `client/tailwind.config.js`.

### PostCSS
PostCSS configuration is in `client/postcss.config.js`.

### ESLint
ESLint configuration is in `client/eslint.config.mjs`.

## Security Considerations

- All passwords are hashed using bcrypt
- JWT tokens for authentication
- Protected routes with middleware
- Input validation and sanitization
- CORS configuration
- Rate limiting recommended for production

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email chatvibecontact@gmail.com or create an issue in the repository.

## Acknowledgments

- Socket.IO for real-time communication
- Next.js team for the amazing framework
- MongoDB for the database solution
- Tailwind CSS for the styling system
- Vercel and Heroku for future possible launch