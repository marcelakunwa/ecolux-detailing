'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#C0C0C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <img src="/logo.png" alt="EcoLux Auto Detailing" className="h-12 w-auto mb-4" />
            <p className="text-sm">Premium Care Within Reach. Eco-friendly mobile car detailing service.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-[#C9A84C] transition">Home</Link></li>
              <li><Link href="/services" className="hover:text-[#C9A84C] transition">Packages</Link></li>
              <li><Link href="/gallery" className="hover:text-[#C9A84C] transition">Gallery</Link></li>
              <li><Link href="/booking" className="hover:text-[#C9A84C] transition">Book Now</Link></li>
            </ul>
          </div>

          {/* Packages */}
          <div>
            <h3 className="text-white font-semibold mb-4">Packages</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-[#C9A84C] transition">Basic - $69</a></li>
              <li><a href="#" className="hover:text-[#C9A84C] transition">Signature - $99</a></li>
              <li><a href="#" className="hover:text-[#C9A84C] transition">Premium - $119</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="tel:+2048813450" className="hover:text-[#C9A84C] transition">(204) 881-3450</a></li>
              <li><a href="mailto:admin@ecoluxautodetailing.com" className="hover:text-[#C9A84C] transition">admin@ecoluxautodetailing.com</a></li>
              <li>Moncton, NB</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#C0C0C0]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2026 EcoLux Mobile Detailing. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a
                href="https://www.facebook.com/profile.php?id=61590705387410"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C0C0C0] hover:text-[#C9A84C] transition"
              >
                Facebook
              </a>
              <a href="#" className="text-[#C0C0C0] hover:text-[#C9A84C] transition">Instagram</a>
              <a
                href="https://wa.me/12048813450"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C0C0C0] hover:text-[#C9A84C] transition"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
