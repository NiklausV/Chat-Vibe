import { useState } from 'react';
import { useRouter } from 'next/router';
import { Sparkles, Mail, MessageSquare, Phone, MapPin, Send, AlertTriangle } from 'lucide-react';

export default function Contact() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      console.log('✅ Contact form submitted successfully');
      setSubmitted(true);
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('❌ Contact form error:', err);
      setError(err.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="relative bg-white/95 backdrop-blur-xl p-12 rounded-3xl shadow-2xl max-w-md text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg animate-bounce">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Message Sent!</h2>
          <p className="text-slate-600 mb-8">Thank you for reaching out. We'll get back to you within 24 hours.</p>
          <div className="space-y-3">
            <button
              onClick={() => setSubmitted(false)}
              className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-3.5 rounded-xl font-bold transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] active:scale-95"
            >
              Send Another Message
            </button>
            <button
              onClick={() => router.push('/')}
              className="w-full bg-slate-100 text-slate-700 py-3.5 rounded-xl font-bold transition-all duration-300 hover:bg-slate-200"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 relative overflow-hidden">
      {/* Keep all your existing nav and content */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full mix-blend-overlay filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full mix-blend-overlay filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Your existing nav */}
      <nav className="relative">
        {/* ... keep your existing nav code ... */}
      </nav>

      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* ... keep your existing header and contact info cards ... */}

        <div className="max-w-3xl mx-auto">
          <div className="bg-white/95 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/20">
            <h2 className="text-3xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <MessageSquare className="text-purple-600" size={32} />
              Send Us a Message
            </h2>

            {error && (
              <div className="mb-6 bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 p-4 rounded-lg animate-in fade-in slide-in-from-top-2">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Keep all your existing form fields */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-purple-100"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Subject</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-pink-500 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-pink-100"
                  placeholder="How can we help?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  rows="6"
                  required
                  className="w-full px-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:bg-white transition-all duration-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-100 resize-none"
                  placeholder="Tell us more about your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="relative w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold transition-all duration-300 disabled:opacity-50 hover:shadow-2xl hover:scale-[1.02] active:scale-95 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </span>
              </button>
            </form>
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