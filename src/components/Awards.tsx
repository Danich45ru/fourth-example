import React from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'Katerina is a true artist! My brows have never looked better.',
    rating: 5
  },
  {
    name: 'Emily R.',
    text: 'Professional, gentle, and amazing results. Highly recommend!',
    rating: 5
  },
  {
    name: 'Jessica L.',
    text: 'The best lash lift I\'ve ever had. Lasted for weeks!',
    rating: 5
  }
];

export function Awards() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 border-t border-b border-[#c9b89a]/20 bg-[#fdfcfa]">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-xs md:text-sm tracking-wider text-[#84806c] mb-8 md:mb-12 text-center uppercase">
          Client Reviews
        </h3>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#e8e3db] p-6 md:p-8 rounded-[24px] shadow-[0_4px_20px_rgba(107,111,90,0.08)] hover:shadow-[0_8px_30px_rgba(107,111,90,0.12)] transition-all duration-500"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#c9b89a] text-[#c9b89a]" />
                ))}
              </div>
              <p className="text-base md:text-lg text-[#3d3a35]/85 mb-4 leading-relaxed" style={{ fontStyle: 'italic' }}>
                "{testimonial.text}"
              </p>
              <p className="text-sm text-[#84806c] tracking-wide">
                — {testimonial.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}