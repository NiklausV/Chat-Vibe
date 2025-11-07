import { useEffect, useRef, useState } from 'react';
import { Send, Smile, Paperclip, MoreVertical, Phone, Video, X, Loader2, Trash2, AlertTriangle, UserX, Shield } from 'lucide-react';
import { getSocket } from '../utils/socket';
import { authAPI } from '../utils/api';

// Profile View Modal
function ProfileViewModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-800">Profile</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
              <X size={20} className="text-slate-600" />
            </button>
          </div>
        </div>
        
        <div className="p-8 flex flex-col items-center">
          <div className="relative mb-4">
            <img
              src={user?.avatar || 'https://i.pravatar.cc/150'}
              alt={user?.username}
              className="w-32 h-32 rounded-full ring-4 ring-slate-200 object-cover shadow-lg"
            />
            {user?.online && (
              <span className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg animate-pulse"></span>
            )}
          </div>
          
          <h3 className="text-2xl font-bold text-slate-800 mb-1">{user?.username}</h3>
          <p className="text-sm text-slate-500 mb-4">
            {user?.online ? (
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Active now
              </span>
            ) : (
              'Offline'
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

// Confirmation Dialog
function ConfirmDialog({ title, message, onConfirm, onCancel, danger = false, loading = false }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={loading ? undefined : onCancel}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="p-6">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${danger ? 'bg-red-100' : 'bg-blue-100'}`}>
            {loading ? (
              <Loader2 className={danger ? 'text-red-600 animate-spin' : 'text-blue-600 animate-spin'} size={24} />
            ) : (
              <AlertTriangle className={danger ? 'text-red-600' : 'text-blue-600'} size={24} />
            )}
          </div>
          <h3 className="text-xl font-bold text-slate-800 text-center mb-2">{title}</h3>
          <p className="text-slate-600 text-center mb-6">{message}</p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 px-4 py-3 font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                danger 
                  ? 'bg-red-500 hover:bg-red-600 text-white' 
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {loading ? 'Processing...' : 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Blocked Users Modal
function BlockedUsersModal({ onClose, currentUser }) {
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unblocking, setUnblocking] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadBlockedUsers();
  }, []);

  const loadBlockedUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await authAPI.getBlockedUsers();
      setBlockedUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Load blocked users error:', err);
      setError(err.message || 'Failed to load blocked users');
    } finally {
      setLoading(false);
    }
  };

  const handleUnblock = async (userId, username) => {
    if (!confirm(`Are you sure you want to unblock ${username}?`)) {
      return;
    }

    try {
      setUnblocking(userId);
      setError(null);

      await authAPI.unblockUser(userId);

      setBlockedUsers(prev => prev.filter(user => user._id !== userId));
      alert(`${username} has been unblocked successfully!`);
    } catch (err) {
      console.error('Unblock user error:', err);
      setError(err.message || 'Failed to unblock user');
    } finally {
      setUnblocking(null);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden animate-in fade-in zoom-in duration-200" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <Shield className="text-red-600" size={20} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-800">Blocked Users</h2>
                <p className="text-sm text-slate-500">Manage blocked accounts</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white rounded-xl transition-colors">
              <X size={20} className="text-slate-600" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
              <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <p className="text-red-800 font-medium">Error</p>
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            </div>
          )}

          {loading ? (
            <div className="py-12 text-center">
              <Loader2 className="w-8 h-8 text-blue-500 animate-spin mx-auto mb-3" />
              <p className="text-slate-600">Loading blocked users...</p>
            </div>
          ) : blockedUsers.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-green-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">No Blocked Users</h3>
              <p className="text-slate-500">You haven't blocked anyone yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {blockedUsers.map((user) => (
                <div
                  key={user._id}
                  className="p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all duration-200 border border-slate-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={user.avatar || 'https://i.pravatar.cc/150'}
                          alt={user.username}
                          className="w-12 h-12 rounded-full ring-2 ring-slate-200 object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                          <UserX size={10} className="text-white" />
                        </div>
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{user.username}</p>
                        <p className="text-sm text-slate-500">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleUnblock(user._id, user.username)}
                      disabled={unblocking === user._id}
                      className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
                    >
                      {unblocking === user._id ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Unblocking...
                        </>
                      ) : (
                        'Unblock'
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {blockedUsers.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <p className="text-sm text-slate-600 text-center">
              {blockedUsers.length} {blockedUsers.length === 1 ? 'user' : 'users'} blocked
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


function EmojiPicker({ onSelectEmoji, onClose }) {
  const emojis = [
    '😀', '😂', '🥰', '😍', '🤔', '👍', '❤️', '🎉', 
    '🔥', '✨', '💯', '👌', '🙌', '💪', '🎈', '🌟', 
    '⭐', '💝', '🎁', '🌈', '😊', '😎', '🤗', '😘',
    '🥳', '😇', '🤩', '😋', '😜', '🤪', '😏', '😌'
  ];

  return (
    <div className="absolute bottom-full mb-2 right-0 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 animate-in fade-in slide-in-from-bottom-2 duration-200 z-50 w-80">
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-semibold text-slate-700">Pick an emoji</p>
        <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-lg transition-colors">
          <X size={16} className="text-slate-400" />
        </button>
      </div>
      <div className="grid grid-cols-8 gap-2 max-h-64 overflow-y-auto">
        {emojis.map((emoji, idx) => (
          <button
            key={idx}
            onClick={() => {
              onSelectEmoji(emoji);
              onClose();
            }}
            className="text-2xl hover:bg-slate-100 rounded-lg p-2 transition-colors flex items-center justify-center"
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}


function ActionMenu({ onClose, onCall, onVideoCall, onClearChat, onBlockUser, onViewBlockedUsers, isUserBlocked }) {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        onClose();
      }
    };
    
    setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div 
      ref={menuRef}
      className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 min-w-[220px] animate-in fade-in slide-in-from-top-2 duration-200 z-[9999]"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          onCall?.();
          onClose();
        }}
        className="w-full px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors text-left"
      >
        <Phone size={18} className="text-slate-600" />
        <span className="text-slate-700 font-medium">Voice Call</span>
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onVideoCall?.();
          onClose();
        }}
        className="w-full px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors text-left"
      >
        <Video size={18} className="text-slate-600" />
        <span className="text-slate-700 font-medium">Video Call</span>
      </button>
      <div className="border-t border-slate-200 my-2"></div>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onViewBlockedUsers?.();
          onClose();
        }}
        className="w-full px-4 py-3 hover:bg-blue-50 flex items-center gap-3 transition-colors text-left"
      >
        <Shield size={18} className="text-blue-600" />
        <span className="text-blue-600 font-medium">View Blocked Users</span>
      </button>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onClearChat?.();
          onClose();
        }}
        className="w-full px-4 py-3 hover:bg-slate-50 flex items-center gap-3 transition-colors text-left"
      >
        <Trash2 size={18} className="text-slate-600" />
        <span className="text-slate-700 font-medium">Clear Chat</span>
      </button>
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onBlockUser?.();
          onClose();
        }}
        className={`w-full px-4 py-3 flex items-center gap-3 transition-colors text-left ${
          isUserBlocked ? 'hover:bg-blue-50' : 'hover:bg-red-50'
        }`}
      >
        <UserX size={18} className={isUserBlocked ? 'text-blue-600' : 'text-red-600'} />
        <span className={`font-medium ${isUserBlocked ? 'text-blue-600' : 'text-red-600'}`}>
          {isUserBlocked ? 'Unblock User' : 'Block User'}
        </span>
      </button>
    </div>
  );
}

export default function ChatWindow({
  conversation,
  messages,
  currentUser,
  onSendMessage,
  typingUsers,
  onMessagesUpdate
}) {
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);
  const [messageText, setMessageText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showActionMenu, setShowActionMenu] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(null);
  const [showBlockedUsersModal, setShowBlockedUsersModal] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [localMessages, setLocalMessages] = useState([]);
  const [isUserBlocked, setIsUserBlocked] = useState(false);

  const getOtherParticipant = () => {
    return conversation?.participants.find((p) => p._id !== currentUser?.id);
  };

  const otherUser = getOtherParticipant();

  useEffect(() => {
    setLocalMessages(messages);
  }, [messages]);

  useEffect(() => {
    scrollToBottom();
  }, [localMessages]);

  // Check if user is blocked 
  useEffect(() => {
    const checkIfBlocked = async () => {
      if (!otherUser?._id) return;
      
      try {
        const blockedUsers = await authAPI.getBlockedUsers();
        const isBlocked = blockedUsers.some(user => user._id === otherUser._id);
        setIsUserBlocked(isBlocked);
      } catch (error) {
        console.error('Error checking blocked status:', error);
      }
    };
    
    checkIfBlocked();
  }, [otherUser?._id]);

  // Listen for socket events
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    const handleMessageDeleted = ({ messageId }) => {
      setLocalMessages(prev => prev.map(msg => 
        msg._id === messageId 
          ? { ...msg, deleted: true, content: 'This message was deleted' }
          : msg
      ));
      
      if (onMessagesUpdate) {
        onMessagesUpdate(prev => prev.map(msg => 
          msg._id === messageId 
            ? { ...msg, deleted: true, content: 'This message was deleted' }
            : msg
        ));
      }
    };

    const handleConversationCleared = ({ conversationId }) => {
      if (conversationId === conversation?._id) {
        setLocalMessages([]);
        if (onMessagesUpdate) {
          onMessagesUpdate([]);
        }
      }
    };

    socket.on('message-deleted', handleMessageDeleted);
    socket.on('conversation-cleared', handleConversationCleared);

    return () => {
      socket.off('message-deleted', handleMessageDeleted);
      socket.off('conversation-cleared', handleConversationCleared);
    };
  }, [onMessagesUpdate, conversation?._id]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit'
    });

  const formatMessageDate = (date) => {
    const messageDate = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (messageDate.toDateString() === today.toDateString()) return 'Today';
    if (messageDate.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return messageDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const handleSubmit = () => {
    if (messageText.trim()) {
      onSendMessage(messageText);
      setMessageText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingFile(true);
      try {
        await onSendMessage(`📎 Sent a file: ${file.name}`);
      } catch (err) {
        console.error('File upload error:', err);
        alert('Failed to upload file. Please try again.');
      } finally {
        setUploadingFile(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteMessage = async (messageId) => {
    try {
      const socket = getSocket();
      
      setLocalMessages(prev => prev.map(msg => 
        msg._id === messageId 
          ? { ...msg, deleted: true, content: 'This message was deleted' }
          : msg
      ));

      await authAPI.deleteMessage(messageId);

      if (socket) {
        socket.emit('message-deleted', {
          conversationId: conversation._id,
          messageId
        });
      }

      if (onMessagesUpdate) {
        onMessagesUpdate(prev => prev.map(msg => 
          msg._id === messageId 
            ? { ...msg, deleted: true, content: 'This message was deleted' }
            : msg
        ));
      }
    } catch (error) {
      console.error('Delete message error:', error);
      alert(error.message || 'Failed to delete message');
      setLocalMessages(messages);
    }
  };

  const handleClearChat = async () => {
    setShowConfirmDialog({
      title: 'Clear Chat?',
      message: 'This will delete all messages in this conversation. This action cannot be undone.',
      onConfirm: async () => {
        setConfirmLoading(true);
        try {
          const socket = getSocket();
          
          await authAPI.clearConversation(conversation._id);
          
          if (socket) {
            socket.emit('conversation-cleared', {
              conversationId: conversation._id
            });
          }
          
          setLocalMessages([]);
          if (onMessagesUpdate) {
            onMessagesUpdate([]);
          }
          
          setShowConfirmDialog(null);
          alert('Chat cleared successfully');
        } catch (error) {
          console.error('Clear chat error:', error);
          alert(error.message || 'Failed to clear chat');
          setShowConfirmDialog(null);
        } finally {
          setConfirmLoading(false);
        }
      },
      danger: true
    });
  };

  const handleBlockUser = () => {
    setShowConfirmDialog({
      title: isUserBlocked ? 'Unblock User?' : 'Block User?',
      message: isUserBlocked 
        ? `Are you sure you want to unblock ${otherUser?.username}?`
        : `Are you sure you want to block ${otherUser?.username}? You won't be able to message each other.`,
      onConfirm: async () => {
        setConfirmLoading(true);
        try {
          if (isUserBlocked) {
            await authAPI.unblockUser(otherUser._id);
            setIsUserBlocked(false);
            alert(`${otherUser?.username} has been unblocked successfully`);
          } else {
            await authAPI.blockUser(otherUser._id);
            setIsUserBlocked(true);
            alert(`${otherUser?.username} has been blocked successfully`);
          }
          
          setShowConfirmDialog(null);
        } catch (error) {
          console.error('Block/Unblock user error:', error);
          alert(error.message || 'Failed to update user block status');
          setShowConfirmDialog(null);
        } finally {
          setConfirmLoading(false);
        }
      },
      danger: !isUserBlocked
    });
  };

  const handleCall = () => {
    alert(`Starting voice call with ${otherUser?.username}...`);
  };

  const handleVideoCall = () => {
    alert(`Starting video call with ${otherUser?.username}...`);
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20">
        <div className="text-center max-w-md px-8">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
              <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Welcome to Chat
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed">
            Select a conversation from the sidebar or search for friends to start chatting and sharing moments together
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-50 via-blue-50/20 to-purple-50/10">
      {/* Chat Header */}
      <div className="relative bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
        <div className="relative p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer" onClick={() => setShowProfileModal(true)}>
              <img
                src={otherUser?.avatar || 'https://i.pravatar.cc/150'}
                alt={otherUser?.username}
                className="w-12 h-12 rounded-full ring-4 ring-white shadow-lg object-cover hover:ring-blue-300 transition-all"
              />
              {otherUser?.online && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-3 border-white shadow-lg animate-pulse"></span>
              )}
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">{otherUser?.username || 'Unknown User'}</h3>
              <p className="text-sm text-slate-500 flex items-center gap-1">
                {otherUser?.online ? (
                  <>
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    Active now
                  </>
                ) : (
                  `Last seen ${otherUser?.lastSeen ? formatTime(otherUser.lastSeen) : 'recently'}`
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCall}
              className="p-2.5 hover:bg-blue-50 rounded-xl transition-all duration-200 group"
              title="Voice Call"
            >
              <Phone size={20} className="text-slate-600 group-hover:text-blue-600 transition-colors" />
            </button>
            <button
              onClick={handleVideoCall}
              className="p-2.5 hover:bg-purple-50 rounded-xl transition-all duration-200 group"
              title="Video Call"
            >
              <Video size={20} className="text-slate-600 group-hover:text-purple-600 transition-colors" />
            </button>
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowActionMenu(!showActionMenu);
                }}
                className="p-2.5 hover:bg-slate-100 rounded-xl transition-all duration-200"
                title="More Options"
              >
                <MoreVertical size={20} className="text-slate-600" />
              </button>
              {showActionMenu && (
                <ActionMenu 
    onClose={() => setShowActionMenu(false)} 
    onCall={handleCall} 
    onVideoCall={handleVideoCall}
    onClearChat={handleClearChat}
    onBlockUser={handleBlockUser}
    onViewBlockedUsers={() => {
      setShowBlockedUsersModal(true);
      setShowActionMenu(false);
    }}
    isUserBlocked={isUserBlocked}
  />
)}
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent"
        data-messages-container
      >
        {localMessages.map((message, index) => {
          const isOwn = message.sender._id === currentUser?.id;
          const showDateDivider =
            index === 0 || formatMessageDate(localMessages[index - 1].createdAt) !== formatMessageDate(message.createdAt);

          return (
            <div key={message._id}>
              {showDateDivider && (
                <div className="flex items-center justify-center my-6">
                  <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-slate-200/60">
                    <p className="text-xs font-semibold text-slate-600">{formatMessageDate(message.createdAt)}</p>
                  </div>
                </div>
              )}
              <div
                className={`flex items-end gap-2 ${isOwn ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300 group`}
                style={{ animationDelay: `${index * 20}ms` }}
              >
                {!isOwn && (
                  <img
                    src={message.sender.avatar || 'https://i.pravatar.cc/150'}
                    alt={message.sender.username}
                    className="w-8 h-8 rounded-full ring-2 ring-white shadow-md mb-6 object-cover cursor-pointer hover:ring-blue-300 transition-all"
                    onClick={() => setShowProfileModal(true)}
                  />
                )}
                <div className={`flex flex-col max-w-md ${isOwn ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`relative px-5 py-3 rounded-2xl shadow-md transition-all duration-300 hover:shadow-lg ${
                      message.deleted 
                        ? 'bg-slate-100 text-slate-500 italic border border-slate-200'
                        : isOwn
                        ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white rounded-br-sm'
                        : 'bg-white text-slate-800 rounded-bl-sm border border-slate-200/60'
                    }`}
                  >
                    {isOwn && !message.deleted && <div className="absolute inset-0 bg-white/10 rounded-2xl"></div>}
                    <p className="relative leading-relaxed break-words">{message.content}</p>
                    
                    {/* Delete button for own messages */}
                    {isOwn && !message.deleted && (
                      <button
                        onClick={() => handleDeleteMessage(message._id)}
                        className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg"
                        title="Delete message"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1.5 px-1">
                    <p className={`text-xs font-medium ${isOwn ? 'text-slate-500' : 'text-slate-400'}`}>
                      {formatTime(message.createdAt)}
                    </p>
                    {isOwn && message.read && !message.deleted && (
                      <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {typingUsers.length > 0 && (
          <div className="flex items-end gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <img
              src={otherUser?.avatar || 'https://i.pravatar.cc/150'}
              alt={otherUser?.username}
              className="w-8 h-8 rounded-full ring-2 ring-white shadow-md mb-3 object-cover"
            />
            <div className="bg-white px-5 py-3 rounded-2xl rounded-bl-sm shadow-md border border-slate-200/60">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white/80 backdrop-blur-xl border-t border-slate-200/60 p-4 shadow-lg">
        <div className="flex items-end gap-3">
          <input ref={fileInputRef} type="file" onChange={handleFileUpload} className="hidden" accept="*/*" />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadingFile}
            className="p-3 hover:bg-slate-100 rounded-xl transition-all duration-200 group mb-1 disabled:opacity-50"
            title="Attach File"
          >
            {uploadingFile ? (
              <Loader2 size={22} className="text-blue-500 animate-spin" />
            ) : (
              <Paperclip size={22} className="text-slate-500 group-hover:text-blue-500 transition-colors" />
            )}
          </button>

          <div className="flex-1 relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            <textarea
              rows="1"
              placeholder="Type your message..."
              className="relative w-full px-5 py-3 bg-slate-50 border-2 border-slate-200/60 rounded-2xl focus:border-blue-400 focus:bg-white transition-all duration-200 resize-none text-slate-800 placeholder-slate-400 focus:outline-none shadow-sm"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-3 hover:bg-slate-100 rounded-xl transition-all duration-200 group mb-1"
              title="Add Emoji"
            >
              <Smile size={22} className="text-slate-500 group-hover:text-yellow-500 transition-colors" />
            </button>
            {showEmojiPicker && (
              <EmojiPicker
                onSelectEmoji={(emoji) => setMessageText((prev) => prev + emoji)}
                onClose={() => setShowEmojiPicker(false)}
              />
            )}
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!messageText.trim()}
            className="relative p-3.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:scale-105 active:scale-95 mb-1 group overflow-hidden"
            title="Send Message"
          >
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <Send size={20} className="relative" />
          </button>
        </div>
      </div>

      {/* Modals */}
      {showProfileModal && (
        <ProfileViewModal 
          user={otherUser} 
          onClose={() => setShowProfileModal(false)} 
        />
      )}

      {showConfirmDialog && (
        <ConfirmDialog
          title={showConfirmDialog.title}
          message={showConfirmDialog.message}
          onConfirm={showConfirmDialog.onConfirm}
          onCancel={() => !confirmLoading && setShowConfirmDialog(null)}
          danger={showConfirmDialog.danger}
          loading={confirmLoading}
        />
      )}

      {showBlockedUsersModal && (
  <BlockedUsersModal
    onClose={() => setShowBlockedUsersModal(false)}
    currentUser={currentUser}
    onUnblockSuccess={(userId) => {
      console.log('User unblocked:', userId);
    }}
  />
)}
    </div>
  );
}