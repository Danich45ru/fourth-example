import React from 'react';

const steps = [
  {
    number: '01',
    title: 'Consultation',
    description: 'Understanding your needs and designing the perfect look for you'
  },
  {
    number: '02',
    title: 'Preparation',
    description: 'Cleansing and preparing your brows or lashes for treatment'
  },
  {
    number: '03',
    title: 'Treatment',
    description: 'Applying premium products with precision and gentle care'
  },
  {
    number: '04',
    title: 'Aftercare',
    description: 'Guidance on maintaining your beautiful results at home'
  }
];

export function Process() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#f5f1eb]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-12 md:mb-20 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Process</h2>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 lg:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="space-y-3 md:space-y-4 bg-[#fdfcfa] p-6 rounded-[22px] shadow-[0_4px_20px_rgba(107,111,90,0.08)] hover:shadow-[0_8px_30px_rgba(107,111,90,0.12)] transition-all duration-500">
              <div className="text-4xl md:text-5xl lg:text-6xl text-[#c9b89a]/40" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>{step.number}</div>
              <h3 className="text-2xl md:text-3xl text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>{step.title}</h3>
              <p className="text-sm md:text-base text-[#3d3a35]/70 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}