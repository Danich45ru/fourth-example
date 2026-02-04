import React from 'react';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    name: 'Brow Lamination',
    price: '$85',
    duration: '60 min',
    features: [
      'Full Brow Lamination',
      'Brow Shaping',
      'Aftercare Kit Included',
      'Lasts 6-8 Weeks'
    ],
    popular: false
  },
  {
    name: 'Lash Lift & Tint',
    price: '$95',
    duration: '75 min',
    features: [
      'Keratin Lash Lift',
      'Custom Lash Tinting',
      'Conditioning Treatment',
      'Lasts 6-8 Weeks'
    ],
    popular: true
  },
  {
    name: 'Ultimate Package',
    price: '$160',
    duration: '120 min',
    features: [
      'Brow Lamination + Tint',
      'Lash Lift + Tint',
      'Premium Aftercare Kit',
      'Priority Booking'
    ],
    popular: false
  }
];

export function Pricing() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#fdfcfa]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
            Pricing
          </h2>
          <p className="text-base md:text-lg text-[#3d3a35]/75 max-w-2xl mx-auto">
            Transparent pricing for premium beauty services
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative bg-[#e8e3db] p-6 md:p-8 rounded-[26px] shadow-[0_6px_30px_rgba(107,111,90,0.1)] hover:shadow-[0_12px_40px_rgba(107,111,90,0.15)] transition-all duration-500 ${
                tier.popular ? 'ring-2 ring-[#6b6f5a]' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-[#6b6f5a] text-[#fdfcfa] text-xs px-4 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6 md:mb-8">
                <h3 className="text-2xl md:text-3xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
                  {tier.name}
                </h3>
                <div className="text-4xl md:text-5xl text-[#6b6f5a] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                  {tier.price}
                </div>
                <p className="text-sm text-[#84806c]">{tier.duration}</p>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-[#c9b89a] to-transparent mb-6" />

              <ul className="space-y-3 md:space-y-4 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check size={20} className="text-[#6b6f5a] flex-shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-sm md:text-base text-[#3d3a35]/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block w-full text-center rounded-[22px] py-3 md:py-4 text-sm md:text-base transition-all duration-500 ${
                  tier.popular
                    ? 'bg-[#6b6f5a] text-[#fdfcfa] hover:bg-[#a89478] hover:shadow-[0_8px_30px_rgba(107,111,90,0.25)]'
                    : 'bg-[#fdfcfa] text-[#3d3a35] hover:bg-[#c9b89a] hover:shadow-[0_4px_20px_rgba(201,184,154,0.2)]'
                }`}
              >
                BOOK NOW
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
