import React from 'react';
import { Sparkles, Clock, Heart, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Sparkles,
    title: 'Premium Products',
    description: 'Only the finest, gentle formulas designed for lasting, beautiful results'
  },
  {
    icon: Clock,
    title: 'Long-Lasting Results',
    description: 'Enjoy perfectly styled brows and lashes for 6-8 weeks'
  },
  {
    icon: Heart,
    title: 'Personalized Care',
    description: 'Every treatment is customized to enhance your unique features'
  },
  {
    icon: Shield,
    title: 'Safe & Gentle',
    description: 'Certified techniques safe for all skin types, including sensitive skin'
  }
];

export function Benefits() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#fdfcfa]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
            Why Choose Us
          </h2>
          <p className="text-base md:text-lg text-[#3d3a35]/75 max-w-2xl mx-auto">
            Experience the difference of professional, personalized beauty care
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#e8e3db] mb-4 md:mb-6 group-hover:bg-[#6b6f5a] transition-colors duration-500">
                  <Icon 
                    size={28} 
                    className="text-[#6b6f5a] group-hover:text-[#fdfcfa] transition-colors duration-500" 
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg md:text-xl mb-2 md:mb-3 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
                  {benefit.title}
                </h3>
                <p className="text-sm md:text-base text-[#3d3a35]/70 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
