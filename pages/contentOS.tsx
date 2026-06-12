import React from 'react';

export default function ContentOS() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">ContentOS</h1>
            <div className="space-x-4">
              <a href="#pricing" className="text-gray-700 hover:text-gray-900">Pricing</a>
              <a href="#features" className="text-gray-700 hover:text-gray-900">Features</a>
            </div>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-br from-purple-900 to-purple-800 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">
            Stop Spending 15 Hours/Week on Content
          </h1>
          <p className="text-xl sm:text-2xl text-purple-200 mb-8">
            Notion template + AI scheduler. Create once. Publish everywhere.
          </p>

          <button
            onClick={() => window.location.href = 'https://gumroad.com/your-link'}
            className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold text-lg hover:bg-purple-50 transition"
          >
            Get Template ($97)
          </button>
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Complete Notion Workspace</h3>
              <p className="text-gray-700">
                Content calendar, 50+ templates, idea tracker, editorial workflow—everything in one place.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Content Variations</h3>
              <p className="text-gray-700">
                Write once. AI generates 10 variations optimized for Twitter, LinkedIn, email, blog.
              </p>
            </div>

            <div className="text-center">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Multi-Platform Scheduling</h3>
              <p className="text-gray-700">
                Batch schedule to Twitter, LinkedIn, email, blog all at once.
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
                "This template saved me 10 hours per week. I'm not exaggerating."
              </p>
              <p className="font-semibold text-gray-900">Mike R.</p>
              <p className="text-sm text-gray-600">Content Creator</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-700 mb-4">
                "My best investment this year. The AI scheduler alone is worth it."
              </p>
              <p className="font-semibold text-gray-900">Lisa T.</p>
              <p className="text-sm text-gray-600">Marketing Lead</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Pricing</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border-2 border-gray-200 rounded-lg p-8 bg-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notion Template</h3>
              <p className="text-5xl font-bold text-gray-900 mb-6">$97</p>
              <p className="text-gray-600 mb-6">One-time purchase</p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Complete Notion workspace
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  50+ swipe templates
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  8-minute video walkthrough
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Lifetime access + updates
                </li>
              </ul>

              <button
                onClick={() => window.location.href = 'https://gumroad.com/your-link'}
                className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
              >
                Get Template
              </button>
            </div>

            <div className="border-2 border-purple-600 rounded-lg p-8 bg-purple-50">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI Scheduler</h3>
              <p className="text-5xl font-bold text-gray-900 mb-2">$19<span className="text-xl text-gray-600">/month</span></p>
              <p className="text-gray-600 mb-6">Optional add-on</p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Auto-generate variations
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Batch schedule posts
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Performance tracking
                </li>
                <li className="flex items-center text-gray-700">
                  <span className="mr-3">✅</span>
                  Cancel anytime
                </li>
              </ul>

              <button
                onClick={() => window.location.href = '/subscribe'}
                className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition"
              >
                Try Scheduler
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-purple-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Get Your Content System Working Today</h2>
          <p className="text-xl text-purple-100 mb-8">
            The template alone saves you 100+ hours per year.
          </p>
          <button
            onClick={() => window.location.href = 'https://gumroad.com/your-link'}
            className="px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold text-lg hover:bg-purple-50 transition"
          >
            Get Template ($97)
          </button>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p>&copy; 2024 ContentOS. All rights reserved.</p>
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