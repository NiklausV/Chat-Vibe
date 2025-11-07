import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Sparkles } from 'lucide-react';
import { initSocket } from '../utils/socket';

export default function AuthCallback() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [status, setStatus] = useState('processing');

  useEffect(() => {
    const processAuth = async () => {
      // Wait for router to be ready
      if (!router.isReady) return;

      // Get parameters from URL
      const { token, user, error: authError } = router.query;

      console.log('🔐 Processing auth callback...');

      // Handle error from OAuth provider
      if (authError) {
        console.error('❌ OAuth error:', authError);
        setError(decodeURIComponent(authError));
        setStatus('error');
        setTimeout(() => {
          router.push('/login');
        }, 3000);
        return;
      }

      // Validate we have both token and user
      if (!token || !user) {
        console.error('❌ Missing token or user data');
        setError('Authentication failed: Missing credentials');
        setStatus('error');
        setTimeout(() => {
          router.push('/login');
        }, 3000);
        return;
      }

      try {
        console.log('✅ Token and user data received');
        
        // Store token
        localStorage.setItem('token', token);
        console.log('✅ Token stored');
        
        // Parse and store user data
        const userData = JSON.parse(decodeURIComponent(user));
        console.log('✅ User data parsed:', userData.username);
        
        // Validate user data has required fields
        if (!userData.id || !userData.username || !userData.email) {
          throw new Error('Invalid user data structure');
        }
        
        localStorage.setItem('user', JSON.stringify(userData));
        console.log('✅ User data stored');
        
        setStatus('connecting');
        
        // Initialize socket connection
        console.log('🔌 Initializing socket connection...');
        const socket = initSocket(token);
        
        // Wait for socket to connect
        await new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error('Socket connection timeout'));
          }, 5000);

          if (socket.connected) {
            clearTimeout(timeout);
            console.log('✅ Socket already connected');
            resolve();
          } else {
            socket.once('connect', () => {
              clearTimeout(timeout);
              console.log('✅ Socket connected');
              resolve();
            });

            socket.once('connect_error', (err) => {
              clearTimeout(timeout);
              console.error('❌ Socket connection error:', err);
              reject(err);
            });
          }
        });

        setStatus('redirecting');
        console.log('✅ Authentication complete, redirecting to chat...');
        
        // Small delay to ensure everything is set up
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Redirect to chat
        router.push('/chat');
        
      } catch (err) {
        console.error('❌ Error processing auth callback:', err);
        setError(`Failed to complete authentication: ${err.message}`);
        setStatus('error');
        
        // Clean up on error
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        setTimeout(() => {
          router.push('/login');
        }, 3000);
      }
    };

    processAuth();
  }, [router.isReady, router.query]);

  const getStatusMessage = () => {
    switch (status) {
      case 'processing':
        return 'Processing authentication...';
      case 'connecting':
        return 'Connecting to chat server...';
      case 'redirecting':
        return 'Redirecting to chat...';
      case 'error':
        return error;
      default:
        return 'Please wait...';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Status Card */}
      <div className="relative bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20 text-center">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-50 animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Sparkles 
                className={`text-white ${status === 'error' ? '' : 'animate-spin'}`} 
                size={28} 
              />
            </div>
          </div>
        </div>

        {status === 'error' ? (
          <>
            <h1 className="text-3xl font-bold text-red-600 mb-4">Authentication Failed</h1>
            <p className="text-slate-600 mb-4">{error}</p>
            <p className="text-sm text-slate-500">Redirecting to login...</p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-slate-800 mb-4">
              {status === 'redirecting' ? 'Success!' : 'Signing In'}
            </h1>
            <p className="text-slate-600 mb-6">{getStatusMessage()}</p>
            <div className="flex justify-center">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            
            {/* Progress indicator */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center justify-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${status === 'processing' ? 'bg-blue-500 animate-pulse' : 'bg-green-500'}`}></div>
                <span className={status === 'processing' ? 'text-blue-600 font-semibold' : 'text-slate-500'}>
                  Authenticating
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${status === 'connecting' ? 'bg-blue-500 animate-pulse' : status === 'redirecting' ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                <span className={status === 'connecting' ? 'text-blue-600 font-semibold' : status === 'redirecting' ? 'text-slate-500' : 'text-slate-400'}>
                  Connecting
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${status === 'redirecting' ? 'bg-blue-500 animate-pulse' : 'bg-slate-300'}`}></div>
                <span className={status === 'redirecting' ? 'text-blue-600 font-semibold' : 'text-slate-400'}>
                  Loading Chat
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}