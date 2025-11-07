const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    minlength: 6
  },
  // OAuth provider IDs
  googleId: { 
    type: String, 
    sparse: true, 
    unique: true 
  },
  githubId: { 
    type: String, 
    sparse: true, 
    unique: true 
  },
  discordId: { 
    type: String, 
    sparse: true, 
    unique: true 
  },
  // Provider type
  provider: { 
    type: String, 
    enum: ['local', 'google', 'github', 'discord'],
    default: 'local'
  },
  avatar: {
    type: String,
    default: 'https://i.pravatar.cc/150?img=1'
  },
  online: {
    type: Boolean,
    default: false
  },
  lastSeen: {
    type: Date,
    default: Date.now
  },
  // Blocked users array
  blockedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
}, {
  timestamps: true
});

// Make password optional for OAuth users
userSchema.pre('save', function(next) {
  if (this.provider !== 'local' && !this.password) {
    // OAuth users don't need password
    next();
  } else if (this.provider === 'local' && !this.password) {
    next(new Error('Password is required for local authentication'));
  } else {
    next();
  }
});

module.exports = mongoose.model('User', userSchema);
