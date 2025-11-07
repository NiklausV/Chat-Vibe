import { useState, useEffect } from 'react';
import { X, MessageCircle } from 'lucide-react';

export default function NotificationToast({ notification, onClose, onNavigate }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 max-w-sm w-full">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
            <MessageCircle className="text-white" size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-slate-800">{notification.sender?.username}</p>
              <button
                onClick={onClose}
                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X size={16} className="text-slate-400" />
              </button>
            </div>
            <p className="text-sm text-slate-600 line-clamp-2">{notification.content}</p>
            <button
              onClick={() => {
                onNavigate(notification.conversationId);
                onClose();
              }}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium mt-2"
            >
              View conversation →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}