import React from 'react';
import { Calendar, Sparkles } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 bg-gradient-to-br from-[#6b6f5a] via-[#84806c] to-[#6b6f5a] relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#c9b89a]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#a89478]/10 rounded-full blur-3xl" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-6 md:mb-8">
          <Sparkles size={24} className="text-[#c9b89a]" strokeWidth={1.5} />
          <span className="text-xs md:text-sm tracking-wider text-[#fdfcfa]/80 uppercase">
            Limited Availability
          </span>
          <Sparkles size={24} className="text-[#c9b89a]" strokeWidth={1.5} />
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-6 md:mb-8 text-[#fdfcfa] leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Ready to Wake Up<br />Beautiful?
        </h2>
        
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[#fdfcfa]/90 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
          Book your appointment today and experience the confidence that comes with 
          perfectly shaped brows and lifted lashes. Your transformation awaits.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-[26px] bg-[#fdfcfa] text-[#3d3a35] px-8 md:px-12 py-4 md:py-5 text-sm md:text-base hover:bg-[#c9b89a] hover:shadow-[0_12px_40px_rgba(201,184,154,0.3)] transition-all duration-500"
          >
            <Calendar size={20} className="group-hover:rotate-12 transition-transform duration-300" strokeWidth={2} />
            <span className="tracking-wide">BOOK YOUR APPOINTMENT</span>
          </a>
          
          <a
            href="tel:+19165551234"
            className="inline-flex items-center gap-2 text-[#fdfcfa] hover:text-[#c9b89a] transition-colors duration-300 text-sm md:text-base"
          >
            <span className="tracking-wide">Or call</span>
            <span className="tracking-wider">(916) 555-1234</span>
          </a>
        </div>

        <div className="mt-8 md:mt-12 flex flex-wrap justify-center gap-6 md:gap-12 text-[#fdfcfa]/70 text-xs md:text-sm">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#c9b89a]">
              <path d="M13.5 4L6 11.5L2.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Premium Products</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#c9b89a]">
              <path d="M13.5 4L6 11.5L2.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Certified Artist</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#c9b89a]">
              <path d="M13.5 4L6 11.5L2.5 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>6-8 Week Results</span>
          </div>
        </div>
      </div>
    </section>
  );
}
