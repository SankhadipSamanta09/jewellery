// CuratedCollections.tsx
"use client";
import React, { useRef } from 'react';

interface CollectionItem {
  id: number;
  image: string;
  title: string;
}

const collections: CollectionItem[] = [
  { id: 1, image: '/l1.jpg', title: 'The Bridal Regalia' },
  { id: 2, image: '/l2.jpg', title: 'Antique Heritage' },
  { id: 3, image: '/l3.jpg', title: 'Contemporary Silk' },
  { id: 4, image: '/l4.jpg', title: 'Royal Kundan' },
  { id: 5, image: '/l5.jpg', title: 'Temple Jewellery' },
  { id: 6, image: '/l6.jpg', title: 'Polki Dreams' },
  { id: 7, image: '/l7.jpg', title: 'Pearl Elegance' },
  { id: 8, image: '/l8.jpg', title: 'Diamond Aura' },
];

const CuratedCollections: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="w-full bg-white py-12 md:py-20">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-12">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 text-center md:text-left">
          Curated Collections
        </h2>
        <div className="w-20 h-0.5 bg-violet-400 mt-4 mx-auto md:mx-0 rounded-full" />
      </div>

      {/* Gallery Container */}
      <div className="relative">
        {/* Desktop Arrow - Left */}
        <button
          onClick={() => scroll('left')}
          className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg items-center justify-center text-gray-800 hover:bg-white hover:shadow-xl transition-all duration-300"
          aria-label="Scroll left"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Desktop Arrow - Right */}
        <button
          onClick={() => scroll('right')}
          className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg items-center justify-center text-gray-800 hover:bg-white hover:shadow-xl transition-all duration-300"
          aria-label="Scroll right"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Scrolling Gallery */}
        <div
          ref={scrollRef}
          className="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide px-4 sm:px-6 lg:px-8 pb-4"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {collections.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[200px] md:w-[260px] lg:w-[300px] group cursor-pointer"
            >
              {/* Portrait Image Container - Height Bada Diya */}
              <div className="relative overflow-hidden rounded-lg aspect-[2/3] mb-3 shadow-md group-hover:shadow-xl transition-shadow duration-500">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  draggable={false}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Title on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <p className="text-white font-serif text-lg md:text-xl">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {/* Spacer for last item peek effect */}
          <div className="flex-shrink-0 w-4 md:w-8" />
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default CuratedCollections;