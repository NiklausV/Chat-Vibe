import { useRouter } from 'next/router';
import { Sparkles, Zap, Shield, Users, Lock, Cloud, Bell, Smartphone, Globe, Video, MessageCircle, Search } from 'lucide-react';

export default function Features() {
  const router = useRouter();

  const features = [
    {
      icon: Zap,
      title: 'Real-Time Messaging',
      description: 'Experience lightning-fast message delivery with WebSocket technology. Your messages arrive instantly, ensuring smooth conversations.',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'End-to-End Encryption',
      description: 'Your privacy matters. All conversations are protected with industry-standard encryption, keeping your data secure.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Group Conversations',
      description: 'Create group chats with friends, family, or colleagues. Share moments and collaborate seamlessly.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: Video,
      title: 'Voice & Video Calls',
      description: 'Connect face-to-face with crystal-clear video and audio. Make free calls to anyone, anywhere.',
      gradient: 'from-pink-500 to-rose-500'
    },
    {
      icon: Cloud,
      title: 'Cloud Storage',
      description: 'Access your messages from any device. Your conversations are safely stored and synced across all platforms.',
      gradient: 'from-cyan-500 to-blue-500'
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Stay updated with intelligent notifications. Never miss important messages with customizable alerts.',
      gradient: 'from-purple-500 to-indigo-500'
    },
    {
      icon: Smartphone,
      title: 'Cross-Platform',
      description: 'Use ChatVibe on web, mobile, or desktop. Seamlessly switch between devices without missing a beat.',
      gradient: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Globe,
      title: 'Global Connectivity',
      description: 'Connect with people worldwide. ChatVibe works everywhere, ensuring you stay in touch across borders.',
      gradient: 'from-teal-500 to-green-500'
    },
    {
      icon: Search,
      title: 'Powerful Search',
      description: 'Find any message, contact, or file instantly with our advanced search functionality.',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <nav className="relative">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button onClick={() => router.push('/')} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-lg border border-white/30">
                <Sparkles className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">ChatVibe</span>
            </button>
            
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => router.push('/features')} className="text-white font-semibold border-b-2 border-white">Features</button>
              <button onClick={() => router.push('/about')} className="text-white hover:text-blue-100 transition-colors font-medium">About</button>
              <button onClick={() => router.push('/contact')} className="text-white hover:text-blue-100 transition-colors font-medium">Contact</button>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => router.push('/login')}
                className="px-6 py-2.5 text-white hover:bg-white/10 rounded-xl transition-all duration-300 font-semibold border border-white/30 backdrop-blur-xl"
              >
                Login
              </button>
              <button 
                onClick={() => router.push('/signup')}
                className="px-6 py-2.5 bg-white text-purple-600 rounded-xl hover:bg-blue-50 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20 text-white mb-6">
            <MessageCircle size={16} />
            <span className="text-sm font-semibold">Powerful Features</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Everything You Need<br />
            <span className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
              In One Place
            </span>
          </h1>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Discover the features that make ChatVibe the ultimate communication platform for staying connected with the people that matter most.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative">
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-blue-100 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-12">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users already experiencing the future of communication.
            </p>
            <button
              onClick={() => router.push('/signup')}
              className="px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
            >
              Create Free Account
            </button>
          </div>
        </div>
      </div>

      <footer className="relative mt-32 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <span className="text-white font-bold text-lg">ChatVibe</span>
              </div>
              <p className="text-blue-200 text-sm">© 2025 ChatVibe. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <button onClick={() => router.push('/privacy')} className="text-blue-200 hover:text-white transition-colors text-sm">Privacy</button>
                <button onClick={() => router.push('/terms')} className="text-blue-200 hover:text-white transition-colors text-sm">Terms</button>
                <button onClick={() => router.push('/support')} className="text-blue-200 hover:text-white transition-colors text-sm">Support</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}