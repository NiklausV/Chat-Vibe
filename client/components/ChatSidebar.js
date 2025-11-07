import { useState } from 'react';
import { Search, Plus, X, Loader2, Camera, Upload, LogOut, User } from 'lucide-react';
import { authAPI } from '../utils/api';
import { getSocket } from '../utils/socket';

// Profile Modal Component with Sign Out
function ProfileModal({ currentUser, onClose, onUpdateAvatar, onSignOut }) {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setUploading(true);
      try {
        await onUpdateAvatar(file);
      } catch (err) {
        console.error('Upload failed:', err);
        alert('Failed to upload photo. Please try again.');
      } finally {
        setUploading(false);
      }
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">Profile Settings</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <X size={20} className="text-slate-600" />
            </button>
          </div>
        </div>
        
        <div className="p-8">
          <div className="flex flex-col items-center gap-4">
            <div className="relative group">
              <img
                src={currentUser?.avatar || 'https://i.pravatar.cc/150'}
                alt={currentUser?.username}
                className="w-32 h-32 rounded-full ring-4 ring-slate-200 object-cover"
              />
              <button
                onClick={() => document.getElementById('avatar-upload')?.click()}
                disabled={uploading}
                className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
              >
                {uploading ? (
                  <Loader2 className="text-white animate-spin" size={32} />
                ) : (
                  <Camera className="text-white" size={32} />
                )}
              </button>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            
            <div className="text-center">
              <h3 className="text-xl font-bold text-slate-800">{currentUser?.username}</h3>
              <p className="text-sm text-slate-500">{currentUser?.email}</p>
            </div>

            <div className="w-full space-y-2">
              <button
                onClick={() => document.getElementById('avatar-upload')?.click()}
                disabled={uploading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
              >
                <Upload size={18} />
                {uploading ? 'Uploading...' : 'Change Photo'}
              </button>

              <button
                onClick={onSignOut}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 hover:shadow-lg transition-all"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChatSidebar({ 
  conversations, 
  activeConversation, 
  onSelectConversation,
  currentUser,
  onNewChat 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  // Real API call to search users
  const handleSearch = async (query) => {
    setSearchQuery(query);
    setError(null);
    
    if (query.trim().length < 2) {
      setSearchResults([]);
      setShowSearch(false);
      return;
    }

    setSearching(true);
    setShowSearch(true);

    try {
      const response = await authAPI.searchUsers(query);
      console.log('Search response:', response);
      
      // Handle different response formats
      let users = [];
      if (Array.isArray(response)) {
        users = response;
      } else if (response.data && Array.isArray(response.data)) {
        users = response.data;
      } else if (response.users && Array.isArray(response.users)) {
        users = response.users;
      }
      
      // Filter out current user from search results
      const filteredResults = users.filter(user => user._id !== currentUser?.id);
      setSearchResults(filteredResults);
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message || 'Failed to search users. Please try again.');
      setSearchResults([]);
    } finally {
      setSearching(false);
    }
  };

  const handleSelectUser = async (user) => {
    try {
      setError(null);
      
      // Check if conversation already exists
      const existingConversation = conversations.find(conv => 
        conv.participants.some(p => p._id === user._id)
      );

      if (existingConversation) {
        // Select existing conversation
        onSelectConversation(existingConversation);
      } else {
        // Create new conversation
        await onNewChat(user._id);
      }
      
      setSearchQuery('');
      setSearchResults([]);
      setShowSearch(false);
    } catch (err) {
      console.error('Error starting conversation:', err);
      setError(err.message || 'Failed to start conversation. Please try again.');
    }
  };

  const handleUpdateAvatar = async (file) => {
  try {
    // Create FormData for file upload
    const formData = new FormData();
    formData.append('avatar', file);
    
    // Call your API to update avatar
    const updatedUser = await authAPI.updateAvatar(formData);
    
    // Update localStorage with new avatar
    const storedUser = JSON.parse(localStorage.getItem('user'));
    storedUser.avatar = updatedUser.avatar || updatedUser.data?.avatar;
    localStorage.setItem('user', JSON.stringify(storedUser));
    
    // Update current user state
    if (currentUser) {
      currentUser.avatar = updatedUser.avatar || updatedUser.data?.avatar;
    }
    
    alert('Profile photo updated successfully!');
    setShowProfile(false);
    
    // Refresh the page to show updated avatar everywhere
    window.location.reload();
  } catch (err) {
    console.error('Avatar update error:', err);
    throw err;
  }
};

  const handleSignOut = () => {
    if (confirm('Are you sure you want to sign out?')) {
      // Disconnect socket
      const socket = getSocket();
      if (socket) {
        socket.disconnect();
      }
      
      // Clear local storage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Redirect to login
      window.location.href = '/login';
    }
  };

  const getOtherParticipant = (conversation) => {
    return conversation.participants.find(p => p._id !== currentUser?.id);
  };

  const formatTime = (date) => {
    const messageDate = new Date(date);
    const now = new Date();
    const diffInHours = (now - messageDate) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffInHours < 168) {
      return messageDate.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return messageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  return (
    <>
      <div className="w-full md:w-96 bg-gradient-to-br from-slate-50 to-blue-50/30 backdrop-blur-xl flex flex-col border-r border-slate-200/60 shadow-xl">
        {/* Header with gradient and profile button */}
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 shadow-lg">
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                <div className="w-2 h-8 bg-white rounded-full"></div>
                Messages
              </h2>
              <p className="text-blue-100 text-sm mt-1">Stay connected, stay inspired</p>
            </div>
            
            {/* Profile Picture Button */}
            <button
              onClick={() => setShowProfile(true)}
              className="relative w-12 h-12 rounded-full ring-4 ring-white/30 hover:ring-white/50 transition-all overflow-hidden group"
              title="View Profile"
            >
              <img
                src={currentUser?.avatar || 'https://i.pravatar.cc/150'}
                alt={currentUser?.username}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all flex items-center justify-center">
                <User className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
              </div>
            </button>
          </div>
        </div>

        {/* Enhanced Search */}
        <div className="p-4 space-y-3">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity"></div>
            <div className="relative flex items-center bg-white rounded-2xl shadow-md border border-slate-200/50 overflow-hidden transition-all duration-300 focus-within:shadow-lg focus-within:border-blue-400">
              {searching ? (
                <Loader2 className="ml-4 text-blue-500 animate-spin" size={20} />
              ) : (
                <Search className="ml-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
              )}
              <input
                type="text"
                placeholder="Search for people..."
                className="flex-1 px-4 py-3 bg-transparent focus:outline-none text-slate-700 placeholder-slate-400"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearch('')}
                  className="mr-2 p-1 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={16} className="text-slate-400" />
                </button>
              )}
            </div>
          </div>
          
          {/* Search Results Dropdown */}
          {showSearch && (
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/60 max-h-80 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="max-h-80 overflow-y-auto">
                {error ? (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <X className="text-red-500" size={24} />
                    </div>
                    <p className="text-red-600 font-medium">{error}</p>
                  </div>
                ) : searching ? (
                  <div className="p-8 text-center">
                    <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-3" />
                    <p className="text-slate-600">Searching...</p>
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((user, index) => (
                    <div
                      key={user._id}
                      onClick={() => handleSelectUser(user)}
                      className="p-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 cursor-pointer flex items-center gap-3 border-b border-slate-100 last:border-0 transition-all duration-200 group"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="relative">
                        <img
                          src={user.avatar || 'https://i.pravatar.cc/150'}
                          alt={user.username}
                          className="w-12 h-12 rounded-full ring-2 ring-slate-100 group-hover:ring-blue-300 transition-all object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <Plus size={10} className="text-white" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">{user.username}</p>
                        <p className="text-sm text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Search className="text-blue-500" size={24} />
                    </div>
                    <p className="text-slate-600 font-medium">No users found</p>
                    <p className="text-sm text-slate-400 mt-1">Try a different search term</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto px-2 py-2 space-y-1 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent">
          {conversations.length > 0 ? (
            conversations.map((conversation, index) => {
              const otherUser = getOtherParticipant(conversation);
              const isActive = activeConversation?._id === conversation._id;
              const hasUnread = conversation.unreadCount > 0;

              return (
                <div
                  key={conversation._id}
                  onClick={() => onSelectConversation(conversation)}
                  className={`relative group cursor-pointer rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg scale-[1.02]' 
                      : 'hover:bg-white/80 hover:shadow-md'
                  }`}
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-white/20 rounded-2xl"></div>
                  )}
                  <div className="relative p-4 flex items-center gap-3">
                    <div className="relative flex-shrink-0">
                      <img
                        src={otherUser?.avatar || 'https://i.pravatar.cc/150'}
                        alt={otherUser?.username}
                        className={`w-14 h-14 rounded-full object-cover transition-all duration-300 ${
                          isActive ? 'ring-4 ring-white/50' : 'ring-2 ring-slate-200 group-hover:ring-blue-300'
                        }`}
                      />
                      {otherUser?.online && (
                        <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-3 border-white shadow-lg animate-pulse"></span>
                      )}
                      {hasUnread && !isActive && (
                        <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-lg">
                          {conversation.unreadCount}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className={`font-semibold truncate transition-colors ${
                          isActive ? 'text-white' : 'text-slate-800 group-hover:text-blue-600'
                        }`}>
                          {otherUser?.username || 'Unknown User'}
                        </p>
                        <span className={`text-xs font-medium ${
                          isActive ? 'text-white/80' : hasUnread ? 'text-blue-600' : 'text-slate-400'
                        }`}>
                          {conversation.lastMessage?.createdAt && formatTime(conversation.lastMessage.createdAt)}
                        </span>
                      </div>
                      <p className={`text-sm truncate transition-colors ${
                        isActive ? 'text-white/90' : hasUnread ? 'text-slate-700 font-medium' : 'text-slate-500'
                      }`}>
                        {conversation.lastMessage?.content || 'Start a conversation...'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center h-full">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No conversations yet</h3>
              <p className="text-slate-500 mb-6 max-w-xs">Search for friends and start chatting to see your conversations here</p>
              <div className="w-full max-w-xs space-y-2">
                <div className="h-12 bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl animate-pulse"></div>
                <div className="h-12 bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                <div className="h-12 bg-gradient-to-r from-slate-100 to-slate-50 rounded-xl animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Profile Modal */}
      {showProfile && (
        <ProfileModal
          currentUser={currentUser}
          onClose={() => setShowProfile(false)}
          onUpdateAvatar={handleUpdateAvatar}
          onSignOut={handleSignOut}
        />
      )}
    </>
  );
}