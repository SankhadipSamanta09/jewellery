"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const desktopImages = [
    { src: "/b1.png", alt: "Banner 1" },
    { src: "/b2.png", alt: "Banner 2" },
    { src: "/b3.png", alt: "Banner 3" },
    { src: "/b4.png", alt: "Banner 4" },
  ];

  const mobileImages = [
    { src: "/m1.png", alt: "Mobile Banner 1" },
    { src: "/m2.png", alt: "Mobile Banner 2" },
    { src: "/m3.png", alt: "Mobile Banner 3" },
    { src: "/m4.png", alt: "Mobile Banner 4" },
  ];

  // Detect Mobile Screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const images = isMobile ? mobileImages : desktopImages;

  // Auto Slide: 5 sec wait + 1 sec animation = 6 sec total per slide
  const SLIDE_DURATION = 5000; // 5 seconds wait time
  const ANIMATION_DURATION = 1000; // 1 second animation

  const startAutoSlide = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, SLIDE_DURATION + ANIMATION_DURATION);
  }, [images.length]);

  useEffect(() => {
    startAutoSlide();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex, startAutoSlide]);

  const goToSlide = useCallback((index: number) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setCurrentIndex(index);
  }, []);

  const goToPrev = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  }, [images.length]);

  const goToNext = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Slider Container */}
      <div className="relative w-full aspect-[1/1.2] md:aspect-auto md:h-[550px] lg:h-[600px] xl:h-[650px] overflow-hidden">

        {/* Slider Track */}
        <div
          className="flex h-full transition-transform duration-[1000ms] ease-in-out"
          style={{
            width: `${images.length * 100}%`,
            transform: `translateX(-${currentIndex * (100 / images.length)}%)`,
          }}
        >
          {images.map((image, index) => (
            <div
              key={`${isMobile ? "m" : "d"}-${index}`}
              className="relative h-full"
              style={{
                width: `${100 / images.length}%`,
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Previous Button */}
        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/40 hover:scale-110 transition-all duration-300 group"
          aria-label="Previous Slide"
        >
          <svg
            className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Next Button */}
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/40 hover:scale-110 transition-all duration-300 group"
          aria-label="Next Slide"
        >
          <svg
            className="w-5 h-5 group-hover:translate-x-0.5 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2.5 py-4 bg-white">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            aria-label={`Go To Slide ${index + 1}`}
            className={`relative rounded-full transition-all duration-500 ease-out ${
              index === currentIndex
                ? "w-8 h-2.5 bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.6)]"
                : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400 hover:scale-125"
            }`}
          >
            {index === currentIndex && (
              <span className="absolute inset-0 rounded-full animate-ping bg-violet-400/50" />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Hero;
