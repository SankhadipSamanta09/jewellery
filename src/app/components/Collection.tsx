// Collection.tsx
"use client";
import React from 'react';

interface Product {
  id: number;
  image: string;
  price: number;
}

const products: Product[] = [
  { id: 1, image: '/p1.jpg', price: 32500 },
  { id: 2, image: '/p2.jpg', price: 47800 },
  { id: 3, image: '/p3.jpg', price: 56200 },
  { id: 4, image: '/p4.jpg', price: 28900 },
  { id: 5, image: '/p5.jpg', price: 73400 },
  { id: 6, image: '/p6.jpg', price: 41500 },
  { id: 7, image: '/p7.jpg', price: 89100 },
  { id: 8, image: '/p8.jpg', price: 63800 },
];

const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`;
};

const Collection: React.FC = () => {
  return (
    <section className="w-full bg-[#f5f0ff] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-gray-900 tracking-wide">
            Best Collection
          </h2>
          <div className="w-16 h-0.5 bg-violet-400 mx-auto mt-4 rounded-full" />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
            >
              {/* Square Image Container */}
              <div className="relative overflow-hidden rounded-lg aspect-square mb-2 md:mb-3 bg-white shadow-sm">
                <img
                  src={product.image}
                  alt={`Product ${product.id}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  draggable={false}
                />
              </div>

              {/* Price Only */}
              <p className="text-center text-sm md:text-base font-medium text-gray-900">
                {formatPrice(product.price)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collection;