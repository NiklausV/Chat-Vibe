import { useRouter } from 'next/router';
import { Sparkles, HelpCircle, Book, MessageCircle, Mail, Phone } from 'lucide-react';

export default function Support() {
  const router = useRouter();

  const faqs = [
    {
      question: 'How do I create an account?',
      answer: 'Click the "Sign Up" button on the home page, fill in your details including username, email, and password, then click "Create Account". You\'ll be instantly logged in and ready to chat!'
    },
    {
      question: 'Is ChatVibe free to use?',
      answer: 'Yes! ChatVibe is completely free to use. We offer all core messaging features at no cost, including real-time messaging, group chats, and file sharing.'
    },
    {
      question: 'How secure are my messages?',
      answer: 'All messages on ChatVibe are protected with end-to-end encryption. This means only you and the person you\'re communicating with can read the messages. Not even ChatVibe can access your conversation content.'
    },
    {
      question: 'Can I use ChatVibe on mobile?',
      answer: 'Absolutely! ChatVibe works seamlessly on mobile browsers. We\'re also working on dedicated iOS and Android apps that will be available soon.'
    },
    {
      question: 'How do I start a new conversation?',
      answer: 'Click the "New Chat" button in the sidebar, enter the username or email of the person you want to chat with, and click "Start Chat". They\'ll receive a notification and can start chatting with you immediately.'
    },
    {
      question: 'Can I delete my account?',
      answer: 'Yes, you can delete your account at any time from your account settings. Please note that this action is permanent and all your messages and data will be removed from our servers.'
    },
    {
      question: 'What should I do if I forget my password?',
      answer: 'Click "Forgot password?" on the login page, enter your email address, and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      question: 'How do I report inappropriate content or behavior?',
      answer: 'If you encounter inappropriate content or behavior, please contact our support team immediately at support@chatvibe.com. We take all reports seriously and will investigate promptly.'
    }
  ];

  const supportChannels = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help via email',
      contact: 'chatvibecontact@gmail.com',
      responseTime: 'Response within 24 hours',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our team',
      contact: 'Available 9am-6pm EST',
      responseTime: 'Instant responses',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us directly',
      contact: '+1 (515) 444-6495',
      responseTime: 'Mon-Fri, 9am-6pm EST',
      gradient: 'from-pink-500 to-rose-500'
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

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-2 rounded-full border border-white/20 text-white mb-6">
            <HelpCircle size={16} />
            <span className="text-sm font-semibold">Help Center</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            How Can We Help?
          </h1>
          
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Find answers to common questions or reach out to our support team for personalized assistance.
          </p>
        </div>

        {/* Support Channels */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {supportChannels.map((channel, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 text-center"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${channel.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                <channel.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{channel.title}</h3>
              <p className="text-blue-100 mb-3">{channel.description}</p>
              <p className="text-white font-semibold mb-1">{channel.contact}</p>
              <p className="text-sm text-blue-200">{channel.responseTime}</p>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Book className="text-white" size={32} />
            </div>
            <h2 className="text-4xl font-bold text-slate-800">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-slate-50 rounded-2xl p-6 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <summary className="flex items-center justify-between font-semibold text-lg text-slate-800 cursor-pointer list-none">
                  <span>{faq.question}</span>
                  <svg
                    className="w-6 h-6 text-purple-600 transform transition-transform group-open:rotate-180"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Still Need Help Section */}
        <div className="mt-20 text-center bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-12">
          <h2 className="text-4xl font-bold text-white mb-4">Still Need Help?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <button
            onClick={() => router.push('/contact')}
            className="px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
          >
            Contact Support
          </button>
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
                <button onClick={() => router.push('/support')} className="text-white font-semibold border-b-2 border-white">Support</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}