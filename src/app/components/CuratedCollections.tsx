// CuratedCollections.tsx
"use client";

import React from "react";

interface CollectionItem {
  id: number;
  image: string;
  title: string;
}

const collections: CollectionItem[] = [
  { id: 1, image: "/l1.jpg", title: "The Bridal Regalia" },
  { id: 2, image: "/l2.jpg", title: "Antique Heritage" },
  { id: 3, image: "/l3.jpg", title: "Contemporary Silk" },
  { id: 4, image: "/l4.jpg", title: "Royal Kundan" },
  { id: 5, image: "/l5.jpg", title: "Temple Jewellery" },
  { id: 6, image: "/l6.jpg", title: "Polki Dreams" },
  { id: 7, image: "/l7.jpg", title: "Pearl Elegance" },
  { id: 8, image: "/l8.jpg", title: "Diamond Aura" },
];

const CuratedCollections: React.FC = () => {
  const infiniteCollections = [...collections, ...collections];

  return (
    <section className="w-full bg-white py-12 md:py-20">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-12">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 text-center md:text-left">
          Curated Collections
        </h2>

        <div className="w-20 h-0.5 bg-violet-400 mt-4 mx-auto md:mx-0 rounded-full" />
      </div>

      {/* Infinite Slider Container */}
      <div className="relative overflow-hidden">
        <div
          className="infinite-scroll flex gap-4 md:gap-5 pb-4"
          onTouchStart={(e) => {
            e.currentTarget.style.animationPlayState = "paused";
          }}
          onTouchEnd={(e) => {
            e.currentTarget.style.animationPlayState = "running";
          }}
        >
          {infiniteCollections.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex-shrink-0 w-[200px] md:w-[260px] lg:w-[300px] group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-lg aspect-[2/3] mb-3 shadow-md group-hover:shadow-xl transition-shadow duration-500">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  draggable={false}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <p className="text-white font-serif text-lg md:text-xl">
                    {item.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .infinite-scroll {
          width: max-content;
          animation: marquee 45s linear infinite;
        }

        .infinite-scroll:hover {
          animation-play-state: paused;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(calc(-50% - 10px));
          }
        }
      `}</style>
    </section>
  );
};

export default CuratedCollections;