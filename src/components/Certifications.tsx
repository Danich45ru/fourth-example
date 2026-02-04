import React from 'react';
import { Award, GraduationCap, Shield, Star } from 'lucide-react';

const credentials = [
  {
    icon: Award,
    title: 'Certified Brow Artist',
    organization: 'International Beauty Institute',
    year: '2022'
  },
  {
    icon: GraduationCap,
    title: 'Lash Lift Specialist',
    organization: 'Professional Beauty Academy',
    year: '2021'
  },
  {
    icon: Shield,
    title: 'Advanced Lamination',
    organization: 'European Beauty Certification',
    year: '2023'
  },
  {
    icon: Star,
    title: 'Premium Product Training',
    organization: 'Leading Beauty Brands',
    year: '2024'
  }
];

export function Certifications() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#6b6f5a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 text-[#fdfcfa]" style={{ fontFamily: 'Georgia, serif' }}>
            Certified Excellence
          </h2>
          <p className="text-base md:text-lg text-[#fdfcfa]/80 max-w-2xl mx-auto">
            Professional training and certifications you can trust
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {credentials.map((credential, index) => {
            const Icon = credential.icon;
            return (
              <div
                key={index}
                className="bg-[#fdfcfa] p-6 md:p-8 rounded-[24px] shadow-[0_6px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)] transition-all duration-500 text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#e8e3db] mb-4 md:mb-6 group-hover:bg-[#6b6f5a] transition-colors duration-500">
                  <Icon 
                    size={28} 
                    className="text-[#6b6f5a] group-hover:text-[#fdfcfa] transition-colors duration-500" 
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="text-lg md:text-xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
                  {credential.title}
                </h3>
                <p className="text-sm md:text-base text-[#3d3a35]/70 mb-1">
                  {credential.organization}
                </p>
                <p className="text-xs md:text-sm text-[#84806c]">
                  {credential.year}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 md:mt-16 text-center">
          <p className="text-base md:text-lg text-[#fdfcfa]/90 max-w-3xl mx-auto leading-relaxed" style={{ fontStyle: 'italic' }}>
            "Continuous education and staying updated with the latest techniques ensures that 
            every client receives the highest quality service and the most beautiful results."
          </p>
          <p className="text-sm md:text-base text-[#c9b89a] mt-4">
            — Katerina Kravitsina
          </p>
        </div>
      </div>
    </section>
  );
}
