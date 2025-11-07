import { useRouter } from 'next/router';
import { Sparkles, Shield } from 'lucide-react';

export default function Privacy() {
  const router = useRouter();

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

      <div className="relative max-w-4xl mx-auto px-6 py-20">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-12">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-800">Privacy Policy</h1>
              <p className="text-slate-600">Last updated: October 22, 2025</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Introduction</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                At ChatVibe, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our messaging platform. Please read this privacy policy carefully.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Information We Collect</h2>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Personal Information</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                When you register for ChatVibe, we collect information such as your username, email address, and profile information. We may also collect information you provide when customizing your profile.
              </p>
              
              <h3 className="text-xl font-semibold text-slate-700 mb-3">Message Content</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                We use end-to-end encryption for all messages. This means that your messages are encrypted on your device and can only be decrypted by the intended recipient. ChatVibe cannot read your messages.
              </p>

              <h3 className="text-xl font-semibold text-slate-700 mb-3">Usage Data</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                We collect information about how you interact with ChatVibe, including login times, features used, and device information to improve our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">How We Use Your Information</h2>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>To provide, maintain, and improve our services</li>
                <li>To communicate with you about updates, security alerts, and support</li>
                <li>To detect and prevent fraud or abuse</li>
                <li>To personalize your experience</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Data Security</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We implement industry-standard security measures to protect your data, including:
              </p>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>End-to-end encryption for all messages</li>
                <li>Secure data storage with encryption at rest</li>
                <li>Regular security audits and updates</li>
                <li>Two-factor authentication options</li>
                <li>Secure HTTPS connections</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Data Sharing</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We do not sell your personal information. We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>With your consent</li>
                <li>To comply with legal obligations</li>
                <li>To protect our rights and prevent fraud</li>
                <li>With service providers who assist in our operations (under strict confidentiality agreements)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Your Rights</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>Access your personal data</li>
                <li>Correct inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Export your data</li>
                <li>Opt-out of marketing communications</li>
                <li>Withdraw consent at any time</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Children's Privacy</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                ChatVibe is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Changes to This Policy</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Contact Us</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                If you have questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-slate-600 leading-relaxed">
                Email: privacy@chatvibe.com<br />
                Address: 123 Tech Street, Suite 100, San Francisco, CA 94102
              </p>
            </section>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <button
              onClick={() => router.push('/')}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-bold transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
            >
              Back to Home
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
                <button onClick={() => router.push('/privacy')} className="text-white font-semibold border-b-2 border-white">Privacy</button>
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