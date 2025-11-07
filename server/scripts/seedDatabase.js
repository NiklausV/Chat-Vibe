require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('Connected to MongoDB');
  seedDatabase();
})
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

async function seedDatabase() {
  try {
    console.log('Starting database seeding...\n');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Conversation.deleteMany({});
    await Message.deleteMany({});
    console.log('Existing data cleared\n');

    // Create test users
    console.log('Creating test users...');
    const hashedPassword = await bcrypt.hash('password123', 10);

    const users = await User.insertMany([
      {
        username: 'alice_wonder',
        email: 'alice@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=1',
        online: false,
        provider: 'local'
      },
      {
        username: 'bob_builder',
        email: 'bob@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=2',
        online: false,
        provider: 'local'
      },
      {
        username: 'charlie_brown',
        email: 'charlie@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=3',
        online: false,
        provider: 'local'
      },
      {
        username: 'diana_prince',
        email: 'diana@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=4',
        online: false,
        provider: 'local'
      },
      {
        username: 'evan_peters',
        email: 'evan@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=5',
        online: false,
        provider: 'local'
      },
      {
        username: 'fiona_apple',
        email: 'fiona@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=6',
        online: false,
        provider: 'local'
      },
      {
        username: 'george_lucas',
        email: 'george@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=7',
        online: false,
        provider: 'local'
      },
      {
        username: 'hannah_montana',
        email: 'hannah@example.com',
        password: hashedPassword,
        avatar: 'https://i.pravatar.cc/150?img=8',
        online: false,
        provider: 'local'
      }
    ]);

    console.log(`Created ${users.length} test users\n`);

    // Create test conversations
    console.log('Creating test conversations...');
    const conversations = [];

    // Conversation between Alice and Bob
    const conv1 = new Conversation({
      participants: [users[0]._id, users[1]._id],
      isGroup: false
    });
    await conv1.save();
    conversations.push(conv1);

    // Conversation between Alice and Charlie
    const conv2 = new Conversation({
      participants: [users[0]._id, users[2]._id],
      isGroup: false
    });
    await conv2.save();
    conversations.push(conv2);

    // Conversation between Bob and Diana
    const conv3 = new Conversation({
      participants: [users[1]._id, users[3]._id],
      isGroup: false
    });
    await conv3.save();
    conversations.push(conv3);

    console.log(`Created ${conversations.length} test conversations\n`);

    // Create test messages
    console.log('📨 Creating test messages...');
    const messages = [];

    // Messages for Alice and Bob conversation
    const msg1 = new Message({
      conversationId: conv1._id,
      sender: users[0]._id,
      content: 'Hey Bob! How are you doing?',
      read: true,
      createdAt: new Date(Date.now() - 3600000) // 1 hour ago
    });
    await msg1.save();
    messages.push(msg1);

    const msg2 = new Message({
      conversationId: conv1._id,
      sender: users[1]._id,
      content: 'Hi Alice! I\'m doing great, thanks! How about you?',
      read: true,
      createdAt: new Date(Date.now() - 3500000)
    });
    await msg2.save();
    messages.push(msg2);

    const msg3 = new Message({
      conversationId: conv1._id,
      sender: users[0]._id,
      content: 'I\'m good too! Want to grab lunch later?',
      read: false,
      createdAt: new Date(Date.now() - 1800000) // 30 mins ago
    });
    await msg3.save();
    messages.push(msg3);

    // Messages for Alice and Charlie conversation
    const msg4 = new Message({
      conversationId: conv2._id,
      sender: users[0]._id,
      content: 'Charlie, did you finish the project?',
      read: true,
      createdAt: new Date(Date.now() - 7200000) // 2 hours ago
    });
    await msg4.save();
    messages.push(msg4);

    const msg5 = new Message({
      conversationId: conv2._id,
      sender: users[2]._id,
      content: 'Yes! Just submitted it. Thanks for your help!',
      read: false,
      createdAt: new Date(Date.now() - 600000) // 10 mins ago
    });
    await msg5.save();
    messages.push(msg5);

    // Messages for Bob and Diana conversation
    const msg6 = new Message({
      conversationId: conv3._id,
      sender: users[1]._id,
      content: 'Diana, are you coming to the meeting tomorrow?',
      read: true,
      createdAt: new Date(Date.now() - 86400000) // 1 day ago
    });
    await msg6.save();
    messages.push(msg6);

    const msg7 = new Message({
      conversationId: conv3._id,
      sender: users[3]._id,
      content: 'Yes, I\'ll be there at 10 AM!',
      read: true,
      createdAt: new Date(Date.now() - 86000000)
    });
    await msg7.save();
    messages.push(msg7);

    console.log(`Created ${messages.length} test messages\n`);

    // Update conversations with last messages
    console.log('Updating conversation last messages...');
    await Conversation.findByIdAndUpdate(conv1._id, { lastMessage: msg3._id });
    await Conversation.findByIdAndUpdate(conv2._id, { lastMessage: msg5._id });
    await Conversation.findByIdAndUpdate(conv3._id, { lastMessage: msg7._id });
    console.log('Conversations updated\n');

    // Print summary
    console.log('Database seeding completed.\n');

    console.log(`   • ${users.length} users created`);
    console.log(`   • ${conversations.length} conversations created`);
    console.log(`   • ${messages.length} messages created\n`);
    
    console.log('Test User Credentials:');
    console.log('   Email: alice@example.com');
    console.log('   Email: bob@example.com');
    console.log('   Email: charlie@example.com');
    console.log('   Email: diana@example.com');
    console.log('   Email: evan@example.com');
    console.log('   Email: fiona@example.com');
    console.log('   Email: george@example.com');
    console.log('   Email: hannah@example.com');
    console.log('   Password: password123 (for all users)\n');
    

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    mongoose.connection.close();
    process.exit(1);
  }
}