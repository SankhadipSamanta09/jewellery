// Slider.tsx
"use client";
import React, { useState, useCallback, useEffect, useRef } from 'react';

interface SlideItem {
  id: number;
  image: string;
}

const slidesData: SlideItem[] = [
  {
    id: 1,
    image: '/s1.jpg',
  },
  {
    id: 2,
    image: '/s2.jpg',
  },
  {
    id: 3,
    image: '/s3.jpg',
  },
];

const Slider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const totalSlides = slidesData.length;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [totalSlides, isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [totalSlides, isTransitioning]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [currentIndex, isTransitioning]);

  // Auto slide every 2 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 2000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [nextSlide]);

  // Pause on hover
  const handleMouseEnter = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  const handleMouseLeave = () => {
    intervalRef.current = setInterval(() => {
      nextSlide();
    }, 2000);
  };

  // Get visible slides
  const getVisibleSlides = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      const index = (currentIndex + i) % totalSlides;
      visible.push({ ...slidesData[index], position: i });
    }
    const peekIndex = (currentIndex + 2) % totalSlides;
    return { mainSlides: visible, peekSlide: slidesData[peekIndex] };
  };

  const { mainSlides, peekSlide } = getVisibleSlides();

  return (
    <section className="w-full bg-white py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Slider Container */}
        <div
          className="relative overflow-hidden"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
        <div className="flex gap-4 md:gap-6 transition-all duration-[1500ms] ease-in-out">
            {/* Main visible slides */}
            {mainSlides.map((slide) => (
              <div
                key={`${slide.id}-${currentIndex}`}
                className="w-full md:w-[calc(50%-12px)] flex-shrink-0"
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={slide.image}
                    alt="Slide"
                  className="w-full h-auto object-cover transition-transform duration-[1500ms] ease-in-out hover:scale-105"
                    draggable={false}
                  />
                </div>
              </div>
            ))}

            {/* Desktop Peek Slide */}
            <div className="hidden md:block w-[80px] lg:w-[120px] flex-shrink-0 opacity-50">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={peekSlide.image}
                  alt="Peek"
                  className="w-full h-auto object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-white/40" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="flex items-center justify-center md:justify-between mt-6 md:mt-8">
          {/* Page Counter + Dots */}
          <div className="flex items-center gap-3">
            <span className="bg-gray-900 text-white text-xs px-3 py-1.5 rounded-full font-medium">
              {currentIndex + 1}/{totalSlides}
            </span>

            <div className="flex items-center gap-2">
              {slidesData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-500 ease-in-out ${
                    index === currentIndex
                      ? 'bg-gray-900 w-6'
                      : 'bg-gray-300 hover:bg-gray-400 w-2'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Arrow Buttons - Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-700 transition-all duration-300 active:scale-95"
              aria-label="Previous slide"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-700 transition-all duration-300 active:scale-95"
              aria-label="Next slide"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;