'use client';

import Link from 'next/link';
import { SERVICE_PACKAGES } from '@/lib/services';

export default function Services() {
  return (
    <section className="py-20 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="brand-display text-4xl md:text-5xl text-[#C9A84C] mb-4">
            Detailing Packages
          </h2>
          <p className="text-xl text-[#C0C0C0] max-w-3xl mx-auto">
            Premium Care Within Reach. Eco-friendly solutions that protect your vehicle and the planet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-xl p-8 transition transform hover:-translate-y-2 ${
                pkg.popular
                  ? 'bg-[#111111] border-2 border-[#C9A84C]'
                  : 'bg-[#111111] border border-[#C0C0C0]/30 hover:border-[#C9A84C]'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#C9A84C] text-[#1A1A1A] px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <h3 className="brand-display text-3xl text-white mb-2">{pkg.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold text-[#C9A84C]">${pkg.price}</span>
                <span className="text-[#C0C0C0] ml-2">per vehicle</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-white">
                    <span className="text-[#C9A84C] mr-3 text-lg">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/booking?service=${pkg.id}`}
                className="block w-full text-center bg-[#C9A84C] hover:bg-[#B8963C] text-[#1A1A1A] font-semibold py-3 rounded-lg transition"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-[#C0C0C0]">
            All EcoLux packages use <span className="font-semibold text-white">eco-friendly, biodegradable products</span> and water-saving techniques.
          </p>
        </div>
      </div>
    </section>
  );
}
