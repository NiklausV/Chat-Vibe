import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import ChatSidebar from '../components/ChatSidebar';
import ChatWindow from '../components/ChatWindow';
import { authAPI } from '../utils/api';
import { getSocket, initSocket } from '../utils/socket';
import NotificationToast from '../components/NotificationToast';

export default function Chat() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [blockedUserIds, setBlockedUserIds] = useState([]);

  // Initialize user and socket
  useEffect(() => {
    const initializeChat = async () => {
      try {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (!token || !userStr) {
          console.log('❌ No auth credentials found');
          router.push('/login');
          return;
        }

        let user;
try {
  user = JSON.parse(userStr);
  console.log('Parsed user from localStorage:', user); // Debug log
} catch (e) {
  console.error('❌ Invalid user data in localStorage:', e.message);
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  router.push('/login');
  return;
}

// Check for either 'id' or '_id' field
if (!user || (!user.id && !user._id)) {
  console.log('❌ Invalid user object:', user);
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  router.push('/login');
  return;
}

// Normalize the user object to always use 'id'
if (user._id && !user.id) {
  user.id = user._id;
}

        console.log('✅ User loaded:', user.username);
        setCurrentUser(user);

        console.log('🔌 Initializing socket...');
        const socket = initSocket(token);
        
        if (socket) {
          setupSocketListeners(socket, user);
        } else {
          console.error('❌ Failed to initialize socket');
          setError('Failed to connect to chat server');
        }

        console.log('📥 Loading conversations...');
        await loadConversations();
        
      } catch (error) {
        console.error('❌ Initialization error:', error);
        setError('Failed to initialize chat');
      } finally {
        setLoading(false);
      }
    };

    initializeChat();

    return () => {
      const socket = getSocket();
      if (socket) {
        console.log('🧹 Cleaning up socket listeners');
        socket.off('new-message');
        socket.off('user-typing');
        socket.off('user-stop-typing');
        socket.off('conversation-created');
        socket.off('conversation-cleared');
        socket.off('message-deleted');
        socket.off('user-online');
        socket.off('user-offline');
      }
    };
  }, [router]);

  // Load blocked users when currentUser is set
  useEffect(() => {
    const loadBlockedUsers = async () => {
      if (!currentUser) return;
      
      try {
        const blocked = await authAPI.getBlockedUsers();
        setBlockedUserIds(blocked.map(user => user._id));
        console.log('✅ Loaded blocked users:', blocked.length);
      } catch (error) {
        console.error('Failed to load blocked users:', error);
      }
    };
    
    loadBlockedUsers();
  }, [currentUser]);

  // Setup socket event listeners
  const setupSocketListeners = (socket, user) => {
    // Listen for new messages
    socket.on('new-message', (message) => {
      console.log('📨 New message received:', message);
      
      // Check if sender is blocked
      if (blockedUserIds.includes(message.sender._id)) {
        console.log('🚫 Message from blocked user, ignoring');
        return;
      }
      
      // Add message to the active conversation
      if (activeConversation && message.conversationId === activeConversation._id) {
        setMessages(prev => {
          if (prev.some(m => m._id === message._id)) return prev;
          return [...prev, message];
        });
      } else if (message.sender._id !== user?.id) {
        // Show notification if message is not in active conversation and not from self
        setNotifications(prev => [...prev, {
          id: Date.now(),
          sender: message.sender,
          content: message.content,
          conversationId: message.conversationId
        }]);
        
        // Play notification sound 
        try {
    const audio = new Audio('/notification.wav');
    audio.volume = 0.5; // Set volume to 50%
    audio.play().catch(err => console.log('Could not play sound:', err));
  } catch (err) {
    console.log('Audio not available:', err);
  }
}

      // Update conversation list with latest message
      setConversations(prev => prev.map(conv => 
        conv._id === message.conversationId
          ? { ...conv, lastMessage: message, updatedAt: new Date() }
          : conv
      ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));

      // Scroll to bottom
      setTimeout(() => {
        const messagesContainer = document.querySelector('[data-messages-container]');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
    });

    // Listen for typing indicators
    socket.on('user-typing', ({ conversationId, userId }) => {
      console.log('⌨️ User typing:', userId);
      if (activeConversation?._id === conversationId && userId !== user?.id) {
        setTypingUsers(prev => [...new Set([...prev, userId])]);
      }
    });

    socket.on('user-stop-typing', ({ conversationId, userId }) => {
      if (activeConversation?._id === conversationId) {
        setTypingUsers(prev => prev.filter(id => id !== userId));
      }
    });

    // Listen for conversation cleared
    socket.on('conversation-cleared', ({ conversationId }) => {
      console.log('🗑️ Conversation cleared:', conversationId);
      if (activeConversation?._id === conversationId) {
        setMessages([]);
      }
      
      // Update conversation in list
      setConversations(prev => prev.map(conv => 
        conv._id === conversationId
          ? { ...conv, lastMessage: null }
          : conv
      ));
    });

    // Listen for message deleted
    socket.on('message-deleted', ({ messageId, conversationId }) => {
      console.log('🗑️ Message deleted:', messageId);
      if (activeConversation?._id === conversationId) {
        setMessages(prev => prev.map(msg => 
          msg._id === messageId 
            ? { ...msg, deleted: true, content: 'This message was deleted' }
            : msg
        ));
      }
    });

    // Listen for new conversation created
    socket.on('conversation-created', (conversation) => {
      console.log('💬 New conversation created:', conversation);
      setConversations(prev => {
        if (prev.some(c => c._id === conversation._id)) return prev;
        return [conversation, ...prev];
      });
    });

    // Listen for user online/offline status
    socket.on('user-online', ({ userId }) => {
      console.log('🟢 User online:', userId);
      setConversations(prev => prev.map(conv => ({
        ...conv,
        participants: conv.participants.map(p => 
          p._id === userId ? { ...p, online: true } : p
        )
      })));
    });

    socket.on('user-offline', ({ userId }) => {
      console.log('⚫ User offline:', userId);
      setConversations(prev => prev.map(conv => ({
        ...conv,
        participants: conv.participants.map(p => 
          p._id === userId ? { ...p, online: false } : p
        )
      })));
    });

    // Connection status
    socket.on('connect', () => {
      console.log('✅ Socket connected successfully');
      setError(null);
    });

    socket.on('disconnect', (reason) => {
      console.log('❌ Socket disconnected:', reason);
      if (reason === 'io server disconnect') {
        socket.connect();
      }
    });

    socket.on('connect_error', (error) => {
      console.error('❌ Socket connection error:', error.message);
      setError('Connection error. Retrying...');
    });
  };

  // Load conversations from API
  const loadConversations = async () => {
    try {
      const response = await authAPI.getConversations();
      const convData = response.data || response || [];
      console.log('✅ Loaded conversations:', convData.length);
      setConversations(convData);
    } catch (error) {
      console.error('❌ Load conversations error:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        router.push('/login');
      }
    }
  };

  // Handle selecting a conversation
  const handleSelectConversation = async (conversation) => {
    console.log('📂 Opening conversation:', conversation._id);
    setActiveConversation(conversation);
    setTypingUsers([]);

    try {
      // Load messages for this conversation
      const response = await authAPI.getMessages(conversation._id);
      const msgs = response.data || response || [];
      console.log('✅ Loaded messages:', msgs.length);
      setMessages(msgs);

      // Mark conversation as read
      const socket = getSocket();
      if (socket) {
        socket.emit('mark-read', { conversationId: conversation._id });
      }

      // Update unread count locally
      setConversations(prev => prev.map(conv =>
        conv._id === conversation._id
          ? { ...conv, unreadCount: 0 }
          : conv
      ));

      // Scroll to bottom
      setTimeout(() => {
        const messagesContainer = document.querySelector('[data-messages-container]');
        if (messagesContainer) {
          messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
      }, 100);
    } catch (error) {
      console.error('❌ Load messages error:', error);
      setError('Failed to load messages');
    }
  };

  // Handle creating new chat with a user
  const handleNewChat = async (userId) => {
    try {
      console.log('💬 Creating conversation with user:', userId);
      
      // Check if conversation already exists
      const existingConv = conversations.find(conv =>
        conv.participants.some(p => p._id === userId || p.id === userId)
      );

      if (existingConv) {
        console.log('✅ Conversation exists, opening:', existingConv._id);
        handleSelectConversation(existingConv);
        return;
      }

      // Create new conversation
      const response = await authAPI.createConversation(userId);
      const newConversation = response.data || response;
      console.log('✅ Created new conversation:', newConversation._id);

      // Add to conversations list
      setConversations(prev => [newConversation, ...prev]);
      
      // Set as active
      setActiveConversation(newConversation);
      setMessages([]);

      // Emit socket event
      const socket = getSocket();
      if (socket) {
        socket.emit('conversation-created', newConversation);
      }
    } catch (error) {
      console.error('❌ Create conversation error:', error);
      setError('Failed to create conversation');
      throw error;
    }
  };

  // Handle sending a message
  const handleSendMessage = async (content) => {
    if (!activeConversation || !content.trim()) return;

    try {
      const socket = getSocket();

      console.log('📤 Sending message...');
      
      // Send message via API
      const response = await authAPI.sendMessage(activeConversation._id, content);
      const newMessage = response.data || response;

      // Message is added via socket event, but add locally as fallback
      setMessages(prev => {
        if (prev.some(m => m._id === newMessage._id)) return prev;
        return [...prev, newMessage];
      });

      // Update conversation's last message
      setConversations(prev => prev.map(conv =>
        conv._id === activeConversation._id
          ? { ...conv, lastMessage: newMessage, updatedAt: new Date() }
          : conv
      ).sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)));

      // Emit via socket for real-time delivery
      if (socket && socket.connected) {
        socket.emit('send-message', {
          conversationId: activeConversation._id,
          content
        });

        // Stop typing indicator
        socket.emit('stop-typing', { conversationId: activeConversation._id });
      }

      console.log('✅ Message sent');
    } catch (error) {
      console.error('❌ Send message error:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600 font-medium">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️</div>
          <p className="text-slate-800 font-medium mb-2">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      {/* Sidebar */}
      <ChatSidebar
        conversations={conversations}
        activeConversation={activeConversation}
        onSelectConversation={handleSelectConversation}
        currentUser={currentUser}
        onNewChat={handleNewChat}
      />

      {/* Chat Window */}
      <ChatWindow
        conversation={activeConversation}
        messages={messages}
        currentUser={currentUser}
        onSendMessage={handleSendMessage}
        typingUsers={typingUsers}
        onMessagesUpdate={setMessages}
      />

      {/* Notifications */}
      <div className="fixed top-0 right-0 p-4 space-y-2 z-50">
        {notifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() =>
              setNotifications((prev) =>
                prev.filter((n) => n.id !== notification.id)
              )
            }
            onNavigate={(conversationId) => {
              const conv = conversations.find((c) => c._id === conversationId);
              if (conv) {
                handleSelectConversation(conv);
              }
            }}
          />
        ))}
      </div>
    </div>
  );
}