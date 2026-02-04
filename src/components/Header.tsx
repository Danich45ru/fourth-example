import React from 'react';

interface HeaderProps {
  scrolled: boolean;
}

export function Header({ scrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 transition-all duration-500 ${
          scrolled ? 'bg-[#fdfcfa]/95 backdrop-blur-sm shadow-[0_4px_20px_rgba(107,111,90,0.08)]' : 'bg-transparent'
        }`}
      >
        <div className="h-full px-4 md:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <div className="text-[#6b6f5a] tracking-wider text-sm md:text-base" style={{ fontFamily: 'Georgia, serif' }}>
            BROWS • LASHES
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300">
              Services
            </a>
            <a href="#gallery" className="text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300">
              Gallery
            </a>
            <a href="#about" className="text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300">
              About
            </a>
            <a href="#contact" className="text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300">
              Book Now
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-[#6b6f5a] z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#fdfcfa] z-40 md:hidden flex items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            <a 
              href="#services" 
              className="text-3xl text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Services
            </a>
            <a 
              href="#gallery" 
              className="text-3xl text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Gallery
            </a>
            <a 
              href="#about" 
              className="text-3xl text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="#contact" 
              className="text-3xl text-[#3d3a35] hover:text-[#6b6f5a] transition-colors duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </a>
          </nav>
        </div>
      )}
    </>
  );
}