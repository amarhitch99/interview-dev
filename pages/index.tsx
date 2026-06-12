import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Interview.dev</h1>
            <div className="space-x-4">
              <a href="#pricing" className="text-gray-700 hover:text-gray-900">Pricing</a>
              <a href="#features" className="text-gray-700 hover:text-gray-900">Features</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Mock Interviews with AI
          </h1>
          <p className="text-xl sm:text-2xl text-slate-200 mb-4">
            System design interviews that feel like the real thing.
          </p>
          <p className="text-lg text-slate-300 mb-8">
            Get feedback in minutes. Land your dream job. $29/month.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => window.location.href = '/interview/start'}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition"
            >
              Start Free Interview (3 Included)
            </button>
            <button
              onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-slate-900 rounded-lg font-semibold text-lg transition"
            >
              View Pricing
            </button>
          </div>

          <p className="text-slate-300 mt-6 text-sm">
            No credit card required. Takes 15 minutes.
          </p>
        </div>
      </section>

      <section className="bg-slate-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Trusted by Engineers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-4xl font-bold text-blue-600">78%</p>
              <p className="text-gray-700">passed FAANG interviews</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">89%</p>
              <p className="text-gray-700">improved 30%+ in confidence</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-600">2K+</p>
              <p className="text-gray-700">engineers using it</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Real Scenarios</h3>
              <p className="text-gray-700">
                Practice on Netflix, Uber, Twitter, Instagram—the exact companies you're interviewing at.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Feedback</h3>
              <p className="text-gray-700">
                Get instant feedback like a coach in your pocket. Understand what you did well and where to improve.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Progress Tracking</h3>
              <p className="text-gray-700">
                See your improvement over 20+ interview attempts. Track which patterns you're mastering.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What Users Say</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-700 mb-4">
                "I was terrified of system design interviews. After 3 interviews on this platform, I actually felt confident. Got an offer at Google."
              </p>
              <p className="font-semibold text-gray-900">Sarah Chen</p>
              <p className="text-sm text-gray-600">Software Engineer, Google</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-700 mb-4">
                "Better than the $1000 course I took. The feedback is incredibly specific and actionable."
              </p>
              <p className="font-semibold text-gray-900">James Wilson</p>
              <p className="text-sm text-gray-600">Senior Engineer, Meta</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-700 mb-4">
                "Finally, a tool that actually teaches you how to think under pressure. Worth every penny."
              </p>
              <p className="font-semibold text-gray-900">Priya Patel</p>
              <p className="text-sm text-gray-600">Staff Engineer, Stripe</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-700 mb-4">
                "The progress tracking is motivating. I can see myself improving each week."
              </p>
              <p className="font-semibold text-gray-900">Alex Kumar</p>
              <p className="text-sm text-gray-600">Engineer, Uber</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Transparent Pricing</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-2 border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Try Free</h3>
              <p className="text-5xl font-bold text-gray-900 mb-6">$0</p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  3 full mock interviews
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Real-time AI feedback
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Progress tracking
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  No credit card required
                </li>
              </ul>

              <button
                onClick={() => window.location.href = '/interview/start'}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                Start Free
              </button>
            </div>

            <div className="border-2 border-blue-600 rounded-lg p-8 bg-blue-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Pro</h3>
              <p className="text-5xl font-bold text-gray-900 mb-2">$29<span className="text-xl text-gray-600">/month</span></p>
              <p className="text-gray-600 mb-6">Most popular</p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Unlimited interviews
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Personalized improvement plan
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Detailed feedback on each interview
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Interview history & analytics
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Cancel anytime
                </li>
              </ul>

              <button
                onClick={() => window.location.href = '/subscribe'}
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
              >
                Upgrade to Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Frequently Asked Questions</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How is this different from other interview prep?</h3>
              <p className="text-gray-700">
                Most courses teach patterns in isolation. We test your thinking under pressure with real scenarios and immediate feedback—like a real interview.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What if I don't pass?</h3>
              <p className="text-gray-700">
                We offer a 100% refund if unsatisfied. But the real metric is whether you land the job. That's what we optimize for.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I use on mobile?</h3>
              <p className="text-gray-700">
                Yes. Practice whenever you want. Most people use on desktop for writing, but mobile access is available.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How long do interviews take?</h3>
              <p className="text-gray-700">
                Each interview is 15-45 minutes depending on the scenario. You set the pace.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Land Your Dream Job?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Start with 3 free interviews. No credit card. No tricks.
          </p>
          <button
            onClick={() => window.location.href = '/interview/start'}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-50 transition"
          >
            Start Free Interview
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p>&copy; 2024 Interview.dev. All rights reserved.</p>
          <div className="mt-4 space-x-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}