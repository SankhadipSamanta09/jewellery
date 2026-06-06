"use client";

import React from "react";
import Image from "next/image";

const categories = [
  { name: "WEDDING BANDS", image: "/WEDDING BANDS.png" },
  { name: "EVERYDAY PENDANTS", image: "/EVERYDAY PENDANTS.png" },
  { name: "BESTSELLING STYLES", image: "/BESTSELLING STYLES.png" },
  { name: "NEW STYLES FOR KIDS", image: "/NEW STYLES FOR KIDS.png" },
  { name: "DAILYWEAR HOOPS", image: "/DAILYWEAR HOOPS.png" },
  { name: "NOSE PINS", image: "/NOSE PINS.png" },
];

const Love = () => {
  return (
    <section className="w-full bg-[#F5F0FA]  mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pb-8 mb:pb-12 mb-4 md:mt-12 md:pt-12">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
        
        {/* Left Side - Gift Box + Heading */}
        <div className="flex flex-col items-center md:items-start md:w-[200px] flex-shrink-0">
          <div className="relative w-[100px] h-[100px] md:w-[120px] md:h-[120px]">
            <Image
              src="/gift-box.png"
              alt="Gift Box"
              fill
              sizes="120px"
              className="object-contain"
            />
          </div>

          <h2 className="text-[#5B3A7A] text-xl md:text-2xl font-bold mt-3 text-center md:text-left">
            Wrapped with love
          </h2>
        </div>

        {/* Right Side - Categories */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4 w-full">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-white">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 16vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <p className="text-[#5B3A7A] text-xs md:text-sm font-bold text-center mt-2 md:mt-3 uppercase tracking-wide">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Love;