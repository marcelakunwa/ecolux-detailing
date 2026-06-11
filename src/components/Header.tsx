'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-[#1A1A1A] shadow-lg z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center">
            <img src="/logo.png" alt="EcoLux Auto Detailing" className="h-16 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-white hover:text-[#C9A84C] transition">
              Home
            </Link>
            <Link href="/services" className="text-white hover:text-[#C9A84C] transition">
              Services
            </Link>
            <Link href="/gallery" className="text-white hover:text-[#C9A84C] transition">
              Gallery
            </Link>
            <Link href="/booking" className="text-white hover:text-[#C9A84C] transition">
              Book Now
            </Link>
          </div>

          {/* CTA Button */}
          <Link
            href="/booking"
            className="hidden md:inline-block bg-[#C9A84C] hover:bg-[#B8963C] text-[#1A1A1A] font-semibold px-6 py-2 rounded-lg transition"
          >
            Book Now
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 space-y-2">
            <Link href="/" className="block text-white hover:text-[#C9A84C] py-2 transition">
              Home
            </Link>
            <Link href="/services" className="block text-white hover:text-[#C9A84C] py-2 transition">
              Services
            </Link>
            <Link href="/gallery" className="block text-white hover:text-[#C9A84C] py-2 transition">
              Gallery
            </Link>
            <Link href="/booking" className="block text-white hover:text-[#C9A84C] py-2 transition">
              Book Now
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
