'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryItems = [
    { id: 1, category: 'exterior', title: 'Full Detail', image: '🏎️' },
    { id: 2, category: 'exterior', title: 'Ceramic Coat', image: '🚙' },
    { id: 3, category: 'interior', title: 'Luxury Interior Restoration', image: '🛋️' },
    { id: 4, category: 'interior', title: 'Deep Carpet Cleaning', image: '🧹' },
    { id: 5, category: 'protection', title: 'Paint Protection Film', image: '🛡️' },
    { id: 6, category: 'protection', title: 'Ceramic Coating Application', image: '💎' },
    { id: 7, category: 'exterior', title: 'Full Detail Restoration', image: '🚗' },
    { id: 8, category: 'interior', title: 'Leather Conditioning', image: '✨' },
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'exterior', label: 'Exterior' },
    { id: 'interior', label: 'Interior' },
    { id: 'protection', label: 'Protection' },
  ];

  const filtered = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section className="py-20 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="brand-display text-4xl md:text-5xl text-[#C9A84C] mb-4">
            Work Showcase
          </h2>
          <p className="text-lg text-[#C0C0C0]">
            See the transformation our services deliver
          </p>
          <p className="text-sm text-[#C9A84C] mt-2 tracking-wide font-semibold">
            SHOWCASE UNDER CONSTRUCTION
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === category.id
                  ? 'bg-[#C9A84C] text-[#1A1A1A]'
                  : 'bg-[#111111] text-[#C0C0C0] hover:bg-[#1A1A1A] border border-[#C0C0C0]/20'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-lg bg-[#111111] aspect-square cursor-pointer hover:shadow-xl hover:shadow-[#C9A84C]/20 transition"
            >
              <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition duration-300 bg-gradient-to-br from-[#1A1A1A] to-[#111111]">
                {item.image}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
                <p className="text-[#C9A84C] text-sm">
                  {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-400 mb-6">Ready to see your car shine?</p>
          <Link
            href="/booking"
            className="inline-block px-8 py-3 bg-[#C9A84C] hover:bg-[#B8963C] text-[#1A1A1A] font-bold rounded-lg transition transform hover:scale-105"
          >
            Book Your Detail Now
          </Link>
        </div>
      </div>
    </section>
  );
}
