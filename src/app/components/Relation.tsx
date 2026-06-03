// Relation.tsx
"use client";
import React, { useState } from 'react';

interface Feature {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    id: 1,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'The Heirloom Bond',
    description: 'We curate collections that transition from a mother\'s chest to a daughter\'s wedding morning, carrying whispers of history.',
  },
  {
    id: 2,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Unmatched Purity',
    description: 'Sourced with integrity, our 22K and 24K gold represents the absolute gold standard of Bengali craftsmanship and ethics.',
  },
  {
    id: 3,
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Personal Concierge',
    description: 'A lifelong partnership. We offer maintenance and redesign services for your heritage pieces across decades.',
  },
];

const Relation: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="w-full bg-[#f5f0ff]">
      {/* Features Section */}
      <div className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-12 md:mb-16">
            <p className="text-violet-600 text-xs md:text-sm font-medium tracking-[0.2em] uppercase mb-3">
              Generations of Trust
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900">
              A Relationship Beyond Generations
            </h2>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="text-center group"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-violet-100 text-violet-700 mb-5 group-hover:bg-violet-200 transition-colors duration-300">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="font-serif text-xl md:text-2xl text-gray-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xs mx-auto">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-violet-200">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center">
            <h3 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
              Join Our World
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-6">
              Subscribe for exclusive collections and heritage stories.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 rounded-lg border border-violet-200 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-lg bg-violet-700 text-white text-sm font-medium hover:bg-violet-800 transition-colors duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            {subscribed && (
              <p className="mt-3 text-violet-700 text-sm font-medium animate-pulse">
                Thank you for subscribing!
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Relation;