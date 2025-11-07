import { Sparkles, MessageCircle, Zap, Shield, Users, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Experience real-time messaging with zero lag',
      gradient: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'End-to-end encryption for all your conversations',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'Connect Globally',
      description: 'Chat with friends and family anywhere, anytime',
      gradient: 'from-blue-500 to-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-lg border border-white/30">
                <Sparkles className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">ChatVibe</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => router.push('/features')} className="text-white hover:text-blue-100 transition-colors font-medium">Features</button>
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

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20 text-white animate-in fade-in slide-in-from-top duration-500">
            <Sparkles size={16} className="animate-pulse" />
            <span className="text-sm font-semibold">New: Voice & Video Calls Available</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight animate-in fade-in slide-in-from-bottom duration-700">
            Real-Time Chat
            <br />
            <span className="bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.1s' }}>
            Connect with friends, share moments, and stay in touch with the people who matter most. Experience messaging like never before.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.2s' }}>
            <button 
              onClick={() => router.push('/signup')}
              className="group relative px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <span className="relative flex items-center gap-2">
                Get Started For Free
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button 
              onClick={() => router.push('/features')}
              className="px-8 py-4 bg-white/10 backdrop-blur-xl text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:bg-white/20 border border-white/30"
            >
              Learn More
            </button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-8 animate-in fade-in duration-700" style={{ animationDelay: '0.3s' }}>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">10K+</p>
              <p className="text-blue-200 text-sm">Active Users</p>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">1M+</p>
              <p className="text-blue-200 text-sm">Messages Sent</p>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-white">99.9%</p>
              <p className="text-blue-200 text-sm">Uptime</p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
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

        {/* Chat Preview Mockup */}
        <div className="mt-24 animate-in fade-in slide-in-from-bottom duration-700" style={{ animationDelay: '0.7s' }}>
          <div className="relative max-w-4xl mx-auto">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-3xl blur-3xl opacity-30"></div>
            
            {/* Mockup */}
            <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">
              <div className="bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 p-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 flex items-center justify-center gap-2">
                    <MessageCircle size={16} className="text-white" />
                    <span className="text-white text-sm font-semibold">ChatVibe</span>
                  </div>
                </div>
              </div>
              
              <div className="p-8 space-y-4">
                {/* Mock message bubbles */}
                <div className="flex justify-start">
                  <div className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl rounded-bl-sm border border-white/30">
                    <p className="text-white">Hey! How are you doing?</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-2xl rounded-br-sm shadow-lg">
                    <p className="text-white">I'm great! Just launched ChatVibe 🚀</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-white/20 backdrop-blur-xl px-6 py-3 rounded-2xl rounded-bl-sm border border-white/30">
                    <p className="text-white">That's awesome! Can't wait to try it!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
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