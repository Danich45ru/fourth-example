import React from 'react';
import { Instagram } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const instaPosts = [
  'https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwY2xvc2UtdXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  'https://images.unsplash.com/photo-1674049406467-824ea37c7184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0eXxlbnwxfHx8fDE3NzAxNTM0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  'https://images.unsplash.com/photo-1543783292-8742b316cde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZXMlMjBtYWtldXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  'https://images.unsplash.com/photo-1629896295184-37343751c41c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwZmFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDE1MzQ5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  'https://images.unsplash.com/photo-1542488410-b822d8fdb272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYXV0aWZ1bCUyMGV5ZXMlMjBjbG9zZXVwfGVufDF8fHx8MTc3MDA2NzUxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  'https://images.unsplash.com/photo-1765607476376-9574ea76b2ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwZmFjZSUyMGdsb3dpbmd8ZW58MXx8fHwxNzcwMTUzNDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
];

export function InstagramFeed() {
  return (
    <section className="py-12 md:py-16 px-4 md:px-6 lg:px-12 bg-[#fdfcfa]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Instagram size={28} className="text-[#6b6f5a]" strokeWidth={1.5} />
            <h3 className="text-2xl sm:text-3xl md:text-4xl text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
              @browsandlashes_sac
            </h3>
          </div>
          <p className="text-sm md:text-base text-[#84806c]">
            Follow us for daily inspiration and beauty tips
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {instaPosts.map((post, index) => (
            <a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-[16px] shadow-[0_4px_15px_rgba(107,111,90,0.08)] hover:shadow-[0_8px_25px_rgba(107,111,90,0.15)] transition-all duration-500"
            >
              <ImageWithFallback
                src={post}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover sepia-[0.08] saturate-[0.9] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#6b6f5a]/0 group-hover:bg-[#6b6f5a]/20 transition-colors duration-500 flex items-center justify-center">
                <Instagram 
                  size={24} 
                  className="text-[#fdfcfa] opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                  strokeWidth={1.5}
                />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#6b6f5a] hover:text-[#a89478] transition-colors duration-300 text-sm md:text-base group"
          >
            <span className="tracking-wider">FOLLOW FOR MORE</span>
            <Instagram size={18} className="group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
