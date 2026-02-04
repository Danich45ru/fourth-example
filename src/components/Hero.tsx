import React from 'react';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1530011840427-91d6de7d0271?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0eSUyMGNsb3NlLXVwfGVufDF8fHx8MTc3MDE1MzM2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#6b6f5a]/40 via-[#a89478]/30 to-[#6b6f5a]/50" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 md:px-6 lg:px-12 text-center">
        <h1 className="text-[#fdfcfa] text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tight mb-4 md:mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
          BROWS<br />LASHES
        </h1>
        <p className="text-[#fdfcfa]/95 text-base sm:text-lg md:text-2xl mb-8 md:mb-12 max-w-2xl px-4 leading-relaxed">
          Premium Lamination & Beauty Services in Sacramento
        </p>
        <button className="rounded-[24px] bg-[#6b6f5a] text-[#fdfcfa] px-8 md:px-12 py-3 md:py-4 text-sm md:text-base hover:bg-[#a89478] hover:shadow-[0_8px_30px_rgba(107,111,90,0.25)] transition-all duration-500">
          BOOK APPOINTMENT
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#fdfcfa] animate-bounce">
        <span className="text-xs md:text-sm tracking-wider opacity-90">SCROLL DOWN</span>
        <ChevronDown size={20} className="md:w-6 md:h-6" strokeWidth={1.5} />
      </div>
    </section>
  );
}