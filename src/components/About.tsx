import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#e8e3db]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          {/* Text - Left */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-6 md:mb-8 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>About Your Artist</h2>
            <div className="space-y-4 md:space-y-6 text-base md:text-lg text-[#3d3a35]/85 leading-relaxed">
              <p>
                Hi, I'm Katerina Kravitsina, and I've dedicated my career to the art of 
                enhancing natural beauty through brows and lashes. With years of specialized 
                training and countless satisfied clients, I bring precision and care to every treatment.
              </p>
              <p>
                Based in Sacramento, I use only premium, gentle products that are safe for 
                sensitive skin and deliver long-lasting results. My approach is all about 
                listening to your needs and creating a look that enhances your unique features.
              </p>
              <p>
                Every client leaves my studio feeling more confident and beautiful. Whether 
                you're looking for bold, dramatic brows or soft, natural lashes, I'm here 
                to help you achieve your beauty goals.
              </p>
            </div>
            
            {/* Signature */}
            <div className="mt-8 md:mt-12">
              <div className="text-2xl md:text-3xl lg:text-4xl text-[#6b6f5a]" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>Katerina Kravitsina</div>
              <div className="text-xs md:text-sm tracking-wider text-[#84806c] mt-2 uppercase">
                Certified Brow & Lash Artist
              </div>
            </div>
          </div>

          {/* Image - Right */}
          <div className="order-1 md:order-2">
            <div className="overflow-hidden rounded-[26px] shadow-[0_12px_50px_rgba(107,111,90,0.15)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1701163802894-99fa45f1c83e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBiZWF1dGljaWFuJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfHx8fDE3NzAxNTMzNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Katerina Kravitsina - Brow & Lash Artist"
                className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover sepia-[0.12] saturate-[0.88]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}