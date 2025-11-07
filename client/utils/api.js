import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`, response.status);
    return response;
  },
  (error) => {
    console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`);
    console.error('   Status:', error.response?.status);
    console.error('   Message:', error.response?.data?.error || error.message);
    
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Helper function to handle fetch responses
const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  
  if (contentType && contentType.includes('text/html')) {
    console.error('❌ Received HTML instead of JSON. API endpoint may not exist or server error occurred.');
    throw new Error('Server error: Received HTML instead of JSON. Please check if the API endpoint exists.');
  }
  
  let data;
  try {
    const text = await response.text();
    data = text ? JSON.parse(text) : {};
  } catch (parseError) {
    console.error('❌ Failed to parse response:', parseError);
    throw new Error('Invalid response format from server');
  }
  
  if (!response.ok) {
    throw new Error(data.message || data.error || `HTTP Error: ${response.status}`);
  }
  
  return data;
};

export const authAPI = {
  // Authentication
  signup: async (data) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },
  
  login: async (data) => {
    console.log('🔐 Calling login API');
    const response = await api.post('/auth/login', data);
    console.log('📥 Axios response.data:', response.data);
    return response.data; // This will be { data: { token, user } }
  },
  
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  
  forgotPassword: async (email) => {
    try {
      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email })
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Forgot password error:', error);
      throw error;
    }
  },

  // Search users
  searchUsers: async (query) => {
    try {
      console.log('🔍 Searching users with query:', query);
      const response = await fetch(`${API_URL}/api/users/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Search users error:', error);
      throw error;
    }
  },

  // Update user avatar
  updateAvatar: async (formData) => {
    try {
      console.log('📸 Updating avatar...');
      const response = await fetch(`${API_URL}/api/users/avatar`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Update avatar error:', error);
      throw error;
    }
  },

  // Create or get conversation
  createConversation: async (userId) => {
    try {
      console.log('💬 Creating conversation with user:', userId);
      const response = await fetch(`${API_URL}/api/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ userId })
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Create conversation error:', error);
      throw error;
    }
  },

  // Send message
  sendMessage: async (conversationId, content, file = null) => {
    try {
      let body;
      let headers = {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      };

      if (file) {
        const formData = new FormData();
        formData.append('content', content);
        formData.append('file', file);
        body = formData;
      } else {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify({ content });
      }

      const response = await fetch(`${API_URL}/api/conversations/${conversationId}/messages`, {
        method: 'POST',
        headers,
        body
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Send message error:', error);
      throw error;
    }
  },

  // Get conversation messages
  getMessages: async (conversationId) => {
    try {
      const response = await fetch(`${API_URL}/api/conversations/${conversationId}/messages`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Get messages error:', error);
      throw error;
    }
  },

  // Get all conversations
  getConversations: async () => {
    try {
      const response = await fetch(`${API_URL}/api/conversations`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Get conversations error:', error);
      throw error;
    }
  },

  // Delete message
  deleteMessage: async (messageId) => {
    try {
      console.log('🗑️ Deleting message:', messageId);
      const response = await fetch(`${API_URL}/api/messages/${messageId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Delete message error:', error);
      throw error;
    }
  },

  // Clear conversation
  clearConversation: async (conversationId) => {
    try {
      console.log('🗑️ Clearing conversation:', conversationId);
      const response = await fetch(`${API_URL}/api/conversations/${conversationId}/messages`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Clear conversation error:', error);
      throw error;
    }
  },

  // Block user
  blockUser: async (userId) => {
    try {
      console.log('🚫 Blocking user:', userId);
      console.log('   URL:', `${API_URL}/api/users/block/${userId}`);
      console.log('   Token:', localStorage.getItem('token') ? 'Present' : 'Missing');
      
      const response = await fetch(`${API_URL}/api/users/block/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      console.log('   Response status:', response.status);
      const data = await handleResponse(response);
      console.log('✅ Block user successful:', data);
      return data;
    } catch (error) {
      console.error('❌ Block user error:', error);
      console.error('   Full error:', error);
      throw error;
    }
  },

  // Unblock user
  unblockUser: async (userId) => {
    try {
      console.log('✅ Unblocking user:', userId);
      const response = await fetch(`${API_URL}/api/users/unblock/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Unblock user error:', error);
      throw error;
    }
  },

  // Get blocked users
  getBlockedUsers: async () => {
    try {
      const response = await fetch(`${API_URL}/api/users/blocked`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Get blocked users error:', error);
      throw error;
    }
  },

  // Mark messages as read
  markAsRead: async (conversationId) => {
    try {
      const response = await fetch(`${API_URL}/api/conversations/${conversationId}/read`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      
      return await handleResponse(response);
    } catch (error) {
      console.error('❌ Mark as read error:', error);
      throw error;
    }
  }
};

export const messageAPI = {
  getConversations: () => api.get('/conversations'),
  createConversation: (participantId) => api.post('/conversations', { participantId }),
  getMessages: (conversationId) => api.get(`/conversations/${conversationId}/messages`)
};

export default api;