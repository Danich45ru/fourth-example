import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const projects = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwY2xvc2UtdXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Brow Perfection',
    aspect: 'portrait' // tall
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0exlbnwxfHx8fDE3NzAxNTM0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Lash Extensions',
    aspect: 'landscape' // wide
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1543783292-8742b316cde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZXMlMjBtYWtldXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Natural Beauty',
    aspect: 'square'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1761718210089-ba3bb5ccb54f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnQlMjBzcGElMjBoYW5kc3xlbnwxfHx8fDE3NzAxNTM0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Expert Treatment',
    aspect: 'landscape'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1629896295184-37343751c41c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwZmFjZSUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDE1MzQ5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Radiant Results',
    aspect: 'square'
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1505830623932-d9d4d8089283?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpY3MlMjBiZWF1dHklMjBwcm9kdWN0cyUyMG1pbmltYWx8ZW58MXx8fHwxNzcwMTUzNDkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Premium Products',
    aspect: 'portrait'
  },
  {
    id: 7,
    image: 'https://images.unsplash.com/photo-1542488410-b822d8fdb272?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYXV0aWZ1bCUyMGV5ZXMlMjBjbG9zZXVwfGVufDF8fHx8MTc3MDA2NzUxNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Beautiful Eyes',
    aspect: 'landscape'
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1765607476376-9574ea76b2ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwYmVhdXR5JTIwZmFjZSUyMGdsb3dpbmd8ZW58MXx8fHwxNzcwMTUzNDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    title: 'Glowing Skin',
    aspect: 'portrait'
  }
];

export function MasonryGallery() {
  return (
    <section id="gallery" className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#6b6f5a]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#fdfcfa] mb-8 md:mb-16" style={{ fontFamily: 'Georgia, serif' }}>Our Work</h2>
        
        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative overflow-hidden cursor-pointer rounded-[20px] shadow-[0_6px_25px_rgba(0,0,0,0.15)] ${
                project.aspect === 'portrait' ? 'row-span-2' : 
                project.aspect === 'landscape' ? 'col-span-2' : 
                'aspect-square'
              }`}
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover sepia-[0.1] saturate-[0.85] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3d3a35]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                <span className="text-[#fdfcfa] text-sm md:text-lg lg:text-xl px-2 text-center">
                  {project.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}