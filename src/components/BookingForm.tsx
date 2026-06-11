'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { DEFAULT_SERVICE_ID, isValidServiceId, SERVICE_PACKAGES } from '@/lib/services';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  service: DEFAULT_SERVICE_ID,
  date: '',
  time: '',
  location: '',
  message: '',
};

export default function BookingForm() {
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get('service');

  const [formData, setFormData] = useState({
    ...initialFormData,
    service: isValidServiceId(serviceFromUrl ?? '')
      ? serviceFromUrl
      : DEFAULT_SERVICE_ID,
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    setSubmitted(false);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error ?? 'Something went wrong. Please try again.');
      }

      setFormData(initialFormData);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 8000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    'w-full px-4 py-3 bg-[#1A1A1A] border border-[#C0C0C0]/30 rounded-lg text-white placeholder:text-[#C0C0C0]/40 focus:border-[#C9A84C] focus:outline-none transition';

  return (
    <section className="py-20 bg-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="brand-display text-4xl md:text-5xl text-[#C9A84C] mb-4">
            Experience Premium Care
          </h2>
          <p className="text-lg text-[#C0C0C0]">
            Schedule your sophisticated detailing appointment today
          </p>
        </div>

        <div className="bg-[#111111] border border-[#C0C0C0]/30 rounded-2xl p-8 md:p-12">
          {submitted && (
            <div className="mb-8 p-4 bg-[#C9A84C]/20 border border-[#C9A84C] rounded-lg">
              <p className="text-[#C9A84C]">
                Request received. Thank you — your EcoLux detailing request is in our queue. We&apos;ll confirm your appointment within two hours.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-8 p-4 bg-red-500/20 border border-red-500 rounded-lg">
              <p className="text-red-300">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="john@example.com"
                />
              </div>
            </div>

            {/* Phone & Service Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                  placeholder="(123) 456-7890"
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Service *</label>
                <select
                  name="service"
                  value={formData.service ?? ""}
                  onChange={handleChange}
                  className={inputClassName}
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} — ${pkg.price}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-semibold mb-2">Preferred Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                />
              </div>
              <div>
                <label className="block text-white font-semibold mb-2">Preferred Time *</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className={inputClassName}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label className="block text-white font-semibold mb-2">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className={inputClassName}
                placeholder="123 Main St, Moncton, NB"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-white font-semibold mb-2">Additional Notes</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className={`${inputClassName} resize-none`}
                placeholder="Any special requests or vehicle information?"
              />
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 px-6 py-4 bg-[#C9A84C] hover:bg-[#B8963C] disabled:bg-[#C9A84C]/60 disabled:cursor-not-allowed text-[#1A1A1A] font-bold rounded-lg transition transform hover:scale-105 disabled:hover:scale-100"
              >
                {isSubmitting ? 'Sending Request...' : 'Book Appointment'}
              </button>
            </div>

            <p className="text-[#C0C0C0] text-sm text-center">
              We&apos;ll confirm your appointment within 2 hours
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
