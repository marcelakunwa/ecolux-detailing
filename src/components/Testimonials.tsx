'use client';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'BMW Owner',
      text: 'EcoLux completely transformed my BMW! The attention to detail is incredible, and I love that they use eco-friendly products. Highly recommend!',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Mercedes-Benz Owner',
      text: 'Best mobile detailing service I\'ve used. Convenient, professional, and the quality is outstanding. They came right to my driveway.',
      rating: 5
    },
    {
      name: 'Emma Davis',
      role: 'Tesla Owner',
      text: 'Fantastic service! They know how to handle modern car finishes. My Tesla looks brand new. Will definitely book again.',
      rating: 5
    },
    {
      name: 'James Wilson',
      role: 'Audi Owner',
      text: 'The ceramic coating they applied is incredible. My car looks amazing and the water beading is unreal. Worth every penny!',
      rating: 5
    },
  ];

  return (
    <section className="py-20 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="brand-display text-4xl md:text-5xl text-[#C9A84C] mb-4">
            Client Testimonials
          </h2>
          <p className="text-lg text-[#C0C0C0]">
            Join hundreds of satisfied customers who trust EcoLux
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#111111] border border-[#C0C0C0]/20 rounded-xl p-6 hover:border-[#C9A84C] transition"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-[#C9A84C] text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-white mb-6 italic">"{testimonial.text}"</p>

              {/* Author */}
              <div className="border-t border-[#C0C0C0]/20 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-[#C9A84C] text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { number: '500+', label: 'Happy Clients' },
            { number: '4.9★', label: 'Average Rating' },
            { number: '2000+', label: 'Vehicles Detailed' },
            { number: '100%', label: 'Eco-Friendly' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#C9A84C] mb-2">{stat.number}</p>
              <p className="text-[#C0C0C0]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
