import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { FeaturedProject } from './components/FeaturedProject';
import { BeforeAfter } from './components/BeforeAfter';
import { MasonryGallery } from './components/MasonryGallery';
import { Services } from './components/Services';
import { Benefits } from './components/Benefits';
import { Pricing } from './components/Pricing';
import { Process } from './components/Process';
import { Awards } from './components/Awards';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { FAQ } from './components/FAQ';
import { Location } from './components/Location';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { InstagramFeed } from './components/InstagramFeed';
import { Footer } from './components/Footer';

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-[#f5f1eb] text-[#3d3a35]">
      <Header scrolled={scrolled} />
      <Hero />
      <Manifesto />
      <FeaturedProject />
      <BeforeAfter />
      <MasonryGallery />
      <Services />
      <Benefits />
      <Pricing />
      <Process />
      <Awards />
      <About />
      <Certifications />
      <FAQ />
      <Location />
      <CTA />
      <Contact />
      <InstagramFeed />
      <Footer />
    </div>
  );
}