import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Location() {
  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 md:px-6 lg:px-12 bg-[#e8e3db]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {/* Left - Location Info */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-8 md:mb-12 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>
              Visit Us
            </h2>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#fdfcfa] flex items-center justify-center">
                  <MapPin size={20} className="text-[#6b6f5a]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Location</h3>
                  <p className="text-base md:text-lg text-[#3d3a35]/75 leading-relaxed">
                    Sacramento, California<br />
                    <span className="text-sm text-[#84806c]">By Appointment Only</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#fdfcfa] flex items-center justify-center">
                  <Clock size={20} className="text-[#6b6f5a]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Hours</h3>
                  <div className="text-base md:text-lg text-[#3d3a35]/75 leading-relaxed space-y-1">
                    <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                    <p>Saturday: 10:00 AM - 6:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#fdfcfa] flex items-center justify-center">
                  <Phone size={20} className="text-[#6b6f5a]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Contact</h3>
                  <div className="text-base md:text-lg text-[#3d3a35]/75 leading-relaxed">
                    <a href="tel:+19165551234" className="hover:text-[#6b6f5a] transition-colors duration-300">
                      +1 (916) 555-1234
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#fdfcfa] flex items-center justify-center">
                  <Mail size={20} className="text-[#6b6f5a]" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg md:text-xl mb-2 text-[#3d3a35]" style={{ fontFamily: 'Georgia, serif' }}>Email</h3>
                  <div className="text-base md:text-lg text-[#3d3a35]/75 leading-relaxed">
                    <a href="mailto:katerina@browsandlashes.com" className="hover:text-[#6b6f5a] transition-colors duration-300 break-all">
                      katerina@browsandlashes.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Map Placeholder */}
          <div className="h-[400px] md:h-[500px] lg:h-[600px] rounded-[26px] overflow-hidden shadow-[0_12px_50px_rgba(107,111,90,0.15)] bg-[#c9b89a]/20 flex items-center justify-center">
            <div className="text-center px-6">
              <MapPin size={48} className="text-[#6b6f5a] mx-auto mb-4" strokeWidth={1.5} />
              <p className="text-lg md:text-xl text-[#3d3a35]/75" style={{ fontFamily: 'Georgia, serif' }}>
                Sacramento, CA
              </p>
              <p className="text-sm md:text-base text-[#84806c] mt-2">
                Exact address provided upon booking
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
