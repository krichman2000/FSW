'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const response = await fetch('https://formspree.io/f/mjgejgew', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })

    if (response.ok) {
      setSubmitted(true)
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="px-6 py-20 md:py-32 max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Does Your Family Have a{' '}
          <span className="text-warmth-600">Safe Word</span>?
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">
          A simple secret phrase can protect your loved ones from scams,
          impersonation, and emergency situations. It takes 5 minutes to set up
          and could save everything.
        </p>
        <a
          href="#signup"
          className="inline-block bg-warmth-600 hover:bg-warmth-700 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors"
        >
          Stay Updated
        </a>
      </section>

      {/* Why You Need This Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            Why Every Family Needs a Safe Word
          </h2>
          <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
            In an age of AI voice cloning and sophisticated scams, a family safe word
            is your first line of defense.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-warmth-50 rounded-2xl p-8">
              <div className="w-14 h-14 bg-warmth-200 rounded-full flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-warmth-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Stop Impersonation Scams
              </h3>
              <p className="text-gray-600">
                Scammers can now clone voices with just a few seconds of audio.
                When someone calls claiming to be family in trouble, a safe word
                instantly reveals the truth.
              </p>
            </div>

            <div className="bg-sage-50 rounded-2xl p-8">
              <div className="w-14 h-14 bg-sage-200 rounded-full flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Protect Children & Teens
              </h3>
              <p className="text-gray-600">
                Give your kids a way to verify that someone picking them up
                or contacting them online is actually authorized by you.
                No safe word? No trust.
              </p>
            </div>

            <div className="bg-warmth-50 rounded-2xl p-8">
              <div className="w-14 h-14 bg-warmth-200 rounded-full flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-warmth-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Signal for Help Discreetly
              </h3>
              <p className="text-gray-600">
                In uncomfortable or dangerous situations, a safe word lets
                family members ask for help without alerting others.
                A lifeline when you need it most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-warmth-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-warmth-600 mb-2">$2.7B</div>
              <p className="text-gray-600">Lost to imposter scams in 2023 alone</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-warmth-600 mb-2">1 in 4</div>
              <p className="text-gray-600">Families targeted by "grandparent scams"</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-warmth-600 mb-2">3 sec</div>
              <p className="text-gray-600">Of audio needed to clone a voice with AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 bg-warmth-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">
            How It Works
          </h2>

          <div className="space-y-12">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-warmth-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                1
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Choose Your Safe Word</h3>
                <p className="text-gray-600">
                  Pick something memorable but not guessable. Avoid birthdays, pet names,
                  or anything on social media. A random phrase like "purple bicycle thunder"
                  works great.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-warmth-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                2
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Share It In Person</h3>
                <p className="text-gray-600">
                  Tell family members face-to-face. Never share it over text, email,
                  or phone. The whole point is that it can't be intercepted.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-12 h-12 bg-warmth-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                3
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Use It When Needed</h3>
                <p className="text-gray-600">
                  Suspicious call from "your kid" asking for money? Ask for the safe word.
                  No correct answer = hang up. It's that simple.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Scenarios Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            When You'll Be Glad You Have One
          </h2>
          <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-16">
            Real situations where a family safe word makes the difference.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-warmth-600 font-semibold mb-3">The "Grandparent Scam"</div>
              <p className="text-gray-600 mb-4">
                "Grandma, I'm in jail and need bail money. Please don't tell mom and dad."
              </p>
              <p className="text-gray-900 font-medium">
                With a safe word: "What's our family word?" ... silence or wrong answer = scam stopped.
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-warmth-600 font-semibold mb-3">Stranger Pickup</div>
              <p className="text-gray-600 mb-4">
                Someone your child doesn't recognize shows up at school saying you sent them.
              </p>
              <p className="text-gray-900 font-medium">
                Your child knows: No safe word from the adult = do not go with them.
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-warmth-600 font-semibold mb-3">AI Voice Clone</div>
              <p className="text-gray-600 mb-4">
                A call that sounds exactly like your spouse says they need you to wire money immediately.
              </p>
              <p className="text-gray-900 font-medium">
                Safe word verification cuts through any level of voice cloning technology.
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-8">
              <div className="text-warmth-600 font-semibold mb-3">Discreet Distress Signal</div>
              <p className="text-gray-600 mb-4">
                Your teen is at a party that's gotten out of hand and needs a "rescue" without looking uncool.
              </p>
              <p className="text-gray-900 font-medium">
                They text the safe word, you call with a fake emergency to get them out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Signup Section */}
      <section id="signup" className="py-20 px-6 bg-gradient-to-b from-warmth-50 to-warmth-100">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Join our mailing list to stay updated
          </h2>

          {submitted ? (
            <div className="bg-sage-100 text-sage-800 rounded-2xl p-8">
              <svg className="w-12 h-12 mx-auto mb-4 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-xl font-semibold mb-2">You're on the list!</h3>
              <p>We'll keep you updated. Time to protect your family.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-warmth-500 focus:border-transparent text-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-warmth-600 hover:bg-warmth-700 disabled:bg-warmth-400 text-white font-semibold px-8 py-4 rounded-full text-lg transition-colors whitespace-nowrap"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          )}

          <p className="text-sm text-gray-500 mt-4">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-gray-400">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-white mb-4">FamilySafeWord</div>
          <p className="mb-6">Protecting families with one simple phrase.</p>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} FamilySafeWord. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  )
}
