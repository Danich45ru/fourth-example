import React from 'react';

const services = [
  {
    title: 'Brow Lamination',
    deliverables: [
      'Full Brow Lamination',
      'Brow Tinting',
      'Brow Shaping & Styling',
      'Maintenance Treatment'
    ]
  },
  {
    title: 'Lash Lift',
    deliverables: [
      'Classic Lash Lift',
      'Lash Tinting',
      'Keratin Treatment',
      'Touch-Up Sessions'
    ]
  },
  {
    title: 'Premium Packages',
    deliverables: [
      'Brows + Lashes Combo',
      'Monthly Membership',
      'Special Occasion Package',
      'Consultation Included'
    ]
  }
];

export function Services() {
  return (
    <section id="services" className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#e8e3db]">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-12 md:mb-20 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Services</h2>
        
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12 lg:gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-[#fdfcfa] p-6 md:p-8 rounded-[24px] shadow-[0_6px_30px_rgba(107,111,90,0.1)] hover:shadow-[0_12px_40px_rgba(107,111,90,0.15)] transition-shadow duration-500">
              <h3 className="text-xl md:text-2xl mb-4 md:mb-6 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>{service.title}</h3>
              <div className="w-full h-px bg-gradient-to-r from-[#c9b89a] to-transparent mb-4 md:mb-6" />
              <ul className="space-y-2 md:space-y-3">
                {service.deliverables.map((item, i) => (
                  <li key={i} className="text-sm md:text-base text-[#3d3a35]/75 flex items-start gap-2">
                    <span className="text-[#c9b89a] mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}