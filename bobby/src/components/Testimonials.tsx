import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Roy C.",
    vehicle: "Honda Accord",
    quote: "I've been bringing my cars to Bobby for years. Excellent service, very trustworthy, and the work is always done to a high standard. Highly recommended."
  },
  {
    name: "Sarah M.",
    vehicle: "Suzuki Swift",
    quote: "Fantastic mechanic. Had an issue with my Suzuki Swift that the main dealer couldn't figure out — Bobby diagnosed it in minutes. Great knowledge and fair prices."
  },
  {
    name: "David T.",
    vehicle: "Ford Focus",
    quote: "The collection and delivery service is a lifesaver when you're busy with work. Car was picked up in the morning and back on my drive by teatime. Brilliant."
  },
  {
    name: "Michelle K.",
    vehicle: "Volkswagen Golf",
    quote: "Honest, reliable, and knows his stuff. Won't use anyone else now. Bobby always explains what needs doing without any pressure to upsell."
  }
];

export function Testimonials() {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">What Our Customers Say</h2>
          <div className="h-1 w-20 bg-[#E4002B] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl relative">
              <Quote className="absolute top-6 right-6 text-gray-200 w-10 h-10" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#E4002B] text-[#E4002B]" />
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 text-lg">"{testimonial.quote}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.vehicle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
