import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin, Clock } from 'lucide-react';
import dreamDigitalLogo from 'figma:asset/605d468909b751f2c92a6684d2d55289bf08b4bb.png';

export function Footer() {
  return (
    <footer className="bg-[#f5f1eb] border-t border-[#c9b89a]/20">
      {/* Main Footer Content */}
      <div className="py-12 md:py-16 px-4 md:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
            
            {/* About Column */}
            <div className="space-y-4">
              <h3 className="text-[#6b6f5a] tracking-wider text-sm md:text-base" style={{ fontFamily: 'Georgia, serif' }}>
                BROWS • LASHES
              </h3>
              <p className="text-sm text-[#84806c] leading-relaxed">
                Professional brow lamination and lash lift services in Sacramento. Natural beauty enhancement with premium products.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a 
                  href="https://instagram.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300"
                  aria-label="Instagram"
                >
                  <Instagram size={20} strokeWidth={1.5} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300"
                  aria-label="Facebook"
                >
                  <Facebook size={20} strokeWidth={1.5} />
                </a>
                <a 
                  href="mailto:katerina@browsandlashes.com" 
                  className="text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300"
                  aria-label="Email"
                >
                  <Mail size={20} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="text-[#6b6f5a] font-medium tracking-wide">Quick Links</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#services" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    Gallery
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-4">
              <h4 className="text-[#6b6f5a] font-medium tracking-wide">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#84806c] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <span className="text-sm text-[#84806c]">
                    Sacramento, California
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-[#84806c] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <a href="tel:+19165551234" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    (916) 555-1234
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-[#84806c] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <a href="mailto:katerina@browsandlashes.com" className="text-sm text-[#84806c] hover:text-[#6b6f5a] transition-colors duration-300">
                    katerina@browsandlashes.com
                  </a>
                </li>
              </ul>
            </div>

            {/* Hours */}
            <div className="space-y-4">
              <h4 className="text-[#6b6f5a] font-medium tracking-wide">Hours</h4>
              <div className="space-y-2.5">
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-[#84806c] mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                  <div className="text-sm text-[#84806c] space-y-1">
                    <div>Mon - Fri: 9:00 AM - 7:00 PM</div>
                    <div>Saturday: 10:00 AM - 6:00 PM</div>
                    <div>Sunday: Closed</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Created By Section */}
      <div className="border-t border-[#c9b89a]/20 bg-[#ebe7df]">
        <div className="py-6 px-4 md:px-6 lg:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            
            {/* Copyright */}
            <div className="text-xs text-[#84806c] text-center md:text-left">
              © 2026 Brows • Lashes by Katerina Kravitsina. All rights reserved.
            </div>

            {/* Created By */}
            <a 
              href="https://www.dreamdigital.team"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 group"
            >
              <span className="text-xs text-[#84806c] group-hover:text-[#6b6f5a] transition-colors duration-300">
                Created by
              </span>
              <div className="relative overflow-hidden rounded-xl bg-transparent group-hover:scale-105 transition-transform duration-300">
                <img 
                  src={dreamDigitalLogo}
                  alt="Dream Digital Team"
                  className="h-8 w-8 object-contain"
                />
              </div>
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}