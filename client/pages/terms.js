import { useRouter } from 'next/router';
import { Sparkles, FileText } from 'lucide-react';

export default function Terms() {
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
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
              <FileText className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-800">Terms of Service</h1>
              <p className="text-slate-600">Last updated: October 22, 2025</p>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Agreement to Terms</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                By accessing or using ChatVibe, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Use License</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Permission is granted to temporarily use ChatVibe for personal, non-commercial purposes. This license shall automatically terminate if you violate any of these restrictions.
              </p>
              <h3 className="text-xl font-semibold text-slate-700 mb-3">You may not:</h3>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>Modify or copy the materials without authorization</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to reverse engineer any software on ChatVibe</li>
                <li>Remove any copyright or proprietary notations</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Account Responsibilities</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                When you create an account with us, you must provide accurate, complete, and current information. You are responsible for:
              </p>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>Maintaining the security of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Notifying us immediately of any unauthorized use</li>
                <li>Ensuring your use complies with applicable laws</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Prohibited Activities</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                You agree not to engage in any of the following prohibited activities:
              </p>
              <ul className="list-disc pl-6 text-slate-600 leading-relaxed space-y-2">
                <li>Harassing, threatening, or intimidating other users</li>
                <li>Sharing illegal, harmful, or offensive content</li>
                <li>Impersonating another person or entity</li>
                <li>Spamming or sending unsolicited messages</li>
                <li>Attempting to gain unauthorized access to other accounts</li>
                <li>Interfering with the proper functioning of the service</li>
                <li>Collecting user information without consent</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Content Ownership</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                You retain all rights to the content you post on ChatVibe. By posting content, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, and display your content solely for the purpose of operating and improving the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Termination</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the service will immediately cease.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Disclaimer</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                The materials on ChatVibe are provided on an 'as is' basis. We make no warranties, expressed or implied, and hereby disclaim and negate all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Limitations of Liability</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                In no event shall ChatVibe or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use ChatVibe, even if ChatVibe or an authorized representative has been notified of the possibility of such damage.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Changes to Terms</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                We reserve the right to modify these terms at any time. We will provide notice of significant changes by posting the new Terms of Service on this page with an updated revision date. Your continued use of ChatVibe after any changes indicates your acceptance of the new terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Contact Information</h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-slate-600 leading-relaxed">
                Email: legal@chatvibe.com<br />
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
                <button onClick={() => router.push('/privacy')} className="text-blue-200 hover:text-white transition-colors text-sm">Privacy</button>
                <button onClick={() => router.push('/terms')} className="text-white font-semibold border-b-2 border-white">Terms</button>
                <button onClick={() => router.push('/support')} className="text-blue-200 hover:text-white transition-colors text-sm">Support</button>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}