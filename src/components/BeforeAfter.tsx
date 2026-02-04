import React, { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const transformations = [
  {
    title: 'Brow Lamination',
    description: 'Full, fluffy brows that last 6-8 weeks',
    before: 'https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwY2xvc2UtdXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1602573991396-fb69ee6d7a0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwY2xvc2UtdXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Lash Lift & Tint',
    description: 'Dramatically lifted, darker lashes',
    before: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0eXxlbnwxfHx8fDE3NzAxNTM0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1674049406467-824ea37c7184?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleWVsYXNoJTIwZXh0ZW5zaW9ucyUyMGJlYXV0eXxlbnwxfHx8fDE3NzAxNTM0OTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    title: 'Complete Transformation',
    description: 'Brows + Lashes combo package',
    before: 'https://images.unsplash.com/photo-1543783292-8742b316cde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZXMlMjBtYWtldXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    after: 'https://images.unsplash.com/photo-1543783292-8742b316cde2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV5ZXMlMjBtYWtldXAlMjBuYXR1cmFsfGVufDF8fHx8MTc3MDE1MzQ5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];

export function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#f5f1eb]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
            Real Results
          </h2>
          <p className="text-base md:text-lg text-[#3d3a35]/75 max-w-2xl mx-auto">
            See the transformations our clients love
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8 md:mb-12 flex-wrap">
          {transformations.map((transformation, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-6 md:px-8 py-3 md:py-4 rounded-[22px] text-sm md:text-base transition-all duration-500 ${
                activeIndex === index
                  ? 'bg-[#6b6f5a] text-[#fdfcfa] shadow-[0_6px_25px_rgba(107,111,90,0.2)]'
                  : 'bg-[#fdfcfa] text-[#3d3a35] hover:bg-[#e8e3db]'
              }`}
            >
              {transformation.title}
            </button>
          ))}
        </div>

        {/* Before/After Display */}
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Before */}
            <div className="relative group">
              <div className="absolute top-4 left-4 z-10 bg-[#3d3a35]/80 text-[#fdfcfa] px-4 py-2 rounded-[16px] text-xs md:text-sm uppercase tracking-wide">
                Before
              </div>
              <div className="overflow-hidden rounded-[26px] shadow-[0_10px_40px_rgba(107,111,90,0.12)]">
                <ImageWithFallback
                  src={transformations[activeIndex].before}
                  alt={`${transformations[activeIndex].title} - Before`}
                  className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover sepia-[0.15] saturate-[0.85]"
                />
              </div>
            </div>

            {/* After */}
            <div className="relative group">
              <div className="absolute top-4 left-4 z-10 bg-[#6b6f5a]/90 text-[#fdfcfa] px-4 py-2 rounded-[16px] text-xs md:text-sm uppercase tracking-wide">
                After
              </div>
              <div className="overflow-hidden rounded-[26px] shadow-[0_10px_40px_rgba(107,111,90,0.12)]">
                <ImageWithFallback
                  src={transformations[activeIndex].after}
                  alt={`${transformations[activeIndex].title} - After`}
                  className="w-full h-[300px] md:h-[400px] lg:h-[500px] object-cover sepia-[0.05] saturate-[1.05]"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-8 md:mt-12 text-center">
            <p className="text-lg md:text-xl lg:text-2xl text-[#3d3a35]/85 leading-relaxed" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
              {transformations[activeIndex].description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
