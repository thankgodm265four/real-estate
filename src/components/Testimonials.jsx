import React from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'John Anderson',
      role: 'Property Buyer',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
      text: 'Finding my dream home was easy with this platform. The team was professional and responsive throughout the entire process.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sarah Mitchell',
      role: 'Property Seller',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
      text: 'Great experience selling my property. The exposure and marketing support made all the difference in getting a quick sale.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'Real Estate Investor',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
      text: 'Excellent platform for investment opportunities. The detailed property information helped me make informed decisions.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600">
            Hear from happy customers who found their perfect property
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-xl shadow-md p-8 text-center hover:shadow-lg transition-shadow"
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover border-4 border-green-400"
              />
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic text-lg">"{testimonial.text}"</p>
              <h3 className="text-lg font-bold text-gray-900">
                {testimonial.name}
              </h3>
              <p className="text-green-600 text-sm font-semibold">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
