import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does brow lamination last?',
    answer: 'Brow lamination typically lasts 6-8 weeks. With proper aftercare, you can extend the results and maintain beautifully shaped brows throughout this period.'
  },
  {
    question: 'Is the lash lift process safe?',
    answer: 'Absolutely! I use only premium, gentle products that are safe for all skin types, including sensitive skin. The process is non-invasive and designed to enhance your natural lashes without damage.'
  },
  {
    question: 'How should I prepare for my appointment?',
    answer: 'Come with clean, makeup-free brows or lashes. Avoid oil-based products 24 hours before your appointment. If you wear contact lenses for lash services, please bring your case.'
  },
  {
    question: 'What is the aftercare routine?',
    answer: 'Avoid water, steam, and makeup on the treated area for 24 hours. Use the provided aftercare products and avoid oil-based skincare near brows/lashes to extend results.'
  },
  {
    question: 'Can I wear makeup after treatment?',
    answer: 'Wait 24 hours after your treatment before applying makeup. After that, you can use makeup as normal, though you\'ll find you need much less with your enhanced brows and lashes!'
  },
  {
    question: 'How often should I get touch-ups?',
    answer: 'Most clients return every 6-8 weeks for optimal results. I\'ll provide personalized recommendations based on your hair growth cycle and desired look.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#e8e3db]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-[#3d3a35]/75">
            Everything you need to know about our services
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#fdfcfa] rounded-[24px] shadow-[0_4px_20px_rgba(107,111,90,0.08)] overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between text-left hover:bg-[#f5f1eb] transition-colors duration-300"
              >
                <span className="text-base md:text-lg text-[#3d3a35] pr-4" style={{ fontFamily: 'Georgia, serif' }}>
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-[#6b6f5a] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 md:px-8 pb-5 md:pb-6 text-sm md:text-base text-[#3d3a35]/75 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
