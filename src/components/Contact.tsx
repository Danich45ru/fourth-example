import React, { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#6b6f5a] text-[#fdfcfa]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 lg:gap-24">
          {/* Left - Contact Info */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-12 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Book Your<br />Appointment
            </h2>
            
            <div className="space-y-6 md:space-y-8">
              <div>
                <div className="text-xs md:text-sm tracking-wider text-[#fdfcfa]/70 mb-2 uppercase">Email</div>
                <a href="mailto:katerina@browsandlashes.com" className="text-lg md:text-xl lg:text-2xl hover:text-[#c9b89a] transition-colors duration-300 break-all">
                  katerina@browsandlashes.com
                </a>
              </div>
              
              <div>
                <div className="text-xs md:text-sm tracking-wider text-[#fdfcfa]/70 mb-2 uppercase">Phone</div>
                <a href="tel:+19165551234" className="text-lg md:text-xl lg:text-2xl hover:text-[#c9b89a] transition-colors duration-300">
                  +1 (916) 555-1234
                </a>
              </div>
              
              <div>
                <div className="text-xs md:text-sm tracking-wider text-[#fdfcfa]/70 mb-2 uppercase">Location</div>
                <p className="text-base md:text-lg text-[#fdfcfa]/90">
                  Sacramento, CA<br />
                  By Appointment Only
                </p>
              </div>
            </div>
          </div>

          {/* Right - Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-[#fdfcfa]/30 py-3 md:py-4 text-base md:text-lg text-[#fdfcfa] placeholder-[#fdfcfa]/50 focus:border-[#c9b89a] focus:outline-none transition-colors duration-300"
                  required
                />
              </div>
              
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b-2 border-[#fdfcfa]/30 py-3 md:py-4 text-base md:text-lg text-[#fdfcfa] placeholder-[#fdfcfa]/50 focus:border-[#c9b89a] focus:outline-none transition-colors duration-300"
                  required
                />
              </div>
              
              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-transparent border-b-2 border-[#fdfcfa]/30 py-3 md:py-4 text-base md:text-lg text-[#fdfcfa] placeholder-[#fdfcfa]/50 focus:border-[#c9b89a] focus:outline-none transition-colors duration-300 resize-none"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full rounded-[24px] bg-[#c9b89a] text-[#3d3a35] py-3 md:py-4 text-sm md:text-base hover:bg-[#a89478] hover:shadow-[0_8px_30px_rgba(201,184,154,0.3)] transition-all duration-500"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}