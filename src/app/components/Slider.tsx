// Slider.tsx
"use client";
import React, { useState, useCallback, useEffect, useRef } from 'react';

interface SlideItem {
  id: number;
  image: string;
}

const slidesData: SlideItem[] = [
  { id: 1, image: '/s1.jpg' },
  { id: 2, image: '/s2.jpg' },
  { id: 3, image: '/s3.jpg' },
];

const Slider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const totalSlides = slidesData.length;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef<number>(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const desktopTrackRef = useRef<HTMLDivElement>(null);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [isTransitioning]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
    setTimeout(() => setIsTransitioning(false), 1500);
  }, [isTransitioning]);

  // Infinite reset logic
  useEffect(() => {
    const resetTrack = (track: HTMLDivElement | null, newIndex: number) => {
      if (!track) return;
      const timer = setTimeout(() => {
        track.style.transition = 'none';
        setCurrentIndex(newIndex);
        requestAnimationFrame(() => {
          track.style.transition = 'transform 1500ms ease-in-out';
        });
      }, 1500);
      return timer;
    };

    if (currentIndex >= totalSlides) {
      const timer1 = resetTrack(mobileTrackRef.current, 0);
      const timer2 = resetTrack(desktopTrackRef.current, 0);
      return () => {
        if (timer1) clearTimeout(timer1);
        if (timer2) clearTimeout(timer2);
      };
    }
    
    if (currentIndex < 0) {
      const timer1 = resetTrack(mobileTrackRef.current, totalSlides - 1);
      const timer2 = resetTrack(desktopTrackRef.current, totalSlides - 1);
      return () => {
        if (timer1) clearTimeout(timer1);
        if (timer2) clearTimeout(timer2);
      };
    }
  }, [currentIndex, totalSlides]);

  useEffect(() => {
    intervalRef.current = setInterval(nextSlide, 2000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextSlide]);

  const handleMouseEnter = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleMouseLeave = () => {
    intervalRef.current = setInterval(nextSlide, 2000);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide();
    }
    intervalRef.current = setInterval(nextSlide, 2000);
  };

  // Extended: [last] + [all] + [first]
  const extendedSlides = [
    slidesData[totalSlides - 1],
    ...slidesData,
    slidesData[0],
  ];

  return (
    <section className="w-full bg-violet-50 py-6 md:py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-visible"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Mobile Track */}
          <div 
            ref={mobileTrackRef}
            className="flex md:hidden gap-4 transition-transform duration-[1500ms] ease-in-out will-change-transform"
            style={{ transform: `translateX(-${(currentIndex + 1) * 84}%)` }}
          >
            {extendedSlides.map((slide, idx) => (
              <div key={`m-${slide.id}-${idx}`} className="w-[80%] flex-shrink-0">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={slide.image}
                    alt="Slide"
                    className="w-full h-auto object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Track */}
          <div 
            ref={desktopTrackRef}
            className="hidden md:flex gap-6 transition-transform duration-[1500ms] ease-in-out will-change-transform"
            style={{ transform: `translateX(-${(currentIndex + 1) * 52}%)` }}
          >
            {extendedSlides.map((slide, idx) => (
              <div key={`d-${slide.id}-${idx}`} className="w-[calc(50%-12px)] flex-shrink-0">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={slide.image}
                    alt="Slide"
                    className="w-full h-auto object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Slider;