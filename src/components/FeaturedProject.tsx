import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function FeaturedProject() {
  return (
    <section id="work" className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#f5f1eb]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-6 md:gap-8 lg:gap-12">
          {/* Image - 60% */}
          <div className="md:col-span-3">
            <div className="overflow-hidden rounded-[26px] shadow-[0_10px_40px_rgba(107,111,90,0.12)]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1616687573527-a2174e529560?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwcG9ydHJhaXQlMjB3b21hbiUyMGV5ZXN8ZW58MXx8fHwxNzcwMTUzMzY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Premium Brow & Lash Transformation"
                className="w-full h-[400px] md:h-[500px] lg:h-[700px] object-cover sepia-[0.15] saturate-[0.9]"
              />
            </div>
          </div>

          {/* Text - 40% */}
          <div className="md:col-span-2 flex flex-col justify-center">
            <div className="md:sticky md:top-32 bg-[#fdfcfa] p-6 md:p-8 rounded-[22px] shadow-[0_8px_30px_rgba(107,111,90,0.08)]">
              <span className="text-xs md:text-sm tracking-wider text-[#84806c] mb-3 md:mb-4 block uppercase">
                Signature Treatment
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 leading-tight text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
                Premium<br />Lamination
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-[#3d3a35]/80 mb-6 md:mb-8 leading-relaxed">
                Our signature treatment that enhances your natural beauty with 
                long-lasting, stunning results. Perfect brows and lashes that 
                wake up beautiful every day.
              </p>
              <div className="mb-6 md:mb-8">
                <span className="text-xs md:text-sm tracking-wider text-[#84806c] uppercase">Includes</span>
                <p className="text-base md:text-lg text-[#3d3a35] mt-1">Brow Lamination + Tinting + Styling</p>
              </div>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-[#6b6f5a] hover:text-[#a89478] transition-colors duration-300 text-sm md:text-base group"
              >
                <span className="tracking-wider">Book This Service</span>
                <ArrowRight size={18} className="md:w-5 md:h-5 group-hover:translate-x-1 transition-transform duration-300" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}