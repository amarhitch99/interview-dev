import React, { useState } from 'react';

export default function InterviewStart() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white rounded-xl shadow-2xl p-8 sm:p-12 text-center">
        {!submitted ? (
          <>
            <div className="text-5xl mb-6">🎯</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Start Your Free Interview
            </h1>
            <p className="text-gray-700 mb-8">
              The actual interview experience is launching soon. Leave your email and we'll notify you the moment it's ready.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              />
              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition"
              >
                Get Notified
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-6">
              No spam. We'll only email you about launch.
            </p>
          </>
        ) : (
          <>
            <div className="text-5xl mb-6">✅</div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              You're on the list!
            </h1>
            <p className="text-gray-700 mb-8">
              We'll let you know as soon as Interview.dev is ready. In the meantime, check out our pricing page.
            </p>
            <button
              onClick={() => window.location.href = '/'}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
            >
              Back to Home
            </button>
          </>
        )}
      </div>
    </div>
  );
}