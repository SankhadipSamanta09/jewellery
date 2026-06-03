// Trending.tsx
import React from 'react';

interface TrendingItem {
  id: number;
  image: string;
  title: string;
}

const trendingData: TrendingItem[] = [
  {
    id: 1,
    image: '/t1.png',
    title: 'Auspicious Occasion',
  },
  {
    id: 2,
    image: '/t2.png',
    title: 'Gifting Jewellery',
  },
  {
    id: 3,
    image: '/t3.png',
    title: 'Origami Edit',
  },
];

const Trending: React.FC = () => {
  return (
    <section className="w-full bg-white py-4 md:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading Section */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-3">
            Trending Now
          </h2>
          <p className="text-gray-500 text-base md:text-lg font-light">
            Jewellery pieces everyone&apos;s eyeing right now
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {trendingData.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-lg aspect-[4/3] mb-4">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-center text-gray-800 text-lg md:text-xl font-medium group-hover:text-gray-900 transition-colors">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trending;