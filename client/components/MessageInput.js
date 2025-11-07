import { useState } from 'react';
import { Send } from 'lucide-react';
import { getSocket } from '../utils/socket';

export default function MessageInput({ onSendMessage, conversationId }) {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleTyping = () => {
    const socket = getSocket();
    if (socket && !isTyping) {
      setIsTyping(true);
      socket.emit('typing', { conversationId });
      
      setTimeout(() => {
        setIsTyping(false);
        socket.emit('stop-typing', { conversationId });
      }, 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
      
      const socket = getSocket();
      if (socket && isTyping) {
        socket.emit('stop-typing', { conversationId });
        setIsTyping(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-t border-gray-200 p-4">
      <div className="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            handleTyping();
          }}
        />
        <button
          type="submit"
          disabled={!message.trim()}
          className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={20} />
        </button>
      </div>
    </form>
  );
}