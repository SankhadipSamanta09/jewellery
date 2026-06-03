// Filigree.tsx
"use client";
import React from 'react';

const Filigree: React.FC = () => {
  return (
    <section className="w-full bg-[#f8f5ff] py-12 md:py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
          {/* Left - Image (Chota) */}
          <div className="w-full md:w-5/12 lg:w-1/3">
            <div className="relative overflow-hidden rounded-lg shadow-lg">
              <img
                src="/f.jpg"
                alt="Filigree Jewellery"
                className="w-full h-auto object-cover"
                draggable={false}
              />
            </div>
          </div>

          {/* Right - Content */}
          <div className="w-full md:w-7/12 lg:w-2/3">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 mb-6 md:mb-8">
              The Art of Filigree
            </h2>

            <div className="space-y-4 md:space-y-6">
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                In the heart of Bengal, gold is not just a metal; it is a verse of
                poetry written in gossamer strands. Our master artisans, the
                <span className="italic"> Svarnakaras</span>, breathe life into &apos;Taar-ka-kaam&apos;, meticulously
                twisting precious wire into motifs that mimic the delicate
                patterns of the Jamdani weaver.
              </p>

              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                Each piece represents hundreds of hours of patient labor—a
                meditation in metal that honors the timeless &apos;Shabeki&apos;
                elegance of royal courts.
              </p>
            </div>

            {/* CTA Button */}
            <button className="mt-8 md:mt-10 group flex items-center gap-2 text-violet-700 text-sm md:text-base font-medium tracking-widest uppercase hover:text-violet-900 transition-colors duration-300">
              Discover the Craft
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Filigree;