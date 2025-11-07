import { useState, useEffect } from 'react';
import { X, UserX, Loader2, Shield, AlertCircle } from 'lucide-react';

// Blocked Users Modal Component
function BlockedUsersModal({ onClose, currentUser, onUnblockSuccess }) {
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
      
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_URL}/api/users/blocked`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error('Failed to load blocked users');
      }

      const data = await response.json();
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

      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const token = localStorage.getItem('token');
      
      const response = await fetch(`${API_URL}/api/users/unblock/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to unblock user');
      }

      // Remove from list
      setBlockedUsers(prev => prev.filter(user => user._id !== userId));
      
      // Call success callback if provided
      if (onUnblockSuccess) {
        onUnblockSuccess(userId);
      }
      
      alert(`${username} has been unblocked successfully!`);
    } catch (err) {
      console.error('Unblock user error:', err);
      setError(err.message || 'Failed to unblock user');
    } finally {
      setUnblocking(null);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-hidden animate-in fade-in zoom-in duration-200" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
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
            <button 
              onClick={onClose} 
              className="p-2 hover:bg-white rounded-xl transition-colors"
            >
              <X size={20} className="text-slate-600" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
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

        {/* Footer */}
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